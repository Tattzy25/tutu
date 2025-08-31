"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Loader2 } from "lucide-react"
import { capturePayPalOrder } from "@/lib/payment-service"
import { useToast } from "@/components/ui/use-toast"

export default function PayPalReturnPage() {
  const [isProcessing, setIsProcessing] = useState(true)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()

  const orderId = searchParams.get("orderId")

  useEffect(() => {
    async function processPayment() {
      if (!orderId) {
        setError("Invalid order ID")
        setIsProcessing(false)
        return
      }

      try {
        const result = await capturePayPalOrder(orderId)

        if (result.success) {
          setIsSuccess(true)

          // Redirect to success page after a short delay
          setTimeout(() => {
            router.push("/checkout/success")
          }, 2000)
        } else {
          setError(result.error || "Payment failed")
        }
      } catch (err) {
        console.error("Error processing payment:", err)
        setError("An unexpected error occurred")
      } finally {
        setIsProcessing(false)
      }
    }

    processPayment()
  }, [orderId, router, toast])

  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1 bg-muted/30 py-12">
        <div className="container max-w-md">
          <Card className="border-2 border-primary/20 bg-background/80 backdrop-blur-md">
            <CardHeader className="text-center">
              <CardTitle className="font-tattoo text-2xl">
                {isProcessing ? "Processing Payment" : isSuccess ? "Payment Successful!" : "Payment Failed"}
              </CardTitle>
              <CardDescription>
                {isProcessing
                  ? "Please wait while we confirm your payment..."
                  : isSuccess
                    ? "Your subscription has been activated"
                    : "There was a problem with your payment"}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center">
              {isProcessing ? (
                <div className="py-8">
                  <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                  <p className="mt-4">This will only take a moment...</p>
                </div>
              ) : isSuccess ? (
                <p className="py-4">
                  Thank you for subscribing to Tattzy. You will be redirected to your account shortly.
                </p>
              ) : (
                <div className="py-4">
                  <p className="mb-2 text-destructive">{error}</p>
                  <p>Please try again or contact customer support if the problem persists.</p>
                </div>
              )}
            </CardContent>
            {!isProcessing && !isSuccess && (
              <CardFooter>
                <Button className="w-full" onClick={() => router.push("/pricing")}>
                  Return to Pricing
                </Button>
              </CardFooter>
            )}
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}

