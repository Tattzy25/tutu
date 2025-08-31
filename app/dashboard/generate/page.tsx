"use client"

import type React from "react"

import { useState } from "react"
import { generateTattoo, saveToCommunity } from "@/app/actions/generate-tattoo"
import { useToast } from "@/hooks/use-toast"
import { TattooForm } from "./_components/TattooForm"
import { DesignPreview } from "./_components/DesignPreview"

export default function GeneratePage() {
  const { toast } = useToast()
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [designId, setDesignId] = useState<string | null>(null)
  const [shareCaption, setShareCaption] = useState("")
  const [isSharing, setIsSharing] = useState(false)
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [showStencil, setShowStencil] = useState(false)
  const [stencilImage, setStencilImage] = useState<string | null>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsGenerating(true)

    try {
      const formData = new FormData(event.currentTarget)
      const result = await generateTattoo(formData)

      console.log("Generation result:", result) // Add logging to see the response

      if (result.success) {
        setGeneratedImage(result.imageUrl)
        setDesignId(result.designId)
        setStencilImage(result.stencilUrl)
        toast({
          title: "Tattoo design generated!",
          description: "Your unique tattoo design is ready to view.",
        })
      } else {
        console.error("Generation failed:", result.error)
        toast({
          title: "Generation failed",
          description: result.error || "Something went wrong. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Unexpected error:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const handleRegenerate = async () => {
    if (!designId) return

    setIsRegenerating(true)
    try {
      const form = document.getElementById("tattoo-form") as HTMLFormElement
      const formData = new FormData(form)
      const result = await generateTattoo(formData)

      if (result.success) {
        setGeneratedImage(result.imageUrl)
        setDesignId(result.designId)
        setStencilImage(result.stencilUrl)
        toast({
          title: "Design regenerated!",
          description: "Your new tattoo design is ready.",
        })
      } else {
        toast({
          title: "Regeneration failed",
          description: result.error || "Something went wrong. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsRegenerating(false)
    }
  }

  const handleShare = async () => {
    if (!designId) return

    setIsSharing(true)
    try {
      const formData = new FormData()
      formData.append("designId", designId)
      formData.append("caption", shareCaption)
      formData.append("isPublic", "true")

      const result = await saveToCommunity(formData)

      if (result.success) {
        toast({
          title: "Shared to community!",
          description: "Your design is now visible on the community board.",
        })
      } else {
        toast({
          title: "Sharing failed",
          description: result.error || "Something went wrong. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSharing(false)
    }
  }

  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <TattooForm isGenerating={isGenerating} onSubmit={handleSubmit} />
        </div>

        <div>
          <DesignPreview
            generatedImage={generatedImage}
            stencilImage={stencilImage}
            showStencil={showStencil}
            setShowStencil={setShowStencil}
            isRegenerating={isRegenerating}
            onRegenerate={handleRegenerate}
            isSharing={isSharing}
            onShare={handleShare}
            shareCaption={shareCaption}
            setShareCaption={setShareCaption}
          />
        </div>
      </div>
    </div>
  )
}
