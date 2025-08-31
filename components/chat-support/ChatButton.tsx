"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

type Props = {
  onClick: () => void
}

export function ChatButton({ onClick }: Props) {
  return (
    <Button
      onClick={onClick}
      className={cn(
        "fixed bottom-4 right-4 rounded-full p-4 shadow-lg",
        "bg-black border-2 border-gold text-gold hover:bg-black/80",
      )}
      aria-label="Open chat support"
    >
      <MessageCircle className="h-6 w-6" />
      <Badge className="absolute -top-2 -right-2 bg-gold text-black text-xs font-bold px-2" variant="outline">
        24/7
      </Badge>
    </Button>
  )
}

