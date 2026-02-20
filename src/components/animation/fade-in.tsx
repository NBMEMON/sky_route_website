"use client"

import { motion } from "framer-motion"
import { ANIMATION_DURATION, ANIMATION_EASING } from "@/lib/constants"

interface FadeInProps {
  children: React.ReactNode
  direction?: "up" | "down" | "none"
  delay?: number
  duration?: number
  className?: string
}

const directionOffset = {
  up: { y: 20 },
  down: { y: -20 },
  none: {},
}

export function FadeIn({
  children,
  direction = "up",
  delay = 0,
  duration = ANIMATION_DURATION,
  className,
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, ...directionOffset[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration,
        delay,
        ease: ANIMATION_EASING,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
