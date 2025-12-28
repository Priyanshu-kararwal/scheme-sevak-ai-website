import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "SchemeSevak AI – Find Government Schemes You Are Eligible For",
  description:
    "Instantly discover government schemes you qualify for. No paperwork, no confusion – just clear benefits tailored to you.",
  keywords: ["government schemes", "benefits", "eligibility", "India", "welfare", "subsidies"],
  authors: [{ name: "SchemeSevak AI" }],
  openGraph: {
    title: "SchemeSevak AI – Find Government Schemes You Are Eligible For",
    description: "Instantly discover government schemes you qualify for.",
    type: "website",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#1e40af",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
