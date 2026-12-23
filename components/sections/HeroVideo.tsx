'use client'

import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const DESKTOP_SRC = '/videos/zen_manali_video.mp4'
const MOBILE_SRC = '/videos/zen_manali_video_mobile.mp4'
const POSTER = '/posters/zen_manali_video.jpg'

type Conn = { saveData?: boolean; effectiveType?: string }

/**
 * The cinematic promotional film as the hero background.
 * Muted, looping, inline. The poster shows until frames are playing and stays as the fallback when
 * motion is reduced, data saver is on, autoplay is blocked or the file fails to load.
 * Phones get a smaller encode of the same film.
 */
export function HeroVideo() {
  const reduce = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const c = (navigator as Navigator & { connection?: Conn }).connection
    const blocked = reduce || c?.saveData || c?.effectiveType === '2g' || c?.effectiveType === 'slow-2g'
    setSrc(blocked ? null : window.matchMedia('(max-width: 767px)').matches ? MOBILE_SRC : DESKTOP_SRC)
  }, [reduce])

  // Pause while the hero is off screen or the tab is hidden.
  useEffect(() => {
    const v = videoRef.current
    if (!v || !src) return
    // Set on the DOM node (not as JSX props) so silent autoplay works without React's defaultMuted warning.
    v.defaultMuted = true
    v.muted = true
    let inView = true
    const sync = () => {
      if (inView && !document.hidden) v.play().catch(() => {})
      else v.pause()
    }
    const io = new IntersectionObserver(([e]) => {
      inView = !!e?.isIntersecting
      sync()
    })
    io.observe(v)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [src])

  return (
    <div className="absolute inset-0 bg-pine">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={POSTER} alt="" width={1600} height={900} fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
      {src && !failed && (
        <video
          ref={videoRef}
          src={src}
          poster={POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => setReady(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ease-out ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  )
}
