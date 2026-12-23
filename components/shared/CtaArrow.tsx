import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Arrow chip for buttons. The parent must carry the `group/cta` class (see lib/ui.ts). */
export function CtaArrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-9 shrink-0 items-center justify-center rounded-full bg-pine text-gold transition-colors duration-300 group-hover/cta:text-gold-hover',
        className,
      )}
    >
      <ArrowUpRight className="size-4 transition-transform duration-300 ease-out group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
    </span>
  )
}
