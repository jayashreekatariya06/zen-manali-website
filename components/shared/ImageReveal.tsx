'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { easeOutExpo } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { SafeImage } from './SafeImage'
import type { SiteImage } from '@/lib/site-data'

type ImageRevealProps = {
  image: SiteImage
  className?: string
  imageClassName?: string
  sizes?: string
  priority?: boolean
  delay?: number
  position?: string
  children?: React.ReactNode
}

export function ImageReveal({ image, className, imageClassName, sizes = '100vw', priority, delay = 0, position, children }: ImageRevealProps) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={cn('relative overflow-hidden', className)}
      initial={reduce ? { opacity: 0 } : { clipPath: 'inset(12% 8% 12% 8% round 44px)', opacity: 0.4 }}
      whileInView={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.4, ease: easeOutExpo, delay }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: reduce ? 1 : 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 1.8, ease: easeOutExpo, delay }}
      >
        <SafeImage src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} style={position ? { objectPosition: position } : undefined} className={cn('object-cover', imageClassName)} />
      </motion.div>
      {children}
    </motion.div>
  )
}
