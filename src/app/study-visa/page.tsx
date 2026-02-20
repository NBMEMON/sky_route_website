import { notFound } from "next/navigation"
import { getServiceBySlug } from "@/data/services"
import { createMetadata } from "@/lib/metadata"
import { ServiceHero } from "@/components/sections/service-hero"
import { ServiceOverview } from "@/components/sections/service-overview"
import { ServiceEligibility } from "@/components/sections/service-eligibility"
import { ServiceDocuments } from "@/components/sections/service-documents"
import { ServiceProcess } from "@/components/sections/service-process"
import { CtaSection } from "@/components/sections/cta-section"

const service = getServiceBySlug("study-visa")

export const metadata = createMetadata({
  title: service?.title ?? "Study Visa",
  description: service?.shortDescription ?? "",
  path: "/study-visa",
})

export default function StudyVisaPage() {
  if (!service) return notFound()

  return (
    <>
      <ServiceHero title={service.title} subtitle={service.heroSubtitle} />
      <ServiceOverview paragraphs={service.overview} />
      <ServiceEligibility items={service.eligibility} />
      <ServiceDocuments items={service.documents} />
      <ServiceProcess steps={service.process} />
      <CtaSection />
    </>
  )
}
