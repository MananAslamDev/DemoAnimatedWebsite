"use client"

import { useEffect, useRef, useState } from "react"

// Declare global anime
declare global {
  interface Window {
    anime: any
  }
}

type Props = {
  thick?: boolean
}

export default function SvgLineDraw({ thick = false }: Props) {
  const pathRef = useRef<SVGPathElement | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    // Load anime.js from CDN
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js'
    script.async = true

    script.onload = () => {
      const anime = window.anime
      if (!anime) return

      const prefersReduced =
        typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      const path = pathRef.current
      if (!path) return

      const length = path.getTotalLength()
      path.style.strokeDasharray = `${length}`
      path.style.strokeDashoffset = `${length}`

      if (!prefersReduced) {
        anime({
          targets: path,
          strokeDashoffset: [length, 0],
          duration: 2000,
          easing: "easeInOutSine",
        })
      } else {
        path.style.strokeDashoffset = "0"
      }
    }

    document.head.appendChild(script)

    return () => {
      document.head.removeChild(script)
    }
  }, [mounted])

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 600 240"
        role="img"
        aria-label="Animated line drawing of a smooth curve"
        className="w-full h-auto"
      >
        <path
          ref={pathRef}
          d="M20,200 C120,40 240,40 320,160 C380,240 500,200 580,60"
          fill="none"
          stroke="currentColor"
          className="text-primary"
          strokeWidth={thick ? 6 : 3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}