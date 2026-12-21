# Motion Audit Checklist (Phase 4 — Inspect Before You Build)

| # | Motion Item | Found Where | Decision | Notes |
|---|---|---|---|---|
| 1 | Page transitions | `src/App.tsx` (plain React Router `<Routes>`, no transition) | **Missing -> Add** | Add View Transitions API (`document.startViewTransition`) wrapper on navigation with opacity cross-fade fallback (200ms ease-out). |
| 2 | Scroll reveals | `src/hooks/useReveal.ts` (currently a no-op returning `ref`) | **Exists but weak -> Improve** | Restore lightweight IntersectionObserver fade + 16px upward slide (`opacity`/`transform` only, 250ms ease-out, 70ms stagger, `once: true`), disabled under `prefers-reduced-motion`. |
| 3 | Hero entrance | `src/pages/Home.tsx` (`contentRef` GSAP stagger, `<video>` abrupt pop) | **Exists but weak -> Improve** | Keep staggered headline -> search -> CTA entrance (`opacity`/`transform`, <= 350ms) and fade `<video>` opacity 0->1 over `<img poster>` once `onPlaying` fires. |
| 4 | Stat counters | `src/pages/Home.tsx` (`AnimatedCounter` updated to static in Phase 1) | **Exists but weak -> Improve** | Start at ~70% of target (never `0+`) with `tabular-nums`, animate smoothly on scroll via `IntersectionObserver`, instant final value if reduced-motion. |
| 5 | Card hover | `src/index.css` (`.cms-card`), `src/pages/Home.tsx`, `src/pages/Projects.tsx` | **Exists but weak -> Improve** | Standardize `.cms-card` hover: subtle lift (`-translate-y-1`), image zoom `scale(1.04)` over `400ms`, thin gold top/bottom accent line. |
| 6 | Header behaviour | `src/sections/Header.tsx` (RAF scroll listener `scrollY > 80`) | **Exists and good -> Minor polish** | Already transitions from transparent over dark hero to frosted white/dark bar on scroll; replace continuous RAF loop with passive `scroll` listener (`scrollY > 40`) to save mobile CPU/battery. |
| 7 | Property gallery & lightbox | `src/pages/Gallery.tsx` (`Lightbox`), `src/pages/PropertyDetail.tsx` | **Exists but weak -> Improve** | Add touch swipe (`onTouchStart`/`onTouchEnd`), keyboard `ArrowLeft`/`ArrowRight`/`Escape`, and subtle open zoom (`scale-95 -> scale-100`). |
| 8 | Skeleton to content | `src/components/ui/skeleton.tsx`, listing grids | **Missing -> Add** | Add smooth 250ms fade-in class (`animate-fade-in`) when async data replaces skeletons. |
| 9 | Mobile sticky action bar | `src/pages/Home.tsx` (floating WhatsApp + `Book Tour` CTA) | **Exists and good -> Keep** | Already present on Home with safe-area insets; ensure bottom footer padding prevents overlap. |
| 10 | Button press feedback | `src/components/ui/button.tsx` & `.btn-luxury` in `src/index.css` | **Exists but weak -> Improve** | Add `active:scale-[0.97]` to shared `buttonVariants` and `.btn-luxury` token. |
