import { useEffect } from 'react'
import Lenis from 'lenis'

/**
 * useLenis — initialises a single Lenis smooth-scroll instance
 * and connects it to GSAP's ScrollTrigger ticker so all GSAP
 * scroll-driven animations keep working seamlessly.
 *
 * Drop this hook once inside your root App or Layout component.
 */
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
      smoothWheel: true,
      touchMultiplier: 1.8,
    })

    // Also wire up GSAP ScrollTrigger if it is registered
    let rafId: number

    const raf = (time: number) => {
      lenis.raf(time)

      // Keep GSAP ScrollTrigger in sync
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const ST = (window as any).__gsapScrollTrigger
        if (ST) ST.update()
      } catch {
        // ScrollTrigger not available — no-op
      }

      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Expose globally so GSAP ScrollTrigger can call lenis.scrollTo etc.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(window as any).__lenis = lenis

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (window as any).__lenis
    }
  }, [])
}
