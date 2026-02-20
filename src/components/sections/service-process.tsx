"use client"

import { motion } from "framer-motion"
import { ProcessStep } from "@/types"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { StaggerChildren, staggerItem } from "@/components/animation/stagger-children"

interface ServiceProcessProps {
  steps: ProcessStep[]
}

export function ServiceProcess({ steps }: ServiceProcessProps) {
  return (
    <SectionWrapper background="surface">
      <Container>
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 mb-12 text-center">
          Application Process
        </h2>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {steps.map((step) => (
            <motion.div
              key={step.step}
              variants={staggerItem}
              className="rounded-xl border border-neutral-100 bg-white p-6"
            >
              <div className="flex items-start gap-4">
                <div className="bg-sky-50 text-sky-700 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="font-heading font-semibold">
                    {step.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-neutral-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerChildren>
      </Container>
    </SectionWrapper>
  )
}
