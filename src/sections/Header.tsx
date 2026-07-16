import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { BRAND, NAV_ITEMS } from '@/const'
import { cn } from '@/lib/utils'

export default function Header() {
  const [isCompact, setIsCompact] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const rafRef = useRef<number>(0)

  const isHome = location.pathname === '/'

  useEffect(() => {
    const check = () => {
      setIsCompact(window.scrollY > 100)
      rafRef.current = requestAnimationFrame(check)
    }
    rafRef.current = requestAnimationFrame(check)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const isLight = !isHome || isCompact

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 flex items-center justify-between transition-all duration-400",
        isCompact ? "h-16" : "h-20",
        isLight ? "bg-white border-b border-neutral-200" : "bg-transparent border-b border-white/18"
      )}
    >
      <Link
        to="/"
        className="flex items-center no-underline"
      >
        <img
          src="/images/MCD_Logo_nobg.png"
          alt="Mcdavidson Technologies"
          className={cn(
            "h-[50px] w-[120px] object-contain transition-[filter] duration-400",
            isLight ? "" : "brightness-0 invert"
          )}
        />
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center h-full">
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

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        className="md:hidden flex flex-col gap-[5px] p-2 bg-transparent border-none cursor-pointer"
      >
        <span className={cn(
          "w-6 h-[2px] transition-all duration-300",
          isLight ? "bg-[#0a1628]" : "bg-white",
          menuOpen ? "rotate-45 translate-x-[5px] translate-y-[5px]" : ""
        )} />
        <span className={cn(
          "w-6 h-[2px] transition-all duration-300",
          isLight ? "bg-[#0a1628]" : "bg-white",
          menuOpen ? "opacity-0" : "opacity-100"
        )} />
        <span className={cn(
          "w-6 h-[2px] transition-all duration-300",
          isLight ? "bg-[#0a1628]" : "bg-white",
          menuOpen ? "-rotate-45 translate-x-[5px] -translate-y-[5px]" : ""
        )} />
      </button>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-label="Navigation menu"
          className={cn(
            "fixed inset-0 bg-white z-49 flex flex-col p-10 max-md:flex md:hidden",
            isCompact ? "top-16" : "top-20"
          )}
          style={{ padding: "40px clamp(20px, 4vw, 60px)" }}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "text-2xl font-normal tracking-[-0.01em] no-underline py-4 border-b border-neutral-200",
                location.pathname === item.path ? "text-[#e67e22]" : "text-[#0a1628]"
              )}
            >
              {item.label}
            </Link>
          ))}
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
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "flex items-center justify-center px-5 text-[13px] tracking-[0.06em] uppercase no-nowrap transition-colors duration-200 font-['Helvetica_Neue',sans-serif] no-underline",
        isActive ? "text-[#e67e22] font-medium" : hovered ? "text-[#e67e22]" : isLight ? "text-slate-900" : "text-white"
      )}
    >
      {label}
    </Link>
  )
}
