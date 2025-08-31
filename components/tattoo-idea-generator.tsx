"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sparkles, Loader2 } from "lucide-react"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export function TattooIdeaGenerator() {
  const [isLoading, setIsLoading] = useState(false)
  const [idea, setIdea] = useState("")
  const [formData, setFormData] = useState({
    theme: "",
    style: "traditional",
    personalStory: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleStyleChange = (value: string) => {
    setFormData((prev) => ({ ...prev, style: value }))
  }

  const generateIdea = async () => {
    setIsLoading(true)
    setIdea("")

    try {
      const prompt = `Generate a detailed tattoo idea based on the following information:
      
Theme or concept: ${formData.theme || "Open to creative suggestions"}
Preferred style: ${formData.style}
Personal story or meaning: ${formData.personalStory || "No specific personal story provided"}

Please provide a detailed description of a tattoo design that includes:
1. A title for the design concept
2. Visual elements and composition
3. Symbolic meaning and significance
4. Suggested placement on the body
5. Color palette recommendations
6. Size considerations
7. How the design connects to the theme/story provided

Make the description vivid and detailed enough that a tattoo artist could understand the concept.`

      const { text } = await generateText({
        model: openai("gpt-4o"),
        prompt,
        temperature: 0.7,
        maxTokens: 1000,
      })

      setIdea(text)
    } catch (error) {
      console.error("Error generating tattoo idea:", error)
      setIdea("Sorry, we encountered an error generating your tattoo idea. Please try again later.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <Card className="border-gold/20 bg-black/60 text-white shadow-gold/10">
        <CardHeader>
          <CardTitle className="text-gold">Tell us about your tattoo idea</CardTitle>
          <CardDescription className="text-gray-400">
            Fill in as much or as little as you want. Our AI will help with the rest.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="theme" className="text-gray-300">
              Theme or concept (optional)
            </Label>
            <Input
              id="theme"
              name="theme"
              placeholder="e.g., nature, family, rebirth, journey"
              value={formData.theme}
              onChange={handleChange}
              className="border-gold/30 bg-black/50 text-white"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="style" className="text-gray-300">
              Preferred style
            </Label>
            <Select value={formData.style} onValueChange={handleStyleChange}>
              <SelectTrigger className="border-gold/30 bg-black/50 text-white">
                <SelectValue placeholder="Select a style" />
              </SelectTrigger>
              <SelectContent className="border-gold/30 bg-black/90 text-white">
                <SelectItem value="traditional">Traditional/Old School</SelectItem>
                <SelectItem value="neotraditional">Neo-Traditional</SelectItem>
                <SelectItem value="realism">Realism</SelectItem>
                <SelectItem value="watercolor">Watercolor</SelectItem>
                <SelectItem value="geometric">Geometric</SelectItem>
                <SelectItem value="tribal">Tribal</SelectItem>
                <SelectItem value="japanese">Japanese (Irezumi)</SelectItem>
                <SelectItem value="blackwork">Blackwork</SelectItem>
                <SelectItem value="minimalist">Minimalist</SelectItem>
                <SelectItem value="illustrative">Illustrative</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="personalStory" className="text-gray-300">
              Personal story or meaning (optional)
            </Label>
            <Textarea
              id="personalStory"
              name="personalStory"
              placeholder="Tell us about any personal significance or story you'd like reflected in your tattoo..."
              value={formData.personalStory}
              onChange={handleChange}
              className="min-h-[100px] border-gold/30 bg-black/50 text-white"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={generateIdea} disabled={isLoading} className="w-full bg-gold text-black hover:bg-gold/80">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating Idea...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" /> Generate Tattoo Idea
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {idea && (
        <Card className="border-gold/20 bg-black/60 text-white shadow-gold/10">
          <CardHeader>
            <CardTitle className="text-gold">Your Custom Tattoo Idea</CardTitle>
            <CardDescription className="text-gray-400">
              Here's a unique tattoo concept based on your input
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none">
              <div className="whitespace-pre-wrap">{idea}</div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" className="border-gold/30 text-gold hover:bg-gold/10" onClick={() => setIdea("")}>
              Clear
            </Button>
            <Button
              className="bg-gold text-black hover:bg-gold/80"
              onClick={() => (window.location.href = "/assessment")}
            >
              Create This Design
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  )
}

