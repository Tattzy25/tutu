"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useToast } from "@/components/ui/use-toast"

export default function SubscribePage({ params }: { params: { plan: string } }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  // Get plan details based on the plan ID
  const getPlanDetails = (planId: string) => {
    const plans = {
      basic: {
        name: "Basic",
        price: "$9.99",
        description: "Perfect for exploring your tattoo style",
      },
      premium: {
        name: "Premium",
        price: "$19.99",
        description: "Our most popular package for serious tattoo enthusiasts",
      },
      artist: {
        name: "Artist Connect",
        price: "$39.99",
        description: "Connect with real tattoo artists for the ultimate experience",
      },
      studio: {
        name: "Studio",
        price: "$99.99",
        description: "For tattoo studios and professional artists",
      },
    }

    return plans[planId as keyof typeof plans] || plans.basic
  }

  const plan = getPlanDetails(params.plan)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "Subscription successful!",
        description: `You are now subscribed to the ${plan.name} plan.`,
      })

      // Redirect to assessment page
      router.push("/assessment")
    } catch (error) {
      toast({
        title: "Subscription failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30 py-12">
        <div className="container max-w-md">
          <Card>
            <CardHeader>
              <CardTitle>Subscribe to {plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <div className="mb-6 grid gap-2">
                  <div className="text-2xl font-bold">
                    {plan.price}
                    <span className="text-sm font-normal text-muted-foreground"> / month</span>
                  </div>
                </div>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Enter your full name" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Enter your email" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="card">Card Number</Label>
                    <Input id="card" placeholder="1234 5678 9012 3456" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input id="expiry" placeholder="MM/YY" required />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="cvc">CVC</Label>
                      <Input id="cvc" placeholder="123" required />
                    </div>
                  </div>
                </div>
              </form>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? "Processing..." : `Subscribe for ${plan.price}/month`}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}

