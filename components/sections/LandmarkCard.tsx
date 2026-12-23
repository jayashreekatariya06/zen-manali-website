'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Car, Coffee, Droplets, Footprints, Landmark, MapPin, Mountain, ShoppingBag, type LucideIcon } from 'lucide-react'
import { CountUp } from '@/components/shared/CountUp'
import { NumValue } from '@/components/shared/Num'
import { DUR, HOVER_LIFT, OFFSET, VIEWPORT, easeOutExpo } from '@/lib/motion'
import type { landmarks } from '@/lib/site-data'
import { cn } from '@/lib/utils'

type LandmarkItem = (typeof landmarks)[number]

const icons: Record<string, LucideIcon> = {
  'Hadimba Devi Temple': Landmark,
  'Old Manali Cafe Street': Coffee,
  'Mall Road, Manali': ShoppingBag,
  'Jogini Waterfall': Droplets,
  'Solang Valley': Mountain,
}

/** Splits a displayed distance such as "400m" or "1.2km" into a number, its decimals and its unit, so the count-up lands on the exact original text. */
function parseDistance(distance: string) {
  const match = distance.trim().match(/^(\d+(?:\.(\d+))?)\s*(.*)$/)
  if (!match) return null
  return { value: Number(match[1]), decimals: match[2]?.length ?? 0, unit: match[3] }
}

type LandmarkCardProps = {
  landmark: LandmarkItem
  index: number
  /** True while this landmark is hovered / focused / last selected (on the card or on the map). */
  active?: boolean
  onHover?: (name: string | null) => void
  onSelect?: (name: string) => void
}

export function LandmarkCard({ landmark, index, active = false, onHover, onSelect }: LandmarkCardProps) {
  const reduce = useReducedMotion()
  const Icon = icons[landmark.name] ?? MapPin
  const parsed = parseDistance(landmark.distance)

  return (
    <motion.li
      initial={{ opacity: 0, y: reduce ? 0 : OFFSET.md }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: DUR.base, ease: easeOutExpo, delay: index * 0.07 } }}
      viewport={VIEWPORT}
      whileHover={reduce ? undefined : { y: HOVER_LIFT, transition: { duration: 0.3, ease: easeOutExpo } }}
      onMouseEnter={() => onHover?.(landmark.name)}
      onMouseLeave={() => onHover?.(null)}
      onFocus={() => onHover?.(landmark.name)}
      onBlur={() => onHover?.(null)}
      className={cn(
        'group relative flex flex-col gap-3 rounded-3xl border border-hairline-light bg-sage-lift/70 p-5 md:p-6',
        'transition-[background-color,border-color,box-shadow] duration-300 ease-out motion-reduce:transition-none',
        'hover:border-gold hover:bg-sage-lift hover:shadow-[0_14px_30px_rgba(38,59,50,0.12)]',
        // Same look as :hover, driven by state so a hovered map marker lights up its card.
        active && 'border-gold bg-sage-lift shadow-[0_14px_30px_rgba(38,59,50,0.12)]',
        // Keyboard focus ring on the whole card (the stretched link below holds the focus).
        'has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-forest has-[a:focus-visible]:ring-offset-2 has-[a:focus-visible]:ring-offset-sage',
        // 5 cards on a 2-column mobile grid: let the last one span the row.
        'last:col-span-2 lg:last:col-span-1',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-xl leading-tight text-ink">
          {/* Stretched link: the ::after covers the whole card, so the entire card is the click target. */}
          <a
            href={landmark.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onSelect?.(landmark.name)}
            className="cursor-pointer rounded-sm outline-none after:absolute after:inset-0 after:rounded-3xl after:content-['']"
          >
            {landmark.name}
            <span className="sr-only">
              , {landmark.distance} from Zen Manali. Opens Google Maps directions in a new tab.
            </span>
          </a>
        </h3>
        <Icon
          className="size-5 shrink-0 text-ink/70 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>
      <span className="num text-4xl leading-none text-pine">
        {parsed ? <CountUp to={parsed.value} decimals={parsed.decimals} suffix={parsed.unit} duration={1.6} /> : <NumValue value={landmark.distance} />}
      </span>
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-forest/10 px-3 py-1 text-sm text-ink">
          {landmark.mode === 'walk' ? <Footprints className="size-3.5 text-ink/70" aria-hidden="true" /> : <Car className="size-3.5 text-ink/70" aria-hidden="true" />}
          {landmark.time}
        </span>
        <ArrowUpRight
          className={cn(
            'size-4 shrink-0 text-ink/60 transition-[transform,color] duration-300 ease-out motion-reduce:transition-none',
            'group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink',
            active && '-translate-y-0.5 translate-x-0.5 text-ink',
          )}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>
    </motion.li>
  )
}
