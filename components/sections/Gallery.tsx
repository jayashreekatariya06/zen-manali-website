'use client'

import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Eyebrow } from '@/components/shared/Eyebrow'
import { Reveal } from '@/components/shared/Reveal'
import { SafeImage } from '@/components/shared/SafeImage'
import { SplitText } from '@/components/shared/SplitText'
import { DELAY, easeOutExpo } from '@/lib/motion'
import { galleryFeatured } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { GalleryOverlay } from './GalleryOverlay'

/** Time each photograph stays on screen before the showcase slides on by itself. */
const INTERVAL_MS = 3000

const pad = (n: number) => String(n).padStart(2, '0')

const arrow =
  'absolute top-1/2 z-10 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-mist/30 bg-forest/50 text-mist backdrop-blur-sm transition-colors duration-300 ease-out hover:border-gold-hover hover:bg-gold-hover hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'

/**
 * Homepage gallery: a single-frame showcase that slides to the next photograph every 3 s. Arrows and dots allow manual
 * browsing (and restart the countdown). Autoplay pauses on hover or focus, while the full-screen gallery is open,
 * off-screen or in a hidden tab, and is off for visitors who prefer reduced motion. The frame (or "View all photos")
 * opens the full-screen gallery overlay.
 */
export function Gallery() {
  const total = galleryFeatured.length
  const reduce = useReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const inView = useInView(frameRef, { margin: '0px 0px -10% 0px' })
  const triggerRef = useRef<HTMLElement | null>(null)
  const [[index, dir], setSlide] = useState<[number, number]>([0, 1])
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [tabVisible, setTabVisible] = useState(true)
  const [open, setOpen] = useState(false)

  const go = useCallback(
    (to: number, d: number) => setSlide([((to % total) + total) % total, d]),
    [total],
  )
  const step = useCallback((d: number) => setSlide(([i]) => [(i + d + total) % total, d]), [total])

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const playing = !reduce && inView && tabVisible && !hovered && !focused && !open

  // One timer per photograph: any change of `index` (auto or manual) restarts the 3 s countdown.
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => step(1), INTERVAL_MS)
    return () => window.clearTimeout(id)
  }, [playing, index, step])

  // Warm the next photograph so the slide never reveals an empty frame.
  useEffect(() => {
    const img = new window.Image()
    img.src = galleryFeatured[(index + 1) % total].src
  }, [index, total])

  const openOverlay = useCallback((trigger: HTMLElement) => {
    triggerRef.current = trigger
    setOpen(true)
  }, [])
  const closeOverlay = useCallback(() => {
    setOpen(false)
    window.requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  const current = galleryFeatured[index]

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="grain grain-dark relative isolate overflow-hidden bg-pine py-14 text-mist sm:py-16 lg:py-20">
      <div className="container-zen flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-center gap-5 text-center">
          <Eyebrow tone="dark">The Zen Collection</Eyebrow>
          <h2 id="gallery-title" className="text-balance font-serif text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] tracking-[-0.025em] text-mist">
            <SplitText text="Moments at Zen Manali" accentWords={[2]} accentTone="dark" />
          </h2>
          <Reveal as="p" delay={DELAY.text} className="max-w-md text-pretty leading-relaxed text-mist/90">
            A glimpse into our spaces, views and experiences.
          </Reveal>
        </div>

        <Reveal delay={DELAY.text}>
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Zen Manali photo showcase"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false)
            }}
            className="mx-auto w-full max-w-5xl"
          >
            {/* Fixed-size frame: the section height never changes between photographs. */}
            <div ref={frameRef} className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-forest shadow-[0_30px_60px_-36px_rgba(14,24,19,0.8)] sm:aspect-[16/10] md:aspect-[16/9]">
              <AnimatePresence initial={false} custom={dir}>
                <motion.div
                  key={current.src}
                  custom={dir}
                  className="absolute inset-0"
                  initial={{ opacity: reduce ? 0 : 1, x: reduce ? 0 : `${dir * 100}%` }}
                  animate={{ opacity: 1, x: '0%' }}
                  exit={{ opacity: reduce ? 0 : 1, x: reduce ? 0 : `${dir * -100}%` }}
                  transition={{ duration: reduce ? 0.2 : 0.8, ease: easeOutExpo }}
                >
                  <button
                    type="button"
                    onClick={(e) => openOverlay(e.currentTarget)}
                    aria-haspopup="dialog"
                    aria-label={`View all photos. Showing: ${current.caption}`}
                    className="absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
                  >
                    <SafeImage
                      src={current.src}
                      alt={current.alt}
                      fill
                      priority={index === 0}
                      sizes="(min-width: 1088px) 1024px, 100vw"
                      draggable={false}
                      style={current.position ? { objectPosition: current.position } : undefined}
                      className="select-none object-cover"
                    />
                  </button>
                </motion.div>
              </AnimatePresence>

              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-1/4 bg-gradient-to-t from-forest/65 to-transparent" />

              {/* Counter badge */}
              <p className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-gold/50 bg-forest/60 px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] text-gold-hover backdrop-blur-sm sm:left-5 sm:top-5" aria-hidden="true">
                <span>{pad(index + 1)}</span>
                <span className="h-px w-3 bg-gold" />
                <span className="text-gold/80">{pad(total)}</span>
              </p>
              <p className="sr-only" aria-live="off">
                Photo {index + 1} of {total}: {current.caption}
              </p>

              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={cn(arrow, 'left-3 sm:left-4')}>
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className={cn(arrow, 'right-3 sm:right-4')}>
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>

              {/* Dots: the current one stretches into a gold bar */}
              <div className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-1 sm:bottom-5">
                {galleryFeatured.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => i !== index && go(i, i > index ? 1 : -1)}
                    aria-label={`Show photo ${i + 1}: ${img.caption}`}
                    aria-current={i === index ? 'true' : undefined}
                    className="group flex h-6 cursor-pointer items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-gold"
                  >
                    <span
                      className={cn(
                        'block h-[3px] rounded-full transition-[width,background-color] duration-500 ease-out',
                        i === index ? 'w-8 bg-gold' : 'w-3 bg-mist/50 group-hover:bg-mist/80',
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={DELAY.text} className="flex justify-center">
          <button
            type="button"
            onClick={(e) => openOverlay(e.currentTarget)}
            aria-haspopup="dialog"
            className="group/viewall inline-flex cursor-pointer items-center gap-3 border border-gold/60 px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-mist transition-colors duration-300 ease-out hover:border-gold-hover hover:bg-gold-hover hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            View all photos
            <ArrowRight className="size-4 transition-transform duration-300 ease-out group-hover/viewall:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
          </button>
        </Reveal>
      </div>

      <GalleryOverlay open={open} initialIndex={null} onClose={closeOverlay} />
    </section>
  )
}
