'use client'

import Image, { type ImageProps } from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

type SafeImageProps = Omit<ImageProps, 'alt'> & { alt: string }

export function SafeImage({ className, alt, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn('absolute inset-0 overflow-hidden bg-pine', className)}
        style={{
          background:
            'linear-gradient(180deg, #263B32 0%, #1B2B24 55%, #F3EFE5 100%)',
        }}
      >
        <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-1/2 w-full" aria-hidden="true">
          <path d="M0 200 L0 120 L70 60 L120 100 L190 30 L260 110 L320 70 L400 120 L400 200 Z" fill="#263B32" opacity="0.55" />
          <path d="M0 200 L0 150 L90 110 L160 140 L240 90 L310 140 L400 120 L400 200 Z" fill="#263B32" />
        </svg>
      </div>
    )
  }

  return <Image alt={alt} className={className} onError={() => setFailed(true)} {...props} />
}
