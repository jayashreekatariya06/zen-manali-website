import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { GalleryGrid } from '@/components/gallery/GalleryGrid'
import { Eyebrow } from '@/components/shared/Eyebrow'
import { galleryImages } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Gallery | Zen Manali by Keekoo Stays',
  description: 'Every photograph of Zen Manali: the lodge, rooms, Glasshouse Cafe, views and evenings by the fire.',
}

const backLink =
  'group/back inline-flex w-fit cursor-pointer items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-mist transition-colors duration-300 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold'

export default function GalleryPage() {
  return (
    <main id="main" className="grain grain-dark relative min-h-svh overflow-x-clip bg-pine pb-16 pt-28 text-mist sm:pb-20 sm:pt-32">
      <div className="container-zen flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col gap-8">
          <Link href="/#gallery" className={backLink}>
            <span className="flex size-10 items-center justify-center rounded-full border border-hairline text-gold transition-all duration-300 group-hover/back:-translate-x-0.5 group-hover/back:border-gold-hover group-hover/back:bg-gold-hover group-hover/back:text-forest">
              <ArrowLeft className="size-4" aria-hidden="true" />
            </span>
            Back to Home
          </Link>
          <div className="flex flex-col gap-5">
            <Eyebrow tone="dark">The Zen Collection</Eyebrow>
            <h1 className="text-balance font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] tracking-[-0.025em] text-mist">
              All photographs
            </h1>
            <p className="max-w-xl text-pretty leading-relaxed text-mist/90">
              {galleryImages.length} photographs of our spaces, views and experiences. Select any photograph to view it larger.
            </p>
          </div>
        </div>

        <GalleryGrid />

        <div className="flex justify-center border-t border-hairline pt-10">
          <Link href="/#gallery" className={backLink}>
            <span className="flex size-10 items-center justify-center rounded-full border border-hairline text-gold transition-all duration-300 group-hover/back:-translate-x-0.5 group-hover/back:border-gold-hover group-hover/back:bg-gold-hover group-hover/back:text-forest">
              <ArrowLeft className="size-4" aria-hidden="true" />
            </span>
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
