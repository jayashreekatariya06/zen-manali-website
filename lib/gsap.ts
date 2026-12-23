import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let registered = false

/** Registers GSAP plugins once (client only) and returns the shared instances. */
export function registerGsap() {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger)
    registered = true
  }
  return { gsap, ScrollTrigger }
}

/** Pinned / scrubbed effects run only on desktop pointers with motion allowed. */
export const DESKTOP_MOTION = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'
/** Lightweight scrubbed effects that are safe on every viewport when motion is allowed. */
export const ANY_MOTION = '(prefers-reduced-motion: no-preference)'
