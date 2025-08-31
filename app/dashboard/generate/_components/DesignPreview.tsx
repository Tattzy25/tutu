"use client"

import { useId } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Loader2, RefreshCw, Share2 } from "lucide-react"

type Props = {
  generatedImage: string | null
  stencilImage: string | null
  showStencil: boolean
  setShowStencil: (v: boolean) => void
  isRegenerating: boolean
  onRegenerate: () => void
  isSharing: boolean
  onShare: () => void
  shareCaption: string
  setShareCaption: (v: string) => void
}

export function DesignPreview({
  generatedImage,
  stencilImage,
  showStencil,
  setShowStencil,
  isRegenerating,
  onRegenerate,
  isSharing,
  onShare,
  shareCaption,
  setShareCaption,
}: Props) {
  const captionId = useId()

  return (
    <Card className="border-gold/20 bg-black/90 text-white shadow-gold/20 shadow-lg h-full">
      <CardHeader>
        <CardTitle className="text-gold text-3xl font-tattoo">Your Design</CardTitle>
        <CardDescription className="text-gray-400">Your custom tattoo design will appear here</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center">
        {generatedImage ? (
          <div className="space-y-4 w-full">
            <div className="relative w-full aspect-square rounded-md overflow-hidden border-2 border-gold/30">
              <Image src={generatedImage || "/placeholder.svg"} alt="Generated tattoo design" fill className="object-cover" />
            </div>

            <div className="flex border-b border-gold/30">
              <button
                className={`py-2 px-4 font-medium ${showStencil ? "text-gray-400" : "text-gold border-b-2 border-gold"}`}
                onClick={() => setShowStencil(false)}
              >
                Design
              </button>
              <button
                className={`py-2 px-4 font-medium ${showStencil ? "text-gold border-b-2 border-gold" : "text-gray-400"}`}
                onClick={() => setShowStencil(true)}
              >
                Stencil
              </button>
            </div>

            {showStencil && stencilImage && (
              <div className="relative w-full aspect-square rounded-md overflow-hidden border-2 border-gold/30">
                <Image src={stencilImage || "/placeholder.svg"} alt="Tattoo stencil outline" fill className="object-cover" />
              </div>
            )}

            <div className="flex space-x-4">
              <Button
                onClick={onRegenerate}
                variant="outline"
                className="flex-1 border-gold/30 text-gold hover:bg-gold/10"
                disabled={isRegenerating}
              >
                {isRegenerating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Regenerate
                  </>
                )}
              </Button>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="flex-1 border-gold/30 text-gold hover:bg-gold/10">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-900 border-gold/30 text-white">
                  <DialogHeader>
                    <DialogTitle className="text-gold">Share to Community</DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Share your design with the Tattzy community
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor={captionId} className="text-gold">
                        Caption
                      </Label>
                      <Textarea
                        id={captionId}
                        placeholder="Add a caption to your design..."
                        className="bg-gray-800 border-gold/30 focus:border-gold text-white"
                        value={shareCaption}
                        onChange={(e) => setShareCaption(e.target.value)}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      onClick={onShare}
                      className="bg-gold hover:bg-gold/80 text-black font-bold"
                      disabled={isSharing}
                    >
                      {isSharing ? <Loader2 className="h-4 w-4 animate-spin" /> : "Share to Community"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-full aspect-square bg-gray-800 rounded-md flex items-center justify-center mb-4">
              <p className="text-gray-500 italic">Your design will appear here</p>
            </div>
            <p className="text-gray-400">
              Fill out the form and click "Generate My Tattoo" to create your custom design
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

