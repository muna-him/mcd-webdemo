import { useRef, useEffect, useCallback } from 'react'

/**
 * useMagneticButton — adds a magnetic hover attraction effect to a button/link.
 *
 * The element gently pulls toward the cursor when hovered,
 * then springs back on mouse-leave.
 *
 * @param strength  How much the element moves (0–1). Default: 0.45
 * @returns  A ref to attach to your element.
 *
 * @example
 * function CTAButton() {
 *   const ref = useMagneticButton()
 *   return <button ref={ref}>Book Tour</button>
 * }
 */
export function useMagneticButton<T extends HTMLElement = HTMLElement>(strength = 0.45) {
  const ref = useRef<T>(null)

  const onMouseMove = useCallback((e: MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width  / 2
    const cy = rect.top  + rect.height / 2
    const dx = (e.clientX - cx) * strength
    const dy = (e.clientY - cy) * strength
    el.style.transform = `translate(${dx}px, ${dy}px)`
    el.style.transition = 'transform 0.15s cubic-bezier(0.23, 1, 0.32, 1)'
  }, [strength])

  const onMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'translate(0px, 0px)'
    el.style.transition = 'transform 0.55s cubic-bezier(0.23, 1, 0.32, 1)'
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.addEventListener('mousemove',  onMouseMove  as EventListener)
    el.addEventListener('mouseleave', onMouseLeave)
    return () => {
      el.removeEventListener('mousemove',  onMouseMove  as EventListener)
      el.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [onMouseMove, onMouseLeave])

  return ref
}
