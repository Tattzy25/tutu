"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MobileAppBar } from "@/components/mobile-app-bar"
import { useMobile } from "@/hooks/use-mobile"
import { ModeToggle } from "@/components/mode-toggle"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function Navbar() {
  const isMobile = useMobile()
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path
  }

  if (isMobile) {
    return <MobileAppBar />
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gold/20 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60">
      <div className="container flex h-16 items-center">
        <div className="mr-8 flex">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-tattoo text-2xl font-bold text-gold">Tattzy</span>
          </Link>
        </div>
        <nav className="flex flex-1 items-center justify-between">
          <div className="flex gap-6 text-sm">
            <Link
              href="/"
              className={cn("transition-colors hover:text-gold", isActive("/") ? "text-gold" : "text-muted-foreground")}
            >
              Home
            </Link>
            <Link
              href="/gallery"
              className={cn(
                "transition-colors hover:text-gold",
                isActive("/gallery") ? "text-gold" : "text-muted-foreground",
              )}
            >
              Gallery
            </Link>
            <Link
              href="/artists"
              className={cn(
                "transition-colors hover:text-gold",
                isActive("/artists") ? "text-gold" : "text-muted-foreground",
              )}
            >
              Artists
            </Link>
            <Link
              href="/pricing"
              className={cn(
                "transition-colors hover:text-gold",
                isActive("/pricing") ? "text-gold" : "text-muted-foreground",
              )}
            >
              Pricing
            </Link>
            <Link
              href="/community"
              className={cn(
                "transition-colors hover:text-gold",
                isActive("/community") ? "text-gold" : "text-muted-foreground",
              )}
            >
              Community
            </Link>
            <Link
              href="/ideas"
              className={cn(
                "transition-colors hover:text-gold",
                isActive("/ideas") ? "text-gold" : "text-muted-foreground",
              )}
            >
              Ideas
            </Link>
            <Link
              href="/faq"
              className={cn(
                "transition-colors hover:text-gold",
                isActive("/faq") ? "text-gold" : "text-muted-foreground",
              )}
            >
              FAQ
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <ModeToggle />
            <Link href="/login">
              <Button variant="outline" className="border-gold/50 text-gold hover:bg-gold/10 hover:text-gold">
                Log In
              </Button>
            </Link>
            <Link href="/assessment">
              <Button className="bg-gold text-black hover:bg-gold/80">Get Started</Button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

