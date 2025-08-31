"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import { Camera, Upload } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function PlacementPage() {
  const { toast } = useToast()
  const [selectedDesign, setSelectedDesign] = useState<string | null>(null)
  const [selectedBodyPart, setSelectedBodyPart] = useState<string>("forearm")

  const handleUploadClick = () => {
    toast({
      title: "Coming Soon",
      description: "AR placement visualization will be available in a future update!",
    })
  }

  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-tattoo text-gold mb-2">Placement Visualization</h1>
          <p className="text-gray-400">See how your tattoo design would look on different body parts</p>
          <div className="mt-4 inline-block bg-gold/20 text-gold px-4 py-2 rounded-full text-sm">
            AR Visualization Coming Soon!
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-gold/20 bg-black/90 text-white shadow-gold/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-gold text-2xl">Select Design & Placement</CardTitle>
              <CardDescription className="text-gray-400">
                Choose a design and body part to visualize placement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="design" className="text-gold">
                  Select Design
                </Label>
                <Select value={selectedDesign || ""} onValueChange={setSelectedDesign}>
                  <SelectTrigger className="bg-gray-900 border-gold/30 focus:border-gold text-white">
                    <SelectValue placeholder="Choose a design" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-gold/30 text-white">
                    <SelectItem value="design1">Traditional Rose</SelectItem>
                    <SelectItem value="design2">Japanese Dragon</SelectItem>
                    <SelectItem value="design3">Geometric Wolf</SelectItem>
                    <SelectItem value="upload">Upload Custom Design</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bodyPart" className="text-gold">
                  Body Placement
                </Label>
                <Select value={selectedBodyPart} onValueChange={setSelectedBodyPart}>
                  <SelectTrigger className="bg-gray-900 border-gold/30 focus:border-gold text-white">
                    <SelectValue placeholder="Select body part" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-gold/30 text-white">
                    <SelectItem value="forearm">Forearm</SelectItem>
                    <SelectItem value="upperarm">Upper Arm</SelectItem>
                    <SelectItem value="back">Back</SelectItem>
                    <SelectItem value="chest">Chest</SelectItem>
                    <SelectItem value="leg">Leg</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-4">
                <Button onClick={handleUploadClick} className="w-full bg-gold hover:bg-gold/80 text-black font-bold">
                  <Camera className="mr-2 h-4 w-4" />
                  Try AR Visualization (Coming Soon)
                </Button>

                <div className="text-center mt-4">
                  <p className="text-sm text-gray-400">
                    For the most accurate visualization, upload a photo of your body part
                  </p>
                  <Button
                    variant="outline"
                    onClick={handleUploadClick}
                    className="mt-2 border-gold/30 text-gold hover:bg-gold/10"
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Photo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gold/20 bg-black/90 text-white shadow-gold/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-gold text-2xl">Visualization Preview</CardTitle>
              <CardDescription className="text-gray-400">See how your tattoo would look</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-[3/4] bg-gray-800 rounded-md overflow-hidden">
                {selectedBodyPart && (
                  <Image
                    src={`/placeholder.svg?height=600&width=450&text=${selectedBodyPart}`}
                    alt={`${selectedBodyPart} visualization`}
                    fill
                    className="object-cover"
                  />
                )}

                <div className="absolute inset-0 flex items-center justify-center">
                  {!selectedDesign ? (
                    <p className="text-gray-400">Select a design to visualize</p>
                  ) : (
                    <div className="bg-black/50 p-4 rounded-lg">
                      <p className="text-gold">AR Visualization Coming Soon!</p>
                      <p className="text-sm text-gray-300 mt-2">
                        Our advanced AR feature will let you see designs on your actual body
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-400">
                  Premium and Studio subscribers get access to our advanced placement visualization tools
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 bg-gray-900/50 rounded-lg p-6 border border-gold/20">
          <h2 className="text-2xl font-tattoo text-gold mb-4">About Placement Visualization</h2>
          <p className="text-gray-300 mb-4">
            Choosing the right placement for your tattoo is just as important as the design itself. Our visualization
            tools help you:
          </p>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start">
              <span className="text-gold mr-2">•</span>
              <span>See how your design looks on different body parts</span>
            </li>
            <li className="flex items-start">
              <span className="text-gold mr-2">•</span>
              <span>Experiment with size and orientation</span>
            </li>
            <li className="flex items-start">
              <span className="text-gold mr-2">•</span>
              <span>Share visualization with artists for feedback</span>
            </li>
            <li className="flex items-start">
              <span className="text-gold mr-2">•</span>
              <span>Coming soon: AR visualization using your camera</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

