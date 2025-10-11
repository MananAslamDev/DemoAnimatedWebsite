"use client"

import { useEffect, useRef } from "react"

// Declare global anime
declare global {
  interface Window {
    anime: any
  }
}

export default function TimelineDemo() {
  const ref = useRef<HTMLDivElement | null>(null)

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
      const root = ref.current
      if (!root) return

      if (prefersReduced) {
        // Keep elements visible without motion
        root.querySelectorAll<HTMLElement>("[data-shape]").forEach((el) => {
          el.style.opacity = "1"
          el.style.transform = "none"
        })
        return
      }

      // Initial states
      const [c, s, t] = [
        root.querySelector<HTMLElement>('[data-shape="circle"]'),
        root.querySelector<HTMLElement>('[data-shape="square"]'),
        root.querySelector<HTMLElement>('[data-shape="triangle"]'),
      ]
      ;[c, s, t].forEach((el) => {
        if (!el) return
        el.style.opacity = "0"
        el.style.transform = "translateY(16px)"
      })

      const tl = anime.timeline({
        loop: true,
        autoplay: true,
        direction: "normal",
      })

      tl.add({
        targets: c,
        translateY: [16, 0],
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 600,
        easing: "easeOutQuad",
      })
        .add({
          targets: s,
          translateY: [16, 0],
          opacity: [0, 1],
          rotate: ["-10deg", "0deg"],
          duration: 600,
          easing: "easeOutQuad",
          offset: "-=300",
        })
        .add({
          targets: t,
          translateY: [16, 0],
          opacity: [0, 1],
          scale: [0.8, 1],
          duration: 600,
          easing: "easeOutQuad",
          offset: "-=300",
        })
        .add({
          // playful pulse + orbit
          targets: [c, s, t],
          translateX: [
            { value: 14, duration: 350, easing: "easeInOutSine" },
            { value: -14, duration: 700, easing: "easeInOutSine" },
            { value: 0, duration: 350, easing: "easeInOutSine" },
          ],
          scale: [
            { value: 1.05, duration: 300, easing: "easeOutQuad" },
            { value: 1.0, duration: 300, easing: "easeInQuad" },
          ],
          delay: anime.stagger(100),
        })
        .add({
          targets: [c, s, t],
          opacity: [1, 0],
          translateY: [0, -10],
          duration: 400,
          easing: "easeInCubic",
          delay: anime.stagger(80),
        })
    }

    document.head.appendChild(script)

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  return (
    <div ref={ref} className="flex items-center justify-center">
      <div className="flex items-center justify-center gap-6 sm:gap-8">
        <div
          data-shape="circle"
          className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-primary/90"
          aria-label="Animated circle"
          role="img"
        />
        <div
          data-shape="square"
          className="h-14 w-14 sm:h-16 sm:w-16 rounded-md bg-foreground/20"
          aria-label="Animated square"
          role="img"
        />
        <div
          data-shape="triangle"
          aria-label="Animated triangle"
          role="img"
          className="relative h-0 w-0"
          style={{
            borderLeft: "1.2rem solid transparent",
            borderRight: "1.2rem solid transparent",
            borderBottom: "2rem solid var(--color-primary)",
          }}
        />
      </div>
    </div>
  )
}