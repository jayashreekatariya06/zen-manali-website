'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { SafeImage } from '@/components/shared/SafeImage'
import { BookLink } from '@/components/booking/BookLink'
import { Magnetic } from '@/components/shared/Magnetic'
import { DUR, HERO_DELAY, OFFSET, easeOutExpo } from '@/lib/motion'
import { lockScroll, unlockScroll } from '@/lib/scroll'
import { navLinks, property } from '@/lib/site-data'
import { ctaBase, ctaGold } from '@/lib/ui'
import { cn } from '@/lib/utils'

/** In-page anchor on the homepage (Lenis scrolls to it); on any other route it is a link back to that homepage section. */
function NavAnchor({ href, home, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; home: boolean }) {
  if (home) return <a href={href} {...rest} />
  return <Link href={`/${href}`} {...rest} />
}

export function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('')
  // The full gallery page highlights Gallery.
  const activeHref = pathname === '/gallery' ? '#gallery' : active

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(v > 40)
    setHidden(v > 600 && v > prev && !open)
  })

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!open) return
    lockScroll()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[60]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: hidden ? '-110%' : '0%' }}
        // Soft fade-in as the page loader lifts; the hide-on-scroll slide keeps its own timing.
        transition={{ y: { duration: DUR.base, ease: easeOutExpo }, opacity: { duration: DUR.base, delay: HERO_DELAY - 0.15, ease: easeOutExpo } }}
      >
        <div
          className={cn(
            'border-b transition-[background-color,border-color,backdrop-filter] duration-500',
            // Midnight Forest throughout: translucent over the film at the top, near-solid with a gold hairline once scrolled.
            scrolled || open ? 'border-hairline bg-forest/95 backdrop-blur-md' : 'border-transparent bg-forest/55 backdrop-blur-sm',
          )}
        >
          <nav aria-label="Primary" className="container-zen flex h-[72px] items-center justify-between gap-6">
            <NavAnchor home={isHome} href="#top" className={cn('flex origin-left items-center gap-3 transition-transform duration-500', scrolled && !open && 'scale-[0.94]')} aria-label={`${property.fullName} — back to top`}>
              <span aria-hidden="true" className="relative size-10 shrink-0 overflow-hidden rounded-[14px] bg-white md:size-11">
                <SafeImage src="/images/logo-mark.png" alt="" fill sizes="44px" priority className="object-contain p-0.5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-2xl tracking-wide text-mist">Zen Manali</span>
                <span className="eyebrow mt-1 text-[9px] text-ash">by Keekoo Stays</span>
              </span>
            </NavAnchor>

            <ul className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <NavAnchor
                    home={isHome}
                    href={link.href}
                    aria-current={activeHref === link.href ? 'true' : undefined}
                    className={cn(
                      'group relative py-2 text-sm font-medium text-mist/80 transition-colors duration-300 ease-out hover:text-mist focus-visible:text-mist',
                      activeHref === link.href && 'text-mist',
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        'absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-[400ms] ease-out motion-reduce:transition-none',
                        activeHref === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </NavAnchor>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <a
                href={property.phoneHref}
                className="hidden size-11 items-center justify-center rounded-full border border-hairline text-mist transition-colors duration-300 hover:border-gold hover:text-gold md:flex"
                aria-label={`Call ${property.phoneDisplay}`}
              >
                <Phone className="size-4" aria-hidden="true" />
              </a>
              <Magnetic className="inline-block">
                <BookLink className={cn(ctaBase, ctaGold, 'h-11 px-4 text-sm sm:px-6')}>
                  Book Now
                </BookLink>
              </Magnetic>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="flex size-11 items-center justify-center rounded-full border border-hairline text-mist transition-colors duration-300 hover:border-gold hover:text-gold lg:hidden"
              >
                {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[55] flex flex-col bg-forest pt-[72px] lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: DUR.slow, ease: easeOutExpo }}
          >
            <ul className="container-zen flex flex-1 flex-col justify-center gap-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: OFFSET.md }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: DUR.base, ease: easeOutExpo }}
                >
                  <NavAnchor
                    home={isHome}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="link-underline block py-2 font-serif text-4xl text-mist hover:text-gold"
                  >
                    {link.label}
                  </NavAnchor>
                </motion.li>
              ))}
            </ul>
            <div className="container-zen flex flex-col gap-3 pb-10">
              <BookLink
                onClick={() => setOpen(false)}
                className={cn(ctaBase, ctaGold, 'h-14 justify-center')}
              >
                Book Now
              </BookLink>
              <a href={property.phoneHref} className="flex h-14 items-center justify-center gap-2 rounded-full border border-hairline text-mist transition-colors duration-300 hover:border-gold hover:text-gold">
                <Phone className="size-4" aria-hidden="true" /> {property.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
