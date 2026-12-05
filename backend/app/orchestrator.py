"""Agents orchestrator: builds the day-by-day skeleton, runs the agents, assembles the plan."""

import json
from concurrent.futures import ThreadPoolExecutor
from datetime import timedelta
from typing import List

from . import llm
from .agents import optimise, plan_activities, plan_hotels, plan_transport
from .agents.base import DaySlot, TripContext
from .data import DEFAULT_CITY, DURATION_DAYS, MATCHES, TRAVELLERS
from .schemas import BudgetBreakdown, ChatRequest, ChatResponse, MatchSummary, PlanDay, PlanItem, TripPlan, TripRequest

SYSTEM_PROMPT = (
    "You are Rafiq, a friendly travel assistant for football fans visiting Morocco. "
    "Answer in the language of the user, in at most 5 short sentences, using only the plan provided."
)


def build_days(request: TripRequest) -> List[DaySlot]:
    """One slot per day, from the day before the first match to the last match."""
    matches = sorted(
        (MATCHES[m] | {"id": m} for m in request.selectedMatches if m in MATCHES),
        key=lambda m: m["date"],
    )
    if not matches:
        first_day = min(m["date"] for m in MATCHES.values()) - timedelta(days=1)
        count = DURATION_DAYS.get(request.duration, 4)
        return [
            DaySlot(index=i, date=first_day + timedelta(days=i), city=DEFAULT_CITY,
                    arrives_from="" if i == 0 else None)
            for i in range(count)
        ]

    start = matches[0]["date"] - timedelta(days=1)
    end = matches[-1]["date"]
    days: List[DaySlot] = []
    current = start
    while current <= end:
        upcoming = next(m for m in matches if m["date"] >= current)
        match_today = next((m for m in matches if m["date"] == current), None)
        city = upcoming["city"]
        previous_city = days[-1].city if days else None
        arrives_from = "" if previous_city is None else (previous_city if previous_city != city else None)
        days.append(DaySlot(
            index=len(days), date=current, city=city,
            match_id=match_today["id"] if match_today else None,
            arrives_from=arrives_from,
        ))
        current += timedelta(days=1)
    return days


def _day_title(day: DaySlot) -> str:
    if day.match_id:
        m = MATCHES[day.match_id]
        return f"Match day: {m['home']} vs {m['away']}"
    if day.arrives_from == "":
        return f"Arrival in {day.city}"
    if day.arrives_from:
        return f"Travel to {day.city}"
    return f"Discover {day.city}"


def _rules_summary(plan: TripPlan) -> str:
    cities = []
    for day in plan.itinerary:
        if day.city not in cities:
            cities.append(day.city)
    status = "within" if plan.withinBudget else "above"
    return (
        f"{plan.duration} trip for {plan.travellers} traveller(s) through {', '.join(cities)}, "
        f"with {len(plan.selectedMatches)} match(es). Estimated cost {plan.totalBudget}, "
        f"{status} the selected budget plan."
    )


def generate_plan(request: TripRequest) -> TripPlan:
    days = build_days(request)
    travellers = TRAVELLERS.get(request.status, 1)
    tier = request.selectedBudget or "standard"
    ctx = TripContext(request=request, days=days, travellers=travellers, tier=tier)

    # The three planning agents are independent, so they run in parallel.
    with ThreadPoolExecutor(max_workers=3) as pool:
        transport_f = pool.submit(plan_transport, ctx)
        pool.submit(plan_hotels, ctx)
        pool.submit(plan_activities, ctx)
        transport = transport_f.result()

    # The budget optimizer may re-run the hotels and activities agents with cheaper options.
    decision, hotels, activities = optimise(ctx, plan_hotels, plan_activities, transport)

    itinerary: List[PlanDay] = []
    for day in days:
        items: List[PlanItem] = []
        for agent in (transport, hotels, activities):
            items.extend(agent.items.get(day.index, []))
        if day.match_id:
            m = MATCHES[day.match_id]
            items.append(PlanItem(
                time=m["time"],
                activity=f"MATCH: {m['home']} vs {m['away']} ({m['stage']}) at {m['venue']}",
                type="match",
                cost=float(m["ticket"][tier] * travellers),
            ))
        items.sort(key=lambda item: item.time)
        itinerary.append(PlanDay(
            day=day.index + 1, date=day.date.strftime("%B %d").replace(" 0", " "),
            city=day.city, title=_day_title(day), activities=items,
        ))

    food = sum(i.cost for items in activities.items.values() for i in items if i.type == "dining")
    visits = activities.total - food
    total = transport.total + hotels.total + activities.total + decision.tickets
    breakdown = BudgetBreakdown(
        transport=round(transport.total, 2), hotels=round(hotels.total, 2), food=round(food, 2),
        activities=round(visits, 2), tickets=round(decision.tickets, 2), total=round(total, 2),
        limit=round(decision.limit, 2),
    )

    selected = [
        MatchSummary(match=f"{MATCHES[m]['home']} vs {MATCHES[m]['away']}",
                      date=MATCHES[m]["date"].strftime("%B %d").replace(" 0", " "),
                      venue=f"{MATCHES[m]['venue']}, {MATCHES[m]['city']}", time=MATCHES[m]["time"])
        for m in sorted((m for m in request.selectedMatches if m in MATCHES), key=lambda m: MATCHES[m]["date"])
    ]

    notes = transport.notes + hotels.notes + activities.notes + decision.notes
    if total > decision.limit:
        notes.append("Even with the cheapest options the plan exceeds the selected budget plan.")

    plan = TripPlan(
        destination="Morocco Football Tournament",
        duration=f"{len(days)} days",
        totalBudget=f"${total:,.0f}",
        travellers=travellers,
        selectedMatches=selected,
        itinerary=itinerary,
        budget=breakdown,
        withinBudget=total <= decision.limit,
        notes=notes,
        summary="",
        generatedBy="rules",
    )

    ai_summary = llm.complete(
        SYSTEM_PROMPT,
        "Write a warm 3-sentence summary of this trip plan for the traveller:\n"
        + json.dumps(plan.model_dump(include={"duration", "totalBudget", "travellers", "selectedMatches", "notes"})),
    )
    if ai_summary:
        plan.summary, plan.generatedBy = ai_summary, "llm"
    else:
        plan.summary = _rules_summary(plan)
    return plan


def _rules_reply(message: str, plan: TripPlan | None) -> str:
    text = message.lower()
    if plan is None:
        return "Generate a plan first, then I can help you adjust it."
    if any(w in text for w in ("budget", "price", "cost", "prix", "cher")):
        b = plan.budget
        return (f"Your plan costs about ${b.total:,.0f} for {plan.travellers} traveller(s): transport ${b.transport:,.0f}, "
                f"hotels ${b.hotels:,.0f}, food ${b.food:,.0f}, visits ${b.activities:,.0f}, tickets ${b.tickets:,.0f}. "
                "Choose the 'minimum' plan on the budget step to lower it.")
    if any(w in text for w in ("hotel", "hôtel", "riad")):
        hotels = [i.activity for d in plan.itinerary for i in d.activities if i.type == "hotel"]
        return "Your accommodation: " + "; ".join(hotels) if hotels else "No hotel is included in this plan."
    if any(w in text for w in ("match", "stade", "stadium")):
        return "Your matches: " + "; ".join(f"{m.match} on {m.date} at {m.time}, {m.venue}" for m in plan.selectedMatches)
    return ("I can explain the budget, the hotels or the match schedule. To change the plan itself, "
            "go back to a previous step and update your choices.")


def chat(request: ChatRequest) -> ChatResponse:
    context = request.plan.model_dump_json() if request.plan else "No plan yet."
    reply = llm.complete(SYSTEM_PROMPT, f"Trip plan: {context}\n\nTraveller question: {request.message}")
    if reply:
        return ChatResponse(reply=reply, generatedBy="llm")
    return ChatResponse(reply=_rules_reply(request.message, request.plan), generatedBy="rules")
