'use client'

import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { SafeImage } from '@/components/shared/SafeImage'
import { DUR, HOVER_LIFT, OFFSET, VIEWPORT, easeOutExpo, swapText } from '@/lib/motion'
import { experienceSteps } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { Eyebrow } from '@/components/shared/Eyebrow'
import { Reveal } from '@/components/shared/Reveal'

type Step = (typeof experienceSteps)[number]

function StepCard({ step, index, onActive }: { step: Step; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const active = useInView(ref, { margin: '-45% 0px -45% 0px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])
  useEffect(() => {
    if (active) onActive(index)
  }, [active, index, onActive])

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0.5, clipPath: 'inset(12% 8% 12% 8% round 24px)', scale: 0.97 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)', scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: easeOutExpo }}
      whileHover={reduce ? undefined : { y: HOVER_LIFT, transition: { duration: 0.4, ease: easeOutExpo } }}
      className="group relative aspect-[16/11] overflow-hidden rounded-3xl bg-pine"
    >
      <motion.div
        className="absolute inset-[-6%] will-change-transform"
        style={reduce ? undefined : { y: imgY }}
        // Slow Ken Burns: eases 1.0 -> 1.04 while this step is active, then settles back when it is not.
        animate={{ scale: active && !reduce ? 1.04 : 1 }}
        transition={{ duration: active ? 9 : 1.4, ease: 'easeOut' }}
      >
        <SafeImage
          src={step.image.src}
          alt={step.image.alt}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.06]"
        />
      </motion.div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-pine/60 to-transparent" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl border border-transparent transition-colors duration-500 ease-out group-hover:border-gold/60" />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 text-mist md:p-7">
        <span className="rounded-full border border-hairline bg-pine/70 px-3 py-1.5 num text-[15px] leading-none backdrop-blur-md">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="font-serif text-xl md:text-2xl lg:hidden">{step.title}</h3>
      </div>
    </motion.div>
  )
}

export function Experience() {
  const [active, setActive] = useState(0)
  const stepsRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const total = experienceSteps.length
  const step = experienceSteps[active]

  // Vertical rail fills as the visitor scrolls through the four steps.
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 65%', 'end 65%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  return (
    <section id="experience" data-light="" aria-labelledby="experience-title" className="grain bg-sage-deep py-10 sm:py-12 md:py-14 lg:py-16 text-ink">
      <div className="container-zen grid gap-7 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <Eyebrow>The Zen Experience</Eyebrow>
          <h2 id="experience-title" className="sr-only">
            The Zen Experience
          </h2>

          <div className="hidden gap-8 lg:flex">
            <div className="flex shrink-0 flex-col gap-6" aria-live="polite">
              <span className="sr-only">
                Step {active + 1} of {total}
              </span>
              <ol aria-label="Experiences" className="relative flex flex-col gap-7 py-1 pl-7">
                <span aria-hidden="true" className="absolute bottom-1 left-0 top-1 w-px bg-forest/25" />
                <motion.span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 top-1 w-[2px] origin-top bg-gold"
                  style={{ scaleY: reduce ? (active + 1) / total : fill }}
                />
                {experienceSteps.map((s, i) => (
                  <li key={s.id} aria-current={i === active ? 'step' : undefined} className="relative">
                    <motion.span
                      aria-hidden="true"
                      className="absolute -left-7 top-1/2 size-[7px] -translate-x-[3px] -translate-y-1/2 rounded-full"
                      animate={{ backgroundColor: i === active ? '#1B2B24' : 'rgba(27,43,36,0.35)', scale: i === active ? 1.6 : 1 }}
                      transition={{ duration: 0.5, ease: easeOutExpo }}
                    />
                    <span
                      className={cn(
                        'num inline-block origin-left transition-[color,transform] duration-500 ease-out',
                        i === active ? 'scale-125 text-pine' : 'text-pine/55',
                        'text-2xl',
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="min-h-[13rem] flex-1">
              <AnimatePresence mode="wait">
                <motion.div key={step.id} className="flex flex-col gap-4" exit={swapText.exit}>
                  <motion.p
                    initial={{ opacity: 0, y: reduce ? 0 : OFFSET.md }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: DUR.base, ease: easeOutExpo }}
                    className="text-balance font-serif text-section text-ink [font-size:clamp(2rem,3.4vw,3.25rem)]"
                  >
                    {step.title}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: reduce ? 0 : OFFSET.sm }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: DUR.base, ease: easeOutExpo, delay: 0.1 }}
                    className="max-w-[38ch] text-pretty text-ink/80"
                  >
                    {step.description}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div ref={stepsRef} className="flex flex-col gap-6 lg:col-span-7 lg:gap-8">
          {experienceSteps.map((s, i) => (
            <div key={s.id} className="flex flex-col gap-4">
              <StepCard step={s} index={i} onActive={setActive} />
              <Reveal className="flex flex-col gap-1 lg:hidden">
                <p className="max-w-[44ch] text-ink/80">{s.description}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
