"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, MapPin, Send, Bot, User, Calendar, Utensils, Car, Hotel, Trophy } from "lucide-react"
import { useTripContext } from "@/contexts/trip-context"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

export default function ResultsPage() {
  const { tripData } = useTripContext()
  const [isLoading, setIsLoading] = useState(true)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState("")

  // Mock trip plan data based on selected matches
  const tripPlan = {
    destination: "Morocco Football Tournament",
    duration: "5 days",
    totalBudget: "$1,200",
    selectedMatches: [
      {
        match: "Morocco vs Spain",
        date: "March 15",
        venue: "Casablanca",
        time: "20:00",
      },
      {
        match: "Brazil vs Argentina",
        date: "March 18",
        venue: "Marrakech",
        time: "20:00",
      },
    ],
    itinerary: [
      {
        day: 1,
        date: "March 14",
        title: "Arrival in Casablanca",
        activities: [
          { time: "10:00 AM", activity: "Arrive at Mohammed V International Airport", type: "transport" },
          { time: "12:00 PM", activity: "Check-in at Hotel Barceló Casablanca", type: "hotel" },
          { time: "2:00 PM", activity: "Lunch at Rick's Café", type: "dining" },
          { time: "4:00 PM", activity: "Explore Hassan II Mosque", type: "activity" },
          { time: "7:00 PM", activity: "Pre-tournament dinner at La Sqala", type: "dining" },
        ],
      },
      {
        day: 2,
        date: "March 15",
        title: "Match Day: Morocco vs Spain",
        activities: [
          { time: "10:00 AM", activity: "Breakfast at hotel", type: "dining" },
          { time: "11:00 AM", activity: "Visit Old Medina of Casablanca", type: "activity" },
          { time: "1:00 PM", activity: "Lunch at Café Maure", type: "dining" },
          { time: "3:00 PM", activity: "Rest and prepare for match", type: "activity" },
          { time: "6:00 PM", activity: "Pre-match dinner near stadium", type: "dining" },
          { time: "8:00 PM", activity: "🏆 MATCH: Morocco vs Spain - Stade Mohammed V", type: "match" },
        ],
      },
      {
        day: 3,
        date: "March 16",
        title: "Travel to Marrakech",
        activities: [
          { time: "9:00 AM", activity: "Check out and travel to Marrakech (3h drive)", type: "transport" },
          { time: "1:00 PM", activity: "Check-in at Riad Kniza, Marrakech", type: "hotel" },
          { time: "3:00 PM", activity: "Lunch at Jemaa el-Fnaa", type: "dining" },
          { time: "5:00 PM", activity: "Explore Majorelle Garden", type: "activity" },
          { time: "8:00 PM", activity: "Traditional Moroccan dinner", type: "dining" },
        ],
      },
      {
        day: 4,
        date: "March 18",
        title: "Match Day: Brazil vs Argentina",
        activities: [
          { time: "10:00 AM", activity: "Visit Bahia Palace", type: "activity" },
          { time: "12:00 PM", activity: "Lunch at Nomad Restaurant", type: "dining" },
          { time: "2:00 PM", activity: "Shopping in Marrakech Souks", type: "activity" },
          { time: "4:00 PM", activity: "Rest at hotel", type: "activity" },
          { time: "6:00 PM", activity: "Pre-match dinner", type: "dining" },
          { time: "8:00 PM", activity: "🏆 MATCH: Brazil vs Argentina - Grand Stade de Marrakech", type: "match" },
        ],
      },
    ],
  }

  useEffect(() => {
    // Simulate AI processing
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: `I understand you'd like to modify your tournament trip plan. Based on your request "${inputMessage}", I can help you adjust your itinerary around your selected matches. Would you like me to suggest different activities, change restaurants, modify travel between cities, or adjust your schedule?`,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
    }, 1000)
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
            <p className="text-gray-600">Our AI is crafting the perfect itinerary around your selected matches...</p>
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
                      <div className="text-sm text-gray-600">Total Budget</div>
                    </div>
                  </div>
                </CardHeader>
              </Card>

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
                              <div className="text-sm text-gray-600">{activity.time}</div>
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
                    Modify Your Plan
                  </CardTitle>
                  <CardDescription>Chat with our AI to adjust your tournament itinerary</CardDescription>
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
                          Hi! I've created your personalized tournament trip plan around your selected matches. Feel
                          free to ask me to modify activities, change restaurants, adjust travel times, or explore
                          different attractions between matches!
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
                      placeholder="Ask me to modify your tournament plan..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    />
                    <Button onClick={handleSendMessage} size="sm">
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
