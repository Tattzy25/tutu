"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CheckCircle } from "lucide-react"
import confetti from "canvas-confetti"

export default function PaymentSuccessPage() {
  useEffect(() => {
    // Trigger confetti animation on page load
    const duration = 3 * 1000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min
    }

    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)

      // since particles fall down, start a bit higher than random
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      })
    }, 250)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1 bg-muted/30 py-12">
        <div className="container max-w-md">
          <Card className="border-2 border-primary/20 bg-background/80 backdrop-blur-md">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/20">
                <CheckCircle className="h-10 w-10 text-primary" />
              </div>
              <CardTitle className="font-tattoo text-2xl">Payment Successful!</CardTitle>
              <CardDescription>Your subscription has been activated</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="mb-6">
                Thank you for subscribing to Tattzy. Your account has been upgraded and you now have access to all the
                features of your plan.
              </p>
              <div className="rounded-md bg-primary/10 p-4 text-sm">
                <p className="font-medium">What's next?</p>
                <ul className="mt-2 list-inside list-disc text-left">
                  <li>Create your custom tattoo design</li>
                  <li>Explore our gallery for inspiration</li>
                  <li>Connect with tattoo artists</li>
                  <li>Download your designs in high resolution</li>
                </ul>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-2">
              <Button asChild className="w-full">
                <Link href="/assessment">Create Your Design</Link>
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href="/account">View Your Account</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}

