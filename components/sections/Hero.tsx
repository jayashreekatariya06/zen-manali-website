'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { ANY_MOTION, registerGsap } from '@/lib/gsap'
import { BookingBar } from '@/components/booking/BookingBar'
import { HeroVideo } from './HeroVideo'
import { SplitText } from '@/components/shared/SplitText'
import { DUR, HERO_DELAY, OFFSET, easeOutExpo } from '@/lib/motion'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const dimRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // Cinematic exit: the hero slowly deepens into deodar pine as the next section rises over it.
  useEffect(() => {
    const { gsap } = registerGsap()
    const mm = gsap.matchMedia()
    mm.add(ANY_MOTION, () => {
      gsap.to(dimRef.current, {
        opacity: 0.7,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={ref} id="top" aria-label="Welcome to Zen Manali" className="relative min-h-[100svh] overflow-hidden bg-pine">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: imgY }}>
        <div className="absolute inset-0 animate-kenburns will-change-transform">
          <HeroVideo />
        </div>
      </motion.div>

      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-pine/65 via-pine/25 to-pine/85" />
      <div ref={dimRef} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-pine opacity-0" />
      <motion.div
        className="container-zen relative z-10 flex min-h-[100svh] flex-col justify-end gap-8 pb-14 pt-32 md:pb-16"
        style={reduce ? undefined : { y: contentY, opacity: fade }}
      >
        <motion.div
          aria-hidden="true"
          className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 text-mist/80 lg:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: HERO_DELAY + 0.7, duration: DUR.slow, ease: easeOutExpo }}
        >
          <span className="eyebrow text-[10px] [writing-mode:vertical-rl]">Scroll</span>
          <span className="relative h-14 w-px overflow-hidden bg-mist/25">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-cue bg-gold" />
          </span>
        </motion.div>
        <div className="flex max-w-5xl flex-col gap-5">
          <motion.p
            className="eyebrow flex items-center gap-3 text-ash [text-shadow:0_1px_10px_rgba(38,59,50,0.85)]"
            initial={{ opacity: 0, y: reduce ? 0 : OFFSET.sm }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: HERO_DELAY + 0.2, duration: DUR.base, ease: easeOutExpo }}
          >
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            Old Manali · 400m from Hadimba Temple
          </motion.p>
          <h1 className="text-balance font-serif text-3xl leading-[1.1] tracking-tight text-mist sm:text-4xl lg:text-[52px]">
            <SplitText text="Where Deodars Meet Snow" immediate delay={HERO_DELAY} accentWords={[3]} accentTone="dark" />
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : OFFSET.lg }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: HERO_DELAY + 0.4, duration: DUR.slow, ease: easeOutExpo }}
        >
          <BookingBar />
        </motion.div>
      </motion.div>
    </section>
  )
}
