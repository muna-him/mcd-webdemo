import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { QueryErrorState } from '@/components/QueryErrorState'
import {
  Building2,
  Sparkles,
  Search,
  MapPin,
  Bed,
  Maximize,
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react'

const priceRanges = [
  { label: 'All Price Ranges', min: 0, max: Infinity },
  { label: 'Under ₦50M', min: 0, max: 50000000 },
  { label: '₦50M - ₦100M', min: 50000000, max: 100000000 },
  { label: '₦100M - ₦200M', min: 100000000, max: 200000000 },
  { label: '₦200M+', min: 200000000, max: Infinity },
]

const formatPropertyType = (type: string) =>
  type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const formatStatus = (status: string) =>
  status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const formatPrice = (price: string | number) => {
  const num = typeof price === 'string' ? parseFloat(price) : price
  return `₦${num.toLocaleString()}`
}

const formatSize = (p: { landSize: number | null; propertySize: number | null }) => {
  if (p.landSize) return `${p.landSize.toLocaleString()} m²`
  if (p.propertySize) return `${p.propertySize.toLocaleString()} m²`
  return ''
}

export default function Projects() {
  const [searchParams] = useSearchParams()
  const initialLocation = searchParams.get('location') || ''
  const initialType = searchParams.get('type') === 'land' ? 'land' : 'All'
  const initialPriceParam = Number(searchParams.get('price') || 0)
  const initialPriceIdx = initialPriceParam > 0 && initialPriceParam <= 50000000
    ? 1
    : initialPriceParam > 50000000 && initialPriceParam <= 100000000
      ? 2
      : initialPriceParam > 100000000 && initialPriceParam <= 200000000
        ? 3
        : initialPriceParam > 200000000
          ? 4
          : 0

  const [selectedType, setSelectedType] = useState(initialType)
  const [selectedLocation, setSelectedLocation] = useState('All Locations')
  const [selectedPrice, setSelectedPrice] = useState(initialPriceIdx)
  const [searchQuery, setSearchQuery] = useState(initialLocation)

  const { data, isLoading, isError, refetch, isFetching } = trpc.property.list.useQuery()
  const properties = data?.items
  const allProperties = useMemo(() => properties ?? [], [properties])

  const propertyTypes = useMemo(() =>
    ['All', ...new Set(allProperties.map(p => p.propertyType))],
    [allProperties]
  )

  const locations = useMemo(() =>
    ['All Locations', ...new Set(allProperties.map(p => p.city))],
    [allProperties]
  )

  const filteredProperties = allProperties.filter((p) => {
    if (selectedType !== 'All' && p.propertyType !== selectedType) return false
    if (selectedLocation !== 'All Locations' && p.city !== selectedLocation) return false
    if (selectedPrice > 0) {
      const range = priceRanges[selectedPrice]
      const price = Number(p.price)
      if (range && price < range.min) return false
      if (range && price > range.max) return false
    }
    if (
      searchQuery &&
      !p.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.city.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.fullAddress.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false
    return true
  })



  if (isError) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[hsl(40,20%,98%)] p-6 pt-32">
        <QueryErrorState
          title="Unable to load properties"
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Curated Properties &amp; Estates | Mcdavidson Technologies Limited</title>
        <meta
          name="description"
          content="Browse verified luxury duplexes, contemporary apartments, prime residential land, and commercial developments across Nigeria."
        />
        <link rel="canonical" href="https://mcdavidsontechnologies.com/projects" />
        <meta property="og:title" content="Curated Properties | Mcdavidson Technologies Limited" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ─── Hero Header ─────────────────────────── */}
      <section className="relative w-full min-h-[46vh] bg-obsidian flex items-center pt-[130px] px-4 sm:px-8 pb-[60px] overflow-hidden">
        {/* Ambient atmospheric glow orbs matching Gallery */}
        <div
          aria-hidden
          className="absolute -top-32 -right-32 w-[550px] h-[550px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(197,163,85,0.18) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -left-32 w-[550px] h-[550px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)" }}
        />

        <div className="max-w-[1400px] mx-auto w-full relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-[0.2em] border border-gold/40 text-gold bg-gold/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            Verified Portfolio
          </div>
          <h1 className="text-[clamp(36px,5.5vw,76px)] font-bold tracking-[-0.04em] leading-[1.04] text-white max-w-3xl">
            Luxury Real Estate & <span className="gold-text">Developments</span>
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-white/70 max-w-2xl mt-4">
            Discover premium residential duplexes, prime serviced land, and modern architectural masterpieces with clear title documents across Nigeria.
          </p>
        </div>
      </section>

      {/* ─── Filter & Search Toolbar ──────────────── */}
      <section className="bg-white/95 backdrop-blur-md sticky top-16 z-30 px-4 sm:px-8 py-4 border-b border-border/80 shadow-xs">
        <div className="max-w-[1400px] mx-auto flex gap-3 flex-wrap items-center">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by estate, title, or address..."
              aria-label="Search properties"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 text-base sm:text-sm bg-neutral-100/80 border border-neutral-200/80 rounded-xl outline-none focus:border-gold focus:bg-white transition-all"
            />
          </div>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            aria-label="Filter by property type"
            className="min-h-[44px] py-2.5 px-3.5 text-base sm:text-sm bg-neutral-100/80 border border-neutral-200/80 rounded-xl outline-none font-medium text-neutral-800 focus:border-gold focus:bg-white transition-all cursor-pointer"
          >
            {propertyTypes.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'All Types' : formatPropertyType(t)}
              </option>
            ))}
          </select>

          {/* Location Filter */}
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            aria-label="Filter by location"
            className="min-h-[44px] py-2.5 px-3.5 text-base sm:text-sm bg-neutral-100/80 border border-neutral-200/80 rounded-xl outline-none font-medium text-neutral-800 focus:border-gold focus:bg-white transition-all cursor-pointer"
          >
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>

          {/* Price Filter */}
          <select
            value={selectedPrice}
            onChange={(e) => setSelectedPrice(Number(e.target.value))}
            aria-label="Filter by price range"
            className="min-h-[44px] py-2.5 px-3.5 text-base sm:text-sm bg-neutral-100/80 border border-neutral-200/80 rounded-xl outline-none font-medium text-neutral-800 focus:border-gold focus:bg-white transition-all cursor-pointer"
          >
            {priceRanges.map((r, i) => (
              <option key={i} value={i}>
                {r.label}
              </option>
            ))}
          </select>

          {/* Reset Action */}
          <button
            type="button"
            onClick={() => {
              setSelectedType('All')
              setSelectedLocation('All Locations')
              setSelectedPrice(0)
              setSearchQuery('')
            }}
            aria-label="Reset all filters"
            className="inline-flex items-center gap-1.5 min-h-[44px] py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-neutral-700 hover:text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded-xl transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </section>

      {/* ─── Properties Grid ─────────────────────── */}
      <section className="bg-[hsl(40,20%,98%)] px-4 sm:px-8 py-12 sm:py-16 min-h-[60vh]">
        <div className="max-w-[1400px] mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <p className="text-xs sm:text-sm font-semibold text-neutral-500">
              {isLoading ? 'Scanning portfolio...' : `Showing ${filteredProperties.length} verified listings`}
            </p>
            {selectedType !== 'All' && (
              <span className="badge-gold text-xs">
                Filter: {formatPropertyType(selectedType)}
              </span>
            )}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="cms-card overflow-hidden p-3 space-y-3">
                  <Skeleton className="w-full aspect-[4/3] rounded-2xl" />
                  <div className="p-2 space-y-2">
                    <Skeleton className="w-3/4 h-5 rounded-md" />
                    <Skeleton className="w-1/2 h-3.5 rounded" />
                    <div className="flex justify-between pt-2 border-t border-border">
                      <Skeleton className="w-24 h-5 rounded-md" />
                      <Skeleton className="w-16 h-4 rounded" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProperties.length === 0 ? (
            <div className="text-center py-24 px-6 cms-card max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-gold" />
              </div>
              <h2 className="text-xl font-bold text-neutral-900 mb-1.5">No properties match your filter</h2>
              <p className="text-xs text-neutral-500 mb-6">
                Try loosening your search terms or clearing price and type restrictions.
              </p>
              <button
                onClick={() => {
                  setSelectedType('All')
                  setSelectedLocation('All Locations')
                  setSelectedPrice(0)
                  setSearchQuery('')
                }}
                className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

function PropertyCard({
  property,
}: {
  property: {
    id: number
    title: string
    slug: string
    propertyType: string
    listingStatus: string
    mainImage: string
    price: string
    bedrooms: number | null
    propertySize: number | null
    landSize: number | null
    city: string
    state: string
  }
}) {
  return (
    <Link
      to={`/projects/${property.slug}`}
      className="reveal-project group no-underline block"
    >
      <div className="cms-card overflow-hidden transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-luxury border border-border flex flex-col h-full">
        {/* Cover Image Container */}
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
          {/* Status Badges */}
          <div className="absolute top-3 left-3 z-10">
            <span
              className={
                property.listingStatus === 'for_sale'
                  ? 'px-3.5 py-2 rounded-full text-[11px] font-bold tracking-wider uppercase bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg'
                  : property.listingStatus === 'sold'
                  ? 'badge-obsidian shadow-xs'
                  : 'badge-gold shadow-xs'
              }
            >
              {formatStatus(property.listingStatus)}
            </span>
          </div>

          <div className="absolute top-3 right-3 z-10">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-black/60 backdrop-blur-md text-white border border-white/15">
              {formatPropertyType(property.propertyType)}
            </span>
          </div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3.5">
            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </div>

          {/* Content Body */}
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

          {/* Details & Price Strip */}
          <div className="pt-3.5 border-t border-border/80 flex items-center justify-between gap-2">
            <p className="text-lg font-extrabold text-neutral-900 tracking-tight tabular-nums">
              {formatPrice(property.price)}
            </p>

            <div className="flex items-center gap-3 text-xs font-semibold text-neutral-600">
              {(property.bedrooms ?? 0) > 0 && (
                <span className="flex items-center gap-1">
                  <Bed className="w-3.5 h-3.5 text-neutral-500" aria-hidden="true" />
                  {property.bedrooms}
                </span>
              )}
              {formatSize(property) && (
                <span className="flex items-center gap-1">
                  <Maximize className="w-3.5 h-3.5 text-neutral-500" aria-hidden="true" />
                  {formatSize(property)}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="h-[2px] w-0 group-hover:w-full transition-all duration-300 bg-gradient-to-r from-[#C5A355] to-[#F0D080]" />
      </div>
    </Link>
  )
}
