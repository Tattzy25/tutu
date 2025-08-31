"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function MobileAppBar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gold/20 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-black border-r border-gold/20 text-white">
              <div className="flex flex-col gap-6 pt-4">
                <Link
                  href="/"
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-gold",
                    isActive("/") ? "text-gold" : "text-muted-foreground",
                  )}
                  onClick={() => setOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/gallery"
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-gold",
                    isActive("/gallery") ? "text-gold" : "text-muted-foreground",
                  )}
                  onClick={() => setOpen(false)}
                >
                  Gallery
                </Link>
                <Link
                  href="/artists"
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-gold",
                    isActive("/artists") ? "text-gold" : "text-muted-foreground",
                  )}
                  onClick={() => setOpen(false)}
                >
                  Artists
                </Link>
                <Link
                  href="/pricing"
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-gold",
                    isActive("/pricing") ? "text-gold" : "text-muted-foreground",
                  )}
                  onClick={() => setOpen(false)}
                >
                  Pricing
                </Link>
                <Link
                  href="/community"
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-gold",
                    isActive("/community") ? "text-gold" : "text-muted-foreground",
                  )}
                  onClick={() => setOpen(false)}
                >
                  Community
                </Link>
                <Link
                  href="/ideas"
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-gold",
                    isActive("/ideas") ? "text-gold" : "text-muted-foreground",
                  )}
                  onClick={() => setOpen(false)}
                >
                  Ideas
                </Link>
                <Link
                  href="/faq"
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-gold",
                    isActive("/faq") ? "text-gold" : "text-muted-foreground",
                  )}
                  onClick={() => setOpen(false)}
                >
                  FAQ
                </Link>
                <div className="flex flex-col gap-2 pt-4">
                  <Link href="/login" onClick={() => setOpen(false)}>
                    <Button
                      variant="outline"
                      className="w-full border-gold/50 text-gold hover:bg-gold/10 hover:text-gold"
                    >
                      Log In
                    </Button>
                  </Link>
                  <Link href="/assessment" onClick={() => setOpen(false)}>
                    <Button className="w-full bg-gold text-black hover:bg-gold/80">Get Started</Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
          <Link href="/" className="flex items-center">
            <span className="font-tattoo text-xl font-bold text-gold">Tattzy</span>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <Link href="/assessment">
            <Button size="sm" className="bg-gold text-black hover:bg-gold/80">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}

