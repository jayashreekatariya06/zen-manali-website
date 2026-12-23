'use client'

import { motion } from 'framer-motion'
import { DUR, OFFSET, VIEWPORT, easeOutExpo, staggerContainer } from '@/lib/motion'

type Tag = 'div' | 'ul' | 'ol' | 'li' | 'p'

const item = {
  hidden: { opacity: 0, y: OFFSET.sm },
  show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: easeOutExpo } },
} as const

type StaggerProps = {
  children: React.ReactNode
  className?: string
  as?: Tag
  /** Gap between children, in seconds. Keep it short (0.05 - 0.1). */
  stagger?: number
  delay?: number
}

/** Reveals its <StaggerItem> children one after another, once, when it enters the viewport. */
export function Stagger({ children, className, as = 'div', stagger = 0.07, delay = 0 }: StaggerProps) {
  const Comp = motion[as]
  return (
    <Comp className={className} initial="hidden" whileInView="show" viewport={VIEWPORT} variants={staggerContainer(stagger, delay)}>
      {children}
    </Comp>
  )
}

export function StaggerItem({ children, className, as = 'div' }: { children: React.ReactNode; className?: string; as?: Tag }) {
  const Comp = motion[as]
  return (
    <Comp className={className} variants={item}>
      {children}
    </Comp>
  )
}
