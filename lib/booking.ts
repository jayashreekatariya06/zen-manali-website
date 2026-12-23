import { booking } from './site-data'

export type BookingSelection = {
  checkin: string
  checkout: string
  adults: number
  children: number
  roomId: string
}

export const defaultSelection: BookingSelection = {
  checkin: '',
  checkout: '',
  adults: 2,
  children: 0,
  roomId: '',
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

export function toISODate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number)
  return toISODate(new Date(y, m - 1, d + days))
}

export function hasValidDates(sel: Pick<BookingSelection, 'checkin' | 'checkout'>): boolean {
  if (!ISO_DATE.test(sel.checkin) || !ISO_DATE.test(sel.checkout)) return false
  return sel.checkout > sel.checkin
}

export function buildBookingUrl(sel: BookingSelection): string {
  if (!hasValidDates(sel)) return booking.defaultUrl

  const params = new URLSearchParams({
    checkin: sel.checkin,
    checkout: sel.checkout,
    adults: String(Math.max(1, Math.floor(sel.adults))),
    children: String(Math.max(0, Math.floor(sel.children))),
  })
  return `${booking.datedUrl}?${params.toString()}`
}
