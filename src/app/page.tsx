import { Hero } from "@/components/sections/hero"
import { ServicesPreview } from "@/components/sections/services-preview"
import { TrustSection } from "@/components/sections/trust-section"
import { ProcessSection } from "@/components/sections/process-section"
import { Testimonials } from "@/components/sections/testimonials"
import { CtaSection } from "@/components/sections/cta-section"

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <TrustSection />
      <ProcessSection />
      <Testimonials />
      <CtaSection />
    </>
  )
}
