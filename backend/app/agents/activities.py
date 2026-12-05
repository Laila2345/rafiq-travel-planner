"""Activities planner agent: visits and meals around the match schedule."""

from ..data import ACTIVITIES, MATCHES, RESTAURANTS
from ..schemas import PlanItem
from .base import AgentResult, TripContext

ACTIVITY_SLOTS = ["11:00", "15:30", "17:30"]


def plan_activities(ctx: TripContext, free_only: bool = False) -> AgentResult:
    result = AgentResult()
    used: dict[str, int] = {}
    meal_cursor: dict[str, int] = {}

    for day in ctx.days:
        city = day.city
        is_match_day = day.match_id is not None
        moving = bool(day.arrives_from) or day.arrives_from == ""

        if ctx.request.activities:
            count = ctx.request.activitiesPerDay
            if is_match_day or moving:
                count = min(count, 1)
            catalogue = ACTIVITIES[city]
            if free_only:
                catalogue = [a for a in catalogue if a[1] == 0]
            for slot in ACTIVITY_SLOTS[:count]:
                if not catalogue:
                    break
                idx = used.get(city, 0) % len(catalogue)
                used[city] = used.get(city, 0) + 1
                name, price, hours = catalogue[idx]
                time = "16:00" if moving and slot == ACTIVITY_SLOTS[0] else slot
                result.add(day.index, PlanItem(
                    time=time,
                    activity=f"{name} (about {hours} h)",
                    type="activity",
                    cost=round(price * ctx.travellers, 2),
                ))

        if ctx.request.restaurants:
            places = sorted(RESTAURANTS[city], key=lambda r: r[1])
            for meal, time in (("Lunch", "13:30"), ("Dinner", "19:30")):
                if meal == "Dinner" and is_match_day:
                    meal, time = "Pre-match dinner", "17:30" if MATCHES[day.match_id]["time"] >= "20:00" else "16:00"
                pick = meal_cursor.get(city, 0)
                meal_cursor[city] = pick + 1
                # Minimum plan keeps to the cheapest places; others rotate through the list.
                name, price = places[0] if ctx.tier == "minimum" else places[pick % len(places)]
                result.add(day.index, PlanItem(
                    time=time,
                    activity=f"{meal} at {name}",
                    type="dining",
                    cost=round(price * ctx.travellers, 2),
                ))
    return result
