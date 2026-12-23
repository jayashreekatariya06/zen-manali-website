'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { easeInOut, easeOutExpo } from '@/lib/motion'

export function PageLoader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = window.setTimeout(() => setVisible(false), reduce ? 200 : 1200)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading Zen Manali"
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-pine"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: easeInOut }}
        >
          <div className="flex flex-col items-center gap-6">
            <motion.svg width="72" height="88" viewBox="0 0 72 88" fill="none" aria-hidden="true" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: easeOutExpo }}>
              <motion.rect
                x="2" y="2" width="68" height="84" rx="34"
                stroke="#B49A70" strokeOpacity="0.55" strokeWidth="1.5"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: easeOutExpo }}
              />
              <motion.path
                d="M22 30 H50 L22 58 H50"
                stroke="#F3EFE5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.3, ease: easeOutExpo }}
              />
            </motion.svg>
            <motion.p
              className="eyebrow text-mist"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: easeOutExpo }}
            >
              Zen Manali
            </motion.p>
            <motion.span
              aria-hidden="true"
              className="h-px w-12 origin-center bg-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.8, ease: easeOutExpo }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
