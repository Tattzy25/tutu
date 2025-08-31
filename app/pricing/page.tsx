import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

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
      "Priority support",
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
      "Priority support",
    ],
    popular: false,
  },
]

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1 bg-muted/30 py-12">
        <div className="container">
          <div className="mb-12 text-center">
            <h1 className="font-tattoo mb-4 text-4xl font-bold tracking-tight">Pricing Plans</h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Choose the perfect plan for your tattoo journey. All plans include our AI-powered design technology and
              personal story integration.
            </p>
          </div>

          {/* Billing toggle */}
          <div className="flex items-center justify-center mt-10 space-x-4 mb-12">
            <span className="text-base font-medium text-muted-foreground">Monthly</span>
            <Switch id="billing-toggle" />
            <div className="flex items-center">
              <Label htmlFor="billing-toggle" className="text-base font-medium text-muted-foreground">
                Yearly
              </Label>
              <span className="ml-2 px-2.5 py-0.5 text-xs font-semibold text-primary-foreground bg-primary rounded-full">
                Save 50%
              </span>
            </div>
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

          {/* FAQ Section */}
          <div className="mt-20">
            <h2 className="text-3xl font-tattoo text-center mb-12">Frequently Asked Questions</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <FaqItem
                question="Can I change my plan later?"
                answer="Yes, you can upgrade or downgrade your plan at any time. Changes will take effect at the start of your next billing cycle."
              />
              <FaqItem
                question="How do I connect with tattoo artists?"
                answer="The Artist Connect and Studio plans give you access to our network of verified tattoo artists. You can browse their portfolios and request consultations directly through the platform."
              />
              <FaqItem
                question="What happens to my designs if I cancel?"
                answer="Your generated designs remain accessible for 30 days after your subscription ends. We recommend downloading your favorites before canceling."
              />
              <FaqItem
                question="Are there any refunds?"
                answer="We offer a 7-day money-back guarantee if you're not satisfied with our service. Contact our support team to process your refund."
              />
              <FaqItem
                question="What is professional consultation?"
                answer="Professional consultation connects you with experienced tattoo artists who can provide feedback on your designs, placement advice, and customization suggestions."
              />
              <FaqItem
                question="Can I use these designs at any tattoo shop?"
                answer="Yes! All designs are yours to use. Simply show or send the design to your chosen tattoo artist. The stencil version makes it easy for them to transfer to your skin."
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="rounded-lg p-6 border bg-card text-card-foreground shadow-sm">
      <h3 className="text-xl font-medium mb-3">{question}</h3>
      <p className="text-muted-foreground">{answer}</p>
    </div>
  )
}

