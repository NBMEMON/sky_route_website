import { Suspense } from "react"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { createMetadata } from "@/lib/metadata"
import { siteConfig } from "@/lib/constants"
import { PageHeader } from "@/components/layout/page-header"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { ConsultationForm } from "@/components/sections/consultation-form"
import { FadeIn } from "@/components/animation/fade-in"

export const metadata = createMetadata({
  title: "Book a Consultation",
  description:
    "Book a free consultation with SkyRoute's visa experts. Get personalized guidance for your study visa, visit visa, or family reunion visa application.",
  path: "/consultation",
})

export default function ConsultationPage() {
  return (
    <>
      <PageHeader
        title="Book a Consultation"
        subtitle="Fill out the form below and our visa experts will get back to you within 24 hours."
      />

      <SectionWrapper>
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-h3 font-heading font-semibold text-neutral-900 mb-6">
                  Consultation Request Form
                </h2>
                <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-neutral-100" />}>
                  <ConsultationForm />
                </Suspense>
              </div>
            </div>

            <div className="lg:col-span-1">
              <FadeIn direction="up" delay={0.2}>
                <div className="space-y-4">
                  <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
                    <h3 className="text-h4 font-heading font-semibold text-neutral-900 mb-4">
                      Contact Information
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50">
                          <Phone className="h-5 w-5 text-sky-600" />
                        </div>
                        <div>
                          <p className="text-body-sm font-medium text-neutral-900">Phone</p>
                          <a
                            href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                            className="text-body-sm text-sky-600 hover:underline"
                          >
                            {siteConfig.phone}
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50">
                          <Mail className="h-5 w-5 text-sky-600" />
                        </div>
                        <div>
                          <p className="text-body-sm font-medium text-neutral-900">Email</p>
                          <a
                            href={`mailto:${siteConfig.email}`}
                            className="text-body-sm text-sky-600 hover:underline"
                          >
                            {siteConfig.email}
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50">
                          <MapPin className="h-5 w-5 text-sky-600" />
                        </div>
                        <div>
                          <p className="text-body-sm font-medium text-neutral-900">Address</p>
                          <p className="text-body-sm text-neutral-600">{siteConfig.address}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50">
                          <Clock className="h-5 w-5 text-sky-600" />
                        </div>
                        <div>
                          <p className="text-body-sm font-medium text-neutral-900">Working Hours</p>
                          <p className="text-body-sm text-neutral-600">{siteConfig.workingHours}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </Container>
      </SectionWrapper>
    </>
  )
}
