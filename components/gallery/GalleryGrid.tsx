'use client'

import { X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { SafeImage } from '@/components/shared/SafeImage'
import { lockScroll, unlockScroll } from '@/lib/scroll'
import { galleryImages } from '@/lib/site-data'

/**
 * Full gallery: every photograph in a classic responsive grid, all visible together. Nothing moves on its own.
 * Clicking a photograph opens it larger (one image, no arrows, no sliding); Close, Escape or a click on the dark
 * backdrop returns to the grid.
 */
export function GalleryGrid() {
  const [viewer, setViewer] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastThumb = useRef<HTMLElement | null>(null)
  const isOpen = viewer !== null

  const close = useCallback(() => {
    setViewer(null)
    window.requestAnimationFrame(() => lastThumb.current?.focus())
  }, [])

  useEffect(() => {
    if (!isOpen) return
    lockScroll()
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, close])

  const current = viewer === null ? null : galleryImages[viewer]

  return (
    <>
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
              aria-label={`View larger: ${img.caption}`}
              className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-[16px] bg-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <SafeImage
                src={img.src}
                alt={img.alt}
                fill
                loading={i < 3 ? undefined : 'lazy'}
                priority={i < 3}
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

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Larger view: ${current.caption}`}
          className="fixed inset-0 z-[90] flex flex-col bg-forest/97"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="container-zen flex h-20 shrink-0 items-center justify-end">
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-mist transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <X className="size-4" aria-hidden="true" />
              Close
            </button>
          </div>
          <div className="relative mx-4 min-h-0 flex-1 md:mx-16" onClick={(e) => e.target === e.currentTarget && close()}>
            <SafeImage src={current.src} alt={current.alt} fill sizes="100vw" className="pointer-events-none object-contain" />
          </div>
          <p className="shrink-0 px-4 py-5 text-center font-serif text-xl text-mist">{current.caption}</p>
        </div>
      )}
    </>
  )
}
