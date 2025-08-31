"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useToast } from "@/components/ui/use-toast"
import { createPayPalOrder, PAYMENT_PLANS, type PaymentMethod } from "@/lib/payment-service"
import { CreditCard, Check } from "lucide-react"

export default function CheckoutPage({ params }: { params: { plan: string; cycle: string } }) {
  const [isLoading, setIsLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("paypal")
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvc: "",
    name: "",
  })
  const router = useRouter()
  const { toast } = useToast()

  // Get the plan details
  const planId = `${params.plan}-${params.cycle}`
  const plan = PAYMENT_PLANS[planId]

  // If plan doesn't exist, redirect to pricing
  useEffect(() => {
    if (!plan) {
      router.push("/pricing")
    }
  }, [plan, router])

  if (!plan) {
    return null
  }

  const handleCardPayment = async () => {
    setIsLoading(true)

    // In a real app, you would validate the card details here

    // Simulate a payment process
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast({
      title: "Payment successful!",
      description: `You are now subscribed to the ${plan.name} plan.`,
    })

    // Redirect to success page
    router.push("/checkout/success")

    setIsLoading(false)
  }

  const handlePayPalCreateOrder = async () => {
    try {
      const result = await createPayPalOrder(planId)

      if (!result.success) {
        toast({
          title: "Error",
          description: result.error || "Failed to create order",
          variant: "destructive",
        })
        return
      }

      // In a real implementation, we would return the order ID to PayPal
      // For our mock, we'll redirect directly
      if (result.redirectUrl) {
        router.push(result.redirectUrl)
      }
    } catch (error) {
      console.error("Error creating PayPal order:", error)
      toast({
        title: "Error",
        description: "Failed to create order. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1 bg-muted/30 py-12">
        <div className="container max-w-4xl">
          <div className="mb-8">
            <h1 className="font-tattoo mb-2 text-3xl font-bold tracking-tight md:text-4xl">Checkout</h1>
            <p className="text-lg text-muted-foreground">Complete your subscription to the {plan.name} plan</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Order Summary */}
            <div className="md:col-span-1">
              <Card className="sticky top-20 border-2 border-primary/20 bg-background/80 backdrop-blur-md">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>{plan.name} Plan</span>
                    <span>${plan.price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Billing</span>
                    <span>{plan.interval === "month" ? "Monthly" : "Yearly"}</span>
                  </div>
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span>${plan.price.toFixed(2)}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {plan.interval === "month" ? "Billed monthly" : `Save 50% compared to monthly billing`}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-2">
                  <div className="flex items-center rounded-md bg-primary/10 p-2 text-sm">
                    <Check className="mr-2 h-4 w-4 text-primary" />
                    <span>Cancel anytime</span>
                  </div>
                  <div className="flex items-center rounded-md bg-primary/10 p-2 text-sm">
                    <Check className="mr-2 h-4 w-4 text-primary" />
                    <span>14-day money-back guarantee</span>
                  </div>
                </CardFooter>
              </Card>
            </div>

            {/* Payment Methods */}
            <div className="md:col-span-2">
              <Card className="border-2 border-primary/20 bg-background/80 backdrop-blur-md">
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                  <CardDescription>Choose how you want to pay</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="paypal" onValueChange={(value) => setPaymentMethod(value as PaymentMethod)}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="paypal">PayPal</TabsTrigger>
                      <TabsTrigger value="card">Credit Card</TabsTrigger>
                    </TabsList>

                    <TabsContent value="paypal" className="mt-6">
                      <div className="mb-6 flex justify-center">
                        <Image
                          src="/placeholder.svg?height=60&width=200"
                          alt="PayPal"
                          width={200}
                          height={60}
                          className="rounded-md bg-white p-2"
                        />
                      </div>

                      <div className="space-y-4">
                        <p className="text-center text-sm text-muted-foreground">
                          You will be redirected to PayPal to complete your payment securely.
                        </p>

                        <Button onClick={handlePayPalCreateOrder} className="w-full" disabled={isLoading}>
                          {isLoading ? "Processing..." : "Continue to PayPal"}
                        </Button>

                        <div className="text-center text-xs text-muted-foreground">
                          By clicking the button above, you agree to our{" "}
                          <a href="/terms" className="underline">
                            Terms of Service
                          </a>{" "}
                          and{" "}
                          <a href="/privacy" className="underline">
                            Privacy Policy
                          </a>
                          .
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="card" className="mt-6">
                      <div className="mb-6 flex items-center justify-center gap-2">
                        <Image
                          src="/placeholder.svg?height=30&width=40"
                          alt="Visa"
                          width={40}
                          height={30}
                          className="rounded-md bg-white p-1"
                        />
                        <Image
                          src="/placeholder.svg?height=30&width=40"
                          alt="Mastercard"
                          width={40}
                          height={30}
                          className="rounded-md bg-white p-1"
                        />
                        <Image
                          src="/placeholder.svg?height=30&width=40"
                          alt="American Express"
                          width={40}
                          height={30}
                          className="rounded-md bg-white p-1"
                        />
                        <Image
                          src="/placeholder.svg?height=30&width=40"
                          alt="Discover"
                          width={40}
                          height={30}
                          className="rounded-md bg-white p-1"
                        />
                      </div>

                      <form className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Cardholder Name</Label>
                          <Input
                            id="name"
                            placeholder="John Doe"
                            value={cardDetails.name}
                            onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="number">Card Number</Label>
                          <div className="relative">
                            <Input
                              id="number"
                              placeholder="1234 5678 9012 3456"
                              value={cardDetails.number}
                              onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                              required
                            />
                            <CreditCard className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="expiry">Expiry Date</Label>
                            <Input
                              id="expiry"
                              placeholder="MM/YY"
                              value={cardDetails.expiry}
                              onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvc">CVC</Label>
                            <Input
                              id="cvc"
                              placeholder="123"
                              value={cardDetails.cvc}
                              onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value })}
                              required
                            />
                          </div>
                        </div>

                        <Button type="button" onClick={handleCardPayment} className="w-full" disabled={isLoading}>
                          {isLoading ? "Processing..." : `Pay $${plan.price.toFixed(2)}`}
                        </Button>

                        <div className="text-center text-xs text-muted-foreground">
                          By clicking the button above, you agree to our{" "}
                          <a href="/terms" className="underline">
                            Terms of Service
                          </a>{" "}
                          and{" "}
                          <a href="/privacy" className="underline">
                            Privacy Policy
                          </a>
                          .
                        </div>
                      </form>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

