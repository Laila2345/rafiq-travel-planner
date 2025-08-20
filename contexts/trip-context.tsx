"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface TripData {
  // Preferences
  status: "single" | "couple" | "family" | "friends" | ""
  budget: string
  duration: string
  activitiesPerDay: number

  // Choices
  transportation: string[]
  hotels: boolean
  restaurants: boolean
  activities: boolean

  // Matches
  selectedMatches: string[]

  // Budget
  selectedBudget: string
}

interface TripContextType {
  tripData: TripData
  updateTripData: (data: Partial<TripData>) => void
  resetTripData: () => void
}

const initialTripData: TripData = {
  status: "",
  budget: "",
  duration: "",
  activitiesPerDay: 1,
  transportation: [],
  hotels: false,
  restaurants: false,
  activities: false,
  selectedMatches: [],
  selectedBudget: "",
}

const TripContext = createContext<TripContextType | undefined>(undefined)

export function TripProvider({ children }: { children: ReactNode }) {
  const [tripData, setTripData] = useState<TripData>(initialTripData)

  const updateTripData = (data: Partial<TripData>) => {
    setTripData((prev) => ({ ...prev, ...data }))
  }

  const resetTripData = () => {
    setTripData(initialTripData)
  }

  return <TripContext.Provider value={{ tripData, updateTripData, resetTripData }}>{children}</TripContext.Provider>
}

export function useTripContext() {
  const context = useContext(TripContext)
  if (context === undefined) {
    throw new Error("useTripContext must be used within a TripProvider")
  }
  return context
}
