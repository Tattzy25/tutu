"use server"

import { cookies } from "next/headers"

// Types for our payment system
export type PaymentPlan = {
  id: string
  name: string
  price: number
  interval: "month" | "year"
  description: string
}

export type PaymentMethod = "paypal" | "card" | "applepay" | "googlepay"

export type PaymentResult = {
  success: boolean
  orderId?: string
  error?: string
  redirectUrl?: string
}

// Mock plans - in a real app, these would be stored in a database
export const PAYMENT_PLANS: Record<string, PaymentPlan> = {
  "basic-monthly": {
    id: "basic-monthly",
    name: "Basic",
    price: 9.99,
    interval: "month",
    description: "Perfect for exploring your tattoo style",
  },
  "basic-yearly": {
    id: "basic-yearly",
    name: "Basic",
    price: 59.99,
    interval: "year",
    description: "Perfect for exploring your tattoo style",
  },
  "premium-monthly": {
    id: "premium-monthly",
    name: "Premium",
    price: 19.99,
    interval: "month",
    description: "Our most popular package for serious tattoo enthusiasts",
  },
  "premium-yearly": {
    id: "premium-yearly",
    name: "Premium",
    price: 119.99,
    interval: "year",
    description: "Our most popular package for serious tattoo enthusiasts",
  },
  "artist-monthly": {
    id: "artist-monthly",
    name: "Artist Connect",
    price: 39.99,
    interval: "month",
    description: "Connect with real tattoo artists for the ultimate experience",
  },
  "artist-yearly": {
    id: "artist-yearly",
    name: "Artist Connect",
    price: 239.99,
    interval: "year",
    description: "Connect with real tattoo artists for the ultimate experience",
  },
  "studio-monthly": {
    id: "studio-monthly",
    name: "Studio",
    price: 99.99,
    interval: "month",
    description: "For tattoo studios and professional artists",
  },
  "studio-yearly": {
    id: "studio-yearly",
    name: "Studio",
    price: 599.99,
    interval: "year",
    description: "For tattoo studios and professional artists",
  },
}

// In a real app, this would interact with PayPal's API
export async function createPayPalOrder(planId: string): Promise<PaymentResult> {
  try {
    // This would be a real API call to PayPal in production
    // For now, we'll simulate a successful order creation

    // Store the selected plan in a cookie for the return journey
    cookies().set("selected_plan", planId, {
      path: "/",
      maxAge: 3600, // 1 hour
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    })

    // In a real implementation, this would be the PayPal-generated order ID
    const mockOrderId = `ORDER-${Math.random().toString(36).substring(2, 15)}`

    // In a real implementation, this would be the PayPal approval URL
    const redirectUrl = `/payment/paypal-return?orderId=${mockOrderId}`

    return {
      success: true,
      orderId: mockOrderId,
      redirectUrl,
    }
  } catch (error) {
    console.error("Error creating PayPal order:", error)
    return {
      success: false,
      error: "Failed to create PayPal order. Please try again.",
    }
  }
}

// In a real app, this would verify the payment with PayPal
export async function capturePayPalOrder(orderId: string): Promise<PaymentResult> {
  try {
    // This would be a real API call to PayPal in production
    // For now, we'll simulate a successful payment capture

    // Get the selected plan from the cookie
    const selectedPlanId = cookies().get("selected_plan")?.value

    if (!selectedPlanId) {
      return {
        success: false,
        error: "No plan selected. Please try again.",
      }
    }

    // Clear the cookie
    cookies().delete("selected_plan")

    // In a real app, you would store the subscription in your database
    // and associate it with the user's account

    return {
      success: true,
      orderId,
    }
  } catch (error) {
    console.error("Error capturing PayPal order:", error)
    return {
      success: false,
      error: "Failed to complete payment. Please try again.",
    }
  }
}

// Process a credit card payment
export async function processCardPayment(
  planId: string,
  cardDetails: {
    number: string
    expiry: string
    cvc: string
    name: string
  },
): Promise<PaymentResult> {
  try {
    // In a real app, this would integrate with a payment processor
    // For now, we'll simulate a successful payment

    // Validate card (basic validation for demo)
    if (cardDetails.number.length < 15 || !cardDetails.expiry || !cardDetails.cvc) {
      return {
        success: false,
        error: "Invalid card details",
      }
    }

    // Mock successful payment
    const mockOrderId = `CARD-${Math.random().toString(36).substring(2, 15)}`

    return {
      success: true,
      orderId: mockOrderId,
    }
  } catch (error) {
    console.error("Error processing card payment:", error)
    return {
      success: false,
      error: "Failed to process payment. Please try again.",
    }
  }
}

