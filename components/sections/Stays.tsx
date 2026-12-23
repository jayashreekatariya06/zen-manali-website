'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import { Reveal } from '@/components/shared/Reveal'
import { SplitText } from '@/components/shared/SplitText'
import { DELAY, springSnappy } from '@/lib/motion'
import { roomFilters, rooms, type Room, type RoomGroup } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { RoomCard } from './RoomCard'
import { RoomDetails } from './RoomDetails'
import { Eyebrow } from '@/components/shared/Eyebrow'

type Span = { col: string; featured: boolean }

/** Column spans on the six-column grid, so every row fills edge to edge for any filter result. */
function spansFor(n: number): Span[] {
  const wide: Span = { col: 'md:col-span-3', featured: true }
  const narrow: Span = { col: 'md:col-span-2', featured: false }
  if (n === 1) return [{ col: 'md:col-span-6 w-full max-w-xl justify-self-center', featured: false }]
  if (n === 3) return [narrow, narrow, narrow]
  if (n === 5) return [wide, wide, narrow, narrow, narrow]
  return Array.from({ length: n }, () => wide) // 2 or 4
}

export function Stays() {
  const [filter, setFilter] = useState<'all' | RoomGroup>('all')
  const [selected, setSelected] = useState<Room | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const openDetails = useCallback((room: Room, trigger: HTMLElement) => {
    triggerRef.current = trigger
    setSelected(room)
  }, [])
  const closeDetails = useCallback(() => {
    setSelected(null)
    triggerRef.current?.focus()
  }, [])
  // `rooms` is already in display order: signature rooms first, then standard and deluxe.
  const visible = rooms.filter((r) => filter === 'all' || r.group.includes(filter))
  const spans = spansFor(visible.length)

  return (
    <section id="stays" aria-labelledby="stays-title" className="grain seam seam-sage-deep border-t border-hairline-light bg-sage py-10 sm:py-12 md:py-14 lg:py-16 text-ink">
      <div className="container-zen flex flex-col gap-7 md:gap-8">
        <div data-light="" className="flex flex-col items-center gap-6 text-center">
          <div className="flex max-w-2xl flex-col items-center gap-6">
            <Eyebrow>Our Stays</Eyebrow>
            <h2 id="stays-title" className="text-balance font-serif text-section text-ink">
              <SplitText text="Five ways to wake up in the mountains." accentWords={[0]} />
            </h2>
          </div>

          <Reveal delay={DELAY.text}>
            <div role="tablist" aria-label="Filter rooms" className="flex flex-wrap gap-1 rounded-full border border-hairline bg-forest p-1">
              {roomFilters.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  type="button"
                  aria-selected={filter === f.id}
                  aria-controls="room-grid"
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ease-out',
                    filter === f.id ? 'text-mist' : 'text-ash hover:text-mist',
                  )}
                >
                  {filter === f.id && (
                    <>
                      <motion.span layoutId="room-filter" className="absolute inset-0 rounded-full border border-hairline bg-pine" transition={springSnappy} />
                      <motion.span layoutId="room-filter-underline" className="absolute inset-x-4 bottom-1.5 h-px bg-gold" transition={springSnappy} />
                    </>
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div
          id="room-grid"
          role="tabpanel"
          aria-live="polite"
          className="flex flex-wrap items-stretch justify-center gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((room, i) => (
              <RoomCard key={room.id} room={room} index={i} span={spans[i]!.col} featured={spans[i]!.featured} onDetails={openDetails} />
            ))}
          </AnimatePresence>
        </div>

        <Reveal as="p" className="text-sm text-ink/75">
          Rates shown are starting prices per night and may vary by date and occupancy. Final pricing is confirmed on the booking engine.
        </Reveal>
      </div>
      <RoomDetails room={selected} onClose={closeDetails} />
    </section>
  )
}
