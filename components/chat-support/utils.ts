export function generateTattooIdea(userInput: string) {
  const ideas = [
    "Based on your interest, I'd suggest a **Phoenix Rising** design. This powerful symbol represents rebirth and overcoming challenges. It would work beautifully as a half-sleeve with vibrant reds and oranges, transitioning to ash at the bottom. The phoenix could be designed in a neo-traditional style with bold outlines and rich colors.",

    "How about a **Cosmic Journey** tattoo? This could feature a detailed compass with celestial elements (stars, moon phases, planets) integrated into the design. It symbolizes guidance through life's journey and would work well on your forearm or upper back. A blackwork style with dotwork for the cosmic elements would give it depth and dimension.",

    "I think a **Family Tree** concept would be meaningful. Imagine an ancient oak with roots that form a Celtic knot at the base, symbolizing eternal connection. Each branch could subtly incorporate initials or symbols representing family members. This works beautifully in a watercolor style with a strong black outline for longevity.",

    "Consider a **Mountain Passage** design that represents your personal journey. A winding path through mountains with small symbolic elements along the trail marking significant life events. This would work well in a minimalist style with fine lines and selective use of color for emphasis on key elements.",

    "A **Geometric Animal Guardian** could be powerful - perhaps a wolf, bear, or owl rendered in geometric patterns. This combines strength and wisdom with modern design elements. It would look striking in blackwork with precise linework and could be placed on your shoulder, chest, or upper arm.",
  ]

  return ideas[Math.floor(Math.random() * ideas.length)]
}

export function getDepartmentResponses(department: string): string[] {
  const responses: Record<string, string[]> = {
    general: [
      "Thanks for reaching out! Our tattoo design platform helps you create custom tattoos based on your personal stories and preferences. Is there something specific you'd like to know?",
      "Our platform offers different subscription tiers with various features. The basic plan starts at $9.99/month. Would you like more details about our pricing?",
      "We have 24/7 live support available if you need to speak with a human agent at any time. Just let me know!",
    ],
    billing: [
      "Our subscription plans include: Basic ($9.99/mo), Premium ($19.99/mo), and Studio ($99.99/mo). All plans can be canceled anytime and include a 7-day money-back guarantee.",
      "If you're having trouble with your payment, I can help troubleshoot or connect you with our 24/7 live billing support team for more assistance.",
      "Yes, we accept credit cards and PayPal for all subscription plans. Would you like me to explain the different features included in each tier?",
    ],
    support: [
      "I'm sorry you're experiencing technical difficulties. Could you provide more details about the issue you're facing so I can better assist you?",
      "Have you tried clearing your browser cache and cookies? This often resolves many common issues with our platform.",
      "If you're still experiencing problems, our 24/7 live support team can help troubleshoot your specific issue in real-time.",
    ],
  }
  return responses[department] || responses.general
}

