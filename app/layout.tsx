import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { TripProvider } from "@/contexts/trip-context"
import { AuthProvider } from "@/contexts/auth-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Rafiq - AI-Powered Travel Planning Platform",
  description: "Plan your perfect trip with AI-powered recommendations",
  generator: 'v0.dev',
  icons: {
    icon: '/logo.svg',
    shortcut: '/logo.svg',
    apple: '/logo.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <TripProvider>{children}</TripProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
