import { supabase } from "@/lib/supabase"
import type { Artist } from "../../supabase-schema"

export async function getArtistProfile(artistId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase.from("artists").select("*").eq("id", artistId).single()
  if (error) throw error
  return data as Artist
}

export async function updateArtistProfile(artistId: string, updates: Partial<Artist>) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase.from("artists").update(updates).eq("id", artistId).select().single()
  if (error) throw error
  return data as Artist
}

export async function createArtistProfile(userId: string, artistData: Partial<Artist>) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase
    .from("artists")
    .insert([
      {
        id: userId,
        ...artistData,
        is_verified: false,
        average_rating: 0,
        review_count: 0,
      },
    ])
    .select()
    .single()
  if (error) throw error
  return data as Artist
}

export async function getArtistsBySpecialty(specialty: string, limit = 10) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase.from("artists").select("*").contains("specialties", [specialty]).limit(limit)
  if (error) throw error
  return data as Artist[]
}
