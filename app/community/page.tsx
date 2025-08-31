"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { Heart, MessageSquare, Share2, Upload, Filter, Award } from "lucide-react"

// Mock data for community posts
const communityPosts = [
  {
    id: "post-1",
    title: "My First Tattoo Design",
    description:
      "I used the AI to create this design based on my journey through depression and recovery. The artist loved it!",
    image: "/placeholder.svg?height=600&width=400",
    user: {
      name: "Alex Rivera",
      avatar: "/placeholder.svg?height=50&width=50",
      isArtist: false,
    },
    likes: 124,
    comments: 18,
    tags: ["Geometric", "Minimalist", "Personal Journey"],
    createdAt: "2 days ago",
    isCompleted: true,
  },
  {
    id: "post-2",
    title: "From AI to Skin - Amazing Result",
    description: "The AI created this design and I had it tattooed last week. So happy with how it turned out!",
    image: "/placeholder.svg?height=600&width=400",
    user: {
      name: "Jordan Kim",
      avatar: "/placeholder.svg?height=50&width=50",
      isArtist: true,
    },
    likes: 89,
    comments: 12,
    tags: ["Watercolor", "Completed", "Artist Approved"],
    createdAt: "3 days ago",
    isCompleted: true,
  },
  {
    id: "post-3",
    title: "Looking for Artist Feedback",
    description:
      "I love this design the AI created. Any artists here who could give me feedback before I get it tattooed?",
    image: "/placeholder.svg?height=600&width=400",
    user: {
      name: "Taylor Johnson",
      avatar: "/placeholder.svg?height=50&width=50",
      isArtist: false,
    },
    likes: 45,
    comments: 8,
    tags: ["Feedback Wanted", "Japanese", "First Tattoo"],
    createdAt: "5 days ago",
    isCompleted: false,
  },
  {
    id: "post-4",
    title: "My Client Loved This Design",
    description:
      "A client came in with this AI-generated design and I was able to bring it to life. Great collaboration!",
    image: "/placeholder.svg?height=600&width=400",
    user: {
      name: "Morgan Chen",
      avatar: "/placeholder.svg?height=50&width=50",
      isArtist: true,
    },
    likes: 156,
    comments: 22,
    tags: ["Artist Showcase", "Neo-Traditional", "Completed"],
    createdAt: "1 week ago",
    isCompleted: true,
  },
  {
    id: "post-5",
    title: "Family Tribute Design",
    description: "The AI helped me create this design to honor my grandmother. Can't wait to get it tattooed.",
    image: "/placeholder.svg?height=600&width=400",
    user: {
      name: "Jamie Rodriguez",
      avatar: "/placeholder.svg?height=50&width=50",
      isArtist: false,
    },
    likes: 67,
    comments: 9,
    tags: ["Memorial", "Traditional", "Family"],
    createdAt: "1 week ago",
    isCompleted: false,
  },
  {
    id: "post-6",
    title: "My Spiritual Journey",
    description: "This design represents my spiritual awakening. The AI captured exactly what I was feeling.",
    image: "/placeholder.svg?height=600&width=400",
    user: {
      name: "Casey Wilson",
      avatar: "/placeholder.svg?height=50&width=50",
      isArtist: false,
    },
    likes: 78,
    comments: 14,
    tags: ["Spiritual", "Geometric", "Mandala"],
    createdAt: "2 weeks ago",
    isCompleted: false,
  },
]

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false)
  const [uploadForm, setUploadForm] = useState({
    title: "",
    description: "",
    tags: "",
    isCompleted: false,
    image: null as File | null,
  })
  const { toast } = useToast()

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // In a real app, you would upload the image and create a post
    toast({
      title: "Post uploaded!",
      description: "Your tattoo design has been shared with the community.",
    })

    setIsUploadDialogOpen(false)

    // Reset form
    setUploadForm({
      title: "",
      description: "",
      tags: "",
      isCompleted: false,
      image: null,
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadForm({
        ...uploadForm,
        image: e.target.files[0],
      })
    }
  }

  const filteredPosts =
    activeTab === "all"
      ? communityPosts
      : activeTab === "completed"
        ? communityPosts.filter((post) => post.isCompleted)
        : communityPosts.filter((post) => !post.isCompleted)

  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden py-12 md:py-20">
          {/* Background elements */}
          <div className="absolute inset-0 z-0 bg-[url('/images/tattoo-bg.jpg')] bg-cover bg-center opacity-5"></div>
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-background via-background/95 to-background"></div>

          <div className="container relative z-10">
            <div className="mb-8 flex flex-col items-center justify-between gap-4 md:flex-row">
              <div>
                <h1 className="font-tattoo mb-2 text-3xl font-bold tracking-tight md:text-4xl">
                  <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                    Tattoo Community
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  Share your designs, get feedback, and see completed tattoos from our community
                </p>
              </div>

              <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="gap-2">
                    <Upload className="h-4 w-4" />
                    Share Your Tattoo
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Share Your Tattoo</DialogTitle>
                    <DialogDescription>
                      Upload your AI-generated design or completed tattoo to share with the community.
                    </DialogDescription>
                  </DialogHeader>

                  <form onSubmit={handleUploadSubmit} className="mt-4 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Title</Label>
                      <Input
                        id="title"
                        value={uploadForm.title}
                        onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                        placeholder="Give your post a title"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={uploadForm.description}
                        onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                        placeholder="Tell the story behind your design"
                        className="min-h-[100px]"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tags">Tags (comma separated)</Label>
                      <Input
                        id="tags"
                        value={uploadForm.tags}
                        onChange={(e) => setUploadForm({ ...uploadForm, tags: e.target.value })}
                        placeholder="e.g., Geometric, Minimalist, Personal Journey"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="isCompleted"
                        checked={uploadForm.isCompleted}
                        onChange={(e) => setUploadForm({ ...uploadForm, isCompleted: e.target.checked })}
                        className="h-4 w-4 rounded border-gray-300"
                      />
                      <Label htmlFor="isCompleted" className="text-sm font-normal">
                        This is a completed tattoo (not just a design)
                      </Label>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="image">Upload Image</Label>
                      <Input id="image" type="file" accept="image/*" onChange={handleFileChange} required />
                    </div>

                    <DialogFooter>
                      <Button type="submit">Share with Community</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full max-w-md">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="all">All Posts</TabsTrigger>
                  <TabsTrigger value="completed">Completed Tattoos</TabsTrigger>
                  <TabsTrigger value="designs">Designs</TabsTrigger>
                </TabsList>
              </Tabs>

              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <Card
                  key={post.id}
                  className="overflow-hidden border-2 border-primary/20 bg-background/80 backdrop-blur-md"
                >
                  <div className="aspect-square relative">
                    <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                    {post.isCompleted && (
                      <div className="absolute right-2 top-2">
                        <Badge className="bg-primary text-primary-foreground">
                          <Award className="mr-1 h-3 w-3" />
                          Completed
                        </Badge>
                      </div>
                    )}
                  </div>

                  <CardHeader className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="relative h-8 w-8 overflow-hidden rounded-full">
                        <Image
                          src={post.user.avatar || "/placeholder.svg"}
                          alt={post.user.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="font-medium">{post.user.name}</span>
                          {post.user.isArtist && (
                            <Badge variant="outline" className="text-xs">
                              Artist
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">{post.createdAt}</div>
                      </div>
                    </div>
                    <CardTitle className="mt-2 text-lg">{post.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{post.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="p-4 pt-0">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="flex justify-between border-t p-4">
                    <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs">
                      <Heart className="h-4 w-4" />
                      {post.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs">
                      <MessageSquare className="h-4 w-4" />
                      {post.comments}
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs">
                      <Share2 className="h-4 w-4" />
                      Share
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button variant="outline" size="lg">
                Load More
              </Button>
            </div>

            {/* Rewards section */}
            <div className="mt-16 rounded-xl border-2 border-primary/20 bg-background/80 p-8 backdrop-blur-md">
              <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
                <div className="flex-1">
                  <h2 className="font-tattoo text-2xl font-bold">Earn Rewards for Sharing</h2>
                  <p className="mt-2 text-muted-foreground">
                    Share your completed tattoos and earn credits for future designs. For every completed tattoo you
                    share, you'll receive a free design credit that you can use to generate a new tattoo design.
                  </p>
                </div>
                <Button size="lg" onClick={() => setIsUploadDialogOpen(true)}>
                  <Upload className="mr-2 h-4 w-4" />
                  Share & Earn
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

