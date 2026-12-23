'use client'

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { SafeImage } from '@/components/shared/SafeImage'
import { Counter } from '@/components/shared/Num'
import type { SiteImage } from '@/lib/site-data'

export type StoryItem = { id: string; title: string; text: string; image: SiteImage; position?: string }

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/** Scroll window (0-1 of the track) in which card `i` slides over card `i - 1`. Card 1: 0.10-0.42, card 2: 0.50-0.82. */
const windowFor = (i: number): [number, number] => {
  const start = 0.1 + (i - 1) * 0.4
  return [start, start + 0.32]
}
/** 0 before the window, 1 after it, linear inside it. */
const phase = (p: number, i: number) => {
  const [s, e] = windowFor(i)
  return clamp01((p - s) / (e - s))
}

function StoryCard({
  item,
  index,
  total,
  progress,
  reduce,
}: {
  item: StoryItem
  index: number
  total: number
  progress: MotionValue<number>
  reduce: boolean
}) {
  // Sliding in: card 0 is already in place; later cards rise from below the stage.
  const slideY = useTransform(progress, (p) => (index === 0 || reduce ? '0%' : `${(1 - phase(p, index)) * 108}%`))
  const fadeIn = useTransform(progress, (p) => (index === 0 || !reduce ? 1 : phase(p, index)))

  // Being covered: each later card that arrives pushes this one a step back (smaller, higher, dimmer),
  // so the earlier cards stay partly visible as a stack underneath.
  const depth = (p: number) => {
    let d = 0
    for (let j = index + 1; j < total; j++) d += phase(p, j)
    return d
  }
  const scale = useTransform(progress, (p) => (reduce ? 1 : 1 - depth(p) * 0.045))
  const lift = useTransform(progress, (p) => (reduce ? 0 : -depth(p) * 12))
  const dim = useTransform(progress, (p) => Math.min(depth(p), 2) * 0.2)

  return (
    <motion.article
      aria-labelledby={`story-card-${item.id}`}
      className="absolute inset-0 origin-top will-change-transform"
      style={{ zIndex: index + 1, y: slideY, opacity: fadeIn }}
    >
      <motion.div
        className="relative flex h-full origin-top flex-col overflow-hidden rounded-[28px] border border-hairline bg-pine text-mist shadow-[0_-18px_44px_-24px_rgba(14,24,19,0.75)] md:grid md:grid-cols-[5fr_7fr]"
        style={{ scale, y: lift }}
      >
        <div className="flex flex-1 flex-col justify-center gap-3 p-6 md:gap-4 md:p-10 lg:p-12">
          <p className="flex items-center gap-3 text-mist" aria-hidden="true">
            <Counter current={index + 1} total={total} />
            <span className="h-px w-10 bg-gold" />
          </p>
          <h3 id={`story-card-${item.id}`} className="text-balance font-serif text-2xl leading-tight md:text-4xl">
            {item.title}
          </h3>
          <p className="max-w-[36ch] text-pretty leading-relaxed text-mist/85 md:text-lg">{item.text}</p>
        </div>

        <div className="relative order-first h-[44%] shrink-0 md:order-none md:h-full">
          <SafeImage
            src={item.image.src}
            alt={item.image.alt}
            fill
            priority={index === 0}
            sizes="(min-width: 1360px) 700px, (min-width: 768px) 58vw, 100vw"
            style={item.position ? { objectPosition: item.position } : undefined}
            className="object-cover"
          />
        </div>

        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-forest" style={{ opacity: dim }} />
      </motion.div>
    </motion.article>
  )
}

/**
 * Sticky stacked cards. A tall track holds one sticky stage; page scroll (useScroll) drives each card
 * sliding over the previous one, and every card carries its own photograph and text, so they always
 * change together. Normal scrolling only: no autoplay, no wheel or touch interception.
 */
export function StoryCards({ items }: { items: StoryItem[] }) {
  const reduce = !!useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const total = items.length
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 80px', 'end end'] })

  return (
    <div ref={trackRef} className="relative h-[240svh]">
      <div className="sticky top-20 pt-6">
        <div className="relative h-[clamp(420px,calc(100svh-7.5rem),640px)]">
          {items.map((it, i) => (
            <StoryCard key={it.id} item={it} index={i} total={total} progress={scrollYProgress} reduce={reduce} />
          ))}
        </div>
      </div>
    </div>
  )
}
