"use client"

import Link from "next/link"
import { Container } from "@/components/ui/container"
import { FadeIn } from "@/components/animation/fade-in"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <Container>
        <FadeIn direction="up">
          <div className="max-w-3xl">
            <h1 className="font-heading text-5xl sm:text-6xl font-semibold tracking-tight text-neutral-900 mb-6">
              Your Trusted Partner for Visa Success
            </h1>

            <p className="text-lg sm:text-xl text-neutral-500 leading-relaxed mb-10 max-w-2xl">
              Expert visa consultation services for study, visit, and family
              reunion visas. We guide you through every step with personalized
              support and a proven track record.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/consultation"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-700 text-white font-medium px-8 py-3.5 text-base transition-colors duration-300 hover:bg-sky-800"
              >
                Book Consultation
              </Link>

              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 text-neutral-700 font-medium px-8 py-3.5 text-base transition-colors duration-300 hover:bg-neutral-50"
              >
                View Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
