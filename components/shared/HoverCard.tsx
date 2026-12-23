'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { HOVER_LIFT, easeOutExpo } from '@/lib/motion'
import { cn } from '@/lib/utils'

type HoverCardProps = {
  children: React.ReactNode
  className?: string
  /** Position in a group; drives the stagger. */
  index?: number
  /** Direction the card travels in from. */
  from?: 'up' | 'left' | 'right'
}

/** Image-card behaviour: travels in with a stagger, lifts on hover. Children can add `group-hover/card:scale-[1.06]` for the image zoom. */
export function HoverCard({ children, className, index = 0, from = 'up' }: HoverCardProps) {
  const reduce = useReducedMotion()
  const offset = from === 'left' ? { x: -64 } : from === 'right' ? { x: 64 } : { y: 56 }
  return (
    <motion.div
      className={cn('group/card', className)}
      initial={reduce ? { opacity: 0 } : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: reduce ? 0.4 : 1.1, ease: easeOutExpo, delay: index * 0.14 }}
      whileHover={reduce ? undefined : { y: HOVER_LIFT, transition: { duration: 0.4, ease: easeOutExpo } }}
    >
      {children}
    </motion.div>
  )
}
