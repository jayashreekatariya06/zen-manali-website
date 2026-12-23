'use client'

import { ArrowUp } from 'lucide-react'
import { scrollToTarget } from '@/lib/scroll'

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0)}
      aria-label="Back to top"
      className="group inline-flex cursor-pointer items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-mist"
    >
      Back to top
      <span className="flex size-10 items-center justify-center rounded-full border border-hairline text-gold transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-gold-hover group-hover:bg-gold-hover group-hover:text-forest">
        <ArrowUp className="size-4" aria-hidden="true" />
      </span>
    </button>
  )
}
