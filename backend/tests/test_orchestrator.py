import pytest

from app.orchestrator import _rules_reply, build_days, generate_plan
from app.schemas import TripRequest


@pytest.fixture(autouse=True)
def no_llm(monkeypatch):
    monkeypatch.delenv("GROQ_API_KEY", raising=False)


def make_request(**overrides):
    base = dict(
        status="couple", budget="moderate", duration="4-7", activitiesPerDay=2,
        transportation=["train"], hotels=True, restaurants=True, activities=True,
        selectedMatches=["match1", "match3"], selectedBudget="standard",
    )
    base.update(overrides)
    return TripRequest(**base)


def test_days_span_from_arrival_to_last_match():
    days = build_days(make_request())
    assert days[0].arrives_from == ""
    assert days[0].city == "Casablanca"
    assert days[-1].match_id == "match3"
    assert len(days) == 5  # March 14 → March 18


def test_city_change_creates_travel_day():
    days = build_days(make_request())
    moves = [d for d in days if d.arrives_from]
    assert [(d.arrives_from, d.city) for d in moves] == [("Casablanca", "Marrakech")]


def test_plan_contains_matches_hotels_and_transport():
    plan = generate_plan(make_request())
    types = {item.type for day in plan.itinerary for item in day.activities}
    assert {"match", "hotel", "transport", "dining", "activity"} <= types
    assert plan.generatedBy == "rules"
    assert len(plan.selectedMatches) == 2


def test_items_are_sorted_by_time_each_day():
    plan = generate_plan(make_request())
    for day in plan.itinerary:
        times = [item.time for item in day.activities]
        assert times == sorted(times)


def test_budget_total_matches_breakdown():
    b = generate_plan(make_request()).budget
    assert b.total == pytest.approx(b.transport + b.hotels + b.food + b.activities + b.tickets, abs=0.05)


def test_premium_costs_more_than_minimum():
    premium = generate_plan(make_request(selectedBudget="premium")).budget.total
    minimum = generate_plan(make_request(selectedBudget="minimum")).budget.total
    assert premium > minimum


def test_optimizer_downgrades_hotels_when_over_budget():
    plan = generate_plan(make_request(status="family", selectedBudget="premium",
                                      selectedMatches=["match1", "match3", "match5"]))
    assert plan.withinBudget or any("downgraded" in n or "exceeds" in n for n in plan.notes)


def test_no_hotel_when_not_requested():
    plan = generate_plan(make_request(hotels=False))
    assert all(item.type != "hotel" for day in plan.itinerary for item in day.activities)
    assert plan.budget.hotels == 0


def test_plan_without_matches_uses_duration():
    plan = generate_plan(make_request(selectedMatches=[], duration="1-3"))
    assert len(plan.itinerary) == 3


def test_rules_chat_explains_budget():
    plan = generate_plan(make_request())
    assert "$" in _rules_reply("What is the budget?", plan)
