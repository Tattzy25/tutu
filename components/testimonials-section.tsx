import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "New York, NY",
    quote:
      "The questionnaire really made me think about my life journey. The tattoo design I received perfectly captured my story of overcoming challenges. I've already booked an appointment with a local artist to get it done!",
    avatar: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "San Francisco, CA",
    quote:
      "As someone who was nervous about getting my first tattoo, this platform was perfect. The design reflected my personality and values in ways I couldn't articulate. The artist connection feature saved me hours of research.",
    avatar: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    location: "Miami, FL",
    quote:
      "I was skeptical about AI-generated tattoo designs, but I'm completely blown away by the result. The questions were thought-provoking, and the design captured elements of my life I hadn't even mentioned directly.",
    avatar: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 4,
    name: "David Thompson",
    location: "Austin, TX",
    quote:
      "As a tattoo artist, I was impressed by the quality and originality of the designs. The platform has connected me with clients who already have a clear vision, making the consultation process much more productive.",
    avatar: "/placeholder.svg?height=80&width=80",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-muted/30 py-20">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-tattoo mb-4 text-4xl font-bold tracking-tight">Customer Stories</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Hear from people who have discovered their perfect tattoo design through our platform.
          </p>
        </div>

        <Carousel className="mx-auto max-w-5xl">
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2">
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="mb-4 flex items-center gap-4">
                      <div className="relative h-12 w-12 overflow-hidden rounded-full">
                        <Image
                          src={testimonial.avatar || "/placeholder.svg"}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                      </div>
                    </div>
                    <blockquote className="border-l-2 border-primary pl-4 italic">"{testimonial.quote}"</blockquote>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-2 pt-4">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </Carousel>
      </div>
    </section>
  )
}

