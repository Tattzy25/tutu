import Link from "next/link"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background py-16 md:py-32">
      <div className="absolute inset-0 z-0 bg-[url('/images/tattoo-bg.jpg')] bg-cover bg-center opacity-10"></div>

      {/* Animated glow elements */}
      <div className="absolute left-1/4 top-1/3 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
      <div className="absolute right-1/4 bottom-1/3 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl"></div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <h1 className="font-tattoo mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          <span className="bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent">
            Tailored Ink.
          </span>{" "}
          Timeless Story.
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground">
          Four questions. One design. Your story, etched into art that lives on skin.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" asChild className="w-full text-lg sm:w-auto relative overflow-hidden group">
            <Link href="/assessment">
              <span className="relative z-10">Start Your Journey</span>
              <span className="absolute inset-0 bg-gradient-to-r from-primary to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="w-full text-lg sm:w-auto border-primary/50 hover:bg-primary/10"
          >
            <Link href="/gallery">View Gallery</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

