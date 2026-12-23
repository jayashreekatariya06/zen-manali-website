import { Leaf } from 'lucide-react'
import { HoverCard } from '@/components/shared/HoverCard'
import { ImageReveal } from '@/components/shared/ImageReveal'
import { Parallax } from '@/components/shared/Parallax'
import { Reveal } from '@/components/shared/Reveal'
import { SplitText } from '@/components/shared/SplitText'
import { cafeShowcase } from '@/lib/site-data'
import { Eyebrow } from '@/components/shared/Eyebrow'
import { DELAY } from '@/lib/motion'

const ticker = ['The Glasshouse Cafe', 'Himachali & Continental', '24/7 power backup', 'High-speed Wi-Fi']
const menu = ['Himachali specialties', 'North Indian comfort', 'Artisanal coffee', '100% Pure Veg']

export function Cafe() {
  return (
    <section
      id="cafe"
      aria-labelledby="cafe-title"
      data-light=""
      className="grain relative z-10 -mt-8 rounded-t-[40px] border-t border-hairline-light bg-sage py-10 sm:py-12 md:py-14 lg:py-16 text-ink"
    >
      <div className="mb-8 overflow-hidden md:mb-10 border-y border-gold/60 py-5" aria-hidden="true">
        <div className="marquee-track flex w-max animate-marquee gap-12">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-12 whitespace-nowrap font-serif text-2xl italic text-ink/80 md:text-3xl">
              {t}
              <span className="size-2 rounded-full bg-gold" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-zen grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="relative order-2 pb-8 lg:order-1 lg:col-span-7">
          <HoverCard from="left" className="w-[88%]">
            <ImageReveal image={cafeShowcase.interior} sizes="(min-width: 1024px) 58vw, 100vw" imageClassName="transition-transform duration-[1000ms] ease-out group-hover/card:scale-[1.06]" className="aspect-[4/3] w-full rounded-[32px]">
              <span className="absolute bottom-4 left-4 rounded-full border border-hairline bg-pine/70 px-3 py-1.5 text-xs font-medium text-mist backdrop-blur-md">{cafeShowcase.interior.label}</span>
            </ImageReveal>
          </HoverCard>
          <Parallax offset={28} className="absolute -bottom-0 right-0 w-[52%]">
            <HoverCard from="right" index={1}>
              <ImageReveal
                image={cafeShowcase.table}
                sizes="(min-width: 1024px) 30vw, 52vw"
                delay={0.2}
                imageClassName="transition-transform duration-[1000ms] ease-out group-hover/card:scale-[1.06]"
                className="aspect-[4/5] rounded-[28px] border-8 border-sage-deep shadow-[0_30px_60px_-30px_rgba(38,59,50,0.5)]"
              >
                <span className="absolute bottom-4 left-4 rounded-full border border-hairline bg-pine/70 px-3 py-1.5 text-xs font-medium text-mist backdrop-blur-md">{cafeShowcase.table.label}</span>
              </ImageReveal>
            </HoverCard>
          </Parallax>
        </div>

        <div className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-5 lg:pl-10">
          <Eyebrow>The Glasshouse Cafe</Eyebrow>
          <h2 id="cafe-title" className="text-balance font-serif text-section text-ink">
            <SplitText text="Breakfast with the forest at the window." accentWords={[3]} />
          </h2>
          <Reveal delay={DELAY.text}>
            <p className="text-pretty font-serif text-2xl text-ink/80 md:text-3xl">Glass walls, snowy apple trees, slow coffee.</p>
          </Reveal>
          <Reveal delay={DELAY.group}>
            <ul className="flex flex-wrap gap-2">
              {menu.map((m) => (
                <li key={m} className="flex items-center gap-2 rounded-full border border-gold/60 bg-sage-lift/70 px-4 py-2 text-sm font-medium text-ink transition-colors duration-300 hover:border-gold hover:bg-sage-lift">
                  <Leaf className="size-3.5 text-gold-deep" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
