import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "Samyak Bharsakle - AI Engineer",
  description:
    "Portfolio of Samyak Bharsakle, AI Engineer specializing in agentic systems, RAG applications, and deep research agents.",
  generator: "v0.app",
  keywords: ["AI Engineer", "Machine Learning", "Artificial Intelligence", "Portfolio", "Samyak Bharsakle"],
  authors: [{ name: "Samyak Bharsakle" }],
  openGraph: {
    title: "Samyak Bharsakle - AI Engineer",
    description: "Portfolio of Samyak Bharsakle, AI Engineer specializing in agentic systems and AI applications.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
