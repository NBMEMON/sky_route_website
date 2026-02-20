"use client"

import { motion } from "framer-motion"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { FadeIn } from "@/components/animation/fade-in"
import { StaggerChildren, staggerItem } from "@/components/animation/stagger-children"
import { processSteps } from "@/data/process-steps"

export function ProcessSection() {
  return (
    <SectionWrapper background="surface">
      <Container>
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-neutral-500 max-w-2xl mx-auto">
            Our streamlined process makes your visa journey simple
            and stress-free.
          </p>
        </FadeIn>

        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step) => (
            <motion.div
              key={step.step}
              variants={staggerItem}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-sky-50 text-sky-700 font-heading font-semibold text-lg mb-4">
                {step.step}
              </div>
              <h3 className="font-heading text-lg font-semibold text-neutral-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </StaggerChildren>
      </Container>
    </SectionWrapper>
  )
}
