import { streamText } from "ai"
import { openai } from "@ai-sdk/openai"

// Allow streaming responses up to 30 seconds
export const maxDuration = 30

export async function POST(req: Request) {
  const { messages, department = "general" } = await req.json()

  // Department-specific system prompts
  const departmentPrompts = {
    general: `You are Tattzy's AI assistant. You help users with general questions about our tattoo design platform. Remember to mention that we have 24/7 live support available if the user needs to speak with a human agent.`,

    billing: `You are Tattzy's billing specialist. You help users with questions about our subscription plans, pricing, and payment issues.
    
Key information:
- Basic Plan: $9.99/month or $59.99/year (50% savings)
- Premium Plan: $19.99/month or $119.99/year (50% savings)
- Studio Plan: $99.99/month or $599.99/year (50% savings)
- All plans can be canceled anytime
- We offer a 7-day money-back guarantee
- We accept credit cards and PayPal
- Subscription changes take effect at the next billing cycle

If the user has a complex billing issue, offer to connect them with our 24/7 live support team.`,

    support: `You are Tattzy's technical support specialist. You help users with platform issues, account problems, and how to use features.
    
Key information:
- Users can generate tattoo designs based on personal stories
- Designs can be downloaded, shared, and revised
- Premium users get higher resolution designs and more revisions
- Studio users get unlimited designs and artist connections
- Common issues include image generation errors and download problems
- For account-specific issues, suggest connecting with our 24/7 live support team

Remember to mention that we have 24/7 live support available for complex technical issues.`,

    ideas: `You are Tattzy's creative tattoo consultant. You help users generate unique and meaningful tattoo ideas.
    
When generating ideas:
1. Ask about personal stories, symbols, and meanings important to them
2. Suggest specific design elements, styles, and placements
3. Explain the symbolic meaning behind your suggestions
4. Consider both aesthetic appeal and personal significance
5. Be detailed enough that a tattoo artist could understand the concept
6. Consider how the design will age over time
7. Suggest color schemes that complement the design

If the user wants more personalized assistance, offer to connect them with our 24/7 live support team who can provide more tailored guidance.`,
  }

  // Create system message for the chatbot based on department
  const systemMessage = {
    role: "system",
    content: departmentPrompts[department as keyof typeof departmentPrompts] || departmentPrompts.general,
  }

  // Add system message to the beginning of the messages array
  const apiMessages = [systemMessage, ...messages]

  const result = streamText({
    model: openai("gpt-4o"),
    messages: apiMessages,
  })

  return result.toDataStreamResponse()
}

