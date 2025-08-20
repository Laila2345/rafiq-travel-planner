"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ArrowLeft, ArrowRight, Car, Hotel, UtensilsCrossed, MapPin } from "lucide-react"
import { useTripContext } from "@/contexts/trip-context"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"

export default function ChoicesPage() {
  const router = useRouter()
  const { tripData, updateTripData } = useTripContext()

  const [transportation, setTransportation] = useState<string[]>(tripData.transportation)
  const [hotels, setHotels] = useState(tripData.hotels)
  const [restaurants, setRestaurants] = useState(tripData.restaurants)
  const [activities, setActivities] = useState(tripData.activities)

  const handleTransportationChange = (value: string, checked: boolean) => {
    if (checked) {
      setTransportation([...transportation, value])
    } else {
      setTransportation(transportation.filter((t) => t !== value))
    }
  }

  const handleNext = () => {
    updateTripData({
      transportation,
      hotels,
      restaurants,
      activities,
    })
    router.push("/plan/matches")
  }

  const hasSelections = transportation.length > 0 || hotels || restaurants || activities

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/plan/preferences">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="text-sm text-gray-600">Step 2 of 5</div>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">What services do you need?</CardTitle>
                <CardDescription>Select the services you'd like us to help you with</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Transportation */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Car className="w-5 h-5 text-blue-600" />
                    <Label className="text-base font-semibold">Transportation</Label>
                  </div>
                  <div className="grid grid-cols-2 gap-4 ml-7">
                    {["Flight", "Train", "Bus", "Car Rental"].map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={option.toLowerCase()}
                          checked={transportation.includes(option.toLowerCase())}
                          onCheckedChange={(checked) =>
                            handleTransportationChange(option.toLowerCase(), checked as boolean)
                          }
                        />
                        <Label htmlFor={option.toLowerCase()}>{option}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hotels */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Hotel className="w-5 h-5 text-green-600" />
                    <Label className="text-base font-semibold">Accommodation</Label>
                  </div>
                  <div className="ml-7">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="hotels" checked={hotels} onCheckedChange={setHotels} />
                      <Label htmlFor="hotels">Help me find hotels</Label>
                    </div>
                  </div>
                </div>

                {/* Restaurants */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <UtensilsCrossed className="w-5 h-5 text-orange-600" />
                    <Label className="text-base font-semibold">Dining</Label>
                  </div>
                  <div className="ml-7">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="restaurants" checked={restaurants} onCheckedChange={setRestaurants} />
                      <Label htmlFor="restaurants">Recommend restaurants</Label>
                    </div>
                  </div>
                </div>

                {/* Activities */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-purple-600" />
                    <Label className="text-base font-semibold">Activities & Attractions</Label>
                  </div>
                  <div className="ml-7">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="activities" checked={activities} onCheckedChange={setActivities} />
                      <Label htmlFor="activities">Suggest activities and attractions</Label>
                    </div>
                  </div>
                </div>

                <Button onClick={handleNext} className="w-full" size="lg" disabled={!hasSelections}>
                  Next: View Matches
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
