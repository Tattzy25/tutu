import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(req: Request) {
  try {
    const { query } = await req.json()

    const routingPrompt = `
You are an AI routing agent for Tattzy, a tattoo design platform. Analyze the following user query and determine which department it should be routed to.

User query: "${query}"

Choose exactly ONE of the following departments:
1. "billing" - For questions about pricing, subscriptions, payment issues, refunds, or which plan to choose
2. "support" - For technical issues, account problems, or how to use platform features
3. "ideas" - For requests to generate tattoo ideas, design suggestions, or creative advice
4. "general" - For general information or queries that don't fit the above categories

Respond with ONLY the department name in lowercase, no other text.`

    const { text } = await generateText({
      model: openai("gpt-4o"),
      prompt: routingPrompt,
      temperature: 0,
      maxTokens: 10,
    })

    const department = text.trim().toLowerCase()

    if (department === "billing" || department === "support" || department === "ideas" || department === "general") {
      return Response.json({ department })
    } else {
      return Response.json({ department: "general" })
    }
  } catch (error) {
    console.error("Error in routing query:", error)
    return Response.json({ department: "general", error: "Failed to route query" }, { status: 500 })
  }
}

