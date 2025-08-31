"use client"

import { useEffect, useRef, useState } from "react"
import { LIVE_AGENT_KEYWORDS } from "./constants"
import { generateTattooIdea, getDepartmentResponses } from "./utils"
import type { Message } from "./types"

export function useChatSupport() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [department, setDepartment] = useState<string>("general")
  const [isLiveAgent, setIsLiveAgent] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Initial welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          content:
            "Hi there! How can I help you today? I can assist with general questions, billing issues, technical support, or even help you brainstorm tattoo ideas!",
          role: "assistant",
        },
      ])
    }
  }, [messages])

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const isRequestingLiveAgent = LIVE_AGENT_KEYWORDS.some((keyword) => input.toLowerCase().includes(keyword))

    const userMessageId = Date.now().toString()

    const userMessage: Message = {
      id: userMessageId,
      content: input,
      role: "user",
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    if (isRequestingLiveAgent) {
      setTimeout(() => {
        setIsLiveAgent(true)
        setMessages((prev) => [
          ...prev,
          { id: "live-agent-system", content: "Connecting you to a live agent...", role: "system" },
          {
            id: "live-agent",
            content:
              "Hi, I'm Alex, a live support agent. I can see you've been chatting with our AI assistant. How can I help you today?",
            role: "assistant",
            isLiveAgent: true,
          },
        ])
        setIsLoading(false)
      }, 1500)
      return
    }

    // Idea generation path
    if (
      department === "ideas" ||
      input.toLowerCase().includes("tattoo idea") ||
      input.toLowerCase().includes("design idea")
    ) {
      setTimeout(() => {
        const ideaResponse = generateTattooIdea(input)
        setMessages((prev) => [
          ...prev,
          { id: Date.now().toString(), content: ideaResponse, role: "assistant", department: "ideas" },
        ])
        setIsLoading(false)
      }, 2000)
      return
    }

    try {
      setTimeout(() => {
        const deptResponses = getDepartmentResponses(department)
        const randomResponse = deptResponses[Math.floor(Math.random() * deptResponses.length)]

        setMessages((prev) => [
          ...prev,
          { id: Date.now().toString(), content: randomResponse, role: "assistant", department },
        ])
        setIsLoading(false)
      }, 1000)
    } catch (error) {
      console.error("Error sending message:", error)
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          content: "Sorry, there was an error processing your request. Please try again.",
          role: "system",
        },
      ])
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const selectDepartment = (dept: string) => {
    setDepartment(dept)
    const deptName =
      dept === "general" ? "General Help" : dept === "billing" ? "Billing Support" : dept === "support" ? "Technical Support" : "Tattoo Ideas"
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        content: `You've been connected to our ${deptName} department. How can we assist you today?`,
        role: "system",
        department: dept,
      },
    ])
  }

  return {
    // state
    isOpen,
    setIsOpen,
    messages,
    input,
    setInput,
    isLoading,
    department,
    isLiveAgent,
    messagesEndRef,
    // actions
    handleSend,
    handleKeyDown,
    selectDepartment,
  }
}

