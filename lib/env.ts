// This file documents the environment variables used in the application

export const ENV = {
  // Supabase
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,

  // PayPal
  NEXT_PUBLIC_PAYPAL_CLIENT_ID: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID,

  // Image Generation API (placeholder for future integration)
  NEXT_PUBLIC_IMAGE_API_KEY: process.env.NEXT_PUBLIC_IMAGE_API_KEY,

  // Email Service (MailerLite)
  MAILERLITE_API_KEY: process.env.MAILERLITE_API_KEY,

  // App URL for callbacks
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
}

// Helper function to check if required environment variables are set
export function checkRequiredEnvVars() {
  const missingVars = []

  // Check Supabase variables
  if (!ENV.NEXT_PUBLIC_SUPABASE_URL) missingVars.push("NEXT_PUBLIC_SUPABASE_URL")
  if (!ENV.NEXT_PUBLIC_SUPABASE_ANON_KEY) missingVars.push("NEXT_PUBLIC_SUPABASE_ANON_KEY")

  // Check PayPal variables
  if (!ENV.NEXT_PUBLIC_PAYPAL_CLIENT_ID) missingVars.push("NEXT_PUBLIC_PAYPAL_CLIENT_ID")

  // Check MailerLite variables
  if (!ENV.MAILERLITE_API_KEY) missingVars.push("MAILERLITE_API_KEY")

  return {
    isValid: missingVars.length === 0,
    missingVars,
  }
}

