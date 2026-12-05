// Client for the Rafiq planning API (backend/). The base URL comes from NEXT_PUBLIC_API_URL.

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export type ItemType = "transport" | "hotel" | "dining" | "activity" | "match"

export interface PlanItem {
  time: string
  activity: string
  type: ItemType
  cost: number
}

export interface PlanDay {
  day: number
  date: string
  city?: string
  title: string
  activities: PlanItem[]
}

export interface TripPlan {
  destination: string
  duration: string
  totalBudget: string
  travellers?: number
  selectedMatches: { match: string; date: string; venue: string; time: string }[]
  itinerary: PlanDay[]
  budget?: {
    transport: number
    hotels: number
    food: number
    activities: number
    tickets: number
    total: number
    limit: number
    currency: string
  }
  withinBudget?: boolean
  notes?: string[]
  summary?: string
  generatedBy?: "llm" | "rules"
}

async function post<T>(path: string, body: unknown, timeoutMs = 30000): Promise<T> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    if (!response.ok) throw new Error(`API error ${response.status}`)
    return (await response.json()) as T
  } finally {
    clearTimeout(timer)
  }
}

export function generatePlan(tripData: unknown): Promise<TripPlan> {
  return post<TripPlan>("/api/plan", tripData)
}

export function sendChatMessage(message: string, plan: TripPlan | null): Promise<{ reply: string }> {
  return post<{ reply: string }>("/api/chat", { message, plan })
}
