"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, MapPin, Clock, Users, Calendar } from "lucide-react"
import { useTripContext } from "@/contexts/trip-context"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"

export default function MatchesPage() {
  const router = useRouter()
  const { tripData, updateTripData } = useTripContext()

  const [selectedMatches, setSelectedMatches] = useState<string[]>(tripData.selectedMatches)

  // Football matches during the tournament
  const matches = [
    {
      id: "match1",
      homeTeam: "Morocco",
      awayTeam: "Spain",
      date: "March 15, 2024",
      time: "20:00",
      venue: "Stade Mohammed V, Casablanca",
      stage: "Quarter Final",
      city: "Casablanca",
      ticketPrice: "$45 - $120",
    },
    {
      id: "match2",
      homeTeam: "France",
      awayTeam: "Portugal",
      date: "March 16, 2024",
      time: "18:00",
      venue: "Stade Prince Moulay Abdellah, Rabat",
      stage: "Quarter Final",
      city: "Rabat",
      ticketPrice: "$50 - $150",
    },
    {
      id: "match3",
      homeTeam: "Brazil",
      awayTeam: "Argentina",
      date: "March 18, 2024",
      time: "20:00",
      venue: "Grand Stade de Marrakech, Marrakech",
      stage: "Semi Final",
      city: "Marrakech",
      ticketPrice: "$80 - $250",
    },
    {
      id: "match4",
      homeTeam: "England",
      awayTeam: "Germany",
      date: "March 19, 2024",
      time: "18:00",
      venue: "Stade Mohammed V, Casablanca",
      stage: "Semi Final",
      city: "Casablanca",
      ticketPrice: "$75 - $200",
    },
    {
      id: "match5",
      homeTeam: "TBD",
      awayTeam: "TBD",
      date: "March 22, 2024",
      time: "20:00",
      venue: "Stade Mohammed V, Casablanca",
      stage: "Final",
      city: "Casablanca",
      ticketPrice: "$150 - $500",
    },
  ]

  const handleMatchToggle = (matchId: string) => {
    setSelectedMatches((prev) => (prev.includes(matchId) ? prev.filter((id) => id !== matchId) : [...prev, matchId]))
  }

  const handleNext = () => {
    updateTripData({ selectedMatches })
    router.push("/plan/budget")
  }

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "Quarter Final":
        return "bg-blue-100 text-blue-800"
      case "Semi Final":
        return "bg-orange-100 text-orange-800"
      case "Final":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/plan/choices">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="text-sm text-gray-600">Step 3 of 5</div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Select Your Football Matches</h1>
              <p className="text-lg text-gray-600">
                Choose which matches you want to attend during your {tripData.duration} trip to Morocco
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {matches.map((match) => (
                <Card
                  key={match.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectedMatches.includes(match.id) ? "ring-2 ring-blue-500 bg-blue-50" : ""
                  }`}
                  onClick={() => handleMatchToggle(match.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Checkbox checked={selectedMatches.includes(match.id)} onChange={() => {}} className="mt-1" />

                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <h3 className="text-xl font-bold">
                              {match.homeTeam} vs {match.awayTeam}
                            </h3>
                            <Badge className={getStageColor(match.stage)}>{match.stage}</Badge>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-semibold text-green-600">{match.ticketPrice}</div>
                            <div className="text-sm text-gray-500">Ticket Price</div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>{match.date}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4" />
                            <span>{match.time}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4" />
                            <span>{match.city}</span>
                          </div>
                        </div>

                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-2 text-sm">
                            <Users className="w-4 h-4 text-gray-500" />
                            <span className="font-medium">{match.venue}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button onClick={handleNext} size="lg" disabled={selectedMatches.length === 0} className="px-8">
                Next: Select Budget
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              {selectedMatches.length === 0 && (
                <p className="text-sm text-gray-500 mt-2">Please select at least one match to continue</p>
              )}
              {selectedMatches.length > 0 && (
                <p className="text-sm text-green-600 mt-2">
                  {selectedMatches.length} match{selectedMatches.length > 1 ? "es" : ""} selected
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
