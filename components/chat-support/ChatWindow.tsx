"use client"

import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Bot, Sparkles, User, X, Send } from "lucide-react"
import { cn } from "@/lib/utils"
import { DEPARTMENTS } from "./constants"
import type { Message } from "./types"

type Props = {
  isOpen: boolean
  onClose: () => void
  messages: Message[]
  isLoading: boolean
  department: string
  isLiveAgent: boolean
  messagesEndRef: React.RefObject<HTMLDivElement>
  input: string
  setInput: (v: string) => void
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void
  handleSend: () => void
  selectDepartment: (dept: string) => void
}

export function ChatWindow({
  isOpen,
  onClose,
  messages,
  isLoading,
  department,
  isLiveAgent,
  messagesEndRef,
  input,
  setInput,
  handleKeyDown,
  handleSend,
  selectDepartment,
}: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-20 right-4 z-50 w-full max-w-md"
        >
          <Card className="border-2 border-gold bg-black text-white shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between bg-black p-4 border-b border-gold/20">
              <CardTitle className="text-gold flex items-center gap-2">
                {isLiveAgent ? (
                  <>
                    <Badge variant="outline" className="bg-green-500 text-white border-0 px-2 py-0">
                      Live
                    </Badge>
                    Tattzy Support
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Tattzy Assistant
                  </>
                )}
              </CardTitle>
              <Button onClick={onClose} variant="ghost" size="icon" className="h-8 w-8 rounded-full text-gray-400 hover:text-white">
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="flex overflow-x-auto p-2 bg-gray-900 border-b border-gold/20">
                {DEPARTMENTS.map((dept) => (
                  <Button
                    key={dept.id}
                    variant="ghost"
                    size="sm"
                    onClick={() => selectDepartment(dept.id)}
                    className={cn(
                      "mr-2 whitespace-nowrap rounded-full px-3 py-1 text-xs",
                      department === dept.id ? "bg-gold text-black hover:bg-gold/80" : "bg-gray-800 text-gray-300 hover:bg-gray-700",
                    )}
                  >
                    {dept.name}
                  </Button>
                ))}
              </div>

              <div className="h-[350px] overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex w-max max-w-[80%] flex-col gap-2 rounded-lg px-3 py-2 text-sm",
                      message.role === "user"
                        ? "ml-auto bg-gold/10 text-white"
                        : message.role === "system"
                        ? "mx-auto bg-gray-800 text-gray-300 italic text-xs"
                        : "bg-gray-800 text-white",
                      message.isLiveAgent && "border-l-4 border-green-500",
                    )}
                  >
                    <div className="flex items-center gap-2">
                      {message.role === "user" ? (
                        <User className="h-4 w-4 text-gold" />
                      ) : message.role === "assistant" ? (
                        message.isLiveAgent ? <User className="h-4 w-4 text-green-500" /> : <Bot className="h-4 w-4 text-gold" />
                      ) : null}
                      <span className={message.isLiveAgent ? "text-green-500 font-medium" : ""}>
                        {message.role === "user" ? "You" : message.role === "assistant" ? (message.isLiveAgent ? "Live Agent" : "Tattzy Assistant") : ""}
                      </span>
                    </div>
                    <div className="whitespace-pre-wrap">{message.content}</div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex w-max max-w-[80%] flex-col gap-2 rounded-lg bg-gray-800 px-3 py-2 text-sm text-white">
                    <div className="flex items-center gap-2">
                      <Bot className="h-4 w-4 text-gold" />
                      <span>Tattzy Assistant</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 animate-bounce rounded-full bg-gold"></div>
                      <div className="h-2 w-2 animate-bounce rounded-full bg-gold" style={{ animationDelay: "0.2s" }}></div>
                      <div className="h-2 w-2 animate-bounce rounded-full bg-gold" style={{ animationDelay: "0.4s" }}></div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </CardContent>
            <CardFooter className="p-4 border-t border-gold/20">
              <div className="flex w-full items-center gap-2">
                <Input
                  placeholder="Type your message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-gray-900 border-gold/30 text-white"
                  disabled={isLoading}
                />
                <Button onClick={handleSend} size="icon" disabled={isLoading || !input.trim()} className="bg-gold text-black hover:bg-gold/80">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
