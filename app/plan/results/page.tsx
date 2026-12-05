"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  AlertCircle,
  ArrowLeft,
  MapPin,
  Send,
  Bot,
  User,
  Calendar,
  Utensils,
  Car,
  Hotel,
  Trophy,
  Wallet,
} from "lucide-react"
import { useTripContext } from "@/contexts/trip-context"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"
import { generatePlan, sendChatMessage, type TripPlan } from "@/lib/api"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

// Example plan shown when the planning API (backend/) is not running.
const DEMO_PLAN: TripPlan = {
  destination: "Morocco Football Tournament",
  duration: "4 days",
  totalBudget: "$1,200",
  selectedMatches: [
    { match: "Morocco vs Spain", date: "March 15", venue: "Stade Mohammed V, Casablanca", time: "20:00" },
    { match: "Brazil vs Argentina", date: "March 18", venue: "Grand Stade de Marrakech, Marrakech", time: "20:00" },
  ],
  itinerary: [
    {
      day: 1,
      date: "March 14",
      title: "Arrival in Casablanca",
      activities: [
        { time: "10:00", activity: "Arrive at Mohammed V International Airport", type: "transport", cost: 0 },
        { time: "12:00", activity: "Check-in at Hotel Barceló Casablanca", type: "hotel", cost: 0 },
        { time: "14:00", activity: "Lunch at Rick's Café", type: "dining", cost: 0 },
        { time: "16:00", activity: "Explore Hassan II Mosque", type: "activity", cost: 0 },
      ],
    },
    {
      day: 2,
      date: "March 15",
      title: "Match Day: Morocco vs Spain",
      activities: [
        { time: "11:00", activity: "Visit Old Medina of Casablanca", type: "activity", cost: 0 },
        { time: "18:00", activity: "Pre-match dinner near stadium", type: "dining", cost: 0 },
        { time: "20:00", activity: "MATCH: Morocco vs Spain - Stade Mohammed V", type: "match", cost: 0 },
      ],
    },
    {
      day: 3,
      date: "March 16",
      title: "Travel to Marrakech",
      activities: [
        { time: "09:00", activity: "Train to Marrakech (about 2h45)", type: "transport", cost: 0 },
        { time: "13:00", activity: "Check-in at Riad Kniza, Marrakech", type: "hotel", cost: 0 },
        { time: "17:00", activity: "Explore Majorelle Garden", type: "activity", cost: 0 },
      ],
    },
    {
      day: 4,
      date: "March 18",
      title: "Match Day: Brazil vs Argentina",
      activities: [
        { time: "10:00", activity: "Visit Bahia Palace", type: "activity", cost: 0 },
        { time: "20:00", activity: "MATCH: Brazil vs Argentina - Grand Stade de Marrakech", type: "match", cost: 0 },
      ],
    },
  ],
}

const money = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`

export default function ResultsPage() {
  const { tripData } = useTripContext()
  const [isLoading, setIsLoading] = useState(true)
  const [tripPlan, setTripPlan] = useState<TripPlan>(DEMO_PLAN)
  const [isDemo, setIsDemo] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState("")
  const [isSending, setIsSending] = useState(false)

  useEffect(() => {
    let cancelled = false
    generatePlan(tripData)
      .then((plan) => {
        if (!cancelled) setTripPlan(plan)
      })
      .catch(() => {
        if (!cancelled) setIsDemo(true)
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [tripData])

  const handleSendMessage = async () => {
    const text = inputMessage.trim()
    if (!text || isSending) return

    setMessages((prev) => [...prev, { id: Date.now().toString(), type: "user", content: text, timestamp: new Date() }])
    setInputMessage("")
    setIsSending(true)

    let reply: string
    try {
      reply = isDemo
        ? "The planning service is offline, so I can't answer right now. Start the backend and generate your plan again."
        : (await sendChatMessage(text, tripPlan)).reply
    } catch {
      reply = "Sorry, I couldn't reach the planning service. Please try again in a moment."
    }
    setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), type: "ai", content: reply, timestamp: new Date() }])
    setIsSending(false)
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "transport":
        return <Car className="w-4 h-4" />
      case "hotel":
        return <Hotel className="w-4 h-4" />
      case "dining":
        return <Utensils className="w-4 h-4" />
      case "match":
        return <Trophy className="w-4 h-4" />
      case "activity":
        return <MapPin className="w-4 h-4" />
      default:
        return <Calendar className="w-4 h-4" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case "match":
        return "bg-red-50 border-red-200"
      case "transport":
        return "bg-blue-50 border-blue-200"
      case "hotel":
        return "bg-green-50 border-green-200"
      case "dining":
        return "bg-orange-50 border-orange-200"
      default:
        return "bg-gray-50 border-gray-200"
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Creating Your Tournament Experience</h3>
            <p className="text-gray-600">Our agents are planning transport, hotels, activities and budget...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/plan/budget">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="text-sm text-gray-600">Step 5 of 5</div>
          </div>

          {isDemo && (
            <div className="max-w-6xl mx-auto mb-6 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
              <AlertCircle className="w-4 h-4" />
              Demo mode: the planning API is not reachable, so an example plan is shown instead of your own.
            </div>
          )}

          <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
            {/* Trip Plan */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl flex items-center">
                        <Trophy className="w-6 h-6 mr-2 text-red-600" />
                        {tripPlan.destination}
                      </CardTitle>
                      <CardDescription className="text-lg mt-2">
                        Your personalized {tripPlan.duration} tournament experience
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">{tripPlan.totalBudget}</div>
                      <div className="text-sm text-gray-600">Estimated total</div>
                    </div>
                  </div>
                  {tripPlan.summary && <p className="mt-4 text-gray-700">{tripPlan.summary}</p>}
                </CardHeader>
              </Card>

              {/* Budget breakdown from the budget optimizer agent */}
              {tripPlan.budget && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Wallet className="w-5 h-5 mr-2 text-green-600" />
                      Budget Breakdown
                      <Badge className={`ml-3 ${tripPlan.withinBudget ? "bg-green-600" : "bg-amber-600"} text-white`}>
                        {tripPlan.withinBudget ? "Within budget" : "Above budget"}
                      </Badge>
                    </CardTitle>
                    <CardDescription>
                      Limit for your plan: {money(tripPlan.budget.limit)} for {tripPlan.travellers} traveller(s)
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
                      {(
                        [
                          ["Transport", tripPlan.budget.transport],
                          ["Hotels", tripPlan.budget.hotels],
                          ["Food", tripPlan.budget.food],
                          ["Visits", tripPlan.budget.activities],
                          ["Tickets", tripPlan.budget.tickets],
                        ] as [string, number][]
                      ).map(([label, value]) => (
                        <div key={label} className="rounded-lg border bg-white p-3">
                          <div className="font-semibold">{money(value)}</div>
                          <div className="text-xs text-gray-600">{label}</div>
                        </div>
                      ))}
                    </div>
                    {tripPlan.notes && tripPlan.notes.length > 0 && (
                      <ul className="mt-4 list-disc pl-5 text-sm text-gray-600 space-y-1">
                        {tripPlan.notes.map((note) => (
                          <li key={note}>{note}</li>
                        ))}
                      </ul>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Selected Matches */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Trophy className="w-5 h-5 mr-2 text-red-600" />
                    Your Selected Matches
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {tripPlan.selectedMatches.length === 0 && (
                      <p className="text-sm text-gray-600">No match selected: this plan focuses on sightseeing.</p>
                    )}
                    {tripPlan.selectedMatches.map((match, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200"
                      >
                        <div>
                          <div className="font-semibold">{match.match}</div>
                          <div className="text-sm text-gray-600">
                            {match.venue} • {match.time}
                          </div>
                        </div>
                        <Badge className="bg-red-600 text-white">{match.date}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Itinerary */}
              <div className="space-y-4">
                {tripPlan.itinerary.map((day) => (
                  <Card key={day.day}>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Calendar className="w-5 h-5 mr-2 text-purple-600" />
                        Day {day.day} ({day.date}): {day.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {day.activities.map((activity, index) => (
                          <div
                            key={index}
                            className={`flex items-center space-x-3 p-3 rounded-lg border ${getActivityColor(activity.type)}`}
                          >
                            <div className={`${activity.type === "match" ? "text-red-600" : "text-blue-600"}`}>
                              {getActivityIcon(activity.type)}
                            </div>
                            <div className="flex-1">
                              <div className={`font-medium ${activity.type === "match" ? "text-red-700" : ""}`}>
                                {activity.activity}
                              </div>
                              <div className="text-sm text-gray-600">
                                {activity.time}
                                {activity.cost > 0 && ` • ${money(activity.cost)}`}
                              </div>
                            </div>
                            <Badge
                              variant="outline"
                              className={`capitalize ${activity.type === "match" ? "border-red-300 text-red-700" : ""}`}
                            >
                              {activity.type === "match" ? "Football Match" : activity.type}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Chat Interface */}
            <div className="lg:col-span-1">
              <Card className="h-[600px] flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bot className="w-5 h-5 mr-2 text-blue-600" />
                    Ask About Your Plan
                  </CardTitle>
                  <CardDescription>Questions about budget, hotels or match schedule</CardDescription>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col">
                  {/* Messages */}
                  <div className="flex-1 space-y-4 mb-4 overflow-y-auto">
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Bot className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1 bg-blue-50 rounded-lg p-3">
                        <p className="text-sm">
                          Hi! I've built your trip plan around your selected matches. Ask me about the budget, your
                          hotels or the match schedule.
                        </p>
                      </div>
                    </div>

                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex items-start space-x-2 ${message.type === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            message.type === "user" ? "bg-green-100" : "bg-blue-100"
                          }`}
                        >
                          {message.type === "user" ? (
                            <User className="w-4 h-4 text-green-600" />
                          ) : (
                            <Bot className="w-4 h-4 text-blue-600" />
                          )}
                        </div>
                        <div
                          className={`flex-1 rounded-lg p-3 ${message.type === "user" ? "bg-green-50" : "bg-blue-50"}`}
                        >
                          <p className="text-sm">{message.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4" />

                  {/* Input */}
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Ask about your tournament plan..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                      disabled={isSending}
                    />
                    <Button onClick={handleSendMessage} size="sm" disabled={isSending}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
