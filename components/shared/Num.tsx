import { Star } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/site-data'

/**
 * Numeral typography. Every figure on the site goes through here (or uses the `num` class directly),
 * so the Didone numeral face is applied to numbers only and never leaks into headings or paragraphs.
 *
 *   <Num>20</Num>                     a figure; size and colour come from the caller
 *   <NumValue value="400m" />         figure + small baseline unit ("1.2km", "₹12,500", "4.8")
 *   <NumText>Up to 2 Guests</NumText> picks the figures out of a line of ordinary text
 *   <Price value={9500} />            rupee price with a smaller, raised sign
 *   <Counter current={1} total={3} /> "01 / 03" with a champagne slash
 */

export function Num({ className, ...props }: ComponentProps<'span'>) {
  return <span className={cn('num', className)} {...props} />
}

/** Unit or suffix beside a figure. "m" and "km" become a small baseline unit; "★" becomes a small champagne star. */
export function NumUnit({ children, className }: { children?: ReactNode; className?: string }) {
  const text = String(children ?? '').trim()
  if (!text) return null
  if (text === '★') {
    return <Star aria-hidden="true" className={cn('ml-[0.16em] inline-block size-[0.4em] align-[0.75em] fill-gold-deep text-gold-deep', className)} />
  }
  return <span className={cn('num num-unit', className)}>{text}</span>
}

/** Splits "₹12,500", "400m", "1.2km" or "4.8" into currency sign, figure and unit. */
function splitValue(value: string) {
  const m = value.trim().match(/^([^\d]*?)(\d[\d,]*(?:\.\d+)?)\s*(.*)$/)
  return m ? { prefix: m[1], figure: m[2], unit: m[3] } : null
}

export function NumValue({ value, className }: { value: string | number; className?: string }) {
  const text = String(value)
  const parts = splitValue(text)
  if (!parts) return <Num className={className}>{text}</Num>
  return (
    <Num className={className}>
      {parts.prefix && <span className="num num-cur">{parts.prefix}</span>}
      {parts.figure}
      <NumUnit>{parts.unit}</NumUnit>
    </Num>
  )
}

/** Nightly rate, e.g. ₹12,500. Size and colour come from className. */
export function Price({ value, className }: { value: number; className?: string }) {
  return <NumValue value={formatPrice(value)} className={className} />
}

/** Wraps each figure inside ordinary text, leaving the rest of the sentence in its existing font. */
export function NumText({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\d[\d,.]*)/).map((chunk, i) =>
        i % 2 === 1 ? (
          <span key={i} className="num num-inline">
            {chunk}
          </span>
        ) : (
          chunk
        ),
      )}
    </>
  )
}

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * "01 / 03" section counter. Colour follows the surrounding text (ivory on dark, forest on light);
 * the slash is Antique Champagne and the total sits back a step. Size comes from className.
 */
export function Counter({ current, total, tone = 'dark', className }: { current: number; total: number; tone?: 'dark' | 'light'; className?: string }) {
  return (
    <span className={cn('inline-flex items-baseline gap-[0.5em] whitespace-nowrap text-2xl leading-none', className)}>
      <span className="num">{pad(current)}</span>
      <span className={cn('num text-[0.8em]', tone === 'dark' ? 'text-gold' : 'text-gold-deep')}>
        /
      </span>
      <span className="num text-[0.72em] opacity-70">{pad(total)}</span>
    </span>
  )
}
