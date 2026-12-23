'use client'

import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { easeOutExpo } from '@/lib/motion'
import { NumUnit } from '@/components/shared/Num'

export function CountUp({ to, decimals = 0, suffix = '', duration = 1.8 }: { to: number; decimals?: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setValue(to)
      return
    }
    const controls = animate(0, to, { duration, ease: easeOutExpo, onUpdate: setValue })
    return () => controls.stop()
  }, [inView, reduce, to, duration])

  return (
    <span ref={ref} aria-label={`${to.toFixed(decimals)}${suffix}`}>
      <span aria-hidden="true">
        {value.toFixed(decimals)}
        <NumUnit>{suffix}</NumUnit>
      </span>
    </span>
  )
}
