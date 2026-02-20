"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Container } from "@/components/ui/container"
import { SectionWrapper } from "@/components/layout/section-wrapper"
import { FadeIn } from "@/components/animation/fade-in"
import { StaggerChildren, staggerItem } from "@/components/animation/stagger-children"
import { services } from "@/data/services"

export function ServicesPreview() {
  return (
    <SectionWrapper id="services" background="surface">
      <Container>
        <FadeIn className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-neutral-500 max-w-2xl mx-auto">
            Comprehensive visa assistance tailored to your needs.
          </p>
        </FadeIn>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <motion.div key={service.slug} variants={staggerItem}>
              <Link href={`/${service.slug}`} className="block group">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="bg-white rounded-xl border border-neutral-100 p-8 h-full transition-colors duration-300 group-hover:border-neutral-200"
                >
                  <h3 className="font-heading text-xl font-semibold text-neutral-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-neutral-500 mb-6 leading-relaxed">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sky-700 font-medium text-sm">
                    Learn more
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </StaggerChildren>
      </Container>
    </SectionWrapper>
  )
}
