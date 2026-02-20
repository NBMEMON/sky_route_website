"use client"

import { FileText } from "lucide-react"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { FadeIn } from "@/components/animation/fade-in"

interface ServiceDocumentsProps {
  items: string[]
}

export function ServiceDocuments({ items }: ServiceDocumentsProps) {
  return (
    <SectionWrapper>
      <Container>
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="font-heading text-h2 text-neutral-900 mb-10 text-center">
              Required Documents
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <ul className="space-y-4">
              {items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <FileText className="w-6 h-6 text-sky-600 mt-0.5 flex-shrink-0" />
                  <span className="font-body text-body text-neutral-700">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </Container>
    </SectionWrapper>
  )
}
