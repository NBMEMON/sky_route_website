"use client"

import Link from "next/link"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { FadeIn } from "@/components/animation/fade-in"

export function CtaSection() {
  return (
    <SectionWrapper background="surface">
      <Container>
        <FadeIn className="text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 mb-4">
            Ready to Start Your Visa Journey?
          </h2>
          <p className="text-lg text-neutral-500 mb-8">
            Take the first step toward your dream destination. Our expert
            consultants are ready to guide you through every stage.
          </p>
          <Link
            href="/consultation"
            className="inline-flex items-center justify-center rounded-xl bg-sky-700 text-white font-medium px-8 py-3.5 text-base transition-colors duration-300 hover:bg-sky-800"
          >
            Book Your Free Consultation
          </Link>
        </FadeIn>
      </Container>
    </SectionWrapper>
  )
}
