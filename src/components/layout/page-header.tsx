"use client"

import { Container } from "@/components/ui/container"
import { FadeIn } from "@/components/animation/fade-in"

interface PageHeaderProps {
  title: string
  subtitle?: string
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="bg-neutral-50 py-16 sm:py-20 lg:py-24">
      <Container>
        <FadeIn>
          <h1 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900 text-center">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-lg text-neutral-500 text-center max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </FadeIn>
      </Container>
    </section>
  )
}
