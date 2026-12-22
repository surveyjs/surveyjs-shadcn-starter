import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import registry from "@/registry.json"

const geist = Geist({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const title = "shadcn/ui multi-step form from JSON | SurveyJS starter"
const description =
  "A multi-step shadcn/ui form rendered from JSON at runtime: conditional logic, dynamic rows, calculated totals and validation. MIT."

// The share image is app/opengraph-image.png (+ .alt.txt): Next.js adds its tags and
// makes its URL absolute with metadataBase — the registry's homepage, the one place
// the host is defined.
export const metadata: Metadata = {
  metadataBase: new URL(registry.homepage),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "surveyjs-shadcn-starter",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", geist.variable)}
    >
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
