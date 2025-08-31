import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Instagram, MapPin, Star } from "lucide-react"

const artists = [
  {
    id: "artist-1",
    name: "Alex Rivera",
    location: "Los Angeles, CA",
    specialties: ["Traditional", "Neo-Traditional", "Japanese"],
    bio: "With over 10 years of experience, Alex specializes in bold, colorful designs that tell a story.",
    image: "/placeholder.svg?height=300&width=300",
    instagram: "@alex_ink",
    rating: 4.9,
    reviews: 124,
  },
  {
    id: "artist-2",
    name: "Jordan Kim",
    location: "New York, NY",
    specialties: ["Minimalist", "Geometric", "Blackwork"],
    bio: "Jordan's clean, precise style has earned them a dedicated following.",
    image: "/placeholder.svg?height=300&width=300",
    instagram: "@jordan_tattoos",
    rating: 4.8,
    reviews: 98,
  },
  {
    id: "artist-3",
    name: "Morgan Chen",
    location: "Chicago, IL",
    specialties: ["Watercolor", "Realism", "Portrait"],
    bio: "Morgan brings fine art techniques to the world of tattooing.",
    image: "/placeholder.svg?height=300&width=300",
    instagram: "@morgan_art",
    rating: 4.7,
    reviews: 86,
  },
  {
    id: "artist-4",
    name: "Taylor Johnson",
    location: "Austin, TX",
    specialties: ["New School", "Illustrative", "Color Realism"],
    bio: "Taylor pushes the boundaries of tattoo art with their bold, illustrative style.",
    image: "/placeholder.svg?height=300&width=300",
    instagram: "@taylor_ink",
    rating: 4.9,
    reviews: 112,
  },
  {
    id: "artist-5",
    name: "Jamie Rodriguez",
    location: "Miami, FL",
    specialties: ["Tribal", "Blackwork", "Dotwork"],
    bio: "Jamie specializes in intricate patterns and bold black designs.",
    image: "/placeholder.svg?height=300&width=300",
    instagram: "@jamie_dots",
    rating: 4.8,
    reviews: 76,
  },
  {
    id: "artist-6",
    name: "Casey Wilson",
    location: "Portland, OR",
    specialties: ["Neo-Traditional", "Japanese", "Black & Grey"],
    bio: "Casey blends traditional techniques with modern sensibilities.",
    image: "/placeholder.svg?height=300&width=300",
    instagram: "@casey_tattoo",
    rating: 4.7,
    reviews: 92,
  },
  {
    id: "artist-7",
    name: "Riley Smith",
    location: "Denver, CO",
    specialties: ["Geometric", "Minimalist", "Fine Line"],
    bio: "Riley creates delicate, precise designs with mathematical precision.",
    image: "/placeholder.svg?height=300&width=300",
    instagram: "@riley_lines",
    rating: 4.6,
    reviews: 68,
  },
  {
    id: "artist-8",
    name: "Avery Thomas",
    location: "Seattle, WA",
    specialties: ["Watercolor", "Abstract", "Contemporary"],
    bio: "Avery's unique approach blends fine art with tattoo techniques.",
    image: "/placeholder.svg?height=300&width=300",
    instagram: "@avery_colors",
    rating: 4.8,
    reviews: 104,
  },
]

const styles = [
  "All Styles",
  "Traditional",
  "Neo-Traditional",
  "Realism",
  "Watercolor",
  "Blackwork",
  "Geometric",
  "Japanese",
  "Minimalist",
]

export default function ArtistsPage() {
  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden py-12 md:py-20">
          {/* Background elements */}
          <div className="absolute inset-0 z-0 bg-[url('/images/tattoo-bg.jpg')] bg-cover bg-center opacity-5"></div>
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-background via-background/95 to-background"></div>

          <div className="container relative z-10">
            <div className="mb-8 text-center">
              <h1 className="font-tattoo mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                  Featured Artists
                </span>
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Connect with talented tattoo artists who can bring your custom design to life. Available with our Artist
                Connect plan.
              </p>
            </div>

            <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="relative w-full max-w-md">
                <Input
                  type="search"
                  placeholder="Search artists by name, style, or location"
                  className="border-primary/20 bg-background/60 pr-10 backdrop-blur-sm"
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>

              <div className="scrollbar-hide flex w-full max-w-md overflow-x-auto pb-2">
                <Tabs defaultValue="All Styles" className="w-full">
                  <TabsList className="inline-flex h-9 items-center justify-start rounded-lg bg-muted p-1">
                    {styles.map((style) => (
                      <TabsTrigger key={style} value={style} className="h-7 rounded-md px-3 py-1 text-xs">
                        {style}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {artists.map((artist) => (
                <div
                  key={artist.id}
                  className="group relative overflow-hidden rounded-lg border border-primary/20 bg-background/60 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:shadow-md"
                >
                  <div className="flex items-center gap-3 p-3">
                    <div className="relative h-14 w-14 overflow-hidden rounded-full border border-primary/20">
                      <Image src={artist.image || "/placeholder.svg"} alt={artist.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <h3 className="truncate text-base font-medium">{artist.name}</h3>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{artist.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs">
                      <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                      <span className="font-medium">{artist.rating}</span>
                      <span className="text-muted-foreground">({artist.reviews})</span>
                    </div>
                  </div>

                  <div className="px-3 pb-3">
                    <div className="mb-2 flex flex-wrap gap-1">
                      {artist.specialties.slice(0, 2).map((specialty) => (
                        <Badge
                          key={specialty}
                          variant="outline"
                          className="border-primary/20 bg-primary/5 text-xs font-normal text-primary"
                        >
                          {specialty}
                        </Badge>
                      ))}
                      {artist.specialties.length > 2 && (
                        <Badge
                          variant="outline"
                          className="border-primary/20 bg-primary/5 text-xs font-normal text-primary"
                        >
                          +{artist.specialties.length - 2}
                        </Badge>
                      )}
                    </div>
                    <p className="line-clamp-2 text-xs text-muted-foreground">{artist.bio}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Instagram className="h-3 w-3" />
                        <span>{artist.instagram}</span>
                      </div>
                      <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" asChild>
                        <Link href={`/artists/${artist.id}`}>View Profile</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <div className="mx-auto max-w-2xl rounded-xl border-2 border-primary/20 bg-background/60 p-8 backdrop-blur-sm">
                <h2 className="font-tattoo mb-4 text-2xl font-bold">Want to Connect with Artists?</h2>
                <p className="mb-6 text-muted-foreground">
                  Upgrade to our Artist Connect plan to get personalized designs and connect directly with talented
                  tattoo artists in your area.
                </p>
                <Button size="lg" asChild className="font-medium">
                  <Link href="/pricing">Upgrade to Artist Connect</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

