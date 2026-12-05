"""Transportation agent: arrival, travel between host cities and local transport."""

from ..data import TRANSPORT
from ..schemas import PlanItem
from .base import AgentResult, TripContext

LOCAL_TAXI_PER_PERSON_PER_DAY = 5


def _normalise(mode: str) -> str:
    return mode.strip().lower()


def plan_transport(ctx: TripContext) -> AgentResult:
    result = AgentResult()
    wanted = {_normalise(m) for m in ctx.request.transportation}

    for day in ctx.days:
        if day.arrives_from == "":
            result.add(day.index, PlanItem(
                time="10:00",
                activity=f"Arrival in {day.city} and transfer to the city centre",
                type="transport",
            ))
        elif day.arrives_from:
            options = TRANSPORT.get(frozenset({day.arrives_from, day.city}), {})
            allowed = {mode: v for mode, v in options.items() if mode in wanted} or {
                mode: v for mode, v in options.items() if mode != "flight"
            }
            mode, (price, hours) = min(allowed.items(), key=lambda kv: kv[1][0])
            cost = price if mode == "car rental" else price * ctx.travellers
            result.add(day.index, PlanItem(
                time="09:00",
                activity=f"Travel {day.arrives_from} → {day.city} by {mode} (about {hours:g} h)",
                type="transport",
                cost=round(cost, 2),
            ))

    if "car rental" not in wanted:
        local = LOCAL_TAXI_PER_PERSON_PER_DAY * ctx.travellers * len(ctx.days)
        result.total += local
        result.notes.append(f"Local taxis estimated at ${LOCAL_TAXI_PER_PERSON_PER_DAY} per person per day.")
    if "flight" in wanted:
        result.notes.append("International flights to Morocco are not included in the budget.")
    return result
