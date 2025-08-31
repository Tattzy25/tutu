import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"
import Link from "next/link"

const tattooStyles = [
  "All",
  "Traditional",
  "Neo-Traditional",
  "Realism",
  "Watercolor",
  "Tribal",
  "Japanese",
  "Blackwork",
  "Minimalist",
  "Geometric",
]

const galleryItems = [
  {
    id: 1,
    title: "Phoenix Rising",
    description: "Symbolizing rebirth and transformation",
    style: "Watercolor",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    id: 2,
    title: "Mountain Journey",
    description: "Representing life's challenges and triumphs",
    style: "Geometric",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    id: 3,
    title: "Ocean Memories",
    description: "Capturing the flow of life's experiences",
    style: "Japanese",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    id: 4,
    title: "Family Tree",
    description: "Honoring your roots and connections",
    style: "Traditional",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    id: 5,
    title: "Cosmic Balance",
    description: "Finding harmony in chaos",
    style: "Blackwork",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    id: 6,
    title: "Inner Strength",
    description: "A reminder of personal resilience",
    style: "Neo-Traditional",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    id: 7,
    title: "Timeless Moment",
    description: "Preserving a significant life event",
    style: "Realism",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    id: 8,
    title: "Simple Truth",
    description: "Elegant representation of a core value",
    style: "Minimalist",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    id: 9,
    title: "Sacred Geometry",
    description: "Universal patterns and cosmic connections",
    style: "Geometric",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    id: 10,
    title: "Ancestral Wisdom",
    description: "Honoring cultural heritage and traditions",
    style: "Tribal",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    id: 11,
    title: "Koi Journey",
    description: "Perseverance and determination",
    style: "Japanese",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    id: 12,
    title: "Delicate Balance",
    description: "The fragile harmony of life",
    style: "Watercolor",
    image: "/placeholder.svg?height=400&width=300",
  },
]

export default function GalleryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-muted/30 py-12 md:py-20">
          <div className="container">
            <div className="mb-8 text-center">
              <h1 className="font-tattoo mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                Tattoo Gallery
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Browse our collection of AI-generated tattoo designs inspired by real life stories. Each design is
                unique and tells a personal journey.
              </p>
            </div>

            <div className="mb-8 overflow-x-auto pb-4">
              <Tabs defaultValue="All" className="w-full">
                <div className="flex justify-center">
                  <TabsList className="inline-flex h-auto p-1">
                    {tattooStyles.map((style) => (
                      <TabsTrigger key={style} value={style} className="rounded-md px-3 py-2 text-sm">
                        {style}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>
              </Tabs>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {galleryItems.map((item) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-lg bg-background shadow-md transition-all hover:shadow-lg"
                >
                  <div className="aspect-[3/4] relative">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-medium">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.style} Style</p>
                    <p className="mt-1 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="mb-4 text-muted-foreground">Ready to create your own custom tattoo design?</p>
              <Button size="lg" asChild>
                <Link href="/assessment">Start Your Journey</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

