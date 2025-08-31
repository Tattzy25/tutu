import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(req: Request) {
  try {
    const { theme, style, personalDetails } = await req.json()

    const prompt = `Generate a detailed and creative tattoo design idea based on the following:
    
Theme or Concept: ${theme || "Open to suggestions"}
Preferred Style: ${style || "No specific style"}
Personal Details: ${personalDetails || "No specific details provided"}

Your response should include:
1. A descriptive title for the tattoo concept
2. A detailed description of the design elements
3. Symbolic meaning behind the design
4. Suggested placement on the body
5. Color scheme recommendations
6. Size considerations

Make the description vivid and detailed enough that a tattoo artist could understand the concept.`

    const { text } = await generateText({
      model: openai("gpt-4o"),
      prompt: prompt,
      temperature: 0.8,
      maxTokens: 800,
    })

    return Response.json({ idea: text })
  } catch (error) {
    console.error("Error generating tattoo idea:", error)
    return Response.json({ error: "Failed to generate tattoo idea" }, { status: 500 })
  }
}

