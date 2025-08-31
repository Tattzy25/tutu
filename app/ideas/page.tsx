import { TattooIdeaGenerator } from "@/components/tattoo-idea-generator"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function IdeasPage() {
  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1 bg-muted/30 py-12">
        <div className="container max-w-3xl">
          <div className="mb-8 text-center">
            <h1 className="font-tattoo mb-2 text-3xl font-bold tracking-tight md:text-4xl">Tattoo Idea Generator</h1>
            <p className="text-lg text-muted-foreground">
              Need inspiration? Let our AI help you brainstorm the perfect tattoo concept
            </p>
          </div>

          <TattooIdeaGenerator />

          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              Once you have an idea you love, head to our{" "}
              <a href="/assessment" className="text-gold hover:underline">
                design generator
              </a>{" "}
              to bring it to life!
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

