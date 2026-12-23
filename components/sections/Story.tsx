import { CountUp } from '@/components/shared/CountUp'
import { Reveal } from '@/components/shared/Reveal'
import { StoryCards, type StoryItem } from '@/components/shared/StoryCards'
import { SplitText } from '@/components/shared/SplitText'
import { images, property } from '@/lib/site-data'
import { Eyebrow } from '@/components/shared/Eyebrow'
import { DELAY } from '@/lib/motion'

const principles: StoryItem[] = [
  { id: 'craft', title: 'Cedar & Stone Craft', text: 'Timber ceilings, stone walls, and handmade pine furniture.', image: images.lodgeExterior, position: '50% 60%' },
  { id: 'hospitality', title: 'Warm Mountain Hospitality', text: 'Hosts who know every trail, cafe, and sunrise spot.', image: images.bonfireNight, position: '50% 55%' },
  { id: 'workation', title: 'Workation-Ready Comfort', text: '24/7 power backup and high-speed Wi-Fi.', image: images.snowWindow },
]

export function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      data-light=""
      className="grain seam seam-sage relative z-10 -mt-8 rounded-t-[40px] border-t border-hairline bg-sage py-10 text-ink sm:py-12 md:py-14 lg:py-16"
    >
      <div className="container-zen flex flex-col gap-5 md:gap-6">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <Eyebrow>Our Story</Eyebrow>
            <h2 id="story-title" className="text-balance font-serif text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] tracking-[-0.025em]">
              <SplitText text="We don't just offer stays. We craft quiet Himalayan sanctuaries." accentWords={[8]} />
            </h2>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Reveal delay={DELAY.text}>
              <p className="text-pretty text-lg leading-relaxed text-ink/80">
                Twenty cedar-and-stone rooms tucked beside apple orchards in Old Manali, a 4-minute forest walk from Hadimba Devi Temple.
              </p>
            </Reveal>
            <Reveal delay={DELAY.group}>
              <dl className="grid grid-cols-3 gap-4 border-t border-gold pt-5 [&>div+div]:border-l [&>div+div]:border-gold/50 [&>div+div]:pl-4">
                <div className="flex flex-col gap-1">
                  <dd className="num order-1 whitespace-nowrap text-[2.25rem] leading-none text-pine sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem]">
                    <CountUp to={property.rooms} />
                  </dd>
                  <dt className="eyebrow order-2 text-[10px] text-ink/75">Rooms</dt>
                </div>
                <div className="flex flex-col gap-1">
                  <dd className="num order-1 whitespace-nowrap text-[2.25rem] leading-none text-pine sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem]">
                    <CountUp to={400} suffix="m" />
                  </dd>
                  <dt className="eyebrow order-2 text-[10px] text-ink/75">to Hadimba</dt>
                </div>
                <div className="flex flex-col gap-1">
                  <dd className="num order-1 whitespace-nowrap text-[2.25rem] leading-none text-pine sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem]">
                    <CountUp to={property.rating} decimals={1} suffix=" ★" />
                  </dd>
                  <dt className="eyebrow order-2 text-[10px] text-ink/75">Guest rating</dt>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>

        <StoryCards items={principles} />
      </div>
    </section>
  )
}
