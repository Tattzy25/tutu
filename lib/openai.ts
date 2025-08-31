import OpenAI from "openai"

// Initialize the OpenAI client with the API key from environment variables
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface TattooGenerationParams {
  prompt: string
  style?: string
  placement?: string
  colorScheme?: string
  size?: "small" | "medium" | "large"
  userImages?: string[] // Base64 encoded images
}

export async function generateTattooImage(params: TattooGenerationParams) {
  console.log("Starting OpenAI image generation with params:", params)
  try {
    const { prompt, style, placement, colorScheme, size } = params

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      console.error("OPENAI_API_KEY is not configured")
      return {
        success: false,
        error: "OpenAI API key is not configured. Please check your environment variables.",
      }
    }

    // Build a powerful, authoritative prompt with fewer but more impactful words
    let enhancedPrompt = `MASTER TATTOO DESIGN: ${prompt}`

    // Add style with specific tattoo terminology
    if (style) {
      const styleMap: Record<string, string> = {
        traditional: "bold American Traditional with thick black outlines and limited color palette",
        "neo-traditional": "Neo-Traditional with refined linework and expanded color palette",
        japanese: "Irezumi with flowing composition and traditional Japanese motifs",
        blackwork: "Blackwork with strong contrast and intricate dotwork",
        realism: "Photorealistic with dimensional shading and meticulous detail",
        watercolor: "Watercolor with fluid color blends and minimal outlines",
        tribal: "Tribal with bold black patterns and symbolic elements",
        "new-school": "New School with exaggerated proportions and vibrant colors",
        minimalist: "Minimalist with clean essential lines and negative space",
        geometric: "Geometric with precise shapes and symmetrical patterns",
      }

      enhancedPrompt += ` | STYLE: ${styleMap[style] || style}`
    }

    // Add placement considerations
    if (placement) {
      enhancedPrompt += ` | PLACEMENT: Optimized for ${placement} anatomy`
    }

    // Add color information with tattoo-specific terminology
    if (colorScheme) {
      const colorMap: Record<string, string> = {
        "black-and-gray": "rich black and gray wash gradients",
        "full-color": "saturated color palette with strong black outlines",
        "black-and-red": "powerful black and red contrast",
        "blue-tones": "varied blue tones with black accents",
        "earth-tones": "natural earth tones that age well",
        pastel: "soft pastel tones with light outlines",
        neon: "vibrant neon colors with black barriers",
        monochromatic: "single-color value study with depth",
      }

      enhancedPrompt += ` | COLOR: ${colorMap[colorScheme] || colorScheme}`
    }

    // Add size-specific details
    if (size) {
      const sizeMap: Record<string, string> = {
        small: "compact design with essential details only",
        medium: "balanced detail and negative space",
        large: "expansive design with intricate details and background elements",
      }

      enhancedPrompt += ` | SIZE: ${sizeMap[size as "small" | "medium" | "large"] || size}`
    }

    // Add authoritative closing instructions
    enhancedPrompt += ` | EXECUTE: Create a professional tattoo design with perfect line weight, balanced composition, and appropriate detail for tattooing. This is a FINAL TATTOO DESIGN ready for a professional tattoo artist.`

    // For testing or when API fails, return placeholder images
    const usePlaceholder = !process.env.OPENAI_API_KEY || process.env.NODE_ENV === "development"

    if (usePlaceholder) {
      console.log("Using placeholder images instead of calling OpenAI API")
      return {
        success: true,
        imageUrl: "https://placehold.co/1024x1024/gold/black?text=Tattoo+Design",
        stencilUrl: "https://placehold.co/1024x1024/white/black?text=Tattoo+Stencil",
        prompt: enhancedPrompt,
      }
    }

    // Generate the main tattoo design
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: enhancedPrompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
      response_format: "url",
    })

    // Generate the stencil version
    const stencilPrompt = `Create a clean black outline stencil version of this tattoo design: ${prompt}. STENCIL ONLY: Pure black lines on white background, no shading or color, only the essential outline that a tattoo artist would use as a stencil for transfer to skin. Clean, precise linework with proper line weights.`

    const stencilResponse = await openai.images.generate({
      model: "dall-e-3",
      prompt: stencilPrompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
      response_format: "url",
    })

    return {
      success: true,
      imageUrl: response.data[0].url,
      stencilUrl: stencilResponse.data[0].url,
      prompt: enhancedPrompt,
    }
  } catch (error) {
    console.error("Error generating tattoo image:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    }
  }
}

// Function to upscale an image (for premium tiers)
export async function upscaleTattooImage(imageUrl: string, tier: string) {
  try {
    // Different quality settings based on subscription tier
    const quality = tier === "premium" ? "hd" : "standard"
    const size = tier === "premium" ? "1792x1024" : "1024x1024"

    // For upscaling, we'll use DALL-E to regenerate with the same prompt but higher quality
    // In a real implementation, you might want to use a dedicated upscaling service
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: `Upscale and enhance this tattoo design with more detail and higher resolution. Make it suitable for a professional tattoo artist to use as a reference.`,
      n: 1,
      size: size as "1024x1024" | "1792x1024",
      quality: quality as "standard" | "hd",
      response_format: "url",
    })

    return {
      success: true,
      imageUrl: response.data[0].url,
    }
  } catch (error) {
    console.error("Error upscaling tattoo image:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    }
  }
}

