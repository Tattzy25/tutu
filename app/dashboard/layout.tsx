import type React from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { PlusCircle, Image, MessageSquare, Smartphone } from "lucide-react"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = createClient()

  // Get the current user
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">
        <div className="container mx-auto py-6 px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h1 className="text-4xl font-tattoo text-gold mb-2">Dashboard</h1>
              <p className="text-gray-400">Manage your tattoo designs and account</p>
            </div>
            <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
              <Button asChild className="bg-gold hover:bg-gold/80 text-black font-bold">
                <Link href="/dashboard/generate">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Create Design
                </Link>
              </Button>
            </div>
          </div>

          <div className="mb-8 border-b border-gold/20 pb-4">
            <nav className="flex space-x-4 overflow-x-auto pb-2">
              <Link
                href="/dashboard"
                className="text-gold hover:text-gold/80 whitespace-nowrap px-1 py-2 border-b-2 border-transparent hover:border-gold/50"
              >
                My Designs
              </Link>
              <Link
                href="/dashboard/generate"
                className="text-gold hover:text-gold/80 whitespace-nowrap px-1 py-2 border-b-2 border-transparent hover:border-gold/50"
              >
                Generate
              </Link>
              <Link
                href="/dashboard/consultation"
                className="text-gold hover:text-gold/80 whitespace-nowrap px-1 py-2 border-b-2 border-transparent hover:border-gold/50"
              >
                <MessageSquare className="inline-block mr-1 h-4 w-4" />
                Consultation
              </Link>
              <Link
                href="/dashboard/placement"
                className="text-gold hover:text-gold/80 whitespace-nowrap px-1 py-2 border-b-2 border-transparent hover:border-gold/50"
              >
                <Smartphone className="inline-block mr-1 h-4 w-4" />
                Placement
              </Link>
              <Link
                href="/community"
                className="text-gold hover:text-gold/80 whitespace-nowrap px-1 py-2 border-b-2 border-transparent hover:border-gold/50"
              >
                <Image className="inline-block mr-1 h-4 w-4" />
                Community
              </Link>
            </nav>
          </div>

          {children}
        </div>
      </div>
    </div>
  )
}

