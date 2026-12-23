'use client'

import { forwardRef } from 'react'
import { BOOKING_URL } from '@/lib/site-data'
import { useBooking } from './BookingProvider'

type BookLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> & {
  roomId?: string
  /** Hero booking bar only: append the selected dates and guests to the URL. */
  dated?: boolean
}

export const BookLink = forwardRef<HTMLAnchorElement, BookLinkProps>(function BookLink(
  { roomId, dated = false, onClick, children, ...rest },
  ref,
) {
  const { url, update } = useBooking()
  const href = dated ? url : BOOKING_URL
  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        if (roomId) update({ roomId })
        onClick?.(e)
      }}
      {...rest}
    >
      {children}
      <span className="sr-only"> (opens booking engine in a new tab)</span>
    </a>
  )
})
