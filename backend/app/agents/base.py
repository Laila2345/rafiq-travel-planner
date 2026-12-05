"""Shared types for the specialised agents."""

from dataclasses import dataclass, field
from datetime import date
from typing import Dict, List, Optional

from ..schemas import PlanItem, TripRequest


@dataclass
class DaySlot:
    """One day of the trip, as decided by the orchestrator before the agents run."""

    index: int
    date: date
    city: str
    match_id: Optional[str] = None
    arrives_from: Optional[str] = None  # previous city when the traveller moves, "" on arrival day


@dataclass
class TripContext:
    request: TripRequest
    days: List[DaySlot]
    travellers: int
    tier: str  # "minimum" | "standard" | "premium"


@dataclass
class AgentResult:
    """Items an agent adds to each day (by day index) and the total cost it is responsible for."""

    items: Dict[int, List[PlanItem]] = field(default_factory=dict)
    total: float = 0.0
    notes: List[str] = field(default_factory=list)

    def add(self, day_index: int, item: PlanItem) -> None:
        self.items.setdefault(day_index, []).append(item)
        self.total += item.cost
