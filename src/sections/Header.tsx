import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { BRAND, NAV_ITEMS, CONTACT } from '@/const'
import { cn } from '@/lib/utils'
import { MessageCircle, Menu, X } from 'lucide-react'

export default function Header() {
  const [isCompact, setIsCompact] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuVisible, setMenuVisible] = useState(false)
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

  // Animate mobile menu
  useEffect(() => {
    if (menuOpen) {
      const timer = window.setTimeout(() => setMenuVisible(true), 0)
      document.body.style.overflow = 'hidden'
      return () => {
        window.clearTimeout(timer)
        document.body.style.overflow = ''
      }
    } else {
      document.body.style.overflow = ''
      const t = setTimeout(() => setMenuVisible(false), 380)
      return () => clearTimeout(t)
    }
  }, [menuOpen])

  const isLight = !isHome || isCompact

  const whatsappUrl = `https://wa.me/234${CONTACT.whatsapp[0].replace(/^0/, '')}?text=Hello, I'd like to enquire about a property.`

  return (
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
            'object-contain transition-all duration-500',
            isCompact ? 'h-[52px] w-[120px]' : 'h-[65px] w-[140px]'
          )}
        />
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-1 h-full" aria-label="Main navigation">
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

      {/* Desktop CTA: WhatsApp Concierge */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        id="header-whatsapp-cta"
        aria-label="Contact us on WhatsApp"
        className={cn(
          'hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase no-underline transition-all duration-300',
          'bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white shadow-md hover:shadow-lg hover:scale-105 shrink-0',
          'animate-pulse-gold'
        )}
        style={{ animationName: 'none' }}  // override pulse for green button
      >
        <MessageCircle className="w-4 h-4" strokeWidth={2.5} />
        WhatsApp
      </a>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        id="mobile-menu-toggle"
        className={cn(
          'md:hidden flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300',
          isLight ? 'text-[#06152D] hover:bg-neutral-100' : 'text-white hover:bg-white/10'
        )}
      >
        <span
          className="transition-all duration-300"
          style={{ display: 'grid', placeItems: 'center' }}
        >
          {menuOpen
            ? <X className="w-5 h-5" strokeWidth={2} />
            : <Menu className="w-5 h-5" strokeWidth={2} />
          }
        </span>
      </button>

      {/* Mobile Menu Overlay */}
      {menuVisible && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-label="Navigation menu"
          className={cn(
            'fixed inset-0 flex flex-col z-40 md:hidden overflow-y-auto',
            'transition-all duration-380',
            menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          )}
          style={{
            top: isCompact ? '64px' : '80px',
            background: 'rgba(255,255,255,0.97)',
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            padding: '32px clamp(20px, 6vw, 48px) 48px',
          }}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, i) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  'text-[clamp(20px,5vw,28px)] font-light tracking-[-0.02em] no-underline py-3 border-b',
                  'transition-all duration-200 flex items-center justify-between group',
                  location.pathname === item.path
                    ? 'text-gold-500 border-gold/20'
                    : 'text-[#06152D] border-neutral-100 hover:text-primary'
                )}
                style={{
                  animationDelay: `${i * 60}ms`,
                  animation: menuOpen ? 'slide-up-fade 0.5s cubic-bezier(0.16,1,0.3,1) forwards' : 'none',
                  opacity: 0,
                }}
              >
                {item.label}
                <span className="text-neutral-300 group-hover:text-primary group-hover:translate-x-1 transition-all">→</span>
              </Link>
            ))}
          </div>

          {/* Mobile WhatsApp CTA */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white font-semibold tracking-widest uppercase text-sm no-underline shadow-lg shrink-0"
            style={{ animation: menuOpen ? 'slide-up-fade 0.5s 0.35s cubic-bezier(0.16,1,0.3,1) forwards' : 'none', opacity: 0 }}
          >
            <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
            WhatsApp Concierge
          </a>
        </div>
      )}
    </header>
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
        'relative flex items-center justify-center px-4 h-10 rounded-full text-[12px] tracking-[0.08em] uppercase no-underline font-medium transition-all duration-250 group',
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
