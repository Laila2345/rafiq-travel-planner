"""Request and response models shared by the API and the agents."""

from typing import List, Literal, Optional

from pydantic import BaseModel, Field

TravelStatus = Literal["single", "couple", "family", "friends", ""]
BudgetTier = Literal["minimum", "standard", "premium", ""]


class TripRequest(BaseModel):
    """Mirrors the `TripData` object collected by the Next.js front-end."""

    status: TravelStatus = ""
    budget: str = ""  # "budget" | "moderate" | "luxury"
    duration: str = ""  # "1-3" | "4-7" | "8-14" | "15+"
    activitiesPerDay: int = Field(default=1, ge=1, le=3)
    transportation: List[str] = Field(default_factory=list)
    hotels: bool = False
    restaurants: bool = False
    activities: bool = False
    selectedMatches: List[str] = Field(default_factory=list)
    selectedBudget: BudgetTier = ""


class PlanItem(BaseModel):
    time: str
    activity: str
    type: Literal["transport", "hotel", "dining", "activity", "match"]
    cost: float = 0.0


class PlanDay(BaseModel):
    day: int
    date: str
    city: str
    title: str
    activities: List[PlanItem]


class MatchSummary(BaseModel):
    match: str
    date: str
    venue: str
    time: str


class BudgetBreakdown(BaseModel):
    transport: float
    hotels: float
    food: float
    activities: float
    tickets: float
    total: float
    limit: float
    currency: str = "USD"


class TripPlan(BaseModel):
    destination: str
    duration: str
    totalBudget: str
    travellers: int
    selectedMatches: List[MatchSummary]
    itinerary: List[PlanDay]
    budget: BudgetBreakdown
    withinBudget: bool
    notes: List[str]
    summary: str
    generatedBy: Literal["llm", "rules"]


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=1000)
    plan: Optional[TripPlan] = None


class ChatResponse(BaseModel):
    reply: str
    generatedBy: Literal["llm", "rules"]
