export const easeOutExpo = [0.22, 1, 0.36, 1] as const

export const easeInOut = [0.65, 0, 0.35, 1] as const

export const springSoft = {
  type: 'spring',
  stiffness: 120,
  damping: 20,
} as const

export const springSnappy = {
  type: 'spring',
  stiffness: 380,
  damping: 28,
} as const

/* ------------------------------------------------------------------ *
 * Text animation system
 * One small set of tokens drives every heading, paragraph, button,
 * caption and footer reveal, so the whole site moves the same way.
 * Everything is opacity + transform only, so nothing reflows.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user">
 * (see MotionProvider): transforms are dropped and only the fade remains.
 * ------------------------------------------------------------------ */

/** Durations in seconds (0.4 - 0.7). */
export const DUR = { fast: 0.4, base: 0.6, slow: 0.7 } as const

/** Vertical travel in px (10 - 20). */
export const OFFSET = { sm: 10, md: 16, lg: 20 } as const

/** Short delays that keep a paragraph just behind its heading. */
export const DELAY = { text: 0.12, group: 0.2, line: 0.09 } as const

/** Scroll-triggered reveals play once, a little before the element is fully in view. */
export const VIEWPORT = { once: true, margin: '-10% 0px' } as const

/** The only hover lift used on the site, in px. */
export const HOVER_LIFT = -4

/** Hero text waits for the page loader to start lifting (loader: 1.2s hold, 0.9s wipe). */
export const HERO_DELAY = 1.15

/** Shared variants: fade + small upward move. */
export const fadeUp = {
  hidden: { opacity: 0, y: OFFSET.md },
  show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: easeOutExpo } },
} as const

export const staggerContainer = (stagger = 0.07, delayChildren = 0) =>
  ({
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren } },
  }) as const

/** Swapping text (story, experience, gallery captions): outgoing fades, incoming rises in. */
export const swapText = {
  initial: { opacity: 0, y: OFFSET.md },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -OFFSET.sm / 2, transition: { duration: 0.2, ease: easeOutExpo } },
} as const

export const clipReveal = {
  hidden: { clipPath: 'inset(8% 6% 8% 6% round 32px)', opacity: 0.4 },
  show: { clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1, transition: { duration: 1.4, ease: easeOutExpo } },
} as const
