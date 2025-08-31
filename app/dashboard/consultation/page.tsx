"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, Clock, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ConsultationPage() {
  const { toast } = useToast()
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Consultation requested",
        description: "A tattoo artist will contact you soon to confirm your appointment.",
      })
      setIsSubmitting(false)
    }, 1500)
  }

  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-tattoo text-gold mb-2">Professional Consultation</h1>
          <p className="text-gray-400">Connect with a professional tattoo artist to discuss your design</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card className="border-gold/20 bg-black/90 text-white shadow-gold/20 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gold text-2xl">Book a Consultation</CardTitle>
                <CardDescription className="text-gray-400">
                  Fill out the form below to schedule a consultation with a tattoo artist
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="design" className="text-gold">
                      Design to Discuss
                    </Label>
                    <Select required>
                      <SelectTrigger className="bg-gray-900 border-gold/30 focus:border-gold text-white">
                        <SelectValue placeholder="Select a design" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border-gold/30 text-white">
                        <SelectItem value="recent">Most Recent Design</SelectItem>
                        <SelectItem value="custom">Upload Custom Design</SelectItem>
                        <SelectItem value="none">No Design Yet (Idea Discussion)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="artist-type" className="text-gold">
                      Artist Specialty
                    </Label>
                    <Select required>
                      <SelectTrigger className="bg-gray-900 border-gold/30 focus:border-gold text-white">
                        <SelectValue placeholder="Select artist specialty" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border-gold/30 text-white">
                        <SelectItem value="traditional">Traditional</SelectItem>
                        <SelectItem value="japanese">Japanese (Irezumi)</SelectItem>
                        <SelectItem value="realism">Realism</SelectItem>
                        <SelectItem value="blackwork">Blackwork</SelectItem>
                        <SelectItem value="any">Any Specialty</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date" className="text-gold">
                        Preferred Date
                      </Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full bg-gray-900 border-gold/30 focus:border-gold text-white justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : "Select a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 bg-gray-900 border-gold/30">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            initialFocus
                            className="bg-gray-900 text-white"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time" className="text-gold">
                        Preferred Time
                      </Label>
                      <Select required>
                        <SelectTrigger className="bg-gray-900 border-gold/30 focus:border-gold text-white">
                          <SelectValue placeholder="Select a time" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-900 border-gold/30 text-white">
                          <SelectItem value="morning">Morning (9AM - 12PM)</SelectItem>
                          <SelectItem value="afternoon">Afternoon (12PM - 5PM)</SelectItem>
                          <SelectItem value="evening">Evening (5PM - 9PM)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes" className="text-gold">
                      Consultation Notes
                    </Label>
                    <Textarea
                      id="notes"
                      placeholder="Describe what you'd like to discuss during the consultation..."
                      className="bg-gray-900 border-gold/30 focus:border-gold text-white min-h-[100px]"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gold hover:bg-gold/80 text-black font-bold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Request Consultation"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="border-gold/20 bg-black/90 text-white shadow-gold/20 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gold text-xl">Why Get a Consultation?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Clock className="h-5 w-5 text-gold" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-white font-medium">Expert Advice</h3>
                    <p className="text-gray-400 text-sm">
                      Get professional input on your design, placement, and sizing
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Clock className="h-5 w-5 text-gold" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-white font-medium">Custom Modifications</h3>
                    <p className="text-gray-400 text-sm">
                      Have an artist suggest tweaks to make your design even better
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Clock className="h-5 w-5 text-gold" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-white font-medium">Placement Visualization</h3>
                    <p className="text-gray-400 text-sm">
                      Discuss how your tattoo will look on your specific body part
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Clock className="h-5 w-5 text-gold" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-white font-medium">Pain & Aftercare</h3>
                    <p className="text-gray-400 text-sm">Learn about the tattooing process and proper aftercare</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-center pt-2">
                <p className="text-gold text-sm font-medium">Included with Studio Plan</p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

