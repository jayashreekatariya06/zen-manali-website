'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { DUR, OFFSET, VIEWPORT, easeOutExpo } from '@/lib/motion'
import { cn } from '@/lib/utils'

type EyebrowProps = {
  children: React.ReactNode
  /** `light` = text on Soft Botanical Sage surfaces, `dark` = text on Deep Deodar Pine surfaces. */
  tone?: 'light' | 'dark'
  className?: string
}

/** Uppercase section label with a Champagne Gold hairline that draws itself in. It leads its heading by a beat. */
export function Eyebrow({ children, tone = 'light', className }: EyebrowProps) {
  const reduce = useReducedMotion()
  return (
    <motion.p
      className={cn('eyebrow flex items-center gap-3', tone === 'dark' ? 'text-mist' : 'text-ink', className)}
      initial={{ opacity: 0, y: reduce ? 0 : OFFSET.sm }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DUR.base, ease: easeOutExpo }}
    >
      <motion.span
        aria-hidden="true"
        className={cn('h-px w-10 origin-left', tone === 'dark' ? 'bg-gold' : 'bg-gold-deep')}
        initial={{ scaleX: reduce ? 1 : 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: DUR.slow, delay: 0.1, ease: easeOutExpo }}
      />
      {children}
    </motion.p>
  )
}
