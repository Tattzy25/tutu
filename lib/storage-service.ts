"use server"

import { supabase } from "./supabase"
import { v4 as uuidv4 } from "uuid"

export async function uploadTattooDesign(file: File, userId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")

  const fileExt = file.name.split(".").pop()
  const fileName = `${uuidv4()}.${fileExt}`
  const filePath = `${userId}/${fileName}`

  const { error } = await supabase.storage.from("tattoo-designs").upload(filePath, file)

  if (error) throw error

  const { data } = supabase.storage.from("tattoo-designs").getPublicUrl(filePath)

  return data.publicUrl
}

export async function uploadProfileImage(file: File, userId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")

  const fileExt = file.name.split(".").pop()
  const fileName = `${userId}.${fileExt}`

  const { error } = await supabase.storage.from("avatars").upload(fileName, file, { upsert: true })

  if (error) throw error

  const { data } = supabase.storage.from("avatars").getPublicUrl(fileName)

  // Update user profile with new avatar URL
  await supabase.from("users").update({ avatar_url: data.publicUrl }).eq("id", userId)

  return data.publicUrl
}

export async function uploadPortfolioImage(file: File, artistId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")

  const fileExt = file.name.split(".").pop()
  const fileName = `${uuidv4()}.${fileExt}`
  const filePath = `${artistId}/${fileName}`

  const { error } = await supabase.storage.from("portfolio").upload(filePath, file)

  if (error) throw error

  const { data } = supabase.storage.from("portfolio").getPublicUrl(filePath)

  // Add the image URL to the artist's portfolio_images array
  const { data: artist } = await supabase.from("artists").select("portfolio_images").eq("id", artistId).single()

  const portfolioImages = artist.portfolio_images || []

  await supabase
    .from("artists")
    .update({ portfolio_images: [...portfolioImages, data.publicUrl] })
    .eq("id", artistId)

  return data.publicUrl
}

export async function deleteImage(url: string, bucket: "tattoo-designs" | "avatars" | "portfolio") {
  if (!supabase) throw new Error("Supabase client not initialized")

  // Extract the path from the URL
  const path = url.split(`${bucket}/`)[1]

  if (!path) throw new Error("Invalid image URL")

  const { error } = await supabase.storage.from(bucket).remove([path])

  if (error) throw error

  return { success: true }
}

