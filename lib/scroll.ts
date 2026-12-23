import type Lenis from 'lenis'

let instance: Lenis | null = null

export const NAV_OFFSET = 72

export function setLenis(lenis: Lenis | null) {
  instance = lenis
}

export function scrollToTarget(target: string | number) {
  if (instance) {
    instance.scrollTo(target, { offset: typeof target === 'number' ? 0 : -NAV_OFFSET, duration: 1.4 })
    return
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target })
    return
  }
  const el = document.querySelector(target)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
    window.scrollTo({ top })
  }
}

let lockCount = 0

export function lockScroll() {
  lockCount += 1
  instance?.stop()
  document.documentElement.style.overflow = 'hidden'
}

export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount > 0) return
  instance?.start()
  document.documentElement.style.overflow = ''
}
