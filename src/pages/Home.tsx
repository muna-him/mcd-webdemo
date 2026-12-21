import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { Helmet } from 'react-helmet-async'
import { cn } from '@/lib/utils'
import { BRAND, CONTACT } from '@/const'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { PropertyMatchmaker } from '@/components/PropertyMatchmaker'
import { SearchWidget } from '@/components/SearchWidget'
import { QueryErrorState } from '@/components/QueryErrorState'
import { useReveal } from '@/hooks/useReveal'
import { useParallax } from '@/hooks/useParallax'
import {
  HardHat, Building2, PaintbrushVertical, FlaskConical,
  LineChart, Wheat, ArrowRight, MessageCircle, MapPin,
  BadgeCheck, Star, Clock, Globe, Users, TrendingUp,
  BedDouble, Ruler, ShieldCheck,
} from 'lucide-react'
import type { AppRouter } from '../../api/router'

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

/* ─── Verified Highlights Strip ──────────────────────── */
const HIGHLIGHTS = [
  { text: 'Verified C of O & Governor’s Consent titles' },
  { text: 'Active across Enugu, Abuja, Lagos & Delta' },
  { text: 'End-to-end civil engineering & turnkey delivery' },
]

function ActivityTicker() {
  return (
    <div
      className="w-full py-3.5 border-y px-4 sm:px-6 lg:px-8"
      style={{ background: 'rgba(8,13,22,0.96)', borderColor: 'rgba(197,163,85,0.2)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-medium text-white/80">
        {HIGHLIGHTS.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A355] shrink-0" aria-hidden="true" />
            <span>{item.text}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ─── Animated Counter ───────────────────────────────── */
function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const startValue = Math.max(1, Math.round(value * 0.7))
  const [display, setDisplay] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 700
          const start = performance.now()
          const tick = (now: number) => {
            const pct = Math.min((now - start) / duration, 1)
            const eased = pct === 1 ? 1 : 1 - Math.pow(2, -8 * pct)
            setDisplay(Math.round(startValue + (value - startValue) * eased))
            if (pct < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, startValue])

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}{suffix}
    </span>
  )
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
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900">
            {/* Ambient blur layer */}
            <img
              src={property.mainImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-40 pointer-events-none"
            />
            {/* Main Photo */}
            <img
              src={property.mainImage}
              alt={property.title}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = '/images/hero-bg.jpg';
              }}
              className="relative z-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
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
              <div className="flex items-center gap-1.5 text-xs text-neutral-600 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#8A691E] shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {property.city.toLowerCase() === property.state.toLowerCase()
                    ? `${property.city} State`
                    : `${property.city}, ${property.state}`}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-neutral-900 tracking-tight group-hover:text-primary transition-colors line-clamp-1">
                {property.title}
              </h3>
            </div>

            {/* Price & Specs */}
            <div className="pt-3.5 border-t border-border/80 flex items-center justify-between gap-2">
              <p className="text-lg font-extrabold text-neutral-900 tracking-tight tabular-nums">
                {formatPrice(property.price)}
              </p>
              <div className="flex items-center gap-3 text-xs font-semibold text-neutral-600">
                {(property.bedrooms ?? 0) > 0 && (
                  <span className="flex items-center gap-1">
                    <BedDouble className="w-3.5 h-3.5 text-neutral-500" aria-hidden="true" />
                    {property.bedrooms}
                  </span>
                )}
                {formatSize(property) && (
                  <span className="flex items-center gap-1">
                    <Ruler className="w-3.5 h-3.5 text-neutral-500" aria-hidden="true" />
                    {formatSize(property)}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="h-[2px] w-0 group-hover:w-full transition-all duration-300 bg-gradient-to-r from-[#C5A355] to-[#F0D080]" />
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
  const revealRef = useReveal()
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
  const [posterOnly] = useState(() => {
    if (typeof window === 'undefined') return false
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    return Boolean(reducedMotion || conn?.saveData)
  })
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [videoError, setVideoError] = useState(false)

  const {
    data: featuredProperties,
    isLoading: featuredLoading,
    isError: featuredError,
    refetch: refetchFeatured,
    isFetching: featuredFetching,
  } = trpc.property.featured.useQuery()

  // Play muted inline video on mount and on first user touch if autoplay is blocked; pause when off-screen
  useEffect(() => {
    const video = videoRef.current
    if (!video || posterOnly || videoError) return

    video.muted = true
    video.defaultMuted = true
    video.playsInline = true

    const attemptPlay = () => {
      video.muted = true
      video.play().catch(() => {})
    }

    attemptPlay()
    window.addEventListener('touchstart', attemptPlay, { once: true, passive: true })

    let observer: IntersectionObserver | undefined
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            attemptPlay()
          } else {
            video.pause()
          }
        },
        { threshold: 0.05 }
      )
      observer.observe(video)
    }

    return () => {
      window.removeEventListener('touchstart', attemptPlay)
      observer?.disconnect()
    }
  }, [posterOnly, videoError])

  // Hero text entrance
  useEffect(() => {
    const content = contentRef.current
    if (!content) return
    const ctx = gsap.context(() => {
      gsap.from(Array.from(content.children), {
        y: 40, opacity: 0, duration: 1.1, stagger: 0.14, ease: 'power4.out', delay: 0.2,
      })
    })
    return () => ctx.revert()
  }, [])

  const whatsappUrl = `https://wa.me/234${CONTACT.whatsapp[0].replace(/^0/, '')}?text=Hello! I'd like to schedule a property tour.`

  return (
    <>
      <Helmet>
        <title>Real Estate, Construction & Engineering | Mcdavidson Technologies Limited</title>
        <meta name="description" content="Mcdavidson Technologies Limited — verified real estate, civil construction, engineering, architectural painting, chemical manufacturing, consultancy, and agribusiness across Nigeria." />
        <link rel="canonical" href="https://mcdavidsontechnologies.com/" />
        <meta property="og:title" content="Real Estate, Construction & Engineering | Mcdavidson Technologies Limited" />
        <meta property="og:description" content="Verified properties, civil construction, engineering, and manufacturing across Nigeria." />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Mcdavidson Technologies Limited',
          url: 'https://mcdavidsontechnologies.com',
          logo: 'https://mcdavidsontechnologies.com/images/MCD_Logo_nobg.png',
          email: 'mcdavidson2000@gmail.com',
          telephone: '+2348037077366',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '38/39 Ozormichael Drive, Independence Layout',
            addressLocality: 'Enugu',
            addressCountry: 'NG',
          },
        })}</script>
      </Helmet>

      {/* ─── Floating CTA ──────────────────────────── */}
      <div
        className="fixed z-40 flex flex-col items-end gap-2.5 sm:gap-3"
        style={{
          bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
          right: 'max(1.25rem, env(safe-area-inset-right))',
        }}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="floating-whatsapp-cta"
          aria-label="Chat on WhatsApp"
          className="group w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center no-underline text-white transition-all duration-300 hover:scale-110 hover:shadow-xl"
          style={{ background: 'linear-gradient(135deg, #16a34a, #22c55e)', boxShadow: '0 8px 32px rgba(22,163,74,0.45)' }}
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
        </a>
        <Link
          to="/contact"
          id="floating-book-tour-cta"
          className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase no-underline text-[#080D16] bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform duration-300 hover:scale-105"
        >
          Book Tour
        </Link>
      </div>

      {/* ─── Hero Section ──────────────────────────── */}
      <section ref={heroRef} className="relative w-full min-h-[100svh] sm:min-h-screen pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden bg-obsidian flex items-center justify-center">
        {/* Video / Poster + parallax */}
        <div ref={parallaxRef} className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <img
            src="/images/hero-bg.webp"
            alt="Verified real estate and civil construction by Mcdavidson Technologies Limited"
            width={1280}
            height={732}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {!posterOnly && !videoError && (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/hero-bg.webp"
              onPlaying={() => setVideoPlaying(true)}
              onError={() => setVideoError(true)}
              onStalled={() => {
                if (videoRef.current && videoRef.current.readyState < 2) setVideoError(true)
              }}
              className={cn(
                'relative w-full h-full object-cover transition-opacity duration-500',
                videoPlaying ? 'opacity-100' : 'opacity-0'
              )}
            >
              <source src="/videos/hero-video-mobile.webm" type="video/webm" media="(max-width: 767px)" />
              <source src="/videos/hero-video-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
              <source src="/videos/hero-video.webm" type="video/webm" />
              <source src="/videos/hero-video.mp4" type="video/mp4" />
            </video>
          )}
          {/* Multi-layer gradient overlay for crisp text legibility */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(160deg, rgba(8,13,22,0.82) 0%, rgba(8,13,22,0.48) 45%, rgba(8,13,22,0.84) 100%)'
          }} />
        </div>

        {/* Hero Content */}
        <div
          ref={contentRef}
          className="relative z-[2] w-full flex flex-col items-center text-center justify-center gap-6 sm:gap-7 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-10 sm:py-16"
        >
          {/* Headline */}
          <h1 className="text-[clamp(34px,5.5vw,72px)] font-extrabold tracking-[-0.04em] leading-[1.04] text-white max-w-4xl">
            Verified{' '}
            <span style={{
              background: 'linear-gradient(135deg, #C5A355 0%, #F0D080 50%, #C5A355 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Real Estate
            </span>{' '}
            &amp; Civil Construction
          </h1>

          {/* Sub */}
          <p className="text-base sm:text-lg font-normal leading-[1.65] text-white/85 max-w-[65ch] px-2">
            Mcdavidson Technologies Limited — delivering verified property developments, structural engineering, architectural painting, chemical manufacturing, consultancy, and agribusiness across Nigeria.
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
      <section className="bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="reveal-section max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="eyebrow-light mb-4 sm:mb-5">About Us</p>
            <h2 className="text-[clamp(28px,4vw,48px)] font-bold tracking-[-0.03em] leading-[1.08] text-neutral-900 mb-6 sm:mb-7">
              Building Africa&apos;s Future,<br /> One Property at a Time
            </h2>
            <p className="text-base sm:text-lg leading-[1.7] text-neutral-600 mb-4 sm:mb-5 max-w-[65ch]">
              Since {BRAND.founded}, Mcdavidson Technologies Limited has been at the forefront of real estate development in Nigeria. From luxury residential estates to commercial complexes, we deliver projects that stand the test of time.
            </p>
            <p className="text-base sm:text-lg leading-[1.7] text-neutral-600 mb-8 sm:mb-10 max-w-[65ch]">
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
            <div className="relative aspect-[4/3] w-full rounded-2xl sm:rounded-3xl shadow-luxury z-10 overflow-hidden bg-gradient-to-br from-obsidian to-obsidian-mid">
              <img
                src="/images/construction.jpg"
                alt="Mcdavidson Construction"
                width={800}
                height={600}
                decoding="async"
                onError={(e) => { e.currentTarget.style.display = 'none' }}
                className="w-full h-full object-cover block"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute bottom-3 left-3 sm:-bottom-6 sm:left-6 bg-white shadow-luxury py-2.5 px-4 sm:py-4 sm:px-6 rounded-xl sm:rounded-2xl z-20 border border-neutral-100">
              <p className="text-2xl sm:text-4xl font-bold text-[#8A691E] tabular-nums">17+</p>
              <p className="text-xs font-bold text-neutral-600 tracking-[0.12em] uppercase mt-0.5 sm:mt-1">Years of Excellence</p>
            </div>
            {/* Second floating card */}
            <div className="absolute top-3 right-3 sm:-top-5 sm:right-6 bg-obsidian shadow-obsidian-deep py-2.5 px-4 sm:py-4 sm:px-6 rounded-xl sm:rounded-2xl z-20">
              <p className="text-lg sm:text-xl font-bold text-white tabular-nums">1,000+</p>
              <p className="text-[10px] font-semibold text-white/75 tracking-[0.12em] uppercase mt-0.5 sm:mt-1">Happy Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Featured Properties ──────────────────────── */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{ background: 'hsl(40 20% 97%)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="reveal-section flex justify-between items-end mb-10 sm:mb-14 flex-wrap gap-4">
            <div>
              <p className="eyebrow-light mb-3 sm:mb-4">
                Handpicked
              </p>
              <h2 className="text-[clamp(28px,4.5vw,56px)] font-bold tracking-[-0.035em] leading-[1.08] text-neutral-900">
                Featured Properties
              </h2>
              <p className="text-neutral-600 text-sm sm:text-base mt-2 sm:mt-3 font-medium">
                Curated listings across our prime locations — all verified.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 min-h-[44px] px-2 text-xs sm:text-[13px] tracking-[0.12em] text-primary uppercase no-underline font-bold group"
            >
              View All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className={cn(
            'grid gap-6 sm:gap-7',
            !featuredLoading && !featuredError && (featuredProperties?.length ?? 0) === 1
              ? 'grid-cols-1 max-w-md mx-auto'
              : !featuredLoading && !featuredError && (featuredProperties?.length ?? 0) === 2
                ? 'grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto'
                : !featuredLoading && !featuredError && (featuredProperties?.length ?? 0) === 3
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          )}>
            {featuredError ? (
              <div className="col-span-full py-10">
                <QueryErrorState
                  title="Unable to load featured properties"
                  onRetry={() => refetchFeatured()}
                  isRetrying={featuredFetching}
                />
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
      <section className="bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="reveal-section text-center mb-10 sm:mb-16">
            <p className="eyebrow-light mb-3 sm:mb-5">Why Us</p>
            <h2 className="text-[clamp(28px,4.5vw,56px)] font-bold tracking-[-0.035em] leading-none text-neutral-900">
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
