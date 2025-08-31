"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Loader2 } from "lucide-react"
import { bodyPlacements, colorSchemes, tattooStyles } from "../constants"
import type React from "react"

type Props = {
  isGenerating: boolean
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
}

export function TattooForm({ isGenerating, onSubmit }: Props) {
  return (
    <Card className="border-gold/20 bg-black/90 text-white shadow-gold/20 shadow-lg">
      <CardHeader>
        <CardTitle className="text-gold text-3xl font-tattoo">Design Your Tattoo</CardTitle>
        <CardDescription className="text-gray-400">
          Answer a few questions to generate your custom tattoo design
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="tattoo-form" onSubmit={onSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="prompt" className="text-gold">
              What's your tattoo idea?
            </Label>
            <Textarea
              id="prompt"
              name="prompt"
              placeholder="Describe your tattoo idea in detail..."
              className="bg-gray-900 border-gold/30 focus:border-gold text-white"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="style" className="text-gold">
              Tattoo Style
            </Label>
            <Select name="style" defaultValue="traditional">
              <SelectTrigger className="bg-gray-900 border-gold/30 focus:border-gold text-white">
                <SelectValue placeholder="Select style" />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-gold/30 text-white">
                {tattooStyles.map((style) => (
                  <SelectItem key={style.value} value={style.value}>
                    {style.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="placement" className="text-gold">
              Body Placement
            </Label>
            <Select name="placement" defaultValue="forearm">
              <SelectTrigger className="bg-gray-900 border-gold/30 focus:border-gold text-white">
                <SelectValue placeholder="Select placement" />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-gold/30 text-white">
                {bodyPlacements.map((placement) => (
                  <SelectItem key={placement.value} value={placement.value}>
                    {placement.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="colorScheme" className="text-gold">
              Color Scheme
            </Label>
            <Select name="colorScheme" defaultValue="black-and-gray">
              <SelectTrigger className="bg-gray-900 border-gold/30 focus:border-gold text-white">
                <SelectValue placeholder="Select colors" />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-gold/30 text-white">
                {colorSchemes.map((color) => (
                  <SelectItem key={color.value} value={color.value}>
                    {color.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="size" className="text-gold">
              Size
            </Label>
            <Select name="size" defaultValue="medium">
              <SelectTrigger className="bg-gray-900 border-gold/30 focus:border-gold text-white">
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-gold/30 text-white">
                <SelectItem value="small">Small</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="large">Large</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full bg-gold hover:bg-gold/80 text-black font-bold"
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate My Tattoo"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

