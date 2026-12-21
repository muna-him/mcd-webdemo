import { useEffect, useRef } from 'react'

/**
 * useReveal — lightweight IntersectionObserver reveal (fade + 16px upward slide, once).
 * Never leaves elements stuck invisible if reduced motion is active or observer doesn't fire.
 */
export function useReveal(_direction?: string, delayMs = 0) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (typeof IntersectionObserver === 'undefined') return

    // Only animate elements that start below the fold
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.95) return

    el.style.opacity = '0'
    el.style.transform = 'translateY(16px)'
    el.style.transition = `opacity 300ms ease-out ${delayMs}ms, transform 300ms ease-out ${delayMs}ms`

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delayMs])

  return ref
}
