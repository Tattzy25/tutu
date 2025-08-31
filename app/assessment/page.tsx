"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/components/ui/use-toast"

const tattooStyles = [
  { value: "traditional", label: "Traditional" },
  { value: "neo-traditional", label: "Neo-Traditional" },
  { value: "realism", label: "Realism" },
  { value: "watercolor", label: "Watercolor" },
  { value: "tribal", label: "Tribal" },
  { value: "japanese", label: "Japanese" },
  { value: "blackwork", label: "Blackwork" },
  { value: "minimalist", label: "Minimalist" },
  { value: "geometric", label: "Geometric" },
  { value: "new-school", label: "New School" },
]

const colorOptions = [
  { value: "black-and-gray", label: "Black & Gray" },
  { value: "full-color", label: "Full Color" },
  { value: "black-and-red", label: "Black & Red" },
  { value: "pastel", label: "Pastel" },
  { value: "neon", label: "Neon" },
  { value: "muted", label: "Muted Tones" },
  { value: "earth", label: "Earth Tones" },
  { value: "blue-scale", label: "Blue Scale" },
  { value: "monochromatic", label: "Monochromatic" },
  { value: "custom", label: "Custom Palette" },
]

const placementOptions = [
  { value: "forearm", label: "Forearm" },
  { value: "upper-arm", label: "Upper Arm" },
  { value: "shoulder", label: "Shoulder" },
  { value: "back", label: "Back" },
  { value: "chest", label: "Chest" },
  { value: "leg", label: "Leg" },
  { value: "thigh", label: "Thigh" },
  { value: "ankle", label: "Ankle" },
  { value: "wrist", label: "Wrist" },
  { value: "neck", label: "Neck" },
]

const steps = [
  {
    id: "personal",
    title: "Personal Journey",
    description: "Tell us about your life experiences",
    fields: ["defining_moment", "life_philosophy", "greatest_challenge"],
  },
  {
    id: "meaning",
    title: "Meaning & Symbolism",
    description: "Share what matters most to you",
    fields: ["meaningful_symbols", "personal_growth"],
  },
  {
    id: "style",
    title: "Style & Preferences",
    description: "Choose your tattoo style and details",
    fields: ["tattoo_style", "color_palette", "placement"],
  },
  {
    id: "custom",
    title: "Custom Elements",
    description: "Add any custom elements or images",
    fields: ["custom_elements", "custom_image"],
  },
]

const formSchema = z.object({
  defining_moment: z
    .string()
    .min(10, "Please share a bit more about this moment")
    .max(500, "Please keep your response under 500 characters"),
  life_philosophy: z
    .string()
    .min(10, "Please share a bit more about your philosophy")
    .max(500, "Please keep your response under 500 characters"),
  greatest_challenge: z
    .string()
    .min(10, "Please share a bit more about this challenge")
    .max(500, "Please keep your response under 500 characters"),
  meaningful_symbols: z
    .string()
    .min(10, "Please share a bit more about these symbols")
    .max(500, "Please keep your response under 500 characters"),
  personal_growth: z
    .string()
    .min(10, "Please share a bit more about your growth")
    .max(500, "Please keep your response under 500 characters"),
  tattoo_style: z.string({
    required_error: "Please select a tattoo style",
  }),
  color_palette: z.string({
    required_error: "Please select a color palette",
  }),
  placement: z.string({
    required_error: "Please select a placement",
  }),
  custom_elements: z.string().optional(),
  custom_image: z.any().optional(),
})

export default function AssessmentPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      defining_moment: "",
      life_philosophy: "",
      greatest_challenge: "",
      meaningful_symbols: "",
      personal_growth: "",
      tattoo_style: "",
      color_palette: "",
      placement: "",
      custom_elements: "",
    },
  })

  const currentStepData = steps[currentStep]
  const progress = ((currentStep + 1) / steps.length) * 100

  const handleNext = async () => {
    const fieldsToValidate = currentStepData.fields
    const result = await form.trigger(fieldsToValidate as any)

    if (result) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1)
        window.scrollTo(0, 0)
      } else {
        handleSubmit()
      }
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      window.scrollTo(0, 0)
    }
  }

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true)

      // In a real app, you would call your API here
      // For now, we'll simulate a delay
      toast({
        title: "Generating your tattoo design...",
        description: "This may take a moment as we craft your unique design.",
      })

      await new Promise((resolve) => setTimeout(resolve, 3000))

      // Navigate to results page
      router.push("/assessment/results")
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1 bg-muted/30 py-12">
        <div className="container max-w-3xl">
          <div className="mb-8">
            <h1 className="font-tattoo mb-2 text-3xl font-bold tracking-tight md:text-4xl">Your Tattoo Journey</h1>
            <p className="text-lg text-muted-foreground">
              Answer these questions thoughtfully to help us create a tattoo design that truly represents your life
              story.
            </p>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                Step {currentStep + 1} of {steps.length}
              </span>
              <span className="text-sm font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="mt-2" />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{currentStepData.title}</CardTitle>
              <CardDescription>{currentStepData.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form className="space-y-6">
                  {currentStep === 0 && (
                    <>
                      <FormField
                        control={form.control}
                        name="defining_moment"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>What defining moment has shaped who you are today?</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Share a pivotal experience that changed your perspective or direction in life..."
                                className="min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              This could be a triumph, challenge, or realization that altered your path.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="life_philosophy"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>What personal philosophy or mantra guides your life decisions?</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Share the core beliefs or values that guide how you live..."
                                className="min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              This could be a quote, belief system, or personal truth you live by.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="greatest_challenge"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              What's the greatest challenge you've overcome, and how did it transform you?
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Describe a significant obstacle and how it changed you..."
                                className="min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              This could be a personal struggle, loss, or difficult period that you survived and grew
                              from.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {currentStep === 1 && (
                    <>
                      <FormField
                        control={form.control}
                        name="meaningful_symbols"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              What symbols, elements, or imagery hold deep personal meaning for you?
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Describe symbols that resonate with your identity or story..."
                                className="min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              These could be related to nature, culture, spirituality, family, or personal interests.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="personal_growth"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>How would you describe your personal growth journey?</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Share how you've evolved and what you've learned along the way..."
                                className="min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              This could include transformations in your outlook, values, or understanding of yourself
                              and others.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {currentStep === 2 && (
                    <>
                      <FormField
                        control={form.control}
                        name="tattoo_style"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Tattoo Style</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a tattoo style" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {tattooStyles.map((style) => (
                                  <SelectItem key={style.value} value={style.value}>
                                    {style.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormDescription>
                              Choose the artistic style that best represents your vision.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="color_palette"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Color Palette</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a color palette" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {colorOptions.map((option) => (
                                  <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormDescription>
                              Choose the colors that resonate with your story and style.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="placement"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Placement</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a placement" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {placementOptions.map((option) => (
                                  <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormDescription>Choose where you envision your tattoo being placed.</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {currentStep === 3 && (
                    <>
                      <FormField
                        control={form.control}
                        name="custom_elements"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Any specific elements you'd like to include in your design?</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Describe any specific imagery, text, or elements you'd like incorporated..."
                                className="min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              This could include specific imagery, quotes, names, or other elements.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="custom_image"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Upload a reference image (optional)</FormLabel>
                            <FormControl>
                              <Input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0]
                                  field.onChange(file)
                                }}
                              />
                            </FormControl>
                            <FormDescription>
                              Upload any reference images that might help inspire your design.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}
                </form>
              </Form>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={handleBack} disabled={currentStep === 0}>
                Back
              </Button>
              <Button onClick={handleNext} disabled={isSubmitting}>
                {currentStep === steps.length - 1 ? (isSubmitting ? "Generating..." : "Generate Design") : "Next"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}

