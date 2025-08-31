"use server"

import { generateTattooImage, type TattooGenerationParams, upscaleTattooImage } from "@/lib/openai"
import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function generateTattoo(formData: FormData) {
  console.log("Starting tattoo generation...")
  try {
    const supabase = createClient()

    // Get the current user
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      console.log("No user found")
      return {
        success: false,
        error: "You must be logged in to generate a tattoo design",
      }
    }

    // Get user's subscription tier
    const { data: subscriptions } = await supabase
      .from("subscriptions")
      .select("tier, active")
      .eq("user_id", user.id)
      .eq("active", true)
      .single()

    if (!subscriptions?.active) {
      return {
        success: false,
        error: "You need an active subscription to generate tattoo designs",
      }
    }

    // Extract form data
    const prompt = formData.get("prompt") as string
    const style = formData.get("style") as string
    const placement = formData.get("placement") as string
    const colorScheme = formData.get("colorScheme") as string
    const size = formData.get("size") as string

    // Validate inputs
    if (!prompt) {
      return {
        success: false,
        error: "Prompt is required",
      }
    }

    // Generate the tattoo image
    const generationParams: TattooGenerationParams = {
      prompt,
      style,
      placement,
      colorScheme,
      size: size as "small" | "medium" | "large",
    }

    console.log("Calling OpenAI with params:", generationParams)
    const result = await generateTattooImage(generationParams)
    console.log("OpenAI result:", result)

    if (!result.success) {
      return result
    }

    // For premium tiers, upscale the image
    let finalImageUrl = result.imageUrl
    if (subscriptions.tier === "premium" || subscriptions.tier === "professional") {
      const upscaleResult = await upscaleTattooImage(result.imageUrl, subscriptions.tier)
      if (upscaleResult.success) {
        finalImageUrl = upscaleResult.imageUrl
      }
    }

    // Save the generated image to the database
    const { data: tattooDesign, error } = await supabase
      .from("tattoo_designs")
      .insert({
        user_id: user.id,
        prompt: prompt,
        style: style,
        placement: placement,
        color_scheme: colorScheme,
        size: size,
        image_url: finalImageUrl,
        stencil_url: result.stencilUrl,
        prompt_used: result.prompt,
      })
      .select()
      .single()

    if (error) {
      console.error("Error saving tattoo design:", error)
      return {
        success: false,
        error: "Failed to save your design",
      }
    }

    // Revalidate the path to update the UI
    revalidatePath("/dashboard")

    return {
      success: true,
      designId: tattooDesign.id,
      imageUrl: finalImageUrl,
      stencilUrl: result.stencilUrl,
    }
  } catch (error) {
    console.error("Error in generateTattoo action:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "An unknown error occurred",
    }
  }
}

export async function saveToCommunity(formData: FormData) {
  try {
    const supabase = createClient()

    // Get the current user
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return {
        success: false,
        error: "You must be logged in to share designs",
      }
    }

    const designId = formData.get("designId") as string
    const caption = formData.get("caption") as string
    const isPublic = formData.get("isPublic") === "true"

    // Get the design details
    const { data: design } = await supabase
      .from("tattoo_designs")
      .select("*")
      .eq("id", designId)
      .eq("user_id", user.id)
      .single()

    if (!design) {
      return {
        success: false,
        error: "Design not found",
      }
    }

    // Add to community board
    const { data: communityPost, error } = await supabase
      .from("community_posts")
      .insert({
        user_id: user.id,
        design_id: designId,
        caption: caption,
        image_url: design.image_url,
        is_public: isPublic,
      })
      .select()
      .single()

    if (error) {
      console.error("Error sharing to community:", error)
      return {
        success: false,
        error: "Failed to share your design",
      }
    }

    // Revalidate the community page
    revalidatePath("/community")

    return {
      success: true,
      postId: communityPost.id,
    }
  } catch (error) {
    console.error("Error in saveToCommunity action:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "An unknown error occurred",
    }
  }
}

