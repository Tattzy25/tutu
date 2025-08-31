import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How does the tattoo design generator work?",
    answer:
      "Our platform uses advanced AI to analyze your responses to personal questions about your life journey, values, and experiences. It then creates custom tattoo designs that represent your unique story, taking into account your style preferences and placement choices.",
  },
  {
    question: "Can I request revisions to my design?",
    answer:
      "Yes! Depending on your subscription tier, you'll have access to a certain number of revisions. Our Basic plan includes 1 revision, Premium includes 3 revisions, and our Artist Connect plan offers unlimited revisions to ensure you get exactly what you want.",
  },
  {
    question: "How do I connect with a real tattoo artist?",
    answer:
      "With our Artist Connect and Studio plans, you'll be matched with local tattoo artists who specialize in your preferred style. You can view their portfolios, read reviews, and schedule consultations directly through our platform.",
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
    question: "Is my personal information secure?",
    answer:
      "Absolutely. We take privacy very seriously. Your personal stories and information are encrypted and only used to generate your tattoo designs. We never share your data with third parties without your explicit consent.",
  },
  {
    question: "How long does it take to receive my design?",
    answer:
      "Most designs are generated within minutes after completing the questionnaire. However, for more complex designs or during high-volume periods, it may take up to 24 hours. You'll receive an email notification when your design is ready.",
  },
  {
    question: "Can tattoo artists create a profile on the platform?",
    answer:
      "Yes! We welcome tattoo artists to join our platform. With our Studio plan, you can create a professional profile, showcase your portfolio, connect with clients, and access our design tools to enhance your business.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-20">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-tattoo mb-4 text-4xl font-bold tracking-tight">Frequently Asked Questions</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Find answers to common questions about our tattoo design platform.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

