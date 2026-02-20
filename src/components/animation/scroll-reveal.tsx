"use client"

import { motion } from "framer-motion"
import { ANIMATION_DURATION, ANIMATION_EASING } from "@/lib/constants"

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: ANIMATION_DURATION,
        delay,
        ease: ANIMATION_EASING,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
