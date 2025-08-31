export type Message = {
  id: string
  content: string
  role: "user" | "assistant" | "system"
  department?: string
  isLiveAgent?: boolean
}

