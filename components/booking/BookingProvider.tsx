'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { addDays, buildBookingUrl, toISODate, defaultSelection, hasValidDates, type BookingSelection } from '@/lib/booking'

type BookingContextValue = {
  selection: BookingSelection
  update: (patch: Partial<BookingSelection>) => void
  url: string
  hasDates: boolean
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [selection, setSelection] = useState<BookingSelection>(defaultSelection)

  // Default to tonight (today -> tomorrow) after mount so server and client markup match.
  useEffect(() => {
    const today = toISODate(new Date())
    setSelection((prev) => (prev.checkin ? prev : { ...prev, checkin: today, checkout: addDays(today, 1) }))
  }, [])

  const update = useCallback((patch: Partial<BookingSelection>) => {
    setSelection((prev) => ({ ...prev, ...patch }))
  }, [])

  const value = useMemo(
    () => ({
      selection,
      update,
      url: buildBookingUrl(selection),
      hasDates: hasValidDates(selection),
    }),
    [selection, update],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used inside BookingProvider')
  return ctx
}
