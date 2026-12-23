'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BedDouble, Maximize2, Mountain, Users, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { CtaArrow } from '@/components/shared/CtaArrow'
import { BookLink } from '@/components/booking/BookLink'
import { SafeImage } from '@/components/shared/SafeImage'
import { NumText, Price } from '@/components/shared/Num'
import { easeOutExpo } from '@/lib/motion'
import { lockScroll, unlockScroll } from '@/lib/scroll'
import type { Room } from '@/lib/site-data'
import { ctaBase, ctaGold } from '@/lib/ui'
import { cn } from '@/lib/utils'

/** Slide-over drawer with the room's full details. Uses only data already in `lib/site-data.ts`. */
export function RoomDetails({ room, onClose }: { room: Room | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const reduce = useReducedMotion()
  const open = room !== null

  useEffect(() => {
    if (!open) return
    lockScroll()
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {room && (
        <motion.div
          key={room.id}
          className="fixed inset-0 z-[75] flex justify-end bg-pine/70 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="room-details-title"
            data-lenis-prevent
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-hairline bg-forest text-mist"
            initial={{ x: reduce ? 0 : '100%', opacity: reduce ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduce ? 0 : '100%', opacity: reduce ? 0 : 1 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
          >
            <div className="flex items-center justify-between px-6 py-4 md:px-8">
              <p className="eyebrow text-ash">Room Details</p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close room details"
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-hairline text-mist transition-colors duration-300 hover:border-gold-hover hover:bg-gold-hover hover:text-forest"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <motion.div
              className="relative mx-6 aspect-[4/3] shrink-0 overflow-hidden rounded-[28px] md:mx-8"
              initial={{ clipPath: reduce ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: 0.9, delay: 0.25, ease: easeOutExpo }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ scale: reduce ? 1 : 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, delay: 0.25, ease: easeOutExpo }}
              >
                <SafeImage src={room.image.src} alt={room.image.alt} fill sizes="(min-width: 640px) 576px, 100vw" className="object-cover" />
              </motion.div>
            </motion.div>

            <motion.div
              className="flex flex-1 flex-col gap-6 px-6 pb-8 pt-7 md:px-8"
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: easeOutExpo }}
            >
              <div className="flex flex-col gap-3">
                <h2 id="room-details-title" className="text-balance font-serif text-4xl text-mist">
                  {room.name}
                </h2>
                <p className="text-pretty text-ash">{room.description}</p>
              </div>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-y border-hairline py-5 text-sm">
                <div className="flex items-center gap-2 text-ash">
                  <Maximize2 className="size-4 shrink-0 text-gold" aria-hidden="true" />
                  <dt className="sr-only">Size</dt>
                  <dd><NumText>{`${room.size} sq ft`}</NumText></dd>
                </div>
                <div className="flex items-center gap-2 text-ash">
                  <Users className="size-4 shrink-0 text-gold" aria-hidden="true" />
                  <dt className="sr-only">Occupancy</dt>
                  <dd><NumText>{room.guests}</NumText></dd>
                </div>
                <div className="col-span-2 flex items-center gap-2 text-ash">
                  <Mountain className="size-4 shrink-0 text-gold" aria-hidden="true" />
                  <dt className="sr-only">View</dt>
                  <dd>{room.view}</dd>
                </div>
              </dl>

              <motion.ul
                className="grid gap-2 sm:grid-cols-2"
                aria-label={`${room.name} features`}
                initial="hidden"
                animate="show"
                transition={{ staggerChildren: reduce ? 0 : 0.07, delayChildren: 0.7 }}
              >
                {room.features.map((f) => (
                  <motion.li
                    key={f}
                    variants={{
                      hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 8 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } },
                    }}
                    className="flex items-center gap-2 rounded-2xl border border-hairline bg-pine px-4 py-3 text-sm font-medium text-mist"
                  >
                    <BedDouble className="size-4 shrink-0 text-gold" aria-hidden="true" />
                    {f}
                  </motion.li>
                ))}
              </motion.ul>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-4">
                <p className="flex flex-col">
                  <span className="eyebrow text-[10px] text-ash">From</span>
                  <span className="text-mist">
                    <Price value={room.price} className="text-[2.5rem] leading-none" />
                    <span className="font-sans text-sm text-ash"> / night</span>
                  </span>
                </p>
                <BookLink
                  roomId={room.id}
                  onClick={onClose}
                  aria-label={`Select ${room.name}`}
                  className={cn(ctaBase, ctaGold, 'h-12 pl-5 pr-1.5 text-sm')}
                >
                  Select Room
                  <CtaArrow />
                </BookLink>
              </div>
            </motion.div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
