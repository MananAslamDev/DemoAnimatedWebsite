import { Button } from "@/components/ui/button"
import { Suspense } from "react"
import HeroAnimatedTitle from "@/components/hero-animated-title"
import SvgLineDraw from "@/components/svg-line-draw"
import StaggerGrid from "@/components/stagger-grid"
import TimelineDemo from "@/components/timeline-demo"

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col">
      <header className="w-full border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <a href="#" className="inline-flex items-center gap-2">
            <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" />
            <span className="font-mono text-sm text-muted-foreground">Motion.js</span>
          </a>
          <nav className="hidden sm:flex items-center gap-4 text-sm">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#line-draw" className="text-muted-foreground hover:text-foreground transition-colors">
              Line Draw
            </a>
            <a href="#timeline" className="text-muted-foreground hover:text-foreground transition-colors">
              Timeline
            </a>
            <a href="#docs" className="text-muted-foreground hover:text-foreground transition-colors">
              Docs
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <a href="#docs">Docs</a>
            </Button>
            <Button asChild>
              <a href="#get-started">Get Started</a>
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16 items-center">
          <div>
            <HeroAnimatedTitle
              title="Powerful, light-   weight animations"
              subtitle="Anime.js-inspired motion crafted for modern web experiences."
            />
            <p className="mt-6 text-muted-foreground leading-relaxed text-pretty">
              Animate everything: text, SVG, DOM elements, and more — with timelines, staggering, and exquisite easing.
              Built mobile-first and accessible, respecting user motion preferences.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href="#features" id="get-started">
                  Explore Features
                </a>
              </Button>
              <Button variant="secondary" asChild>
                <a href="#timeline">See Timeline Demo</a>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-xl border border-border p-6">
              <div className="text-sm text-muted-foreground mb-3">SVG Line Drawing</div>
              <Suspense fallback={<div className="h-48 rounded-md bg-muted" />}>
                <SvgLineDraw />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <h2 className="text-balance text-2xl sm:text-3xl font-semibold">Staggered Grid Animations</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Animate collections with staggering delays and springy eases. Items flow in smoothly as they enter the
            viewport.
          </p>
          <div className="mt-10">
            <StaggerGrid rows={4} cols={6} />
          </div>
        </div>
      </section>

      <section id="line-draw" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <h2 className="text-balance text-2xl sm:text-3xl font-semibold">SVG Path Line Drawing</h2>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Animate strokes with path length control. Works great for logos, illustrations, and charts.
        </p>
        <div className="mt-8 rounded-xl border border-border p-6">
          <SvgLineDraw thick />
        </div>
      </section>

      <section id="timeline" className="bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <h2 className="text-balance text-2xl sm:text-3xl font-semibold">Timeline Orchestrations</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Chain animations with precise control. Overlap, delay, and loop seamlessly.
          </p>
          <div className="mt-10">
            <TimelineDemo />
          </div>
        </div>
      </section>

      <footer className="mt-auto">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-muted-foreground">
          <div className="flex items-center justify-between gap-4">
            <span>&copy; {new Date().getFullYear()} Motion.js. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <a href="#privacy" className="hover:text-foreground">
                Privacy
              </a>
              <a href="#terms" className="hover:text-foreground">
                Terms
              </a>
              <a href="#contact" className="hover:text-foreground">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
