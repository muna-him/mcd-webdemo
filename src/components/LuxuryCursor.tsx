import { useEffect, useRef, useState } from 'react'

/**
 * LuxuryCursor — a premium custom cursor follower with context-aware labels.
 *
 * Usage: drop <LuxuryCursor /> inside your App root once.
 * It hides the native cursor sitewide (via CSS) and replaces it with:
 *   • A small precise dot that sits exactly on the pointer
 *   • A larger trailing ring that lags behind for depth
 *   • Context-aware text labels (View, Enquire, Play, Drag) on interactive targets
 */

type CursorContext = 'default' | 'link' | 'property' | 'video' | 'whatsapp' | 'drag' | 'button'

const CONTEXT_LABELS: Record<CursorContext, string> = {
  default: '',
  link: 'View',
  property: 'View Property',
  video: 'Play',
  whatsapp: 'Chat',
  drag: 'Drag',
  button: 'Click',
}

export function LuxuryCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  const pos = useRef({ x: -200, y: -200 })
  const ring = useRef({ x: -200, y: -200 })
  const raf = useRef<number>(0)
  const ctx = useRef<CursorContext>('default')
  const [context, setContext] = useState<CursorContext>('default')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Hide native cursor globally
    const style = document.createElement('style')
    style.id = 'luxury-cursor-style'
    style.textContent = `
      *, *::before, *::after { cursor: none !important; }
    `
    document.head.appendChild(style)
    return () => style.remove()
  }, [])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (!visible) setVisible(true)

      // Detect cursor context from hovered element
      const el = document.elementFromPoint(e.clientX, e.clientY)
      let next: CursorContext = 'default'
      if (el) {
        const closest = el.closest(
          'a, button, [role="button"], input, select, textarea, [data-cursor]'
        ) as HTMLElement | null
        if (closest) {
          const dataCursor = closest.getAttribute('data-cursor') as CursorContext | null
          if (dataCursor) {
            next = dataCursor
          } else if (closest.closest('[id*="property"], .property-card, [id*="pm-"]')) {
            next = 'property'
          } else if (closest.closest('[id*="whatsapp"], [id*="wa"]')) {
            next = 'whatsapp'
          } else if (closest.tagName === 'INPUT' || closest.tagName === 'TEXTAREA') {
            next = 'default'
          } else if (closest.closest('[id*="video"], [aria-label*="video"], [aria-label*="play"]')) {
            next = 'video'
          } else if (closest.classList.contains('cursor-col-resize') || closest.closest('.cursor-col-resize')) {
            next = 'drag'
          } else {
            next = 'link'
          }
        }
      }
      if (next !== ctx.current) {
        ctx.current = next
        setContext(next)
      }
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [visible])

  // RAF loop: dot snaps immediately, ring lerps
  useEffect(() => {
    const LERP = 0.115
    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * LERP
      ring.current.y += (pos.current.y - ring.current.y) * LERP

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`
      }
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [])

  const hasLabel = context !== 'default' && CONTEXT_LABELS[context]
  const isActive = context !== 'default'

  return (
    <>
      {/* Dot — precise, instant */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: isActive ? 'hsl(38 65% 55%)' : 'hsl(220 47% 25%)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.25s, background 0.25s, width 0.2s, height 0.2s',
          willChange: 'transform',
          mixBlendMode: 'normal',
        }}
      />

      {/* Ring — trailing, context-aware */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9998] pointer-events-none flex items-center justify-center"
        style={{
          width: hasLabel ? '96px' : isActive ? '48px' : '36px',
          height: hasLabel ? '96px' : isActive ? '48px' : '36px',
          borderRadius: '50%',
          border: `1.5px solid ${isActive ? 'hsl(38 65% 52% / 0.7)' : 'hsl(220 47% 25% / 0.35)'}`,
          background: hasLabel ? 'hsl(220 47% 6% / 0.82)' : 'transparent',
          backdropFilter: hasLabel ? 'blur(6px)' : 'none',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s, width 0.35s cubic-bezier(0.16,1,0.3,1), height 0.35s cubic-bezier(0.16,1,0.3,1), background 0.25s, border-color 0.25s',
          willChange: 'transform',
        }}
      >
        {hasLabel && (
          <span
            ref={labelRef}
            style={{
              color: 'white',
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              transition: 'opacity 0.2s',
            }}
          >
            {CONTEXT_LABELS[context]}
          </span>
        )}
      </div>
    </>
  )
}
