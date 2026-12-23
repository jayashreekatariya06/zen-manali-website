import { Star } from 'lucide-react'
import { CtaArrow } from '@/components/shared/CtaArrow'
import { Num } from '@/components/shared/Num'
import { ctaBase, ctaOutline } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/shared/Reveal'
import { SplitText } from '@/components/shared/SplitText'
import { property, reviews } from '@/lib/site-data'
import { ReviewSlider } from './ReviewSlider'
import { Eyebrow } from '@/components/shared/Eyebrow'
import { DELAY } from '@/lib/motion'

export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="grain grain-dark seam seam-sage relative z-10 -mt-8 rounded-t-[40px] border-t border-hairline bg-moss py-10 sm:py-12 md:py-14 lg:py-16 text-mist"
    >
      <div className="container-zen flex flex-col gap-7 md:gap-8">
        <div className="flex flex-col items-center gap-5 text-center">
          <Eyebrow tone="dark">Reviews</Eyebrow>
          <h2 id="reviews-title" className="text-balance font-serif text-section text-mist [&_.italic]:!text-taupe">
            <SplitText text="Rated 4.8 by the people who stayed." accentWords={[1]} accentTone="dark" />
          </h2>
          <Reveal delay={DELAY.text} className="flex items-center gap-3 rounded-full border border-hairline bg-forest px-5 py-2">
            <span className="flex gap-0.5" role="img" aria-label={`${property.rating} out of 5 stars`}>
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-4 fill-gold text-gold" aria-hidden="true" />
              ))}
            </span>
            <span className="inline-flex items-baseline gap-2 whitespace-nowrap text-mist">
              <Num className="text-[1.75rem] leading-none">{property.rating.toFixed(1)}</Num>
              <Num className="text-lg leading-none text-gold">/</Num>
              <Num className="text-lg leading-none text-mist/70">5</Num>
            </span>
          </Reveal>
        </div>

        <ReviewSlider reviews={reviews} />

        <Reveal className="flex justify-center">
          <a
            href={property.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(ctaBase, ctaOutline, 'h-12 pl-5 pr-1.5 text-sm')}
          >
            Read reviews on Google
            <CtaArrow />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
