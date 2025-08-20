"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Logo } from "@/components/ui/logo"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useTripContext } from "@/contexts/trip-context"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"

export default function PreferencesPage() {
  const router = useRouter()
  const { tripData, updateTripData } = useTripContext()

  const [status, setStatus] = useState(tripData.status)
  const [budget, setBudget] = useState(tripData.budget)
  const [duration, setDuration] = useState(tripData.duration)
  const [activitiesPerDay, setActivitiesPerDay] = useState([tripData.activitiesPerDay])

  const handleNext = () => {
    updateTripData({
      status: status as any,
      budget,
      duration,
      activitiesPerDay: activitiesPerDay[0],
    })
    router.push("/plan/choices")
  }

  const isFormValid = status && budget && duration

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <Logo size="sm" showText={false} />
            </div>
            <div className="text-sm text-gray-600">Step 1 of 5</div>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Tell us about your trip preferences</CardTitle>
                <CardDescription>Help us create the perfect itinerary for you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Status */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold">Travel Status</Label>
                  <RadioGroup value={status} onValueChange={setStatus}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="single" id="single" />
                      <Label htmlFor="single">Solo Traveler</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="couple" id="couple" />
                      <Label htmlFor="couple">Couple</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="family" id="family" />
                      <Label htmlFor="family">Family</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="friends" id="friends" />
                      <Label htmlFor="friends">Friends Group</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Budget */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold">Budget Range</Label>
                  <Select value={budget} onValueChange={setBudget}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="budget">Budget ($0 - $500)</SelectItem>
                      <SelectItem value="moderate">Moderate ($500 - $1500)</SelectItem>
                      <SelectItem value="luxury">Luxury ($1500+)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Duration */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold">Trip Duration</Label>
                  <Select value={duration} onValueChange={setDuration}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select trip duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-3">1-3 days</SelectItem>
                      <SelectItem value="4-7">4-7 days</SelectItem>
                      <SelectItem value="8-14">1-2 weeks</SelectItem>
                      <SelectItem value="15+">More than 2 weeks</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Activities per day */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold">Activities per day: {activitiesPerDay[0]}</Label>
                  <Slider
                    value={activitiesPerDay}
                    onValueChange={setActivitiesPerDay}
                    max={3}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Relaxed (1)</span>
                    <span>Moderate (2)</span>
                    <span>Packed (3)</span>
                  </div>
                </div>

                <Button onClick={handleNext} className="w-full" size="lg" disabled={!isFormValid}>
                  Next: Choose Services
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
