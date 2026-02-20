"use client"

import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { ScrollReveal } from "@/components/animation/scroll-reveal"

interface ServiceOverviewProps {
  paragraphs: string[]
}

export function ServiceOverview({ paragraphs }: ServiceOverviewProps) {
  return (
    <SectionWrapper>
      <Container>
        <ScrollReveal>
          <div className="max-w-3xl mx-auto space-y-6">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-body text-body-lg text-neutral-600"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </SectionWrapper>
  )
}
