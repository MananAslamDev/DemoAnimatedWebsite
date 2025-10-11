"use client"

import { useEffect, useMemo, useRef } from "react"

type Props = {
  title: string
  subtitle?: string
}

// Declare global anime
declare global {
  interface Window {
    anime: any
  }
}

export default function HeroAnimatedTitle({ title, subtitle }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const underlineRef = useRef<HTMLDivElement | null>(null)

  const letters = useMemo(() => {
    // Split while preserving spaces
    return Array.from(title)
  }, [title])

  useEffect(() => {
    // Load anime.js from CDN
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js'
    script.async = true
    
    script.onload = () => {
      const anime = window.anime
      if (!anime) return

      const prefersReduced =
        typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      const container = containerRef.current
      const underline = underlineRef.current
      if (!container) return

      let tl: any = null

      if (!prefersReduced) {
        const spans = container.querySelectorAll<HTMLSpanElement>("[data-letter]")
        // Reset initial styles
        spans.forEach((s) => {
          s.style.opacity = "0"
          s.style.transform = "translateY(1em)"
        })
        if (underline) {
          underline.style.transformOrigin = "left center"
          underline.style.scaleX = "0"
        }

        tl = anime.timeline({ autoplay: false })
          .add({
            targets: spans,
            translateY: ["1em", "0em"],
            opacity: [0, 1],
            duration: 650,
            delay: anime.stagger(35),
            easing: "easeOutQuad",
          })
          .add({
            targets: underlineRef.current,
            scaleX: [0, 1],
            duration: 500,
            easing: "easeOutCubic",
            offset: "-=200",
          })

        tl.play()
      } else {
        // Reduced motion: ensure content is visible
        const spans = container.querySelectorAll<HTMLSpanElement>("[data-letter]")
        spans.forEach((s) => {
          s.style.opacity = "1"
          s.style.transform = "none"
        })
        if (underline) {
          underline.style.scale = "1"
        }
      }
    }

    document.head.appendChild(script)

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  return (
    <div>
      <div className="inline-block">
        {/* Accessible original text for screen readers */}
        <span className="sr-only">{title}</span>
        <h1
          aria-hidden="true"
          className="text-balance font-semibold leading-tight text-3xl sm:text-5xl"
          ref={containerRef}
        >
          {letters.map((ch, i) => (
            <span
              key={i}
              data-letter
              className="inline-block"
              style={{ whiteSpace: ch === " " ? ("pre" as const) : undefined }}
            >
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </h1>
        <div ref={underlineRef} aria-hidden="true" className="mt-3 h-1 w-24 rounded-full bg-primary" />
      </div>

      {subtitle ? <p className="mt-4 text-muted-foreground text-pretty leading-relaxed">{subtitle}</p> : null}
    </div>
  )
}