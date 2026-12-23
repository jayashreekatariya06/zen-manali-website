'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { Fragment, useEffect, useRef, useState } from 'react'
import { DELAY, DUR, OFFSET, VIEWPORT, easeOutExpo } from '@/lib/motion'
import { cn } from '@/lib/utils'

type SplitTextProps = {
  text: string
  className?: string
  wordClassName?: string
  /** Seconds to wait before the first line appears. */
  delay?: number
  /** Animate immediately on mount instead of on entering the viewport. */
  immediate?: boolean
  /** Words (by index) to render in italic accent. */
  accentWords?: number[]
  /** `dark` renders the accent in Champagne Gold for Deep Pine backgrounds; default is Midnight Forest for Sage ones. */
  accentTone?: 'light' | 'dark'
}

/**
 * Heading reveal, line by line. Words are only wrapped so the component can see where the browser
 * broke the heading into lines: every word on a line fades up together and each following line
 * trails the one above by a short beat. There is no per-word stagger, no masking and no reflow
 * (opacity + a 16px transform only), and the heading stays ordinary, readable text for screen readers.
 */
export function SplitText({ text, className, wordClassName, delay = 0, immediate = false, accentWords = [], accentTone = 'light' }: SplitTextProps) {
  const reduce = useReducedMotion()
  const rootRef = useRef<HTMLSpanElement>(null)
  const words = text.split(' ')
  const [lines, setLines] = useState<number[]>(() => words.map(() => 0))

  // Work out which visual line each word landed on (and keep it current when the width or font changes).
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => {
      const els = Array.from(root.querySelectorAll<HTMLElement>('[data-word]'))
      let line = 0
      let lineTop = els[0]?.offsetTop ?? 0
      const next = els.map((el) => {
        if (el.offsetTop > lineTop + el.offsetHeight * 0.5) {
          line += 1
          lineTop = el.offsetTop
        }
        return line
      })
      setLines((prev) => (prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => ro.disconnect()
  }, [text])

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : OFFSET.md },
    show: (line: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? DUR.fast : DUR.slow, ease: easeOutExpo, delay: delay + (reduce ? 0 : line * DELAY.line) },
    }),
  }

  const trigger = immediate ? { animate: 'show' as const } : { whileInView: 'show' as const, viewport: VIEWPORT }

  return (
    <motion.span ref={rootRef} className={cn('block', className)} initial="hidden" {...trigger}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <motion.span
            data-word=""
            custom={lines[i] ?? 0}
            variants={variants}
            className={cn(
              'inline-block',
              accentWords.includes(i) && cn('font-serif italic', accentTone === 'dark' ? 'text-gold' : 'text-ink'),
              wordClassName,
            )}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </motion.span>
  )
}
