"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

const tattooStyles = [
  "Traditional",
  "Neo-Traditional",
  "Realism",
  "Watercolor",
  "Tribal",
  "Japanese",
  "Blackwork",
  "Minimalist",
  "Geometric",
  "New School",
]

const galleryItems = [
  {
    id: 1,
    title: "Phoenix Rising",
    description: "Symbolizing rebirth and transformation",
    style: "Watercolor",
    image: "/placeholder.svg?height=800&width=600",
  },
  {
    id: 2,
    title: "Mountain Journey",
    description: "Representing life's challenges and triumphs",
    style: "Geometric",
    image: "/placeholder.svg?height=800&width=600",
  },
  {
    id: 3,
    title: "Ocean Memories",
    description: "Capturing the flow of life's experiences",
    style: "Japanese",
    image: "/placeholder.svg?height=800&width=600",
  },
  {
    id: 4,
    title: "Family Tree",
    description: "Honoring your roots and connections",
    style: "Traditional",
    image: "/placeholder.svg?height=800&width=600",
  },
  {
    id: 5,
    title: "Cosmic Balance",
    description: "Finding harmony in chaos",
    style: "Blackwork",
    image: "/placeholder.svg?height=800&width=600",
  },
  {
    id: 6,
    title: "Inner Strength",
    description: "A reminder of personal resilience",
    style: "Neo-Traditional",
    image: "/placeholder.svg?height=800&width=600",
  },
  {
    id: 7,
    title: "Timeless Moment",
    description: "Preserving a significant life event",
    style: "Realism",
    image: "/placeholder.svg?height=800&width=600",
  },
  {
    id: 8,
    title: "Simple Truth",
    description: "Elegant representation of a core value",
    style: "Minimalist",
    image: "/placeholder.svg?height=800&width=600",
  },
]

export function GallerySection() {
  const [activeStyle, setActiveStyle] = useState("all")
  const [api, setApi] = useState<any>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  const filteredItems = activeStyle === "all" ? galleryItems : galleryItems.filter((item) => item.style === activeStyle)

  useEffect(() => {
    if (!api) return
    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  return (
    <section id="gallery" className="relative py-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 bg-muted/30"></div>
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-background to-transparent z-10"></div>
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-background to-transparent z-10"></div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/5 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl"></div>

      <div className="container relative z-20">
        <div className="mb-12 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="font-tattoo mb-4 text-5xl font-bold tracking-tight"
          >
            Tattoo Gallery
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-lg text-muted-foreground"
          >
            Discover tattoos inspired by real journeys. Each design is AI-tailored, Deeply{" "}
            <span className="text-primary">Personal</span>, and <span className="text-primary">Impossible</span> to{" "}
            <span className="text-primary">Duplicate</span>.
          </motion.p>
        </div>

        <div className="mb-8 overflow-x-auto pb-4">
          <div className="flex justify-center space-x-2">
            <Button
              variant={activeStyle === "all" ? "default" : "outline"}
              onClick={() => setActiveStyle("all")}
              className="rounded-full"
            >
              All
            </Button>
            {tattooStyles.slice(0, 5).map((style) => (
              <Button
                key={style}
                variant={activeStyle === style ? "default" : "outline"}
                onClick={() => setActiveStyle(style)}
                className="rounded-full"
              >
                {style}
              </Button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Carousel setApi={setApi} className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {filteredItems.map((item) => (
                <CarouselItem key={item.id} className="md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="relative group h-full"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden rounded-xl border shadow-xl">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        fill
                        className="object-cover transition-all duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"></div>
                      <Badge className="absolute top-4 right-4 bg-primary/80">{item.style}</Badge>
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                        <p className="text-sm text-white/80">{item.description}</p>
                      </div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute -left-12 top-1/2 -translate-y-1/2 hidden md:block">
              <CarouselPrevious className="h-12 w-12 border-2" />
            </div>
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 hidden md:block">
              <CarouselNext className="h-12 w-12 border-2" />
            </div>
          </Carousel>

          <div className="flex justify-center mt-6 items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {current} / {count}
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Button size="lg" asChild className="group">
            <Link href="/assessment">
              Create Your Own Design
              <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

