import { createClient } from "@supabase/supabase-js"

// Check if the environment variables are defined
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Create a Supabase client
export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

// Check if Supabase is configured
export const isSupabaseConfigured = !!supabase

// Helper function to check if Supabase is available
export function getSupabase() {
  if (!supabase) {
    throw new Error("Supabase is not configured. Please add the required environment variables.")
  }
  return supabase
}

