import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

const pricingPlans = [
  {
    id: "basic",
    name: "Basic",
    description: "Perfect for exploring your tattoo style",
    price: "$9.99",
    features: [
      "1 custom tattoo design",
      "3 style options",
      "Standard resolution (500px)",
      "1 revision",
      "Digital download",
    ],
    popular: false,
  },
  {
    id: "premium",
    name: "Premium",
    description: "Our most popular package for serious tattoo enthusiasts",
    price: "$19.99",
    features: [
      "3 custom tattoo designs",
      "All style options",
      "High resolution (1080px)",
      "3 revisions",
      "Digital download",
      "Placement visualization",
    ],
    popular: true,
  },
  {
    id: "artist",
    name: "Artist Connect",
    description: "Connect with real tattoo artists for the ultimate experience",
    price: "$39.99",
    features: [
      "5 custom tattoo designs",
      "All style options",
      "Ultra HD resolution (4K)",
      "Unlimited revisions",
      "Digital download",
      "Placement visualization",
      "Connect with local tattoo artists",
      "Professional consultation",
    ],
    popular: false,
  },
  {
    id: "studio",
    name: "Studio",
    description: "For tattoo studios and professional artists",
    price: "$99.99",
    features: [
      "Unlimited designs",
      "All style options",
      "Ultra HD resolution (4K)",
      "Unlimited revisions",
      "Digital download",
      "Placement visualization",
      "Artist profile page",
      "Client management tools",
      "Custom branding",
    ],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-tattoo mb-4 text-4xl font-bold tracking-tight">Pricing Plans</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Choose the perfect plan for your tattoo journey. All plans include our AI-powered design technology and
            personal story integration.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pricingPlans.map((plan) => (
            <Card key={plan.id} className={plan.popular ? "border-primary shadow-lg shadow-primary/20" : undefined}>
              {plan.popular && (
                <div className="absolute -top-4 left-0 right-0 mx-auto w-fit rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6 mt-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground"> / month</span>
                </div>
                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.popular ? "default" : "outline"} asChild>
                  <Link href={`/subscribe/${plan.id}`}>Choose Plan</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

