'use client'

import { MotionConfig } from 'framer-motion'

/** Applies the visitor's prefers-reduced-motion setting to every Framer Motion animation. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
