'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useRef, useState } from 'react'
import { DUR, HOVER_LIFT, OFFSET, VIEWPORT, easeOutExpo } from '@/lib/motion'
import type { Review } from '@/lib/site-data'

const arrowClass =
  'flex size-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-mist transition-colors duration-300 hover:border-gold-hover hover:bg-gold-hover hover:text-forest disabled:cursor-default disabled:opacity-35 disabled:hover:border-hairline disabled:hover:bg-transparent disabled:hover:text-mist'

export function ReviewSlider({ reviews }: { reviews: Review[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const reduce = useReducedMotion()

  const goTo = (i: number) => {
    const el = track.current
    const card = el?.children[i] as HTMLElement | undefined
    if (!el || !card) return
    const pad = parseFloat(getComputedStyle(el).paddingLeft || '0')
    el.scrollBy({ left: card.getBoundingClientRect().left - el.getBoundingClientRect().left - pad, behavior: reduce ? 'auto' : 'smooth' })
  }

  const onScroll = () => {
    const el = track.current
    if (!el) return
    const left = el.getBoundingClientRect().left
    let best = 0
    let bestDist = Infinity
    Array.from(el.children).forEach((child, i) => {
      const d = Math.abs(child.getBoundingClientRect().left - left)
      if (d < bestDist) {
        bestDist = d
        best = i
      }
    })
    setActive(best)
  }

  return (
    <div className="flex flex-col gap-6">
      <ul
        ref={track}
        onScroll={onScroll}
        onMouseLeave={() => setHovered(null)}
        className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:-mx-12 md:px-12 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, i) => (
          <motion.li
            key={r.author}
            initial={{ opacity: 0, y: reduce ? 0 : OFFSET.md }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: DUR.base, ease: easeOutExpo, delay: i * 0.08 }}
            className="min-w-[85%] snap-start md:min-w-[46%] lg:min-w-0"
            onMouseEnter={() => setHovered(i)}
          >
            <motion.figure
              animate={{
                opacity: hovered !== null && hovered !== i ? 0.85 : 1,
                y: hovered === i && !reduce ? HOVER_LIFT : 0,
                boxShadow: hovered === i ? '0 14px 30px rgba(10, 16, 24, 0.35)' : '0 14px 30px rgba(10, 16, 24, 0)',
                borderColor: hovered === i ? 'rgba(180, 154, 112, 0.7)' : 'rgba(180, 154, 112, 0.28)',
              }}
              transition={{ duration: 0.35, ease: easeOutExpo }}
              className="flex h-full min-h-[14rem] flex-col gap-4 rounded-3xl border bg-forest p-6"
            >
              <div className="flex gap-1" role="img" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: r.rating }, (_, k) => (
                  <Star key={k} className="size-4 fill-gold text-gold" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="font-serif text-2xl leading-snug text-mist">{r.quote}</blockquote>
              <figcaption className="mt-auto flex flex-col text-sm text-ash">
                <span className="font-semibold text-mist">{r.author}</span>
                <span>{r.stay}</span>
                <span className="eyebrow mt-3 text-[10px] text-ash">{r.label}</span>
              </figcaption>
            </motion.figure>
          </motion.li>
        ))}
      </ul>

      <div className="flex items-center justify-center gap-4 lg:hidden">
        <button type="button" onClick={() => goTo(Math.max(0, active - 1))} disabled={active === 0} aria-label="Previous review" className={arrowClass}>
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-1">
          {reviews.map((r, i) => (
            <button key={r.author} type="button" onClick={() => goTo(i)} aria-label={`Show review ${i + 1} of ${reviews.length}`} aria-current={i === active ? 'true' : undefined} className="cursor-pointer px-1 py-3">
              <motion.span
                className="block h-1.5 rounded-full bg-gold"
                animate={{ width: i === active ? 28 : 8, opacity: i === active ? 1 : 0.3 }}
                transition={{ duration: 0.4, ease: easeOutExpo }}
              />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => goTo(Math.min(reviews.length - 1, active + 1))} disabled={active === reviews.length - 1} aria-label="Next review" className={arrowClass}>
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
