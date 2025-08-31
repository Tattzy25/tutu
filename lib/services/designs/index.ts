import { supabase } from "@/lib/supabase"
import type { TattooDesign } from "../../supabase-schema"

export async function createTattooDesign(designData: Partial<TattooDesign>) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase.from("tattoo_designs").insert([designData]).select().single()
  if (error) throw error
  return data as TattooDesign
}

export async function getTattooDesign(designId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase.from("tattoo_designs").select("*").eq("id", designId).single()
  if (error) throw error
  return data as TattooDesign
}

export async function getUserTattooDesigns(userId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase
    .from("tattoo_designs")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
  if (error) throw error
  return data as TattooDesign[]
}

export async function getPublicTattooDesigns(limit = 20, offset = 0) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase
    .from("tattoo_designs")
    .select("*")
    .eq("is_public", true)
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1)
  if (error) throw error
  return data as TattooDesign[]
}

export async function updateTattooDesign(designId: string, updates: Partial<TattooDesign>) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase.from("tattoo_designs").update(updates).eq("id", designId).select().single()
  if (error) throw error
  return data as TattooDesign
}
