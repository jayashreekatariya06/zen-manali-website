'use client'

import { useState } from 'react'
import { landmarks } from '@/lib/site-data'
import { DistanceMap } from './DistanceMap'
import { LandmarkCard } from './LandmarkCard'

/**
 * Shares hover / focus / last-clicked state between the illustrated map and the cards,
 * so pointing at a marker highlights its card and vice versa.
 * Renders a fragment: the two children stay direct grid items of the section's 12-column grid.
 */
export function LocationExplorer() {
  const [hovered, setHovered] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const active = hovered ?? selected

  return (
    <>
      <DistanceMap className="lg:col-span-5" active={active} onHover={setHovered} onSelect={setSelected} />
      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 [&>*:last-child]:sm:col-span-2">
        {landmarks.map((l, i) => (
          <LandmarkCard
            key={l.name}
            landmark={l}
            index={i}
            active={active === l.name}
            onHover={setHovered}
            onSelect={setSelected}
          />
        ))}
      </ol>
    </>
  )
}
