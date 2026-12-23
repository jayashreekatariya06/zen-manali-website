'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { DUR, OFFSET, VIEWPORT, easeOutExpo } from '@/lib/motion'

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li' | 'section' | 'article' | 'p'
}

/** Paragraph / block reveal: soft fade with a small upward move, once, when it enters the viewport. */
export function Reveal({ children, className, delay = 0, y = OFFSET.md, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion()
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: reduce ? DUR.fast : DUR.base, ease: easeOutExpo, delay }}
    >
      {children}
    </Comp>
  )
}
