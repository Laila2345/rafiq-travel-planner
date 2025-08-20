"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, DollarSign, Check } from "lucide-react"
import { useTripContext } from "@/contexts/trip-context"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"

export default function BudgetPage() {
  const router = useRouter()
  const { tripData, updateTripData } = useTripContext()

  const [selectedBudget, setSelectedBudget] = useState(tripData.selectedBudget)

  const budgetOptions = [
    {
      id: "minimum",
      name: "Minimum Budget",
      price: "$300 - $600",
      description: "Essential experiences with budget-friendly options",
      features: [
        "Budget accommodations",
        "Public transportation",
        "Local dining spots",
        "Free attractions",
        "Basic itinerary",
      ],
      popular: false,
    },
    {
      id: "standard",
      name: "Standard Budget",
      price: "$600 - $1,200",
      description: "Balanced mix of comfort and value",
      features: [
        "Mid-range hotels",
        "Mix of transport options",
        "Restaurant recommendations",
        "Popular attractions",
        "Detailed itinerary",
      ],
      popular: true,
    },
    {
      id: "premium",
      name: "Premium Budget",
      price: "$1,200 - $2,500",
      description: "Luxury experiences and premium services",
      features: [
        "Luxury accommodations",
        "Private transportation",
        "Fine dining experiences",
        "Exclusive attractions",
        "Personalized concierge",
      ],
      popular: false,
    },
  ]

  const handleNext = async () => {
    updateTripData({ selectedBudget })
    router.push("/plan/results")
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/plan/matches">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="text-sm text-gray-600">Step 4 of 5</div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Budget Plan</h1>
              <p className="text-lg text-gray-600">Select the budget that best fits your travel preferences</p>
            </div>

            <RadioGroup value={selectedBudget} onValueChange={setSelectedBudget}>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {budgetOptions.map((option) => (
                  <Card
                    key={option.id}
                    className={`cursor-pointer transition-all hover:shadow-lg relative ${
                      selectedBudget === option.id ? "ring-2 ring-blue-500" : ""
                    }`}
                    onClick={() => setSelectedBudget(option.id)}
                  >
                    {option.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-blue-600 text-white">Most Popular</Badge>
                      </div>
                    )}

                    <CardHeader className="text-center pb-4">
                      <div className="flex items-center justify-center space-x-2 mb-2">
                        <RadioGroupItem value={option.id} id={option.id} />
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <DollarSign className="w-4 h-4 text-green-600" />
                        </div>
                      </div>
                      <CardTitle className="text-xl">{option.name}</CardTitle>
                      <div className="text-2xl font-bold text-blue-600">{option.price}</div>
                      <CardDescription className="text-base">{option.description}</CardDescription>
                    </CardHeader>

                    <CardContent>
                      <ul className="space-y-3">
                        {option.features.map((feature, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </RadioGroup>

            <div className="text-center">
              <Button onClick={handleNext} size="lg" disabled={!selectedBudget} className="px-8">
                Generate My Trip Plan
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              {!selectedBudget && <p className="text-sm text-gray-500 mt-2">Please select a budget plan to continue</p>}
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
