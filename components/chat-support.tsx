"use client"

import { ChatButton } from "./chat-support/ChatButton"
import { ChatWindow } from "./chat-support/ChatWindow"
import { useChatSupport } from "./chat-support/use-chat-support"

export function ChatSupport() {
  const {
    isOpen,
    setIsOpen,
    messages,
    input,
    setInput,
    isLoading,
    department,
    isLiveAgent,
    messagesEndRef,
    handleSend,
    handleKeyDown,
    selectDepartment,
  } = useChatSupport()

  return (
    <>
      <ChatButton onClick={() => setIsOpen(true)} />
      <ChatWindow
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        messages={messages}
        isLoading={isLoading}
        department={department}
        isLiveAgent={isLiveAgent}
        messagesEndRef={messagesEndRef}
        input={input}
        setInput={setInput}
        handleKeyDown={handleKeyDown}
        handleSend={handleSend}
        selectDepartment={selectDepartment}
      />
    </>
  )
}
