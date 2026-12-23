'use client'

import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useState } from 'react'
import { SafeImage } from '@/components/shared/SafeImage'
import { Counter } from '@/components/shared/Num'
import { DUR, OFFSET, easeOutExpo, swapText } from '@/lib/motion'
import type { SiteImage } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export type FeatureItem = { id: string; title: string; text: string; image: SiteImage; position?: string }

const imageV: Variants = {
  enter: (d: number) => ({ opacity: 0, x: d * 80, scale: 1.04 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (d: number) => ({ opacity: 0, x: d * -80, scale: 1 }),
}

const arrowBtn =
  'flex size-11 items-center justify-center rounded-full border border-hairline-light text-forest transition-colors duration-300 hover:border-gold-deep hover:text-gold-deep disabled:pointer-events-none disabled:opacity-40'

/**
 * One compact feature showcase: text on the left, one landscape photograph on the right.
 * Arrows, dots, keyboard and drag/swipe move between the features. Nothing ever changes on its own:
 * no autoplay, no timers, and it does not loop past the first or last feature.
 */
export function FeatureSlider({ items }: { items: FeatureItem[] }) {
  const reduce = useReducedMotion()
  const [[index, dir], setState] = useState<[number, number]>([0, 1])
  const total = items.length
  const item = items[index]

  const go = useCallback(
    (d: number) => setState(([i]) => (i + d < 0 || i + d >= total ? [i, d] : [i + d, d])),
    [total],
  )
  const goTo = (n: number) => setState(([i]) => [n, n >= i ? 1 : -1])


  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="What makes Zen Manali"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12"
    >
      {/* Photograph: stays first on mobile, right-hand side on desktop */}
      <div className="lg:order-2 lg:col-span-7">
        <div className="relative h-[240px] touch-pan-y overflow-hidden rounded-[28px] bg-forest shadow-[0_30px_60px_-34px_rgba(38,59,50,0.6)] sm:h-[320px] lg:h-[430px]">
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={item.id}
              custom={dir}
              variants={imageV}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduce ? 0.2 : DUR.slow, ease: easeOutExpo }}
              drag={reduce ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70 || info.velocity.x < -500) go(1)
                else if (info.offset.x > 70 || info.velocity.x > 500) go(-1)
              }}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            >
              <SafeImage
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(min-width: 1360px) 740px, (min-width: 1024px) 55vw, 100vw"
                priority={index === 0}
                draggable={false}
                style={item.position ? { objectPosition: item.position } : undefined}
                className="pointer-events-none select-none object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Text, counter and controls */}
      <div className="flex flex-col gap-6 lg:order-1 lg:col-span-5">
        <div className="flex items-center gap-4" aria-hidden="true">
          <Counter current={index + 1} total={total} tone="light" className="text-2xl text-pine" />
          <span className="h-px w-10 bg-gold" />
        </div>

        <div className="min-h-[8.5rem] lg:min-h-[9.5rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={item.id} exit={swapText.exit} className="flex flex-col gap-4">
              <motion.h3
                initial={{ opacity: 0, y: reduce ? 0 : OFFSET.md }}
                animate={swapText.animate}
                transition={{ duration: reduce ? 0.2 : DUR.base, ease: easeOutExpo }}
                className="text-balance font-serif text-3xl leading-tight md:text-4xl"
              >
                {item.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: reduce ? 0 : OFFSET.sm }}
                animate={swapText.animate}
                transition={{ duration: reduce ? 0.2 : DUR.base, ease: easeOutExpo, delay: reduce ? 0 : 0.08 }}
                className="max-w-[38ch] text-pretty text-lg leading-relaxed text-forest/80"
              >
                {item.text}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center" role="group" aria-label="Choose a feature">
            {items.map((it, i) => (
              <button
                key={it.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show feature ${i + 1} of ${total}: ${it.title}`}
                aria-current={i === index ? 'true' : undefined}
                className="group flex h-11 items-center px-1.5"
              >
                <span className={cn('block h-[3px] rounded-full transition-all duration-500 ease-out', i === index ? 'w-12 bg-gold' : 'w-6 bg-taupe group-hover:bg-smoky')} />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous feature" disabled={index === 0} className={arrowBtn}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next feature" disabled={index === total - 1} className={arrowBtn}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
