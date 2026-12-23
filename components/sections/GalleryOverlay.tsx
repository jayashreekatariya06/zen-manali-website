'use client'

import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { SafeImage } from '@/components/shared/SafeImage'
import { lockScroll, unlockScroll } from '@/lib/scroll'
import { galleryImages } from '@/lib/site-data'

type Props = {
  open: boolean
  /** When a specific photograph should open straight into its larger view. */
  initialIndex: number | null
  onClose: () => void
}

/**
 * Full-screen gallery on the homepage: every photograph in a plain responsive grid. Clicking a photograph opens a
 * larger view (single image, no arrows, no counter, no sliding). Escape closes the larger view first, then the gallery.
 */
export function GalleryOverlay({ open, initialIndex, onClose }: Props) {
  const [viewer, setViewer] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const viewerCloseRef = useRef<HTMLButtonElement>(null)
  const lastThumb = useRef<HTMLElement | null>(null)

  useEffect(() => {
    setViewer(open ? initialIndex : null)
  }, [open, initialIndex])

  useEffect(() => {
    if (!open) return
    // Lock the page behind the overlay: Lenis (smooth scroll) + <html> via lockScroll, and <body> explicitly.
    lockScroll()
    document.body.style.overflow = 'hidden'
    return () => {
      unlockScroll()
      document.body.style.overflow = 'auto'
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    if (viewer === null) closeRef.current?.focus()
    else viewerCloseRef.current?.focus()
  }, [open, viewer])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      if (viewer !== null) {
        setViewer(null)
        window.requestAnimationFrame(() => lastThumb.current?.focus())
      } else onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, viewer, onClose])

  // Rendered into <body>, outside the Gallery section's stacking context, so no later section (the footer) can paint over it.
  if (!open || typeof document === 'undefined') return null

  const current = viewer === null ? null : galleryImages[viewer]

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label="All Zen Manali photographs" data-lenis-prevent className="fixed inset-0 z-[80] flex flex-col overflow-y-auto overscroll-contain bg-pine text-mist">
      <div className="sticky top-0 z-10 border-b border-hairline bg-pine">
        <div className="container-zen flex h-20 items-center justify-between">
          <p className="eyebrow text-mist">The Zen Collection</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-mist transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <X className="size-4" aria-hidden="true" />
            Close
          </button>
        </div>
      </div>

      <div className="container-zen pb-16 pt-8 md:pt-12">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {galleryImages.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={(e) => {
                  lastThumb.current = e.currentTarget
                  setViewer(i)
                }}
                aria-haspopup="dialog"
                aria-label={`Open larger view: ${img.caption}`}
                className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-[16px] bg-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <SafeImage
                  src={img.src}
                  alt={img.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  style={img.position ? { objectPosition: img.position } : undefined}
                  className="select-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/70 to-transparent px-4 pb-3 pt-10 text-left font-serif text-base text-mist opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
                  {img.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Larger view: ${current.caption}`}
          className="fixed inset-0 z-[90] flex flex-col bg-forest"
          onClick={(e) => {
            if (e.target === e.currentTarget) setViewer(null)
          }}
        >
          <div className="container-zen flex h-20 shrink-0 items-center justify-end">
            <button
              ref={viewerCloseRef}
              type="button"
              onClick={() => {
                setViewer(null)
                window.requestAnimationFrame(() => lastThumb.current?.focus())
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-mist transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <X className="size-4" aria-hidden="true" />
              Close
            </button>
          </div>
          <div
            className="relative mx-4 min-h-0 flex-1 md:mx-16"
            onClick={(e) => {
              if (e.target === e.currentTarget) setViewer(null)
            }}
          >
            <SafeImage src={current.src} alt={current.alt} fill sizes="100vw" className="pointer-events-none object-contain" />
          </div>
          <p className="shrink-0 px-4 py-5 text-center font-serif text-xl text-mist">{current.caption}</p>
        </div>
      )}
    </div>,
    document.body,
  )
}
