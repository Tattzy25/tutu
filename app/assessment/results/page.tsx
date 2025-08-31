"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Download, RefreshCw, Share2 } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

// Mock data for demonstration
const designResults = {
  title: "Phoenix Rising",
  description:
    "This design represents your journey of transformation and rebirth. The phoenix symbolizes how you've overcome significant challenges and emerged stronger. The flowing elements reflect your adaptable nature, while the geometric patterns represent the structure and philosophy that guides your life.",
  designs: [
    {
      id: "design-1",
      image: "/placeholder.svg?height=600&width=400",
      style: "Watercolor",
      colors: "Full Color",
    },
    {
      id: "design-2",
      image: "/placeholder.svg?height=600&width=400",
      style: "Geometric",
      colors: "Black & Gray",
    },
    {
      id: "design-3",
      image: "/placeholder.svg?height=600&width=400",
      style: "Neo-Traditional",
      colors: "Black & Red",
    },
  ],
  placement: {
    image: "/placeholder.svg?height=600&width=400",
    location: "Forearm",
  },
}

export default function ResultsPage() {
  const [activeDesign, setActiveDesign] = useState(0)
  const [isRegenerating, setIsRegenerating] = useState(false)
  const { toast } = useToast()

  const handleRegenerate = async () => {
    setIsRegenerating(true)
    toast({
      title: "Regenerating design...",
      description: "Creating a new variation based on your preferences.",
    })

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000))

    setIsRegenerating(false)
    toast({
      title: "New design ready!",
      description: "We've created a fresh design based on your story.",
    })
  }

  const handleDownload = () => {
    toast({
      title: "Download started",
      description: "Your design is being prepared for download.",
    })
  }

  const handleShare = () => {
    toast({
      title: "Share your design",
      description: "Sharing options will be available in the full version.",
    })
  }

  const handleConnectArtist = () => {
    toast({
      title: "Premium Feature",
      description: "Artist connection is available in our Premium and Artist Connect plans.",
    })
  }

  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1 bg-muted/30 py-12">
        <div className="container">
          <div className="mb-8 text-center">
            <h1 className="font-tattoo mb-2 text-3xl font-bold tracking-tight md:text-4xl">
              Your Custom Tattoo Design
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Based on your personal journey, we've created these unique designs that tell your story through art.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <Card className="overflow-hidden">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={designResults.designs[activeDesign].image || "/placeholder.svg"}
                    alt={designResults.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardFooter className="flex justify-between p-4">
                  <div>
                    <p className="text-sm font-medium">Style: {designResults.designs[activeDesign].style}</p>
                    <p className="text-sm text-muted-foreground">
                      Colors: {designResults.designs[activeDesign].colors}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleShare}>
                      <Share2 className="mr-2 h-4 w-4" />
                      Share
                    </Button>
                    <Button size="sm" onClick={handleDownload}>
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </CardFooter>
              </Card>

              <div className="mt-4 flex gap-4">
                {designResults.designs.map((design, index) => (
                  <Card
                    key={design.id}
                    className={`cursor-pointer overflow-hidden ${
                      index === activeDesign ? "ring-2 ring-primary" : "opacity-70"
                    }`}
                    onClick={() => setActiveDesign(index)}
                  >
                    <div className="relative aspect-[3/4] h-24">
                      <Image
                        src={design.image || "/placeholder.svg"}
                        alt={`Design variation ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>{designResults.title}</CardTitle>
                  <CardDescription>Your Personal Tattoo Story</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>{designResults.description}</p>
                </CardContent>
              </Card>

              <Tabs defaultValue="placement">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="placement">Placement Preview</TabsTrigger>
                  <TabsTrigger value="artist">Connect with Artists</TabsTrigger>
                </TabsList>
                <TabsContent value="placement">
                  <Card>
                    <CardHeader>
                      <CardTitle>Placement: {designResults.placement.location}</CardTitle>
                      <CardDescription>See how your tattoo would look on your chosen placement</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="relative aspect-video w-full overflow-hidden rounded-md">
                        <Image
                          src={designResults.placement.image || "/placeholder.svg"}
                          alt={`Tattoo placement on ${designResults.placement.location}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="artist">
                  <Card>
                    <CardHeader>
                      <CardTitle>Find a Tattoo Artist</CardTitle>
                      <CardDescription>
                        Connect with professional artists who can bring your design to life
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4">
                        Our network includes talented artists who specialize in your chosen style. Upgrade to our
                        Premium or Artist Connect plan to get matched with artists in your area.
                      </p>
                      <Button onClick={handleConnectArtist}>Connect with Artists</Button>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              <div className="flex gap-4">
                <Button variant="outline" className="flex-1" onClick={handleRegenerate} disabled={isRegenerating}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  {isRegenerating ? "Regenerating..." : "Regenerate Design"}
                </Button>
                <Button className="flex-1" asChild>
                  <Link href="/assessment">Start Over</Link>
                </Button>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Upgrade for More Options</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Unlock higher resolution designs, more variations, and connect with professional tattoo artists.
                  </p>
                  <Button className="w-full" asChild>
                    <Link href="/#pricing">View Pricing Plans</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

