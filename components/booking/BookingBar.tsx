'use client'

import { ChevronDown, Minus, Plus } from 'lucide-react'
import { CtaArrow } from '@/components/shared/CtaArrow'
import { ctaBase, ctaGold } from '@/lib/ui'
import { useEffect, useId, useState } from 'react'
import { addDays, toISODate } from '@/lib/booking'
import { cn } from '@/lib/utils'
import { BookLink } from './BookLink'
import { useBooking } from './BookingProvider'

function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-ash">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className="flex size-8 items-center justify-center rounded-full border border-hairline text-mist transition-colors duration-300 hover:border-gold hover:text-gold disabled:opacity-35 disabled:hover:border-hairline disabled:hover:text-mist"
        >
          <Minus className="size-3.5" aria-hidden="true" />
        </button>
        <output aria-live="polite" aria-label={`${label}: ${value}`} className="num w-5 text-center text-lg leading-none text-mist">
          {value}
        </output>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="flex size-8 items-center justify-center rounded-full border border-hairline text-mist transition-colors duration-300 hover:border-gold hover:text-gold disabled:opacity-35 disabled:hover:border-hairline disabled:hover:text-mist"
        >
          <Plus className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

const fieldLabel = 'eyebrow text-[10px] text-ash'
const fieldShell =
  'flex min-w-0 flex-col gap-1 rounded-xl px-3 py-2 transition-[background-color,box-shadow] duration-300 ease-out hover:bg-mist/5 focus-within:bg-mist/5 focus-within:ring-1 focus-within:ring-gold/80 lg:flex-1'
const fieldInput =
  'w-full min-w-0 cursor-pointer bg-transparent text-[15px] font-semibold text-mist outline-none placeholder:text-ash [color-scheme:dark]'

export function BookingBar({ className }: { className?: string }) {
  const { selection, update, hasDates } = useBooking()
  const [today, setToday] = useState('')
  const id = useId()

  useEffect(() => setToday(toISODate(new Date())), [])

  const onCheckin = (value: string) => {
    const patch: { checkin: string; checkout?: string } = { checkin: value }
    if (value && (!selection.checkout || selection.checkout <= value)) patch.checkout = addDays(value, 1)
    update(patch)
  }

  const guestsSummary = `${selection.adults} Adult${selection.adults > 1 ? 's' : ''}${
    selection.children ? `, ${selection.children} Child${selection.children > 1 ? 'ren' : ''}` : ''
  }`

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      aria-label="Check room availability"
      className={cn('w-full rounded-2xl border border-hairline bg-pine/70 px-6 py-4 backdrop-blur-md', className)}
    >
      <div className="grid grid-cols-2 gap-3 lg:flex lg:items-center lg:gap-2">
        <label className={fieldShell}>
          <span className={fieldLabel}>Check-in</span>
          <input type="date" className={fieldInput} value={selection.checkin} min={today || undefined} onChange={(e) => onCheckin(e.target.value)} />
        </label>
        <span aria-hidden="true" className="hidden h-9 w-px shrink-0 bg-gold/25 lg:block" />
        <label className={fieldShell}>
          <span className={fieldLabel}>Check-out</span>
          <input
            type="date"
            className={fieldInput}
            value={selection.checkout}
            min={selection.checkin ? addDays(selection.checkin, 1) : today || undefined}
            onChange={(e) => update({ checkout: e.target.value })}
          />
        </label>
        <span aria-hidden="true" className="hidden h-9 w-px shrink-0 bg-gold/25 lg:block" />

        <details className="group/guests relative col-span-2 min-w-0 lg:col-span-1 lg:flex-1 [&_summary::-webkit-details-marker]:hidden">
          <summary
            className={cn(fieldShell, 'cursor-pointer list-none focus-visible:ring-1 focus-visible:ring-gold/80')}
            aria-describedby={`${id}-guests`}
          >
            <span className={fieldLabel}>Guests</span>
            <span className="flex items-center justify-between gap-2">
              <span id={`${id}-guests`} className="truncate text-[15px] font-semibold text-mist">
                {guestsSummary}
              </span>
              <ChevronDown className="size-4 shrink-0 text-gold transition-transform duration-300 group-open/guests:rotate-180" aria-hidden="true" />
            </span>
          </summary>
          <div className="absolute left-0 top-full z-20 mt-2 flex w-64 max-w-[calc(100vw-3rem)] flex-col gap-3 rounded-3xl border border-hairline bg-forest p-5 shadow-[0_24px_60px_-20px_rgba(10,16,24,0.6)] lg:bottom-full lg:top-auto lg:mb-3 lg:mt-0">
            <Stepper label="Adults" value={selection.adults} min={1} max={8} onChange={(v) => update({ adults: v })} />
            <Stepper label="Children" value={selection.children} min={0} max={6} onChange={(v) => update({ children: v })} />
          </div>
        </details>

        <div className="col-span-2 lg:col-span-1 lg:pl-1">
          <BookLink dated className={cn(ctaBase, ctaGold, 'h-14 w-full justify-center gap-3 pl-7 pr-2 text-sm lg:w-auto')}>
            {hasDates ? 'Check Availability' : 'View Rooms & Rates'}
            <CtaArrow className="size-10" />
          </BookLink>
        </div>
      </div>
    </form>
  )
}
