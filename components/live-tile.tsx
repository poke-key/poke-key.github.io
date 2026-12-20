"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

// A Windows Phone-style live tile: flips between the project image and a solid
// accent face with the project name, at a random interval so tiles don't flip in sync.
export function LiveTile({ image, title }: { image: string; title: string }) {
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let timer: number
    const schedule = (min: number, max: number) => {
      timer = window.setTimeout(() => {
        setFlipped((f) => !f)
        // The text face stays up for less time than the image face.
        schedule(4000, 9000)
      }, min + Math.random() * (max - min))
    }
    schedule(2500, 8000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="wp-live-tile aspect-video" data-flipped={flipped}>
      <div className="wp-live-tile-inner">
        <div className="wp-live-tile-face">
          <Image src={image} alt={title} fill className="object-cover" />
        </div>
        <div className="wp-live-tile-face wp-live-tile-back bg-primary text-primary-foreground">
          <span className="text-2xl font-light leading-tight lowercase">{title}</span>
          <i className="fab fa-github text-sm opacity-80"></i>
        </div>
      </div>
    </div>
  )
}
