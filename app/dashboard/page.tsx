import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { PlusCircle } from "lucide-react"

export default async function DashboardPage() {
  const supabase = createClient()

  // Get the current user
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Get user's subscription
  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user.id)
    .eq("active", true)
    .single()

  // Get user's designs
  const { data: designs } = await supabase
    .from("tattoo_designs")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-4xl font-tattoo text-gold mb-2">Your Dashboard</h1>
          <p className="text-gray-400">Manage your tattoo designs and subscription</p>
        </div>
        <Button asChild className="mt-4 md:mt-0 bg-gold hover:bg-gold/80 text-black font-bold">
          <Link href="/dashboard/generate">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create New Design
          </Link>
        </Button>
      </div>

      {!subscription && (
        <Card className="mb-8 border-gold/20 bg-black/90 text-white shadow-gold/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-gold text-2xl">No Active Subscription</CardTitle>
            <CardDescription className="text-gray-400">
              You need an active subscription to generate tattoo designs
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button asChild className="bg-gold hover:bg-gold/80 text-black font-bold">
              <Link href="/pricing">View Pricing Plans</Link>
            </Button>
          </CardFooter>
        </Card>
      )}

      <div className="mb-8">
        <h2 className="text-2xl font-tattoo text-gold mb-4">Your Designs</h2>

        {designs && designs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {designs.map((design) => (
              <Card
                key={design.id}
                className="border-gold/20 bg-black/90 text-white shadow-gold/20 shadow-lg overflow-hidden"
              >
                <div className="relative aspect-square">
                  <Image
                    src={design.image_url || "/placeholder.svg"}
                    alt={design.prompt}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-4">
                  <p className="font-medium text-gold">{design.style} style</p>
                  <p className="text-sm text-gray-400 mt-1 line-clamp-2">{design.prompt}</p>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex justify-between">
                  <p className="text-xs text-gray-500">{new Date(design.created_at).toLocaleDateString()}</p>
                  <Link href={`/dashboard/designs/${design.id}`} className="text-gold text-sm hover:underline">
                    View Details
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-gold/20 bg-black/90 text-white shadow-gold/20 shadow-lg">
            <CardContent className="p-8 text-center">
              <p className="text-gray-400 mb-4">You haven't created any designs yet</p>
              <Button asChild className="bg-gold hover:bg-gold/80 text-black font-bold">
                <Link href="/dashboard/generate">Create Your First Design</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

