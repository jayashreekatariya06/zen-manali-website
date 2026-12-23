import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BookLink } from '@/components/booking/BookLink'
import { CtaArrow } from '@/components/shared/CtaArrow'
import { BackToTop } from '@/components/shared/BackToTop'
import { Magnetic } from '@/components/shared/Magnetic'
import { Reveal } from '@/components/shared/Reveal'
import { Stagger, StaggerItem } from '@/components/shared/Stagger'
import { FooterBackdrop } from './FooterBackdrop'
import { navLinks, property } from '@/lib/site-data'
import { ctaBase, ctaGold } from '@/lib/ui'
import { cn } from '@/lib/utils'

const iconWrap =
  'flex size-9 shrink-0 items-center justify-center rounded-full border border-hairline text-gold transition-colors duration-300 group-hover:border-gold-hover group-hover:bg-gold-hover group-hover:text-forest'

export function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="grain grain-dark relative border-t border-hairline bg-pine py-10 text-mist sm:py-12 md:py-14 lg:py-16">
      <FooterBackdrop />
      {/* Each column reveals as it enters the viewport: heading first, then the lines beneath it, a beat apart. */}
      <div className="container-zen grid gap-8 md:grid-cols-12">
        <Stagger className="flex flex-col gap-4 md:col-span-5" stagger={0.1}>
          <StaggerItem>
            <p id="contact-title" className="font-serif text-4xl">
              {property.fullName}
            </p>
          </StaggerItem>
          <StaggerItem>
            <address className="flex max-w-xs items-start gap-3 not-italic leading-relaxed text-ash">
              <MapPin className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
              {property.address.full}
            </address>
          </StaggerItem>
        </Stagger>

        <nav aria-label="Footer" className="md:col-span-3">
          <Stagger as="ul" className="flex flex-col gap-2" stagger={0.05} delay={0.1}>
            {navLinks.map((l) => (
              <StaggerItem as="li" key={l.href}>
                <a href={l.href} className="link-underline inline-block pb-0.5 text-gold-hover transition-colors duration-300 hover:text-mist">
                  {l.label}
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </nav>

        <Stagger className="flex flex-col items-start gap-4 md:col-span-4" stagger={0.06} delay={0.15}>
          <StaggerItem>
            <a href={property.phoneHref} className="group flex items-center gap-3 text-mist transition-colors duration-300 hover:text-gold">
              <span className={iconWrap}>
                <Phone className="size-4" aria-hidden="true" />
              </span>
              {property.phoneDisplay}
            </a>
          </StaggerItem>
          <StaggerItem>
            <a
              href="https://wa.me/917388844438"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-mist transition-colors duration-300 hover:text-gold"
            >
              <span className={iconWrap}>
                <MessageCircle className="size-4" aria-hidden="true" />
              </span>
              WhatsApp us
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </StaggerItem>
          <StaggerItem>
            <a href={`mailto:${property.email}`} className="group flex items-center gap-3 text-mist transition-colors duration-300 hover:text-gold">
              <span className={iconWrap}>
                <Mail className="size-4" aria-hidden="true" />
              </span>
              {property.email}
            </a>
          </StaggerItem>
          <StaggerItem className="mt-2">
            <Magnetic className="inline-block">
              <BookLink className={cn(ctaBase, ctaGold, 'h-12 pl-6 pr-1.5 text-sm')}>
                Book Your Stay
                <CtaArrow />
              </BookLink>
            </Magnetic>
          </StaggerItem>
        </Stagger>
      </div>
      <Reveal y={10} className="container-zen mt-8 flex flex-col gap-4 border-t border-hairline pt-6 text-xs text-ash md:flex-row md:items-center md:justify-between">
        <p>© 2026 {property.operator}</p>
        <a href={property.website} target="_blank" rel="noopener noreferrer" className="link-underline self-start pb-0.5 text-gold-hover transition-colors duration-300 hover:text-mist md:self-auto">
          zenhotels.in
        </a>
        <BackToTop />
      </Reveal>
    </footer>
  )
}
