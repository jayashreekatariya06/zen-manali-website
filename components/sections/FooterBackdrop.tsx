'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { SafeImage } from '@/components/shared/SafeImage'
import { images } from '@/lib/site-data'

/** Cinematic footer photograph: slow settle-in zoom under a deep-pine wash. */
export function FooterBackdrop() {
  const reduce = useReducedMotion()
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: reduce ? 1 : 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
      >
        <SafeImage src={images.lodgeExterior.src} alt="" fill sizes="100vw" className="object-cover opacity-30" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-pine via-pine/80 to-pine/95" />
    </div>
  )
}
