import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router'
import { BRAND, NAV_ITEMS, CONTACT } from '@/const'
import { cn } from '@/lib/utils'
import { MessageCircle, Menu, X } from 'lucide-react'

export default function Header() {
  const [isCompact, setIsCompact] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const rafRef = useRef<number>(0)

  const isHome = location.pathname === '/'

  useEffect(() => {
    const check = () => {
      setIsCompact(window.scrollY > 80)
      rafRef.current = requestAnimationFrame(check)
    }
    rafRef.current = requestAnimationFrame(check)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => setMenuOpen(false), 0)
    return () => window.clearTimeout(timer)
  }, [location.pathname])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = ''
      }
    }
  }, [menuOpen])

  const isLight = !isHome || isCompact

  const whatsappUrl = `https://wa.me/234${CONTACT.whatsapp[0].replace(/^0/, '')}?text=Hello, I'd like to enquire about a property.`

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 w-full z-50 flex items-center justify-between',
          'transition-all duration-500 ease-in-out',
          isCompact
            ? 'h-16 px-4 md:px-8'
            : 'h-20 px-4 md:px-8 lg:px-12'
        )}
        style={{
          // Frosted glass pill on scroll; transparent on fresh dark hero
          background: isCompact
            ? 'rgba(255,255,255,0.88)'
            : isLight
              ? 'rgba(255,255,255,0.96)'
              : 'transparent',
          backdropFilter: isCompact ? 'blur(20px) saturate(180%)' : isLight ? 'blur(10px)' : 'none',
          WebkitBackdropFilter: isCompact ? 'blur(20px) saturate(180%)' : isLight ? 'blur(10px)' : 'none',
          borderBottom: isCompact
            ? '1px solid rgba(214,211,196,0.4)'
            : isLight
              ? '1px solid rgba(214,211,196,0.3)'
              : '1px solid rgba(255,255,255,0.1)',
          boxShadow: isCompact ? '0 4px 32px rgba(6,21,45,0.08)' : 'none',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center no-underline shrink-0"
          aria-label={`${BRAND.fullName} – Home`}
        >
          <img
            src="/images/MCD_Logo.png"
            alt="Mcdavidson Technologies"
            className={cn(
              'object-contain transition-all duration-500 ease-out',
              isCompact ? 'h-[50px] w-[118px]' : 'h-[62px] w-[136px]',
              !isCompact && !isLight
                ? 'brightness-0 invert drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]'
                : 'brightness-100'
            )}
          />
        </Link>

        {/* Desktop Nav (lg: and above) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 h-full" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.path}
              label={item.label}
              to={item.path}
              isActive={location.pathname === item.path}
              isLight={isLight}
            />
          ))}
        </nav>

        {/* Right Actions: WhatsApp CTA + Hamburger Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* WhatsApp Concierge */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="header-whatsapp-cta"
            aria-label="Contact us on WhatsApp"
            className={cn(
              'hidden sm:inline-flex items-center gap-2 px-4 xl:px-5 py-2 xl:py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase no-underline transition-all duration-300',
              'bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white shadow-md hover:shadow-lg hover:scale-105 shrink-0'
            )}
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2.5} />
            <span className="hidden md:inline">WhatsApp</span>
          </a>

          {/* Mobile & Tablet Hamburger Toggle Button (visible below lg) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-overlay"
            id="mobile-menu-toggle"
            className={cn(
              'lg:hidden flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 cursor-pointer shrink-0',
              isLight ? 'text-[#06152D] hover:bg-neutral-100' : 'text-white hover:bg-white/10'
            )}
          >
            <span
              className="transition-all duration-300"
              style={{ display: 'grid', placeItems: 'center' }}
            >
              {menuOpen
                ? <X className="w-6 h-6" strokeWidth={2.2} />
                : <Menu className="w-6 h-6" strokeWidth={2.2} />
              }
            </span>
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile & Tablet Menu Overlay via React Portal */}
      {menuOpen && typeof document !== 'undefined' && createPortal(
        <div
          id="mobile-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-[99999] lg:hidden flex flex-col bg-white overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          style={{
            height: '100dvh',
            width: '100vw',
          }}
        >
          {/* Top Bar inside Fullscreen Modal */}
          <div className="flex items-center justify-between px-5 h-20 border-b border-neutral-100 shrink-0 bg-white shadow-xs">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center no-underline"
              aria-label={`${BRAND.fullName} – Home`}
            >
              <img
                src="/images/MCD_Logo.png"
                alt="Mcdavidson Technologies"
                className="h-[56px] w-[130px] object-contain"
              />
            </Link>

            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 rounded-full flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-[#06152D] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" strokeWidth={2.2} />
            </button>
          </div>

          {/* Scrollable Navigation Body */}
          <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-between bg-white">
            <nav className="flex flex-col space-y-1.5" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      'text-xl sm:text-2xl font-medium tracking-tight no-underline py-3 px-4 rounded-2xl',
                      'transition-all duration-200 flex items-center justify-between group',
                      isActive
                        ? 'text-primary bg-primary/8 font-bold border-l-4 border-primary'
                        : 'text-[#06152D] hover:text-primary hover:bg-neutral-50 border-l-4 border-transparent'
                    )}
                  >
                    <span>{item.label}</span>
                    <span className={cn(
                      'text-base transition-transform group-hover:translate-x-1',
                      isActive ? 'text-primary font-bold' : 'text-neutral-400'
                    )}>→</span>
                  </Link>
                )
              })}
            </nav>

            {/* Bottom Actions & Business Details */}
            <div className="pt-6 mt-6 border-t border-neutral-100 space-y-4 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full py-4 rounded-full bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white font-bold tracking-wider uppercase text-xs no-underline shadow-md active:scale-[0.98] transition-all"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={2.5} />
                WhatsApp Concierge
              </a>

              <div className="text-center text-xs text-neutral-500 space-y-1">
                <p className="font-semibold text-neutral-800">{BRAND.fullName}</p>
                <p className="text-[11px] text-neutral-400">{CONTACT.address}</p>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}

function NavItem({
  label,
  to,
  isActive,
  isLight,
}: {
  label: string
  to: string
  isActive: boolean
  isLight: boolean
}) {
  return (
    <Link
      to={to}
      className={cn(
        'relative flex items-center justify-center px-2.5 xl:px-4 h-10 rounded-full text-[11px] xl:text-[12px] tracking-[0.06em] xl:tracking-[0.08em] uppercase no-underline font-semibold transition-all duration-250 group',
        isActive
          ? 'text-primary'
          : isLight
            ? 'text-slate-600 hover:text-primary'
            : 'text-white/80 hover:text-white'
      )}
    >
      {label}
      {/* Underline bar */}
      <span
        className={cn(
          'absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full transition-all duration-300 bg-primary',
          isActive ? 'w-[70%] opacity-100' : 'w-0 opacity-0 group-hover:w-[70%] group-hover:opacity-60'
        )}
      />
    </Link>
  )
}
