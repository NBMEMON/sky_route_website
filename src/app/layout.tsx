import type { Metadata } from "next"
import localFont from "next/font/local"
import { Inter } from "next/font/google"
import { siteConfig } from "@/lib/constants"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import "./globals.css"

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "SkyRoute - Trusted Visa Consultancy in Pakistan",
    template: "%s | SkyRoute Visa Consultancy",
  },
  description:
    "SkyRoute is a Karachi-based visa consultancy helping Pakistani clients with study visas, visit visas, and family reunion visas. Expert guidance for UK, USA, Canada, Australia, and more.",
  keywords: [
    "visa consultancy",
    "Pakistan visa services",
    "study visa Pakistan",
    "visit visa Karachi",
    "family reunion visa",
    "SkyRoute",
  ],
  authors: [{ name: "SkyRoute Visa Consultancy" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "SkyRoute Visa Consultancy",
    title: "SkyRoute - Trusted Visa Consultancy in Pakistan",
    description:
      "Expert visa consultancy services for Pakistani clients. Study visas, visit visas, and family reunion visas for UK, USA, Canada, Australia, and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SkyRoute - Trusted Visa Consultancy in Pakistan",
    description:
      "Expert visa consultancy services for Pakistani clients.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: siteConfig.name + " Visa Consultancy",
              description: "Expert visa consultancy services for Pakistani clients. Study visas, visit visas, and family reunion visas.",
              url: "https://skyroute.pk",
              telephone: siteConfig.phone,
              email: siteConfig.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: "Suite 401, Business Avenue, Shahrah-e-Faisal",
                addressLocality: "Karachi",
                addressRegion: "Sindh",
                addressCountry: "PK",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "18:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "10:00",
                  closes: "14:00",
                },
              ],
              sameAs: [
                siteConfig.socialLinks.facebook,
                siteConfig.socialLinks.instagram,
                siteConfig.socialLinks.linkedin,
              ].filter(Boolean),
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-body antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
