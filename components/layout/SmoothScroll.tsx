'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'
import { registerGsap } from '@/lib/gsap'
import { scrollToTarget, setLenis } from '@/lib/scroll'

export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis: Lenis | null = null
    let raf = 0

    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) })
      setLenis(lenis)
      const { ScrollTrigger } = registerGsap()
      lenis.on('scroll', ScrollTrigger.update)
      const loop = (time: number) => {
        lenis?.raf(time)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return
      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return
      const el = document.querySelector(hash)
      if (!el) return
      e.preventDefault()
      scrollToTarget(hash)
      history.replaceState(null, '', hash)
      ;(el as HTMLElement).setAttribute('tabindex', '-1')
      ;(el as HTMLElement).focus({ preventScroll: true })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(raf)
      lenis?.destroy()
      setLenis(null)
    }
  }, [])

  return null
}
