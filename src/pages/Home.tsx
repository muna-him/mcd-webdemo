import { useEffect, useRef, useState, useCallback } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { cn } from '@/lib/utils'
import { BRAND, CONTACT } from '@/const'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { PropertyMatchmaker } from '@/components/PropertyMatchmaker'
import { SearchWidget } from '@/components/SearchWidget'
import { useReveal } from '@/hooks/useReveal'
import { useParallax } from '@/hooks/useParallax'
import {
  HardHat, Building2, PaintbrushVertical, FlaskConical,
  LineChart, Wheat, ArrowRight, MessageCircle, MapPin,
  BadgeCheck, Star, Clock, Globe, Users, TrendingUp,
  BedDouble, Ruler, ShieldCheck,
} from 'lucide-react'
import type { AppRouter } from '../../api/router'

gsap.registerPlugin(ScrollTrigger)

type DbProperty = Awaited<ReturnType<AppRouter['property']['featured']>>[number]

const formatPrice = (price: string | number) => {
  const num = typeof price === 'string' ? parseFloat(price) : price
  return `₦${num.toLocaleString()}`
}

const formatPropertyType = (type: string) =>
  type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const formatStatus = (status: string) =>
  status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const formatSize = (p: DbProperty) => {
  if (p.landSize) return `${p.landSize.toLocaleString()}m²`
  if (p.propertySize) return `${p.propertySize.toLocaleString()}m²`
  return ''
}

/* ─── Data ───────────────────────────────────────────── */
const services = [
  { icon: HardHat,             title: 'Construction',  desc: 'Quality building from foundation to finish' },
  { icon: Building2,           title: 'Real Estate',   desc: 'Buy, sell, and invest in prime properties' },
  { icon: PaintbrushVertical,  title: 'Painting',      desc: 'Professional interior & exterior finishing' },
  { icon: FlaskConical,        title: 'Manufacturing', desc: 'Industrial chemical production' },
  { icon: LineChart,           title: 'Consultancy',   desc: 'Expert property and project advice' },
  { icon: Wheat,               title: 'Agriculture',   desc: 'Sustainable farming and agribusiness' },
]

const stats = [
  { value: 17,    suffix: '+', label: 'Years Experience' },
  { value: 500,   suffix: '+', label: 'Projects Completed' },
  { value: 1000,  suffix: '+', label: 'Happy Clients' },
  { value: 4,     suffix: '',  label: 'States Covered' },
]

const whyCards = [
  { number: '01', icon: BadgeCheck,  title: 'Verified Listings',     desc: 'Every property is thoroughly verified with proper documentation. No scams, no surprises.' },
  { number: '02', icon: Star,        title: 'Transparent Pricing',   desc: 'We believe in honest, upfront pricing. No hidden fees or unexpected costs. What you see is what you get.' },
  { number: '03', icon: Clock,       title: 'Timely Delivery',       desc: 'We complete projects on schedule, every time. Your time is valuable, and we respect that.' },
  { number: '04', icon: Globe,       title: 'Diaspora Friendly',     desc: 'Virtual tours, document verification, and dedicated support for Nigerians abroad.' },
  { number: '05', icon: Users,       title: 'After-Sale Support',    desc: 'Ongoing property management and support services for all our clients.' },
  { number: '06', icon: TrendingUp,  title: 'Local Expertise',       desc: 'Deep roots in Enugu, Delta, Abuja, and Lagos—we know every neighborhood.' },
]

/* ─── Live Activity Ticker ───────────────────────────── */
const TICKER_EVENTS = [
  { icon: '🔥', text: 'A 4-Bed Villa in Independence Layout was just reserved' },
  { icon: '✅', text: 'Title verified: Prime Land in GRA – Full C of O confirmed' },
  { icon: '💬', text: 'New enquiry for Trans-Ekulu terrace from a Lagos investor' },
  { icon: '🎉', text: 'Abuja duplex successfully handed over to client' },
  { icon: '📍', text: 'New listing: 500m² commercial plot in New Haven just added' },
  { icon: '🌍', text: 'UK-based client secured 3-bed apartment via virtual tour' },
]

function ActivityTicker() {
  const items = [...TICKER_EVENTS, ...TICKER_EVENTS] // doubled for seamless loop
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden py-3 border-y"
      style={{ background: 'rgba(6,21,45,0.95)', borderColor: 'rgba(197,163,85,0.2)' }}
    >
      <div className="flex gap-12 animate-ticker whitespace-nowrap" style={{ width: 'max-content' }}>
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 text-xs font-medium">
            <span>{item.icon}</span>
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>{item.text}</span>
            <span style={{ color: 'rgba(197,163,85,0.5)', margin: '0 4px' }}>·</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ─── Animated Counter ───────────────────────────────── */
function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1800
          const start = performance.now()
          const tick = (now: number) => {
            const pct = Math.min((now - start) / duration, 1)
            // ease-out-expo
            const eased = pct === 1 ? 1 : 1 - Math.pow(2, -10 * pct)
            setDisplay(Math.round(eased * value))
            if (pct < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  )
}

/* ─── 3D Tilt card ───────────────────────────────────── */
function use3DTilt() {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width  - 0.5
    const y = (e.clientY - rect.top)  / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translateZ(8px)`
  }, [])

  const handleMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0px)'
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.addEventListener('mousemove', handleMouseMove)
    el.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      el.removeEventListener('mousemove', handleMouseMove)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [handleMouseMove, handleMouseLeave])

  return ref
}

/* ─── Property Card ──────────────────────────────────── */
function PropertyCard({ property }: { property: DbProperty }) {
  const whatsappMsg = encodeURIComponent(
    `Hello! I'm interested in ${property.title} (${window.location.origin}/projects/${property.slug})`
  )
  const whatsappUrl = `https://wa.me/234${CONTACT.whatsapp[0].replace(/^0/, '')}?text=${whatsappMsg}`

  return (
    <div className="reveal-project group relative flex flex-col h-full">
      <Link to={`/projects/${property.slug}`} className="no-underline block flex-1 flex flex-col">
        <div className="cms-card overflow-hidden transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-luxury border border-border flex flex-col h-full">
          {/* Image Container */}
          <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
            <img
              src={property.mainImage}
              alt={property.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            {/* Status badge */}
            <div className="absolute top-3 left-3 z-10">
              <span
                className={
                  property.listingStatus === 'for_sale'
                    ? 'badge-emerald shadow-xs'
                    : property.listingStatus === 'sold'
                    ? 'badge-obsidian shadow-xs'
                    : 'badge-gold shadow-xs'
                }
              >
                {formatStatus(property.listingStatus)}
              </span>
            </div>

            {/* Type badge */}
            <div className="absolute top-3 right-3 z-10">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-black/60 backdrop-blur-md text-white border border-white/15">
                {formatPropertyType(property.propertyType)}
              </span>
            </div>

            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3.5">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 flex flex-col flex-1 justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-medium">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                <span className="truncate">
                  {property.city}, {property.state}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-neutral-900 tracking-tight group-hover:text-primary transition-colors line-clamp-1">
                {property.title}
              </h3>
            </div>

            {/* Price & Specs */}
            <div className="pt-3.5 border-t border-border/80 flex items-center justify-between gap-2">
              <p className="text-lg font-extrabold text-neutral-900 tracking-tight">
                {formatPrice(property.price)}
              </p>
              <div className="flex items-center gap-3 text-xs font-semibold text-neutral-500">
                {(property.bedrooms ?? 0) > 0 && (
                  <span className="flex items-center gap-1">
                    <BedDouble className="w-3.5 h-3.5 text-neutral-400" />
                    {property.bedrooms}
                  </span>
                )}
                {formatSize(property) && (
                  <span className="flex items-center gap-1">
                    <Ruler className="w-3.5 h-3.5 text-neutral-400" />
                    {formatSize(property)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Direct WhatsApp Concierge Enquire Button */}
      <button
        type="button"
        onClick={() => window.open(whatsappUrl, '_blank', 'noopener,noreferrer')}
        id={`property-wa-${property.id}`}
        className={cn(
          'absolute bottom-3 right-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-[11px] font-bold tracking-wide cursor-pointer',
          'opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0',
          'transition-all duration-300 shadow-md hover:scale-105'
        )}
        style={{ background: 'linear-gradient(135deg, #16a34a, #22c55e)' }}
      >
        <MessageCircle className="w-3.5 h-3.5" strokeWidth={2} />
        Enquire
      </button>
    </div>
  )
}

/* ─── Service Card ───────────────────────────────────── */
function ServiceCard({ icon: Icon, title, desc, index }: { icon: React.ElementType; title: string; desc: string; index: number }) {
  return (
    <div className="group relative py-10 px-8 rounded-3xl transition-all duration-400 border overflow-hidden cursor-default"
      style={{
        background: 'rgba(255,255,255,0.04)',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 30% 50%, rgba(197,163,85,0.08) 0%, transparent 70%)' }} />

      <span className="text-xs text-gold font-bold tracking-wider block mb-4 relative z-10">
        {String(index + 1).padStart(2, '0')}
      </span>
      {/* Lucide icon badge */}
      <div className="mb-6 relative z-10 inline-flex items-center justify-center w-14 h-14 rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1"
        style={{ background: 'linear-gradient(135deg, rgba(197,163,85,0.18) 0%, rgba(197,163,85,0.08) 100%)', border: '1px solid rgba(197,163,85,0.2)' }}
      >
        <Icon className="w-7 h-7" style={{ color: 'hsl(38 65% 65%)' }} strokeWidth={1.6} />
      </div>
      <h3 className="text-lg font-bold text-white mb-3 tracking-tight relative z-10">{title}</h3>
      <p className="text-sm text-white/40 leading-[1.7] relative z-10 group-hover:text-white/60 transition-colors duration-300">{desc}</p>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  )
}

/* ─── Why Card ───────────────────────────────────────── */
function WhyCard({ number, title, desc, icon: Icon }: { number: string; title: string; desc: string; icon: React.ElementType }) {
  const revealRef = useReveal('up')
  return (
    <div ref={revealRef} className="group py-8 px-8 rounded-3xl border border-neutral-100 bg-white transition-all duration-400 hover:shadow-luxury hover:border-primary/15 hover:-translate-y-1">
      <div className="flex items-start gap-5 mb-5">
        <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
          style={{ background: 'linear-gradient(135deg, hsl(221 83% 53% / 0.1), hsl(38 65% 52% / 0.08))' }}>
          <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
        </div>
        <span className="text-[10px] text-gold font-bold tracking-widest uppercase mt-1">{number}</span>
      </div>
      <h3 className="text-lg font-bold text-neutral-900 mb-3 tracking-tight">{title}</h3>
      <p className="text-sm text-neutral-500 leading-[1.8]">{desc}</p>
    </div>
  )
}

/* ═══ Main Page ══════════════════════════════════════════ */
export default function Home() {
  const heroRef     = useRef<HTMLDivElement>(null)
  const videoRef    = useRef<HTMLVideoElement>(null)
  const contentRef  = useRef<HTMLDivElement>(null)
  const parallaxRef = useParallax(0.4)

  const { data: featuredProperties, isLoading: featuredLoading, isError: featuredError } = trpc.property.featured.useQuery()

  // Autoplay video
  useEffect(() => {
    const video = videoRef.current
    if (video) video.play().catch(() => {})
  }, [])

  // Hero text entrance
  useEffect(() => {
    const content = contentRef.current
    if (!content) return
    const ctx = gsap.context(() => {
      gsap.from(Array.from(content.children), {
        y: 50, opacity: 0, duration: 1.3, stagger: 0.16, ease: 'power4.out', delay: 0.3,
      })
    })
    return () => ctx.revert()
  }, [])

  // Scroll-reveal for .reveal-section
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach(el => {
        gsap.from(el, {
          y: 40, opacity: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      })
    })
    return () => ctx.revert()
  }, [])

  const whatsappUrl = `https://wa.me/234${CONTACT.whatsapp[0].replace(/^0/, '')}?text=Hello! I'd like to schedule a property tour.`

  return (
    <>
      <Helmet>
        <title>Real Estate & Construction | Mcdavidson Technologies</title>
        <meta name="description" content="Africa's most trusted name in real estate, construction, and property development. Verified listings, transparent pricing, exceptional service." />
        <meta property="og:title" content="Real Estate & Construction | Mcdavidson Technologies" />
        <meta property="og:description" content="Africa's most trusted name in real estate, construction, and property development." />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ─── Floating CTA ──────────────────────────── */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col gap-2.5 sm:gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="floating-whatsapp-cta"
          aria-label="Chat on WhatsApp"
          className="group w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center no-underline text-white transition-all duration-300 hover:scale-110 hover:shadow-xl animate-float"
          style={{ background: 'linear-gradient(135deg, #16a34a, #22c55e)', boxShadow: '0 8px 32px rgba(22,163,74,0.5)' }}
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
        </a>
        <Button
          size="sm"
          className="rounded-full shadow-xl shadow-primary/25 hover:scale-105 transition-transform text-xs sm:text-sm py-2 px-4 sm:py-2.5 sm:px-5"
          asChild
        >
          <Link to="/contact">Book Tour</Link>
        </Button>
      </div>

      {/* ─── Hero Section ──────────────────────────── */}
      <section ref={heroRef} className="relative w-full min-h-[100svh] sm:min-h-screen py-24 sm:py-0 overflow-hidden bg-obsidian flex items-center justify-center">
        {/* Video + parallax */}
        <div ref={parallaxRef} className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <video
            ref={videoRef}
            src="/videos/hero-video.mp4"
            muted loop playsInline
            className="w-full h-full object-cover"
          />
          {/* Multi-layer gradient overlay for cinematic depth */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(160deg, rgba(6,21,45,0.75) 0%, rgba(6,21,45,0.3) 45%, rgba(6,21,45,0.65) 100%)'
          }} />
          {/* Subtle grain texture */}
          <div className="absolute inset-0 opacity-30"
            style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.06\'/%3E%3C/svg%3E")', backgroundSize: '200px' }}
          />
        </div>

        {/* Hero Content */}
        <div
          ref={contentRef}
          className="relative z-[2] w-full flex flex-col items-center text-center justify-center gap-6 sm:gap-8 px-4 sm:px-6 md:px-8 lg:px-12 max-w-6xl mx-auto py-12 sm:py-20"
        >
          {/* Headline */}
          <h1 className="text-[clamp(32px,6.5vw,100px)] font-bold tracking-[-0.04em] leading-[1.02] text-white max-w-[1000px]">
            Your Dream<br />
            <span style={{
              background: 'linear-gradient(135deg, #C5A355 0%, #F0D080 45%, #E8C876 55%, #C5A355 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              backgroundSize: '200% auto',
              animation: 'shine 4s linear infinite',
            }}>
              Property
            </span>{' '}Awaits
          </h1>

          {/* Sub */}
          <p className="text-[clamp(14px,1.2vw,18px)] font-light leading-[1.65] text-white/70 max-w-[620px] px-2">
            Mcdavidson Technologies — Africa's most trusted name in real estate,<br className="hidden md:block" /> construction, and property development.
          </p>

          {/* Search Widget */}
          <div className="w-full max-w-4xl mt-2 sm:mt-4">
            <SearchWidget />
          </div>

          {/* Hero secondary CTA row */}
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center mt-1 sm:mt-2">
            <Link
              to="/projects"
              className="flex items-center gap-2 text-white/75 hover:text-white text-xs sm:text-sm font-medium tracking-wide no-underline transition-colors"
            >
              Browse All Listings <ArrowRight className="w-4 h-4" />
            </Link>
            <span className="text-white/20 hidden sm:inline">|</span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/75 hover:text-white text-xs sm:text-sm font-medium tracking-wide no-underline transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Concierge
            </a>
          </div>
        </div>
      </section>

      {/* ─── Activity Ticker ────────────────────────── */}
      <ActivityTicker />

      {/* ─── Stats Bar ──────────────────────────────── */}
      <section className="relative bg-white border-b border-neutral-100 py-10 sm:py-14 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden">
        {/* Subtle background accent */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 120%, hsl(38 65% 52% / 0.04) 0%, transparent 70%)' }} />
        <div className="reveal-section max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center group p-2">
              <p className="text-[clamp(32px,5vw,64px)] font-bold tracking-[-0.04em] leading-none transition-transform duration-300 group-hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, hsl(221 83% 53%), hsl(38 65% 52%))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-neutral-400 tracking-[0.14em] uppercase mt-2.5 sm:mt-3">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Property Matchmaker ─────────────────────── */}
      <PropertyMatchmaker />

      {/* ─── About Preview ───────────────────────────── */}
      <section className="bg-white py-16 sm:py-24 lg:py-[120px] px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden">
        <div className="reveal-section max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-[11px] font-bold tracking-[0.28em] uppercase mb-4 sm:mb-5"
              style={{ color: 'hsl(38 65% 52%)' }}>About Us</p>
            <h2 className="text-[clamp(28px,4vw,54px)] font-bold tracking-[-0.04em] leading-[1.08] text-neutral-900 mb-6 sm:mb-7">
              Building Africa's Future,<br /> One Property at a Time
            </h2>
            <p className="text-base sm:text-lg leading-[1.75] sm:leading-[1.85] text-neutral-500 mb-4 sm:mb-5">
              Since {BRAND.founded}, Mcdavidson Technologies Limited has been at the forefront of real estate development in Nigeria. From luxury residential estates to commercial complexes, we deliver projects that stand the test of time.
            </p>
            <p className="text-base sm:text-lg leading-[1.75] sm:leading-[1.85] text-neutral-500 mb-8 sm:mb-10">
              Our commitment to integrity, quality construction, and timely delivery has made us the trusted choice for families, investors, and businesses across Enugu, Delta, Abuja, and Lagos.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-10">
              {['C of O Verified', 'Gov\'s Consent', 'Survey Plans', 'FMBN Compliant'].map(badge => (
                <span key={badge} className="badge-verified text-[11px] sm:text-xs">
                  <ShieldCheck className="w-3 h-3" strokeWidth={2.5} />
                  {badge}
                </span>
              ))}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 text-xs sm:text-sm font-bold tracking-[0.1em] text-primary no-underline uppercase group"
            >
              <span>Learn More About Us</span>
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:text-white text-primary">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>

          {/* Image with floating badge */}
          <div className="relative mt-6 lg:mt-0">
            <div className="absolute inset-0 rounded-2xl sm:rounded-3xl -rotate-2 transition-transform duration-500 hover:rotate-0"
              style={{ background: 'linear-gradient(135deg, hsl(38 65% 52% / 0.12), hsl(221 83% 53% / 0.08))' }} />
            <img
              src="/images/construction.jpg"
              alt="Mcdavidson Construction"
              loading="lazy"
              className="relative w-full h-auto block rounded-2xl sm:rounded-3xl shadow-luxury z-10"
            />
            {/* Floating stat card */}
            <div className="absolute -bottom-4 -left-3 sm:-bottom-7 sm:-left-7 bg-white shadow-luxury py-3 px-4 sm:py-5 sm:px-7 rounded-xl sm:rounded-2xl z-20 border border-neutral-100">
              <p className="text-2xl sm:text-4xl font-bold" style={{
                background: 'linear-gradient(135deg, #C5A355, #F0D080)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>17+</p>
              <p className="text-[10px] sm:text-xs font-bold text-neutral-400 tracking-[0.12em] uppercase mt-0.5 sm:mt-1">Years of Excellence</p>
            </div>
            {/* Second floating card */}
            <div className="absolute -top-3 -right-3 sm:-top-5 sm:-right-5 bg-obsidian shadow-obsidian-deep py-2.5 px-4 sm:py-4 sm:px-6 rounded-xl sm:rounded-2xl z-20">
              <p className="text-lg sm:text-xl font-bold text-white">1000+</p>
              <p className="text-[9px] sm:text-[10px] font-semibold text-white/50 tracking-[0.12em] uppercase mt-0.5 sm:mt-1">Happy Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Featured Properties ──────────────────────── */}
      <section className="py-16 sm:py-24 lg:py-[120px] px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden"
        style={{ background: 'hsl(40 20% 97%)' }}>
        <div className="max-w-[1560px] mx-auto">
          <div className="reveal-section flex justify-between items-end mb-10 sm:mb-14 flex-wrap gap-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.28em] uppercase mb-3 sm:mb-4" style={{ color: 'hsl(38 65% 52%)' }}>
                Handpicked
              </p>
              <h2 className="text-[clamp(30px,5vw,64px)] font-bold tracking-[-0.04em] leading-[1.05] text-neutral-900">
                Featured Properties
              </h2>
              <p className="text-neutral-400 text-xs sm:text-sm mt-2 sm:mt-3 font-medium">
                Curated listings across our prime locations — all verified.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs sm:text-[13px] tracking-[0.12em] text-primary uppercase no-underline font-bold group"
            >
              View All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
            {featuredError ? (
              <div className="col-span-full min-h-[40vh] flex items-center justify-center">
                <div className="text-center">
                  <p className="text-lg font-medium text-gray-900 mb-2">Unable to load content</p>
                  <p className="text-gray-600 mb-4">Please check your connection and try again.</p>
                  <button onClick={() => window.location.reload()} className="text-primary underline hover:no-underline">Retry</button>
                </div>
              </div>
            ) : featuredLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white rounded-3xl overflow-hidden border border-neutral-100">
                  <Skeleton className="w-full h-[240px]" />
                  <div className="p-6">
                    <Skeleton className="w-20 h-3 mb-3" />
                    <Skeleton className="w-[90%] h-5 mb-2" />
                    <Skeleton className="w-[60%] h-3.5 mb-6" />
                    <div className="flex justify-between border-t border-neutral-100 pt-4">
                      <Skeleton className="w-[100px] h-6" />
                      <Skeleton className="w-20 h-4" />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              (featuredProperties ?? []).map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* ─── Services ─────────────────────────────────── */}
      <section className="py-16 sm:py-24 lg:py-[120px] px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden"
        style={{ background: 'hsl(220 47% 6%)' }}>
        {/* Orb */}
        <div aria-hidden className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(197,163,85,0.06) 0%, transparent 70%)' }} />

        <div className="max-w-[1400px] mx-auto relative z-10">
          <div className="reveal-section text-center mb-10 sm:mb-16">
            <p className="text-[11px] font-bold tracking-[0.28em] uppercase mb-3 sm:mb-5" style={{ color: 'hsl(38 65% 60%)' }}>What We Do</p>
            <h2 className="text-[clamp(30px,5vw,64px)] font-bold tracking-[-0.04em] leading-none text-white">
              Our Services
            </h2>
          </div>

          <div className="reveal-section grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, i) => (
              <ServiceCard key={service.title} index={i} {...service} />
            ))}
          </div>

          <div className="text-center mt-12 sm:mt-16">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold tracking-widest uppercase no-underline text-obsidian transition-all duration-300 hover:scale-105 hover:shadow-gold-glow"
              style={{
                background: 'linear-gradient(135deg, #C5A355 0%, #F0D080 50%, #C5A355 100%)',
                backgroundSize: '200% auto',
              }}
            >
              All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Why Choose Us ────────────────────────────── */}
      <section className="bg-white py-16 sm:py-24 lg:py-[120px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="reveal-section text-center mb-10 sm:mb-16">
            <p className="text-[11px] font-bold tracking-[0.28em] uppercase mb-3 sm:mb-5" style={{ color: 'hsl(38 65% 52%)' }}>Why Us</p>
            <h2 className="text-[clamp(30px,5vw,60px)] font-bold tracking-[-0.04em] leading-none text-neutral-900">
              Why Choose Mcdavidson
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {whyCards.map(card => (
              <WhyCard key={card.number} {...card} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ──────────────────────────────── */}
      <section className="relative py-16 sm:py-24 lg:py-[120px] px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden"
        style={{ background: 'hsl(220 47% 6%)' }}>
        {/* Gold orb */}
        <div aria-hidden className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(197,163,85,0.12) 0%, transparent 70%)' }} />

        <div className="reveal-section max-w-[800px] mx-auto text-center relative z-10">
          <h2 className="text-[clamp(28px,5vw,64px)] font-bold tracking-[-0.04em] leading-[1.08] text-white mb-4 sm:mb-6">
            Ready to Find Your{' '}
            <span style={{
              background: 'linear-gradient(135deg, #C5A355 0%, #F0D080 50%, #C5A355 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Perfect Property</span>?
          </h2>
          <p className="text-base sm:text-lg leading-[1.7] text-white/60 mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
            Whether you're looking for a family home, an investment property, or commercial space — our team is here to help every step of the way.
          </p>
          <div className="flex gap-3 sm:gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              id="cta-contact-btn"
              className="inline-flex items-center justify-center gap-2 px-7 sm:px-10 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold tracking-widest uppercase no-underline text-obsidian transition-all duration-300 hover:scale-105 hover:shadow-gold-glow"
              style={{ background: 'linear-gradient(135deg, #C5A355 0%, #F0D080 50%, #C5A355 100%)', backgroundSize: '200% auto' }}
            >
              Get In Touch <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/projects"
              id="cta-browse-btn"
              className="inline-flex items-center justify-center gap-2 px-7 sm:px-10 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold tracking-widest uppercase no-underline text-white border transition-all duration-300 hover:bg-white/8"
              style={{ borderColor: 'rgba(255,255,255,0.18)' }}
            >
              Browse Listings
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
