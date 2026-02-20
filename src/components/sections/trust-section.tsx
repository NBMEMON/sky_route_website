"use client"

import { motion } from "framer-motion"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { FadeIn } from "@/components/animation/fade-in"
import { StaggerChildren, staggerItem } from "@/components/animation/stagger-children"
import { trustMetrics } from "@/data/trust-metrics"

export function TrustSection() {
  return (
    <SectionWrapper background="white">
      <Container>
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 mb-4">
            Trusted by Hundreds of Clients
          </h2>
          <p className="text-lg text-neutral-500 max-w-2xl mx-auto">
            Our track record speaks for itself.
          </p>
        </FadeIn>

        <StaggerChildren className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {trustMetrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={staggerItem}
              className="text-center"
            >
              <p className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight text-sky-700">
                {metric.value}
              </p>
              <p className="mt-2 text-sm text-neutral-500 font-medium">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </StaggerChildren>
      </Container>
    </SectionWrapper>
  )
}
