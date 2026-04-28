import type { Metadata } from "next"
import { Inter, Fraunces } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
})

export const metadata: Metadata = {
  title: "Víctor Domingo Mayo · Psicólogo General Sanitario",
  description:
    "Acompañamiento psicológico para superar bloqueos emocionales y retomar las riendas de tu vida. Terapia personalizada, basada en la evidencia, en un entorno seguro y confidencial.",
  generator: "v0.app",
  openGraph: {
    title: "Víctor Domingo Mayo · Psicólogo General Sanitario",
    description:
      "Terapia psicológica personalizada para superar bloqueos emocionales y crecer personalmente.",
    type: "website",
    locale: "es_ES",
  },
}

export const viewport = {
  themeColor: "#f6f4ef",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
