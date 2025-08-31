"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import {
  CalendarIcon,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageSquare,
  Phone,
  Share2,
  Star,
  ThumbsUp,
  PhoneIcon as WhatsApp,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"

// Mock data for the artist
const artistData = {
  id: "artist-2",
  name: "Jordan Kim",
  location: "New York, NY",
  specialties: ["Minimalist", "Geometric", "Blackwork", "Fine Line"],
  bio: "Jordan's clean, precise style has earned them a dedicated following. They focus on creating meaningful designs that complement the body's natural contours. With 7+ years of experience, Jordan has developed a signature style that blends geometric precision with personal storytelling.",
  image: "/placeholder.svg?height=300&width=300",
  coverImage: "/placeholder.svg?height=600&width=1200",
  instagram: "@jordan_tattoos",
  whatsapp: "+1234567890",
  email: "jordan@tattzy.com",
  phone: "(555) 123-4567",
  studio: "Geometric Ink Studio",
  studioAddress: "123 Art Street, SoHo, New York, NY",
  rating: 4.8,
  reviews: 98,
  experience: "7+ years",
  pricing: "Starting at $150/hour",
  availability: "Booking 2-3 weeks out",
  portfolio: [
    {
      id: "work-1",
      title: "Geometric Mountain Range",
      description: "Minimalist line work depicting a mountain landscape",
      image: "/placeholder.svg?height=600&width=400",
      style: "Geometric",
    },
    {
      id: "work-2",
      title: "Constellation Map",
      description: "Custom star map with fine line work",
      image: "/placeholder.svg?height=600&width=400",
      style: "Fine Line",
    },
    {
      id: "work-3",
      title: "Abstract Patterns",
      description: "Intricate blackwork with geometric patterns",
      image: "/placeholder.svg?height=600&width=400",
      style: "Blackwork",
    },
    {
      id: "work-4",
      title: "Minimalist Portrait",
      description: "Single-line portrait with subtle shading",
      image: "/placeholder.svg?height=600&width=400",
      style: "Minimalist",
    },
    {
      id: "work-5",
      title: "Sacred Geometry",
      description: "Mandala-inspired geometric design",
      image: "/placeholder.svg?height=600&width=400",
      style: "Geometric",
    },
    {
      id: "work-6",
      title: "Botanical Line Art",
      description: "Delicate plant illustrations with fine line work",
      image: "/placeholder.svg?height=600&width=400",
      style: "Fine Line",
    },
  ],
  reviews: [
    {
      id: "review-1",
      name: "Alex M.",
      date: "2 months ago",
      rating: 5,
      comment:
        "Jordan created an amazing geometric design for me. The attention to detail was incredible, and they made sure the placement was perfect for my arm.",
      image: "/placeholder.svg?height=50&width=50",
    },
    {
      id: "review-2",
      name: "Sam T.",
      date: "3 months ago",
      rating: 5,
      comment:
        "I was nervous about getting my first tattoo, but Jordan made the experience so comfortable. They took my vague idea and turned it into something better than I could have imagined.",
      image: "/placeholder.svg?height=50&width=50",
    },
    {
      id: "review-3",
      name: "Jamie L.",
      date: "4 months ago",
      rating: 4,
      comment:
        "Great experience overall. The design process was collaborative, and Jordan was patient with my revisions. The only reason for 4 stars is that the appointment ran a bit late.",
      image: "/placeholder.svg?height=50&width=50",
    },
  ],
  faqs: [
    {
      question: "What is your tattoo style?",
      answer:
        "I specialize in minimalist, geometric, and blackwork designs with a focus on clean lines and precise details. My work often incorporates sacred geometry, fine line work, and abstract patterns.",
    },
    {
      question: "How far in advance should I book?",
      answer:
        "Currently, I'm booking 2-3 weeks out. For larger or more complex pieces, I recommend booking at least a month in advance to ensure we have enough time for the design process.",
    },
    {
      question: "Do you do cover-ups?",
      answer:
        "Yes, I do cover-ups, but they require a consultation to assess the existing tattoo. My geometric and blackwork styles work well for many cover-up situations.",
    },
    {
      question: "What are your rates?",
      answer:
        "My rates start at $150 per hour, with a minimum session of 2 hours. For larger projects, I offer day rates. A deposit is required to secure your appointment.",
    },
  ],
}

export default function ArtistProfilePage({ params }: { params: { id: string } }) {
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [messageType, setMessageType] = useState<"inquiry" | "appointment">("inquiry")
  const { toast } = useToast()

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Message sent!",
      description:
        messageType === "appointment"
          ? "Your appointment request has been sent to Jordan. They'll contact you soon to confirm."
          : "Your message has been sent to Jordan. They'll get back to you soon.",
    })
  }

  const handleShare = () => {
    // In a real app, this would use the Web Share API or copy to clipboard
    toast({
      title: "Profile shared!",
      description: "A link to Jordan's profile has been copied to your clipboard.",
    })
  }

  const handleExternalContact = (method: string) => {
    toast({
      title: `Opening ${method}`,
      description: `You'll be redirected to contact Jordan via ${method}.`,
    })
  }

  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1">
        {/* Hero section with cover image */}
        <div className="relative h-48 w-full overflow-hidden md:h-64 lg:h-80">
          <Image
            src={artistData.coverImage || "/placeholder.svg"}
            alt={`${artistData.name}'s studio`}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
        </div>

        <div className="container relative z-10 -mt-16">
          {/* Artist profile header */}
          <div className="mb-8 rounded-xl border border-primary/20 bg-background/80 p-6 backdrop-blur-md">
            <div className="flex flex-col items-center gap-6 md:flex-row">
              <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-background md:h-40 md:w-40">
                <Image
                  src={artistData.image || "/placeholder.svg"}
                  alt={artistData.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 text-center md:text-left">
                <h1 className="font-tattoo text-3xl font-bold">{artistData.name}</h1>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm">{artistData.location}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    <span className="text-sm font-medium">{artistData.rating}</span>
                    <span className="text-sm text-muted-foreground">({artistData.reviews} reviews)</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-sm">{artistData.experience}</span>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap justify-center gap-2 md:justify-start">
                  {artistData.specialties.map((specialty) => (
                    <Badge key={specialty} variant="outline" className="border-primary/20 bg-primary/5 text-primary">
                      {specialty}
                    </Badge>
                  ))}
                </div>

                <p className="mt-4 text-muted-foreground">{artistData.bio}</p>
              </div>

              <div className="flex flex-col gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Contact Artist
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Contact {artistData.name}</DialogTitle>
                      <DialogDescription>
                        Send a message or request an appointment with {artistData.name}.
                      </DialogDescription>
                    </DialogHeader>

                    <Tabs defaultValue="message" className="mt-4">
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="message" onClick={() => setMessageType("inquiry")}>
                          Send Message
                        </TabsTrigger>
                        <TabsTrigger value="appointment" onClick={() => setMessageType("appointment")}>
                          Request Appointment
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="message">
                        <form onSubmit={handleContactSubmit} className="mt-4 space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Your Name</Label>
                            <Input id="name" placeholder="Enter your name" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Your Email</Label>
                            <Input id="email" type="email" placeholder="Enter your email" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="message">Message</Label>
                            <Textarea
                              id="message"
                              placeholder="Describe what you're looking for..."
                              className="min-h-[100px]"
                              required
                            />
                          </div>
                          <DialogFooter>
                            <Button type="submit">Send Message</Button>
                          </DialogFooter>
                        </form>
                      </TabsContent>

                      <TabsContent value="appointment">
                        <form onSubmit={handleContactSubmit} className="mt-4 space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="name-apt">Your Name</Label>
                            <Input id="name-apt" placeholder="Enter your name" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email-apt">Your Email</Label>
                            <Input id="email-apt" type="email" placeholder="Enter your email" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone-apt">Your Phone</Label>
                            <Input id="phone-apt" placeholder="Enter your phone number" required />
                          </div>
                          <div className="space-y-2">
                            <Label>Preferred Date</Label>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button variant="outline" className="w-full justify-start text-left font-normal">
                                  <CalendarIcon className="mr-2 h-4 w-4" />
                                  {date ? format(date, "PPP") : "Select a date"}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0">
                                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                              </PopoverContent>
                            </Popover>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="description">Tattoo Description</Label>
                            <Textarea
                              id="description"
                              placeholder="Describe the tattoo you're interested in..."
                              className="min-h-[100px]"
                              required
                            />
                          </div>
                          <DialogFooter>
                            <Button type="submit">Request Appointment</Button>
                          </DialogFooter>
                        </form>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="flex-1"
                    onClick={() => handleExternalContact("WhatsApp")}
                    asChild
                  >
                    <a
                      href={`https://wa.me/${artistData.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsApp className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="flex-1"
                    onClick={() => handleExternalContact("Instagram")}
                    asChild
                  >
                    <a
                      href={`https://instagram.com/${artistData.instagram.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="flex-1"
                    onClick={() => handleExternalContact("Phone")}
                    asChild
                  >
                    <a href={`tel:${artistData.phone.replace(/\D/g, "")}`}>
                      <Phone className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" className="flex-1" onClick={handleShare}>
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="grid gap-8 md:grid-cols-3">
            {/* Left column - Portfolio */}
            <div className="md:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio</CardTitle>
                  <CardDescription>Browse {artistData.name}'s recent work and tattoo designs</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {artistData.portfolio.map((item) => (
                      <div key={item.id} className="group relative overflow-hidden rounded-md">
                        <div className="aspect-[3/4] relative">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <div className="absolute bottom-0 p-3 text-white">
                            <h3 className="text-sm font-medium">{item.title}</h3>
                            <p className="text-xs text-white/80">{item.style}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full" asChild>
                    <a
                      href={`https://instagram.com/${artistData.instagram.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Instagram className="mr-2 h-4 w-4" />
                      View More on Instagram
                    </a>
                  </Button>
                </CardFooter>
              </Card>

              {/* Reviews section */}
              <Card className="mt-8">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Client Reviews</CardTitle>
                    <div className="flex items-center">
                      <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                      <span className="ml-1 font-bold">{artistData.rating}</span>
                      <span className="ml-1 text-muted-foreground">({artistData.reviews} reviews)</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {artistData.reviews.map((review) => (
                      <div key={review.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="relative h-8 w-8 overflow-hidden rounded-full">
                              <Image
                                src={review.image || "/placeholder.svg"}
                                alt={review.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <div className="font-medium">{review.name}</div>
                              <div className="text-xs text-muted-foreground">{review.date}</div>
                            </div>
                          </div>
                          <div className="flex">
                            {Array(5)
                              .fill(0)
                              .map((_, i) => (
                                <Star
                                  key={i}
                                  className={cn(
                                    "h-4 w-4",
                                    i < review.rating ? "fill-yellow-500 text-yellow-500" : "fill-muted text-muted",
                                  )}
                                />
                              ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{review.comment}</p>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs">
                            <ThumbsUp className="h-3 w-3" />
                            Helpful
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    View All Reviews
                  </Button>
                </CardFooter>
              </Card>
            </div>

            {/* Right column - Info */}
            <div className="space-y-8">
              {/* Artist info */}
              <Card>
                <CardHeader>
                  <CardTitle>Artist Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Studio</h3>
                    <p>{artistData.studio}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Location</h3>
                    <p>{artistData.studioAddress}</p>
                    <Button variant="link" className="h-auto p-0 text-primary" asChild>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(artistData.studioAddress)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm"
                      >
                        View on Map
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Pricing</h3>
                    <p>{artistData.pricing}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Availability</h3>
                    <p>{artistData.availability}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Contact</h3>
                    <div className="mt-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <Instagram className="h-4 w-4 text-primary" />
                        <span>{artistData.instagram}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-primary" />
                        <span>{artistData.phone}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* FAQ */}
              <Card>
                <CardHeader>
                  <CardTitle>Frequently Asked Questions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {artistData.faqs.map((faq, index) => (
                    <div key={index} className="space-y-1">
                      <h3 className="font-medium">{faq.question}</h3>
                      <p className="text-sm text-muted-foreground">{faq.answer}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle>Ready for Your Tattoo?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm">
                    Connect with {artistData.name} to discuss your custom design or book a consultation.
                  </p>
                  <Button className="w-full">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Contact Artist
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Artist dashboard teaser */}
          <div className="mt-12 rounded-xl border border-primary/20 bg-background/80 p-6 backdrop-blur-md">
            <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
              <div className="flex-1">
                <h2 className="font-tattoo text-2xl font-bold">Are You an Artist?</h2>
                <p className="mt-2 text-muted-foreground">
                  Join our platform to showcase your work, connect with clients, and grow your business. Our artist
                  dashboard gives you full control over your profile, bookings, and client communications.
                </p>
              </div>
              <Button size="lg" asChild>
                <Link href="/pricing">Join as an Artist</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

