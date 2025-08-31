import type React from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { cn } from "@/lib/utils"
import "@/app/globals.css"
import { Mona_Sans as FontSans } from "next/font/google"
import { Oleo_Script as FontTattoo } from "next/font/google"
import { MobileAppBar } from "@/components/mobile-app-bar"
import { AuthProvider } from "@/lib/auth-context"
import { ChatSupport } from "@/components/chat-support"

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

// Custom tattoo-themed font (Oleo Script from Google Fonts)
const fontTattoo = FontTattoo({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-tattoo",
  display: "swap",
})

export const metadata = {
  title: "Tattzy - Custom Tattoo Design Generator",
  description: "Discover your perfect tattoo design based on your life journey",
  icons: {
    icon: "/favicon.ico",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-sans antialiased", fontSans.variable, fontTattoo.variable)}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <AuthProvider>
            <div className="container mx-auto max-w-screen-xl px-4 py-8">
              {children}
            </div>
            <MobileAppBar />
            <ChatSupport />
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

