'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { easeOutExpo } from '@/lib/motion'
import { landmarks, property } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const CX = 200
const CY = 200
// Fixed, illustrative bearings for each landmark (rings show distance only, not true direction).
const ANGLES = [305, 15, 95, 150, 230]
const MAX_KM = 14

function toKm(distance: string) {
  return distance.endsWith('km') ? parseFloat(distance) : parseFloat(distance) / 1000
}
// Square-root scale so 400m and 14km can share one frame without crowding.
const radius = (km: number) => 46 + 138 * Math.sqrt(km / MAX_KM)

const rings = [0.4, 1.2, 2.1, 3.5, 14]

type DistanceMapProps = {
  className?: string
  /** Name of the landmark currently hovered / focused / last selected (shared with the cards). */
  active?: string | null
  onHover?: (name: string | null) => void
  onSelect?: (name: string) => void
}

export function DistanceMap({ className, active = null, onHover, onSelect }: DistanceMapProps) {
  const reduce = useReducedMotion()
  const view = { once: true, margin: '-10% 0px' } as const

  return (
    <motion.figure
      className={cn('flex flex-col gap-3', className)}
      initial={{ clipPath: reduce ? 'inset(0 0 0 0)' : 'inset(10% 10% 10% 10% round 40px)', opacity: 0.3 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }}
      viewport={view}
      transition={{ duration: 1.3, ease: easeOutExpo }}
    >
      <div className="rounded-[28px] border border-hairline-light bg-sage-lift/70 p-3 md:p-5">
        <svg viewBox="-90 0 580 400" className="h-auto w-full text-forest" aria-hidden="true">
          {rings.map((km, i) => (
            <motion.circle
              key={km}
              cx={CX}
              cy={CY}
              r={radius(km)}
              fill="none"
              stroke="#1B2B24"
              strokeWidth={1}
              strokeDasharray="3 5"
              strokeOpacity={0.5}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={view}
              transition={{ duration: 1.1, ease: easeOutExpo, delay: 0.15 + i * 0.12 }}
              style={{ transformOrigin: `${CX}px ${CY}px` }}
            />
          ))}

          {landmarks.map((l, i) => {
            const r = radius(toKm(l.distance))
            const a = (ANGLES[i % ANGLES.length] * Math.PI) / 180
            const x = CX + r * Math.cos(a)
            const y = CY + r * Math.sin(a)
            const right = x >= CX
            const on = active === l.name
            const labelX = x + (right ? 11 : -11)
            // Generous invisible hit area around the dot and its label (comfortable touch target).
            const hitW = l.name.length * 8.6 + 36
            return (
              <motion.g
                key={l.name}
                initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={view}
                transition={{ duration: 0.9, ease: easeOutExpo, delay: 0.7 + i * 0.1 }}
              >
                <a
                  href={l.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${l.name}, ${l.distance} from Zen Manali. Opens Google Maps directions in a new tab.`}
                  onClick={() => onSelect?.(l.name)}
                  onMouseEnter={() => onHover?.(l.name)}
                  onMouseLeave={() => onHover?.(null)}
                  onFocus={() => onHover?.(l.name)}
                  onBlur={() => onHover?.(null)}
                  className="cursor-pointer outline-none"
                >
                  <circle cx={x} cy={y} r={26} fill="transparent" />
                  <rect x={right ? x : x - hitW} y={y - 18} width={hitW} height={40} fill="transparent" />
                  {/* Selection ring */}
                  <circle
                    cx={x}
                    cy={y}
                    r={11}
                    fill="none"
                    stroke="#1B2B24"
                    strokeWidth={1.5}
                    className={cn('transition-opacity duration-300 motion-reduce:transition-none', on ? 'opacity-80' : 'opacity-0')}
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={4.5}
                    fill={on ? '#B49A70' : '#1B2B24'}
                    stroke="#1B2B24"
                    strokeWidth={on ? 1.5 : 0}
                    className={cn(
                      '[transform-box:fill-box] origin-center transition-transform duration-300 ease-out motion-reduce:transition-none',
                      on ? 'scale-[1.45]' : 'scale-100',
                    )}
                  />
                  <text
                    x={labelX}
                    y={y - 2}
                    textAnchor={right ? 'start' : 'end'}
                    fontSize={15}
                    fontWeight={600}
                    fill="currentColor"
                    className={cn('transition-opacity duration-300 motion-reduce:transition-none', on ? 'opacity-100' : 'opacity-90')}
                  >
                    {l.name}
                  </text>
                  <text x={labelX} y={y + 17} textAnchor={right ? 'start' : 'end'} fontSize={15} className="fill-forest/80" style={{ fontFamily: 'var(--num-font)', fontWeight: 400, fontVariantNumeric: 'lining-nums' }}>
                    {l.distance}
                  </text>
                </a>
              </motion.g>
            )
          })}

          <g>
            {!reduce && (
              <motion.circle
                cx={CX}
                cy={CY}
                fill="none"
                stroke="#1B2B24"
                strokeWidth={1.5}
                initial={{ r: 9, opacity: 0.55 }}
                animate={{ r: 26, opacity: 0 }}
                transition={{ duration: 3.2, ease: 'easeOut', repeat: Infinity, repeatDelay: 0.8 }}
              />
            )}
            <circle cx={CX} cy={CY} r={9} fill="#263B32" />
            <circle cx={CX} cy={CY} r={3.5} fill="#B49A70" />
            <text x={CX} y={CY + 28} textAnchor="middle" fontSize={15} fontWeight={700} fill="currentColor">
              Zen Manali
            </text>
          </g>
          {/* Hover / focus callout, drawn last so it sits above neighbouring labels. */}
          {landmarks.map((l, i) => {
            const r = radius(toKm(l.distance))
            const a = (ANGLES[i % ANGLES.length] * Math.PI) / 180
            const x = CX + r * Math.cos(a)
            const y = CY + r * Math.sin(a)
            const on = active === l.name
            const w = Math.max(l.name.length * 8.2, 96) + 34
            const left = Math.min(Math.max(x - w / 2, -84), 484 - w)
            const above = y > 82
            // 14 units more clearance above the dot than before, so a hovered tooltip never covers a neighbouring label.
            const top = above ? y - 66 : y + 20
            return (
              <g
                key={`tip-${l.name}`}
                aria-hidden="true"
                pointerEvents="none"
                className={cn('transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none', on ? 'opacity-100' : 'opacity-0')}
                style={{ transform: on ? 'translateY(0)' : `translateY(${above ? 4 : -4}px)` }}
              >
                <rect x={left} y={top} width={w} height={30} rx={15} fill="#263B32" stroke="#B49A70" strokeWidth={1.25} />
                <text x={left + 14} y={top + 19.5} fontSize={13} fontWeight={600} fill="#F3EFE5">
                  {l.name}
                </text>
                {/* external-link arrow */}
                <g transform={`translate(${left + w - 22} ${top + 9})`} stroke="#B49A70" strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 11 L11 1" />
                  <path d="M2.5 1 H11 V9.5" />
                </g>
              </g>
            )
          })}
        </svg>
      </div>
      <figcaption className="px-2 text-xs text-forest/75">
        Distances from {property.name}. Rings show distance only; compass direction is illustrative.
      </figcaption>
    </motion.figure>
  )
}
