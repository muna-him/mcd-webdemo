import { useState, useRef, useCallback, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { CONTACT } from '@/const'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import {
  MapPin, BedDouble, Bath, Square, ShieldCheck,
  PlayCircle, Map, ChevronLeft, ChevronRight,
  MessageCircle, Phone, Mail, X, Check,
  ArrowLeft, FileText, GripHorizontal, Star,
} from 'lucide-react'

/* ─── Helpers ─────────────────────────────────────────── */
const formatPropertyType = (type: string) =>
  type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const formatStatus = (status: string) =>
  status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const formatPrice = (price: string | number) => {
  const num = typeof price === 'string' ? parseFloat(price) : price
  return `₦${num.toLocaleString()}`
}

const formatSize = (p: { landSize: number | null; propertySize: number | null }) => {
  if (p.landSize) return `${p.landSize.toLocaleString()}m²`
  if (p.propertySize) return `${p.propertySize.toLocaleString()}m²`
  return ''
}

/* ─── Before / After Slider ──────────────────────────── */
function BeforeAfterSlider({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel  = 'After',
}: {
  before: string
  after: string
  beforeLabel?: string
  afterLabel?: string
}) {
  const [pos, setPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const move = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100))
    setPos(pct)
  }, [])

  useEffect(() => {
    const up = () => { dragging.current = false }
    const mm = (e: MouseEvent) => { if (dragging.current) move(e.clientX) }
    const tm = (e: TouchEvent) => { if (dragging.current) move(e.touches[0].clientX) }
    window.addEventListener('mouseup', up)
    window.addEventListener('mousemove', mm)
    window.addEventListener('touchend', up)
    window.addEventListener('touchmove', tm, { passive: true })
    return () => {
      window.removeEventListener('mouseup', up)
      window.removeEventListener('mousemove', mm)
      window.removeEventListener('touchend', up)
      window.removeEventListener('touchmove', tm)
    }
  }, [move])

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-2xl overflow-hidden select-none cursor-col-resize"
      style={{ aspectRatio: '16/9' }}
      onMouseDown={e => { dragging.current = true; move(e.clientX) }}
      onTouchStart={e => { dragging.current = true; move(e.touches[0].clientX) }}
    >
      {/* After (bottom layer) */}
      <img src={after}  alt={afterLabel}  className="absolute inset-0 w-full h-full object-cover" />
      {/* Before (clipped layer) */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={beforeLabel} className="absolute inset-0 w-full h-full object-cover" />
        {/* Before label */}
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider"
          style={{ background: 'rgba(6,21,45,0.7)', backdropFilter: 'blur(8px)' }}>
          {beforeLabel}
        </span>
      </div>
      {/* After label */}
      <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider"
        style={{ background: 'rgba(6,21,45,0.7)', backdropFilter: 'blur(8px)' }}>
        {afterLabel}
      </span>
      {/* Divider handle */}
      <div className="absolute top-0 bottom-0 flex flex-col items-center justify-center z-10 pointer-events-none"
        style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}>
        <div className="w-[3px] h-full bg-white/80" />
        <div className="absolute w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.35)' }}>
          <GripHorizontal className="w-5 h-5 text-neutral-600" />
        </div>
      </div>
    </div>
  )
}

/* ─── Image Gallery ──────────────────────────────────── */
function ImageGallery({ images, title }: { images: string[]; title: string }) {
  const [current, setCurrent] = useState(0)
  const prev = () => setCurrent(i => (i - 1 + images.length) % images.length)
  const next = () => setCurrent(i => (i + 1) % images.length)

  return (
    <div className="relative w-full rounded-2xl overflow-hidden group bg-neutral-900" style={{ aspectRatio: '16/9' }}>
      {images.map((src, i) => (
        <div
          key={src}
          className={cn(
            'absolute inset-0 w-full h-full transition-all duration-700',
            i === current ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
          )}
        >
          <img
            src={src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover blur-lg scale-110 opacity-40 pointer-events-none"
          />
          <img
            src={src}
            alt={`${title} - image ${i + 1}`}
            loading={i === 0 ? 'eager' : 'lazy'}
            onError={(e) => {
              e.currentTarget.src = '/images/hero-bg.jpg'
            }}
            className="relative z-10 w-full h-full object-cover object-center"
          />
        </div>
      ))}
      {images.length > 1 && (
        <>
          <button onClick={prev} aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
            <ChevronLeft className="w-5 h-5 text-neutral-700" />
          </button>
          <button onClick={next} aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
            <ChevronRight className="w-5 h-5 text-neutral-700" />
          </button>
          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} aria-label={`Go to image ${i + 1}`}
                className={cn(
                  'rounded-full transition-all duration-300',
                  i === current ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/50 hover:bg-white/80'
                )} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

/* ─── Media Switcher ─────────────────────────────────── */
type MediaTab = 'gallery' | 'video' | 'map'
const MEDIA_TABS: { id: MediaTab; label: string; Icon: React.ElementType }[] = [
  { id: 'gallery', label: 'Gallery', Icon: Star },
  { id: 'video',   label: 'Video',   Icon: PlayCircle },
  { id: 'map',     label: 'Location Map', Icon: Map },
]

function toEmbedVideoUrl(rawUrl: string): string {
  const url = rawUrl.trim()
  try {
    const parsed = new URL(url)
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v')
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`
    }
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.slice(1)
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`
    }
    if (parsed.hostname.includes('vimeo.com') && !parsed.hostname.includes('player.vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean).pop()
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`
    }
  } catch {
    return url
  }
  return url
}

/* ─── Title Verification Badges ─────────────────────── */
const TITLE_BADGES = [
  { key: 'coo',      label: 'C of O',           Icon: ShieldCheck },
  { key: 'consent',  label: "Gov's Consent",    Icon: FileText },
  { key: 'survey',   label: 'Survey Plan',      Icon: Square },
]

/* ─── WhatsApp Drawer ────────────────────────────────── */
function WhatsAppDrawer({
  property,
  open,
  onClose,
}: {
  property: { title: string; slug: string }
  open: boolean
  onClose: () => void
}) {
  const msg = encodeURIComponent(
    `Hello Mcdavidson! I'm interested in *${property.title}* and would like to schedule a private viewing. Link: ${window.location.href}`
  )
  const url = `https://wa.me/234${CONTACT.whatsapp[0].replace(/^0/, '')}?text=${msg}`

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn('fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300', open ? 'opacity-100' : 'opacity-0 pointer-events-none')}
        onClick={onClose}
        aria-hidden
      />
      {/* Drawer */}
      <div
        role="dialog"
        aria-label="Book a private viewing"
        className={cn(
          'fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl transition-transform duration-500 ease-out',
          open ? 'translate-y-0' : 'translate-y-full'
        )}
        style={{ background: 'hsl(220 47% 6%)', boxShadow: '0 -24px 80px rgba(0,0,0,0.5)' }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-12 h-1.5 rounded-full bg-white/20" />
        </div>

        <div className="px-6 md:px-10 pb-10 pt-4">
          <button onClick={onClose} aria-label="Close"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/8 flex items-center justify-center text-white/60 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>

          <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: 'hsl(38 65% 60%)' }}>
            VIP Concierge
          </p>
          <h3 className="text-xl font-bold text-white mb-1 tracking-tight">Book a Private Viewing</h3>
          <p className="text-sm text-white/45 mb-8">
            A dedicated agent will arrange your viewing of <span className="text-white/75">{property.title}</span> at your convenience.
          </p>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            id="whatsapp-drawer-cta"
            className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-bold text-sm tracking-widest uppercase no-underline text-white mb-4 transition-all duration-300 hover:scale-[1.02]"
            style={{ background: 'linear-gradient(135deg, #16a34a, #22c55e)', boxShadow: '0 8px 32px rgba(22,163,74,0.45)' }}
          >
            <MessageCircle className="w-5 h-5" strokeWidth={2} />
            Open WhatsApp Chat
          </a>

          <div className="flex gap-4 justify-center flex-wrap">
            {CONTACT.phones.slice(0, 2).map(phone => (
              <a key={phone} href={`tel:+234${phone}`}
                className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white no-underline transition-colors">
                <Phone className="w-4 h-4" /> +234 {phone}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

/* ─── Detail Row ─────────────────────────────────────── */
function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="py-3 border-b border-neutral-100 last:border-0">
      <p className="text-[10px] tracking-[0.18em] text-neutral-400 uppercase mb-0.5">{label}</p>
      <p className="text-[15px] font-semibold text-neutral-800">{value}</p>
    </div>
  )
}

function Field({
  label, type, name, placeholder, value, onChange,
}: {
  label: string; type: string; name: string; placeholder?: string; value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}) {
  const id = `prop-field-${name}`
  return (
    <label htmlFor={id} className="block">
      <span className="text-[11px] tracking-[0.16em] text-neutral-400 uppercase mb-1 block">{label}</span>
      <input
        id={id} type={type} name={name} placeholder={placeholder} value={value} onChange={onChange}
        aria-label={label.replace(' *', '')}
        className="w-full py-3 px-0 text-sm bg-transparent text-neutral-800 border-b border-neutral-200 outline-none font-[inherit] focus:border-primary transition-colors"
      />
    </label>
  )
}

function TextareaField({
  label, name, placeholder, value, onChange,
}: {
  label: string; name: string; placeholder?: string; value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
}) {
  const id = `prop-field-${name}`
  return (
    <label htmlFor={id} className="block">
      <span className="text-[11px] tracking-[0.16em] text-neutral-400 uppercase mb-1 block">{label}</span>
      <textarea
        id={id} name={name} placeholder={placeholder} rows={3} value={value} onChange={onChange}
        aria-label={label}
        className="w-full py-3 px-0 text-sm bg-transparent text-neutral-800 border-b border-neutral-200 outline-none font-[inherit] resize-y focus:border-primary transition-colors"
      />
    </label>
  )
}

/* ═══ Main Page ══════════════════════════════════════════ */
export default function PropertyDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { data: property, isLoading, isError } = trpc.property.getBySlug.useQuery({ slug: slug! }, { enabled: !!slug })

  useEffect(() => {
    if (property) {
      document.title = `${property.title} | Mcdavidson Technologies`
    }
  }, [property])

  const [activeMedia, setActiveMedia] = useState<MediaTab>('gallery')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', whatsapp: '', message: '', budgetRange: '', preferredLocation: '',
  })

  const createEnquiry = trpc.enquiry.create.useMutation({
    onSuccess: () => { setSubmitted(true); setSubmitError(null) },
    onError: (err) => { setSubmitError(err.message || 'Something went wrong. Please try again.') },
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    if (!formData.fullName || !formData.email || !formData.phone) {
      setSubmitError('Please fill in all required fields.')
      return
    }
    createEnquiry.mutate({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      whatsapp: formData.whatsapp || undefined,
      message: formData.message || undefined,
      budgetRange: formData.budgetRange || undefined,
      preferredLocation: formData.preferredLocation || undefined,
      interestedPropertyId: property ? property.id : undefined,
    })
  }

  if (isError) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-gray-900 mb-2">Unable to load content</p>
          <p className="text-gray-600 mb-4">Please check your connection and try again.</p>
          <button onClick={() => window.location.reload()} className="text-primary underline hover:no-underline">Retry</button>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="bg-white min-h-screen">
        <Skeleton className="w-full h-[clamp(400px,70vh,720px)]" />
        <div className="max-w-[1400px] mx-auto pt-20 px-[clamp(24px,4vw,60px)] pb-[120px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-[clamp(40px,5vw,80px)]">
          <div>
            <Skeleton className="w-4/5 h-7 mb-9" />
            <Skeleton className="w-full h-4 mb-3" />
            <Skeleton className="w-[95%] h-4 mb-3" />
            <Skeleton className="w-[90%] h-4 mb-9" />
            <Skeleton className="w-full h-[180px] mb-12" />
          </div>
          <Skeleton className="w-full h-[400px]" />
        </div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white flex-col gap-6 p-10">
        <p className="text-xl font-medium text-neutral-700">Property not found.</p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold tracking-wider uppercase no-underline text-primary border-2 border-primary/20 hover:bg-primary hover:text-white transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>
      </div>
    )
  }

  const descriptionParagraphs = property.description.split(/\n\n+/).filter((p: string) => p.trim())
  const location = [property.fullAddress, property.city, property.state].filter(Boolean).join(', ')

  // Build image array: mainImage + any gallery images
  const allImages = [
    property.mainImage,
    ...(Array.isArray(property.imageGallery) ? property.imageGallery : []),
    ...(Array.isArray((property as any).images) ? (property as any).images : []),
  ].filter(Boolean) as string[]

  const hasVideo = Boolean((property as any).videoUrl)
  const visibleTabs = hasVideo ? MEDIA_TABS : MEDIA_TABS.filter((t) => t.id !== 'video')

  return (
    <div className="bg-white min-h-[100svh] pb-24 lg:pb-0">
      <Helmet>
        <title>{property.title} | Mcdavidson Technologies</title>
        <meta name="description" content={property.description?.slice(0, 160) ?? 'Property details from Mcdavidson Technologies.'} />
      </Helmet>

      {/* ─── Hero Image ─────────────────────────────── */}
      <div className="relative w-full h-[clamp(400px,72vh,760px)] overflow-hidden bg-neutral-950">
        <img
          src={property.mainImage}
          alt={`${property.title} – hero`}
          onError={(e) => {
            e.currentTarget.src = '/images/hero-bg.jpg'
          }}
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
          style={{ transition: 'transform 8s ease-out' }}
        />
        {/* Depth gradient */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(6,21,45,0.4) 0%, rgba(6,21,45,0.05) 40%, rgba(6,21,45,0.75) 100%)' }} />

        {/* Back button */}
        <Link
          to="/projects"
          className="absolute top-[clamp(100px,14vh,130px)] left-[clamp(20px,4vw,56px)] inline-flex items-center gap-2 text-[12px] tracking-[0.18em] py-3 px-5 uppercase no-underline text-white transition-all duration-300 hover:bg-white hover:text-obsidian rounded-full"
          style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </Link>

        {/* Hero text */}
        <div className="absolute bottom-[clamp(32px,5vw,60px)] left-[clamp(20px,4vw,56px)] right-[clamp(20px,4vw,56px)] text-white">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="badge-status-available">{formatStatus(property.listingStatus)}</span>
            <span className="text-xs text-white/60 tracking-wider">{formatPropertyType(property.propertyType)}</span>
          </div>
          <h1 className="text-[clamp(28px,5vw,60px)] font-bold tracking-[-0.04em] leading-[1.05] max-w-[900px] mb-3">
            {property.title}
          </h1>
          <p className="flex items-center gap-2 text-sm text-white/65">
            <MapPin className="w-4 h-4 text-amber-400/70 shrink-0" /> {location}
          </p>
        </div>
      </div>

      {/* ─── Body ───────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-[1fr] lg:grid-cols-[1fr_380px] gap-8 lg:gap-14 items-start">

        {/* ═══ LEFT COLUMN ════════════════════════════ */}
        <div className="min-w-0">

          {/* ─── Media Switcher ───────────────────── */}
          <div className="mb-10">
            {/* Tab bar */}
            <div className="flex items-center gap-1 mb-5 border-b border-neutral-100 overflow-x-auto scrollbar-none">
              {visibleTabs.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  id={`media-tab-${id}`}
                  onClick={() => setActiveMedia(id)}
                  className={cn(
                    'relative flex items-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-colors rounded-t-lg shrink-0 cursor-pointer',
                    activeMedia === id ? 'text-primary' : 'text-neutral-600 hover:text-neutral-900'
                  )}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                  {label}
                  {activeMedia === id && (
                    <span className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-t-full bg-primary" />
                  )}
                </button>
              ))}
            </div>

            {/* Gallery */}
            {activeMedia === 'gallery' && (
              <ImageGallery images={allImages} title={property.title} />
            )}

            {/* Video */}
            {activeMedia === 'video' && hasVideo && (
              <div className="relative w-full rounded-xl overflow-hidden bg-neutral-900 flex items-center justify-center" style={{ aspectRatio: '16/9' }}>
                <iframe
                  src={toEmbedVideoUrl((property as any).videoUrl)}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  title={`${property.title} video tour`}
                />
              </div>
            )}

            {/* Map */}
            {activeMedia === 'map' && (
              <div className="relative w-full rounded-2xl overflow-hidden bg-neutral-100" style={{ aspectRatio: '16/9' }}>
                <iframe
                  title={`${property.title} location map`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(location)}&output=embed&z=15`}
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          {/* ─── Before / After (if available) ─────── */}
          {(property as any).beforeImage && (property as any).afterImage && (
            <div className="mb-12">
              <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-neutral-400 mb-4">
                Development Progress
              </p>
              <BeforeAfterSlider
                before={(property as any).beforeImage}
                after={(property as any).afterImage}
                beforeLabel="Under Construction"
                afterLabel="Completed"
              />
            </div>
          )}

          {/* ─── Description ─────────────────────── */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="badge-status-available">{formatStatus(property.listingStatus)}</span>
            </div>
            {descriptionParagraphs.map((paragraph: string, i: number) => (
              <p key={i} className="text-sm sm:text-base leading-[1.8] sm:leading-[1.9] text-neutral-500 mb-5 max-w-[680px]">{paragraph}</p>
            ))}
          </div>

          {/* ─── Key Details ─────────────────────── */}
          <div className="mb-12 rounded-2xl border border-neutral-100 overflow-hidden">
            <div className="px-5 sm:px-7 py-3.5 sm:py-4 border-b border-neutral-100" style={{ background: 'hsl(40 20% 98%)' }}>
              <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-neutral-500">Property Details</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 px-5 sm:px-7">
              <DetailRow label="Property Type" value={formatPropertyType(property.propertyType)} />
              <DetailRow label="Status" value={formatStatus(property.listingStatus)} />
              {(property.bedrooms ?? 0) > 0 && <DetailRow label="Bedrooms" value={`${property.bedrooms}`} />}
              {(property.bathrooms ?? 0) > 0 && <DetailRow label="Bathrooms" value={`${property.bathrooms}`} />}
              {formatSize(property) && <DetailRow label="Property Size" value={formatSize(property)} />}
              <DetailRow label="Location" value={location} />
            </div>
          </div>

          {/* ─── Legal / Title Verification ──────── */}
          <div className="mb-12 p-7 rounded-2xl border" style={{ background: 'hsl(40 20% 98%)', borderColor: 'rgba(197,163,85,0.2)' }}>
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase mb-5" style={{ color: 'hsl(38 65% 52%)' }}>
              Legal & Documentation
            </p>
            <div className="flex flex-wrap gap-3 mb-3">
              {TITLE_BADGES.map(({ key, label, Icon }) => (
                <div key={key} className="badge-verified flex items-center gap-2 px-4 py-2 rounded-xl"
                  style={{ fontSize: '12px' }}>
                  <Icon className="w-4 h-4" strokeWidth={2} />
                  {label} <Check className="w-3.5 h-3.5 text-green-600 ml-1" strokeWidth={3} />
                </div>
              ))}
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed mt-4">
              All documentation is verified by our legal team. Physical copies available for inspection at our office or can be couriered to you.
            </p>
          </div>

          {/* ─── Features & Amenities ─────────────── */}
          {property.features && property.features.length > 0 && (
            <div className="mb-12">
              <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-neutral-400 mb-6">Features & Amenities</p>
              <ul className="list-none p-0 m-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3">
                {property.features.map((f: string) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-neutral-600 font-medium">
                    <span className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'hsl(38 65% 52% / 0.12)' }}>
                      <Check className="w-3.5 h-3.5" style={{ color: 'hsl(38 65% 52%)' }} strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* ═══ RIGHT COLUMN — Enquiry Panel ═══════════ */}
        <aside className="sticky top-[100px]">
          {/* Price card */}
          <div className="rounded-xl border border-neutral-200 overflow-hidden mb-4 bg-white">
            <div className="px-7 pt-7 pb-5 border-b border-neutral-100">
              <p className="eyebrow-light mb-2">Asking Price</p>
              <p className="text-[clamp(28px,3vw,42px)] font-bold tracking-[-0.01em] leading-none text-neutral-900 tabular-nums">
                {formatPrice(property.price)}
              </p>
              {(property.bedrooms ?? 0) > 0 && (
                <div className="flex gap-5 mt-4 text-sm text-neutral-600 font-medium">
                  <span className="flex items-center gap-1.5"><BedDouble className="w-4 h-4 text-neutral-500" aria-hidden="true" />{property.bedrooms} Beds</span>
                  {(property.bathrooms ?? 0) > 0 && <span className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-neutral-500" aria-hidden="true" />{property.bathrooms} Baths</span>}
                  {formatSize(property) && <span className="flex items-center gap-1.5"><Square className="w-4 h-4 text-neutral-500" aria-hidden="true" />{formatSize(property)}</span>}
                </div>
              )}
            </div>

            <div className="p-5 flex flex-col gap-3">
              {/* 1-Click WhatsApp */}
              <button
                id="sidebar-wa-btn"
                onClick={() => setDrawerOpen(true)}
                className="w-full flex items-center justify-center gap-2.5 min-h-[48px] py-3.5 px-4 rounded-lg font-semibold text-xs sm:text-sm tracking-[0.04em] uppercase text-white bg-[#16a34a] hover:bg-[#15803d] active:scale-[0.97] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                Book Private Viewing
              </button>

              {/* Enquiry Form Toggle */}
              {!formOpen ? (
                <button
                  id="sidebar-enquire-btn"
                  onClick={() => setFormOpen(true)}
                  className="w-full min-h-[48px] py-3.5 px-4 rounded-lg font-semibold text-xs sm:text-sm tracking-[0.04em] uppercase text-[#080D16] border border-neutral-300 bg-white hover:bg-neutral-50 active:scale-[0.97] transition-colors cursor-pointer"
                >
                  Enquire Now
                </button>
              ) : submitted ? (
                <div className="rounded-xl p-5 text-sm text-green-700 leading-relaxed"
                  style={{ background: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.25)' }}>
                  <Check className="w-5 h-5 mb-2 text-green-600" />
                  Thank you! Our team will contact you within 24 hours.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2">
                  {submitError && (
                    <div className="rounded-xl px-4 py-3 text-sm text-red-600"
                      style={{ background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.2)' }}>
                      {submitError}
                    </div>
                  )}
                  <Field label="Full Name *" type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
                  <Field label="Email *" type="email" name="email" value={formData.email} onChange={handleChange} />
                  <Field label="Phone *" type="tel" name="phone" value={formData.phone} onChange={handleChange} />
                  <Field label="WhatsApp" type="tel" name="whatsapp" value={formData.whatsapp} onChange={handleChange} />
                  <Field label="Budget Range" type="text" name="budgetRange" placeholder="e.g. 50M – 100M" value={formData.budgetRange} onChange={handleChange} />
                  <TextareaField label="Message" name="message" placeholder="Tell us more about what you're looking for..." value={formData.message} onChange={handleChange} />
                  <button
                    type="submit"
                    disabled={createEnquiry.isPending}
                    className={cn(
                      'min-h-[48px] py-3.5 px-4 rounded-lg text-xs sm:text-sm font-semibold tracking-[0.04em] uppercase text-[#080D16] bg-[#C5A355] hover:bg-[#d4b263] active:scale-[0.97] transition-colors',
                      createEnquiry.isPending ? 'opacity-60 cursor-wait' : 'cursor-pointer'
                    )}
                  >
                    {createEnquiry.isPending ? 'Submitting...' : 'Submit Enquiry'}
                  </button>
                  <button type="button" onClick={() => setFormOpen(false)}
                    className="min-h-[44px] text-xs text-neutral-600 bg-transparent border-none cursor-pointer uppercase tracking-wider hover:text-neutral-900 transition-colors">
                    Cancel
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct contact */}
          <div className="rounded-xl border border-neutral-200 p-6" style={{ background: 'hsl(40 20% 98%)' }}>
            <p className="eyebrow-light mb-4">Contact Directly</p>
            <div className="flex flex-col gap-2">
              {CONTACT.phones.map(phone => (
                <a key={phone} href={`tel:+234${phone}`}
                  className="flex items-center gap-3 min-h-[44px] text-sm text-neutral-700 no-underline hover:text-[#8A691E] transition-colors font-medium">
                  <Phone className="w-4 h-4 text-neutral-500" aria-hidden="true" /> +234 {phone}
                </a>
              ))}
              <a href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-3 min-h-[44px] text-sm text-neutral-700 no-underline hover:text-[#8A691E] transition-colors font-medium mt-1">
                <Mail className="w-4 h-4 text-neutral-500" aria-hidden="true" /> {CONTACT.email}
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* WhatsApp Drawer (mobile-first) */}
      <WhatsAppDrawer
        property={{ title: property.title, slug: property.slug }}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />

      {/* Sticky mobile CTA bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[var(--z-floating,45)] flex gap-3 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(16px)', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
        <button
          onClick={() => setDrawerOpen(true)}
          id="sticky-wa-btn"
          className="flex-1 flex items-center justify-center gap-2 min-h-[48px] py-3 rounded-lg font-semibold text-xs sm:text-sm tracking-[0.04em] uppercase text-white bg-[#16a34a] hover:bg-[#15803d] transition-colors cursor-pointer"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" /> Book Viewing
        </button>
        <a
          href={`tel:+234${CONTACT.phones[0]}`}
          aria-label="Call Mcdavidson Technologies"
          className="w-12 h-12 flex items-center justify-center rounded-lg no-underline text-[#080D16] border border-neutral-300"
        >
          <Phone className="w-5 h-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
