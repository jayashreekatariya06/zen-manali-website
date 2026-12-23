import { ArrowUpRight } from 'lucide-react'
import { SplitText } from '@/components/shared/SplitText'
import { property } from '@/lib/site-data'
import { Eyebrow } from '@/components/shared/Eyebrow'
import { Reveal } from '@/components/shared/Reveal'
import { DELAY } from '@/lib/motion'
import { LocationExplorer } from './LocationExplorer'

export function Location() {
  return (
    <section id="location" aria-labelledby="location-title" data-light=""
      className="grain seam seam-pine bg-sage pb-10 text-ink sm:pb-12 md:pb-14 lg:pb-16">
      <div className="container-zen flex flex-col gap-7 border-t border-hairline-light pt-8 md:gap-8 lg:pt-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-5">
            <Eyebrow>Attractions</Eyebrow>
            <h2 id="location-title" className="text-balance font-serif text-section text-ink">
              <SplitText text="Four minutes from Hadimba." accentWords={[0]} />
            </h2>
          </div>
          <Reveal delay={DELAY.text} className="self-start md:self-auto">
            <a
              href={property.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex cursor-pointer items-center gap-2 pb-0.5 text-sm font-semibold text-ink transition-colors duration-300 hover:text-ink/70"
            >
              Open in Maps <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Reveal>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <LocationExplorer />
        </div>
      </div>
    </section>
  )
}
