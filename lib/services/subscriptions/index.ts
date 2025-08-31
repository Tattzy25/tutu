import { supabase } from "../../supabase"
import type { Subscription } from "../../supabase-schema"

export async function createSubscription(subscriptionData: Partial<Subscription>) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase.from("subscriptions").insert([subscriptionData]).select().single()
  if (error) throw error
  await supabase
    .from("users")
    .update({
      subscription_tier: subscriptionData.plan_id?.split("-")[0],
      subscription_status: "active",
      subscription_end_date: subscriptionData.current_period_end,
    })
    .eq("id", subscriptionData.user_id)
  return data as Subscription
}

export async function getUserSubscription(userId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .eq("status", "active")
    .maybeSingle()
  if (error) throw error
  return data as Subscription | null
}

export async function cancelSubscription(subscriptionId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase
    .from("subscriptions")
    .update({
      status: "canceled",
      cancel_at_period_end: true,
    })
    .eq("id", subscriptionId)
    .select()
    .single()
  if (error) throw error
  await supabase
    .from("users")
    .update({
      subscription_status: "canceled",
    })
    .eq("id", data.user_id)
  return data as Subscription
}
