"use client"

import { motion } from "framer-motion"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { FadeIn } from "@/components/animation/fade-in"
import { StaggerChildren, staggerItem } from "@/components/animation/stagger-children"
import { testimonials } from "@/data/testimonials"

export function Testimonials() {
  return (
    <SectionWrapper background="white">
      <Container>
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-neutral-500 max-w-2xl mx-auto">
            Hear from clients who successfully achieved their visa goals
            with SkyRoute.
          </p>
        </FadeIn>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.slice(0, 6).map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={staggerItem}
              className="rounded-xl border border-neutral-100 bg-white p-6"
            >
              <p className="text-neutral-600 leading-relaxed mb-4">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div>
                <p className="font-heading font-semibold text-neutral-900 text-sm">
                  {testimonial.clientName}
                </p>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {testimonial.service}
                </p>
              </div>
            </motion.div>
          ))}
        </StaggerChildren>
      </Container>
    </SectionWrapper>
  )
}
