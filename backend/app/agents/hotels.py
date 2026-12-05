"""Hotels finder agent: one hotel per host city, matching the budget tier."""

import math

from ..data import HOTELS
from ..schemas import PlanItem
from .base import AgentResult, TripContext


def plan_hotels(ctx: TripContext, tier: str | None = None) -> AgentResult:
    result = AgentResult()
    if not ctx.request.hotels:
        result.notes.append("Accommodation not requested: no hotel included.")
        return result

    tier = tier or ctx.tier
    rooms = math.ceil(ctx.travellers / 2)

    # Group consecutive nights spent in the same city (the last day has no night).
    stays = []
    for day in ctx.days[:-1] or ctx.days:
        if stays and stays[-1]["city"] == day.city:
            stays[-1]["nights"] += 1
        else:
            stays.append({"city": day.city, "start": day.index, "nights": 1})

    for stay in stays:
        name, price = HOTELS[stay["city"]][tier]
        cost = price * rooms * stay["nights"]
        result.add(stay["start"], PlanItem(
            time="13:00",
            activity=f"Check-in at {name}, {stay['city']} ({stay['nights']} night(s), {rooms} room(s))",
            type="hotel",
            cost=round(cost, 2),
        ))
    return result
