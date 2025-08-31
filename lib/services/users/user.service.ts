import { supabase } from "@/lib/supabase"
import type { User } from "@/lib/supabase-schema"

export async function getUserProfile(userId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase.from("users").select("*").eq("id", userId).single()
  if (error) throw error
  return data as User
}

export async function updateUserProfile(userId: string, updates: Partial<User>) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase.from("users").update(updates).eq("id", userId).select().single()
  if (error) throw error
  return data as User
}

export async function createUserProfile(userId: string, email: string, fullName?: string) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase
    .from("users")
    .insert([
      {
        id: userId,
        email,
        full_name: fullName || "",
        avatar_url: "",
        subscription_tier: null,
        subscription_status: null,
        subscription_end_date: null,
        credits: 0,
      },
    ])
    .select()
    .single()
  if (error) throw error
  return data as User
}
