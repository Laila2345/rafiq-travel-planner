"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Logo } from "@/components/ui/logo"
import { MapPin, Calendar, Users, LogOut } from "lucide-react"
import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/contexts/auth-context"

function LogoutButton() {
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
    window.location.href = "/"
  }

  return (
    <Button variant="outline" onClick={handleLogout} className="flex items-center space-x-2 bg-transparent">
      <LogOut className="w-4 h-4" />
      <span>Logout</span>
    </Button>
  )
}

export default function HomePage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Logo href="/" size="md" />
            <LogoutButton />
          </div>
          
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Morocco Football Tournament Planner</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Plan your perfect trip to attend the football tournament in Morocco with AI-powered recommendations
            </p>
          </div>

          {/* Main Actions */}
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Plan My Trip Card */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <MapPin className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">Plan My Trip</CardTitle>
                <CardDescription>
                  Start planning your tournament experience with match selections and travel recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/plan/preferences">
                  <Button className="w-full" size="lg">
                    Start Planning
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* My Plans Card */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Calendar className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-2xl">My Plans</CardTitle>
                <CardDescription>View and manage your saved trip plans and itineraries</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent" size="lg">
                  View Plans
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Features Section */}
          <div className="mt-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Smart Trip Planner?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Personalized</h3>
                <p className="text-gray-600">
                  Tailored recommendations based on your preferences, budget, and travel style
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
                <p className="text-gray-600">Advanced AI algorithms to create the perfect itinerary for your trip</p>
              </div>
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Flexible</h3>
                <p className="text-gray-600">Easy to modify and adjust your plans with simple prompts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
