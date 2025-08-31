import { createClient } from "@/lib/supabase/server"
import { notFound, redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Download, Share2 } from "lucide-react"

export default async function DesignDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient()

  // Get the current user
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Get the design
  const { data: design } = await supabase
    .from("tattoo_designs")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", user.id)
    .single()

  if (!design) {
    notFound()
  }

  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="mb-6">
        <Link href="/dashboard" className="text-gold hover:text-gold/80 flex items-center">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <Card className="border-gold/20 bg-black/90 text-white shadow-gold/20 shadow-lg overflow-hidden">
            <div className="space-y-4">
              <div className="relative aspect-square">
                <Image
                  src={design.image_url || "/placeholder.svg"}
                  alt={design.prompt}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {design.stencil_url && (
                <div className="relative aspect-square">
                  <Image
                    src={design.stencil_url || "/placeholder.svg"}
                    alt={`Stencil for ${design.prompt}`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <p className="text-white font-bold text-lg">Stencil Version</p>
                  </div>
                </div>
              )}
            </div>
            <CardFooter className="p-4 flex justify-between">
              <Button variant="outline" className="border-gold/30 text-gold hover:bg-gold/10">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
              <Button variant="outline" className="border-gold/30 text-gold hover:bg-gold/10">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div>
          <Card className="border-gold/20 bg-black/90 text-white shadow-gold/20 shadow-lg h-full">
            <CardHeader>
              <CardTitle className="text-gold text-3xl font-tattoo">Design Details</CardTitle>
              <CardDescription className="text-gray-400">
                Created on {new Date(design.created_at).toLocaleDateString()}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-gold font-medium mb-2">Description</h3>
                <p className="text-gray-300">{design.prompt}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-gold font-medium mb-2">Style</h3>
                  <p className="text-gray-300">{design.style}</p>
                </div>
                <div>
                  <h3 className="text-gold font-medium mb-2">Placement</h3>
                  <p className="text-gray-300">{design.placement}</p>
                </div>
                <div>
                  <h3 className="text-gold font-medium mb-2">Color Scheme</h3>
                  <p className="text-gray-300">{design.color_scheme}</p>
                </div>
                <div>
                  <h3 className="text-gold font-medium mb-2">Size</h3>
                  <p className="text-gray-300">{design.size}</p>
                </div>
              </div>

              <div>
                <h3 className="text-gold font-medium mb-2">Prompt Used</h3>
                <p className="text-gray-400 text-sm italic">{design.prompt_used}</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full bg-gold hover:bg-gold/80 text-black font-bold">
                <Link href="/dashboard/generate">Create Another Design</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

