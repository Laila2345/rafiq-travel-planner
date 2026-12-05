"""Budget optimizer agent: totals the plan and downgrades choices that exceed the limit."""

from dataclasses import dataclass, field
from typing import List

from ..data import DAILY_LIMIT, MATCHES
from .base import AgentResult, TripContext

TIER_ORDER = ["premium", "standard", "minimum"]


@dataclass
class BudgetDecision:
    hotel_tier: str
    free_activities_only: bool
    tickets: float
    limit: float
    notes: List[str] = field(default_factory=list)


def ticket_cost(ctx: TripContext) -> float:
    tier = ctx.tier or "standard"
    return float(sum(MATCHES[m]["ticket"][tier] for m in ctx.request.selectedMatches if m in MATCHES)
                 * ctx.travellers)


def spending_limit(ctx: TripContext) -> float:
    """Daily allowance per traveller (excluding tickets), plus the match tickets themselves."""
    return DAILY_LIMIT[ctx.tier] * ctx.travellers * len(ctx.days) + ticket_cost(ctx)


def optimise(ctx: TripContext, plan_hotels, plan_activities, transport: AgentResult) -> tuple:
    """Try the requested tier first, then cheaper hotels, then free activities only.

    Returns (decision, hotels_result, activities_result).
    """
    tickets = ticket_cost(ctx)
    limit = spending_limit(ctx)
    decision = BudgetDecision(hotel_tier=ctx.tier, free_activities_only=False, tickets=tickets, limit=limit)

    start = TIER_ORDER.index(ctx.tier) if ctx.tier in TIER_ORDER else 1
    attempts = [(tier, False) for tier in TIER_ORDER[start:]] + [("minimum", True)]

    hotels = activities = None
    for tier, free_only in attempts:
        hotels = plan_hotels(ctx, tier=tier)
        activities = plan_activities(ctx, free_only=free_only)
        total = transport.total + hotels.total + activities.total + tickets
        decision.hotel_tier, decision.free_activities_only = tier, free_only
        if total <= limit:
            break

    if decision.hotel_tier != ctx.tier and ctx.request.hotels:
        decision.notes.append(
            f"Hotels downgraded from '{ctx.tier}' to '{decision.hotel_tier}' to respect the budget."
        )
    if decision.free_activities_only:
        decision.notes.append("Paid visits replaced by free activities to respect the budget.")
    return decision, hotels, activities
