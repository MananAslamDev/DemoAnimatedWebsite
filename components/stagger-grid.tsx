"use client"

import { useEffect, useMemo, useRef } from "react"

// Declare global anime
declare global {
  interface Window {
    anime: any
  }
}

type Props = {
  rows?: number
  cols?: number
}

export default function StaggerGrid({ rows = 4, cols = 6 }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const items = useMemo(() => Array.from({ length: rows * cols }, (_, i) => i), [rows, cols])

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    const root = containerRef.current
    if (!root) return

    // Load anime.js from CDN
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js'
    script.async = true

    script.onload = () => {
      const anime = window.anime
      if (!anime) return

      const obs = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (entry.isIntersecting) {
            if (!prefersReduced) {
              const anim = anime({
                targets: root.querySelectorAll<HTMLElement>("[data-cell]"),
                translateY: [24, 0],
                opacity: [0, 1],
                duration: 700,
                easing: "easeOutCubic",
                delay: anime.stagger(50, { grid: [cols, rows], from: "center" }),
              })
              // Cleanup when not needed
              setTimeout(() => anim.pause(), 2000)
            } else {
              root.querySelectorAll<HTMLElement>("[data-cell]").forEach((el) => {
                el.style.opacity = "1"
                el.style.transform = "none"
              })
            }
            obs.disconnect()
          }
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.2 },
      )

      obs.observe(root)
    }

    document.head.appendChild(script)

    return () => {
      document.head.removeChild(script)
    }
  }, [rows, cols])

  return (
    <div
      ref={containerRef}
      className="grid gap-3 sm:gap-4"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {items.map((i) => (
        <div key={i} data-cell className="aspect-square rounded-md border border-border bg-card" aria-hidden="true" />
      ))}
    </div>
  )
}