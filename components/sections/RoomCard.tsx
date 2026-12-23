'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { Ref } from 'react'
import { BookLink } from '@/components/booking/BookLink'
import { CtaArrow } from '@/components/shared/CtaArrow'
import { SafeImage } from '@/components/shared/SafeImage'
import { NumText } from '@/components/shared/Num'
import { DUR, HOVER_LIFT, OFFSET, VIEWPORT, easeOutExpo } from '@/lib/motion'
import type { Room } from '@/lib/site-data'
import { ctaBase, ctaGold } from '@/lib/ui'
import { cn } from '@/lib/utils'

type RoomCardProps = {
  room: Room
  /** Position in the current grid; drives the staggered entrance. */
  index?: number
  /** Tailwind grid-column span classes from the parent grid. */
  span?: string
  /** Wider card: uses a flatter image ratio so it stays prominent without becoming tall. */
  featured?: boolean
  onDetails?: (room: Room, trigger: HTMLElement) => void
  /** Forwarded so AnimatePresence `popLayout` can measure and pop exiting cards out of flow. */
  ref?: Ref<HTMLElement>
}

const GOLD_LINE = 'rgba(180, 154, 112, 0.28)'
const GOLD = '#B49A70'
const HOVER_SHADOW = '0 18px 36px rgba(10, 16, 24, 0.4)'
const REST_SHADOW = '0 18px 36px rgba(10, 16, 24, 0)'

export function RoomCard({ room, index = 0, span, featured = false, onDetails, ref }: RoomCardProps) {
  const reduce = useReducedMotion()
  return (
    <motion.article
      ref={ref}
      layout={!reduce}
      initial={{ opacity: 0, y: reduce ? 0 : OFFSET.md }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { duration: DUR.base, ease: easeOutExpo, delay: (index % 3) * 0.08 },
      }}
      viewport={VIEWPORT}
      exit={{ opacity: 0, transition: { duration: 0.25, ease: easeOutExpo } }}
      whileHover={reduce ? undefined : { y: HOVER_LIFT, boxShadow: HOVER_SHADOW, borderColor: GOLD, transition: { duration: 0.35, ease: easeOutExpo } }}
      transition={{ layout: { duration: 0.55, ease: easeOutExpo }, duration: 0.5, ease: easeOutExpo }}
      style={{ borderColor: GOLD_LINE, boxShadow: REST_SHADOW }}
      aria-labelledby={`room-${room.id}`}
      className={cn('group flex h-full flex-col overflow-hidden rounded-[28px] border bg-forest', span)}
    >
      <div className={cn('relative overflow-hidden', featured ? 'aspect-[4/3] md:aspect-[16/10]' : 'aspect-[4/3]')}>
        <SafeImage
          src={room.image.src}
          alt={room.image.alt}
          fill
          sizes={featured ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
          className="size-full object-cover object-[50%_50%] transition-transform duration-[600ms] ease-out group-hover:scale-105"
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-pine/0 transition-colors duration-500 ease-out group-hover:bg-pine/25" />

        {onDetails && (
          <button
            type="button"
            onClick={(e) => onDetails(room, e.currentTarget)}
            aria-haspopup="dialog"
            aria-label={`View details for ${room.name}`}
            className={cn(
              'group/pill absolute bottom-4 right-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-pine/85 px-4 py-2 text-xs font-semibold text-mist backdrop-blur-sm',
              'transition-[opacity,transform,background-color,color,border-color] duration-300 ease-out hover:border-gold-hover hover:bg-gold-hover hover:text-forest',
              // Revealed on hover/focus on pointer devices; always visible on touch (no hover-only functionality).
              'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100',
              '[@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100',
            )}
          >
            View Details
            <ArrowRight className="size-3.5 transition-transform duration-300 ease-out group-hover/pill:translate-x-1" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5 md:p-6">
        <div className="flex flex-col gap-3">
          <h3 id={`room-${room.id}`} className="text-balance font-serif text-3xl leading-tight text-mist">
            {room.name}
          </h3>
          <p className="max-w-[34ch] text-ash">{room.description}</p>
          <p className="text-sm text-ash">
            <NumText>{room.guests}</NumText> <span aria-hidden="true">·</span> <NumText>{`${room.size} sq ft`}</NumText>
          </p>
        </div>

        <div className="mt-auto flex min-w-[min(20rem,calc(100vw-82px))] justify-end border-t border-hairline pt-4">
          <BookLink roomId={room.id} aria-label={`Select ${room.name}`} className={cn(ctaBase, ctaGold, 'h-12 pl-5 pr-1.5 text-sm')}>
            Select Room
            <CtaArrow />
          </BookLink>
        </div>
      </div>
    </motion.article>
  )
}
