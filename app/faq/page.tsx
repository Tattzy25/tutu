import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const faqCategories = [
  {
    title: "Getting Started",
    items: [
      {
        question: "How does the tattoo design generator work?",
        answer:
          "Our platform uses advanced AI to analyze your responses to personal questions about your life journey, values, and experiences. It then creates custom tattoo designs that represent your unique story, taking into account your style preferences and placement choices.",
      },
      {
        question: "How long does the assessment take?",
        answer:
          "The assessment typically takes 5-10 minutes to complete. We recommend taking your time to provide thoughtful answers, as this helps our AI create more meaningful and personalized designs.",
      },
      {
        question: "Do I need to create an account?",
        answer:
          "Yes, you'll need to create an account to save your designs and access them later. This also allows you to track your revisions and connect with artists if you choose a premium plan.",
      },
    ],
  },
  {
    title: "Designs & Customization",
    items: [
      {
        question: "Can I request revisions to my design?",
        answer:
          "Yes! Depending on your subscription tier, you'll have access to a certain number of revisions. Our Basic plan includes 1 revision, Premium includes 3 revisions, and our Artist Connect plan offers unlimited revisions to ensure you get exactly what you want.",
      },
      {
        question: "What resolution are the tattoo designs?",
        answer:
          "The resolution varies by subscription tier. Basic plans receive standard resolution (500px) designs, Premium plans get high-resolution (1080px) designs, and our top-tier plans include Ultra HD (4K) designs that show incredible detail.",
      },
      {
        question: "Can I upload my own images to incorporate into the design?",
        answer:
          "Yes! All plans allow you to upload custom images that can be integrated into your tattoo design. This is perfect for incorporating family photos, meaningful symbols, or other personal elements.",
      },
      {
        question: "How many design options will I receive?",
        answer:
          "The number of design options depends on your subscription tier. Basic plans receive 1 design, Premium plans receive 3 designs, and Artist Connect plans receive 5 designs. All designs are based on your personal story and preferences.",
      },
    ],
  },
  {
    title: "Artists & Tattooing",
    items: [
      {
        question: "How do I connect with a real tattoo artist?",
        answer:
          "With our Artist Connect and Studio plans, you'll be matched with local tattoo artists who specialize in your preferred style. You can view their portfolios, read reviews, and schedule consultations directly through our platform.",
      },
      {
        question: "Can tattoo artists create a profile on the platform?",
        answer:
          "Yes! We welcome tattoo artists to join our platform. With our Studio plan, you can create a professional profile, showcase your portfolio, connect with clients, and access our design tools to enhance your business.",
      },
      {
        question: "Do you guarantee that an artist will tattoo my design?",
        answer:
          "While we connect you with artists who specialize in your preferred style, the final decision to tattoo a design is always up to the individual artist. They may suggest modifications based on their expertise and the technical requirements of tattooing.",
      },
    ],
  },
  {
    title: "Subscriptions & Billing",
    items: [
      {
        question: "Can I change plans later?",
        answer:
          "Yes, you can upgrade or downgrade your plan at any time. If you upgrade, you'll be charged the prorated difference. If you downgrade, you'll receive credit towards your next billing cycle.",
      },
      {
        question: "Is there a free trial?",
        answer:
          "We don't offer a free trial, but we do have a 14-day money-back guarantee if you're not satisfied with your subscription.",
      },
      {
        question: "Can I cancel my subscription anytime?",
        answer:
          "Yes, you can cancel your subscription at any time. Your access will continue until the end of your current billing period.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards, PayPal, and Apple Pay. All payments are processed securely through our payment provider.",
      },
    ],
  },
  {
    title: "Privacy & Security",
    items: [
      {
        question: "Is my personal information secure?",
        answer:
          "Absolutely. We take privacy very seriously. Your personal stories and information are encrypted and only used to generate your tattoo designs. We never share your data with third parties without your explicit consent.",
      },
      {
        question: "Who owns the rights to my tattoo designs?",
        answer:
          "You own the rights to your custom tattoo designs. You're free to use them however you wish, including getting them tattooed by any artist of your choice.",
      },
      {
        question: "Can I delete my account and all my data?",
        answer:
          "Yes, you can delete your account and all associated data at any time through your account settings. This will permanently remove all your personal information and designs from our system.",
      },
    ],
  },
]

export default function FaqPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30 py-12 md:py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <h1 className="font-tattoo mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Find answers to common questions about our tattoo design platform. If you can't find what you're looking
              for, feel free to contact us.
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            {faqCategories.map((category, index) => (
              <div key={index} className="mb-8">
                <h2 className="mb-4 text-2xl font-bold">{category.title}</h2>
                <Accordion type="single" collapsible className="w-full">
                  {category.items.map((faq, faqIndex) => (
                    <AccordionItem key={faqIndex} value={`${index}-${faqIndex}`}>
                      <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="mb-4 text-muted-foreground">Still have questions? We're here to help.</p>
            <Button size="lg" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

