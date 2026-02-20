"use client"

import { CheckCircle } from "lucide-react"
import { motion } from "framer-motion"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { StaggerChildren, staggerItem } from "@/components/animation/stagger-children"

interface ServiceEligibilityProps {
  items: string[]
}

export function ServiceEligibility({ items }: ServiceEligibilityProps) {
  return (
    <SectionWrapper background="surface">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 mb-10 text-center">
            Eligibility Criteria
          </h2>

          <StaggerChildren className="space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="flex items-start gap-3"
              >
                <CheckCircle className="w-5 h-5 text-sky-700 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-600 leading-relaxed">
                  {item}
                </span>
              </motion.div>
            ))}
          </StaggerChildren>
        </div>
      </Container>
    </SectionWrapper>
  )
}
