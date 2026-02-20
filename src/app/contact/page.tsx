import Link from "next/link"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { createMetadata } from "@/lib/metadata"
import { siteConfig } from "@/lib/constants"
import { PageHeader } from "@/components/layout/page-header"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { FadeIn } from "@/components/animation/fade-in"

export const metadata = createMetadata({
  title: "Contact Us",
  description:
    "Get in touch with SkyRoute Visa Consultancy. Visit our Karachi office, call us, or send an email. We are here to help with your visa needs.",
  path: "/contact",
})

const contactDetails = [
  {
    icon: MapPin,
    title: "Office Address",
    content: siteConfig.address,
    href: undefined,
  },
  {
    icon: Phone,
    title: "Phone Number",
    content: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`,
  },
  {
    icon: Mail,
    title: "Email Address",
    content: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Clock,
    title: "Working Hours",
    content: siteConfig.workingHours,
    href: undefined,
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="We would love to hear from you. Reach out to us through any of the channels below."
      />

      <SectionWrapper>
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              {contactDetails.map((item, i) => (
                <FadeIn key={item.title} delay={i * 0.1}>
                  <div className="flex items-start gap-4 rounded-xl border border-neutral-100 bg-white p-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-50">
                      <item.icon className="h-6 w-6 text-sky-700" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-neutral-900">
                        {item.title}
                      </h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-1 block text-sky-700 hover:underline"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="mt-1 text-neutral-500">{item.content}</p>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.2}>
              <div className="flex flex-col items-center justify-center rounded-xl bg-neutral-50 p-8 text-center h-full">
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
                  Ready to Get Started?
                </h2>
                <p className="mt-3 text-lg text-neutral-500 max-w-md">
                  Book a free consultation with our visa experts and take the
                  first step towards your international journey.
                </p>
                <Link
                  href="/consultation"
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-sky-700 text-white font-medium px-8 py-3.5 text-base transition-colors duration-300 hover:bg-sky-800"
                >
                  Book Free Consultation
                </Link>
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  )
}
