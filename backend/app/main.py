"""FastAPI entry point for the Rafiq planning API."""

import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from . import llm
from .data import MATCHES
from .orchestrator import chat, generate_plan
from .schemas import ChatRequest, ChatResponse, TripPlan, TripRequest

app = FastAPI(
    title="Rafiq Planning API",
    description="Orchestrator and specialised agents generating trip plans for football fans in Morocco.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:3000").split(","),
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "llm": "groq" if llm.is_enabled() else "rules-only"}


@app.get("/api/matches")
def list_matches() -> list:
    return [
        {"id": mid, "homeTeam": m["home"], "awayTeam": m["away"], "date": m["date"].isoformat(),
         "time": m["time"], "venue": m["venue"], "city": m["city"], "stage": m["stage"],
         "ticketPrices": m["ticket"]}
        for mid, m in MATCHES.items()
    ]


@app.post("/api/plan", response_model=TripPlan)
def create_plan(request: TripRequest) -> TripPlan:
    return generate_plan(request)


@app.post("/api/chat", response_model=ChatResponse)
def chat_with_plan(request: ChatRequest) -> ChatResponse:
    return chat(request)
