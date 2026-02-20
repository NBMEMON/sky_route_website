"use client"

import { Container } from "@/components/ui/container"
import { FadeIn } from "@/components/animation/fade-in"

interface ServiceHeroProps {
  title: string
  subtitle: string
}

export function ServiceHero({ title, subtitle }: ServiceHeroProps) {
  return (
    <section className="bg-neutral-50 py-20 sm:py-24 lg:py-32">
      <Container>
        <FadeIn className="text-center max-w-3xl mx-auto">
          <h1 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900 mb-6">
            {title}
          </h1>
          <p className="text-lg text-neutral-500">{subtitle}</p>
        </FadeIn>
      </Container>
    </section>
  )
}
