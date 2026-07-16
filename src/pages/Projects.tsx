import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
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
  if (p.landSize) return `${p.landSize.toLocaleString()}m²`
  if (p.propertySize) return `${p.propertySize.toLocaleString()}m²`
  return ''
}

export default function Projects() {
  const [selectedType, setSelectedType] = useState('All')
  const [selectedLocation, setSelectedLocation] = useState('All Locations')
  const [selectedPrice, setSelectedPrice] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')

  const { data, isLoading, isError } = trpc.property.list.useQuery()
  const allProperties = data?.items ?? []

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
    if (searchQuery && !p.title.toLowerCase().includes(searchQuery.toLowerCase()) && !p.city.toLowerCase().includes(searchQuery.toLowerCase()) && !p.fullAddress.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  useEffect(() => {
    if (isLoading) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-project').forEach((el) => {
        gsap.from(el, {
          y: 50, opacity: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        })
      })
    })
    return () => ctx.revert()
  }, [isLoading, filteredProperties])

  if (isError) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-gray-900 mb-2">Unable to load content</p>
          <p className="text-gray-600 mb-4">Please check your connection and try again.</p>
          <button onClick={() => window.location.reload()} className="text-primary underline hover:no-underline">
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Properties | Mcdavidson Technologies</title>
        <meta name="description" content="Browse our curated selection of verified premium properties in Enugu and beyond. Apartments, duplexes, land, and commercial spaces." />
        <meta property="og:title" content="Properties | Mcdavidson Technologies" />
        <meta property="og:type" content="website" />
      </Helmet>
      {/* Page Hero */}
      <section className="relative w-full min-h-[40vh] bg-[#06152D] flex items-center pt-[120px] pb-16 px-[clamp(20px,4vw,60px)]">
        <div className="absolute inset-0 bg-[url(/images/hero-bg.jpg)] bg-cover bg-center opacity-20" />
        <div className="max-w-[1400px] mx-auto relative z-10">
          <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">Portfolio</p>
          <h1 className="text-[clamp(36px,5vw,72px)] font-normal tracking-[-0.03em] leading-[1.05] text-white">
            Our Properties
          </h1>
          <p className="text-base leading-[1.7] text-white/75 max-w-[600px] mt-4">
            Browse our curated selection of premium properties in Enugu and beyond. All listings are verified and ready for viewing.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white py-8 px-[clamp(20px,4vw,60px)] border-b border-neutral-200 sticky top-[64px] z-50">
        <div className="max-w-[1400px] mx-auto flex gap-4 flex-wrap items-center">
          {/* Search */}
          <input
            type="text"
            placeholder="Search properties..."
            aria-label="Search properties"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="py-2.5 px-4 text-sm border border-neutral-200 outline-none min-w-[200px] flex-[1_1_200px] font-[inherit]"
          />

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            aria-label="Filter by property type"
            className="py-2.5 px-4 text-sm border border-neutral-200 outline-none font-[inherit]"
          >
            {propertyTypes.map((t) => <option key={t} value={t}>{t === 'All' ? 'All' : formatPropertyType(t)}</option>)}
          </select>

          {/* Location Filter */}
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            aria-label="Filter by location"
            className="py-2.5 px-4 text-sm border border-neutral-200 outline-none font-[inherit]"
          >
            {locations.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>

          {/* Price Filter */}
          <select
            value={selectedPrice}
            onChange={(e) => setSelectedPrice(Number(e.target.value))}
            aria-label="Filter by price range"
            className="py-2.5 px-4 text-sm border border-neutral-200 outline-none font-[inherit]"
          >
            {priceRanges.map((r, i) => <option key={i} value={i}>{r.label}</option>)}
          </select>

          {/* Reset */}
          <button
            onClick={() => { setSelectedType('All'); setSelectedLocation('All Locations'); setSelectedPrice(0); setSearchQuery('') }}
            aria-label="Reset all filters"
            className="py-2.5 px-5 text-[13px] border border-[#06152D] bg-transparent cursor-pointer font-[inherit] tracking-[0.06em] uppercase text-[#06152D]"
          >
            Reset
          </button>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="bg-neutral-100 py-[60px] px-[clamp(20px,4vw,60px)]">
        <div className="max-w-[1560px] mx-auto">
          <p className="text-sm text-neutral-500 mb-8">
            {isLoading ? 'Loading properties...' : `Showing ${filteredProperties.length} properties`}
          </p>

          {isLoading ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,360px),1fr))] gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white overflow-hidden">
                  <Skeleton className="w-full h-[240px]" />
                  <div className="p-6">
                    <Skeleton className="w-[90%] h-[18px] mb-2" />
                    <Skeleton className="w-[60%] h-[14px] mb-4" />
                    <div className="flex justify-between border-t border-neutral-200 pt-4">
                      <Skeleton className="w-[100px] h-[22px]" />
                      <Skeleton className="w-[80px] h-[16px]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProperties.length === 0 ? (
            <div className="text-center py-[80px] px-5">
              <p className="text-xl text-[#06152D] mb-3">No properties found</p>
              <p className="text-sm text-neutral-500">Try adjusting your filters or search query.</p>
            </div>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,360px),1fr))] gap-6">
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

function PropertyCard({ property }: { property: { id: number; title: string; slug: string; propertyType: string; listingStatus: string; mainImage: string; price: string; bedrooms: number | null; propertySize: number | null; landSize: number | null; city: string; state: string } }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      to={`/projects/${property.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="reveal-project no-underline block"
    >
      <div className={cn(
        "bg-white overflow-hidden transition-shadow duration-300",
        hovered ? "shadow-[0_12px_40px_rgba(0,0,0,0.12)]" : "shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
      )}>
        <div className="relative pb-[65%] overflow-hidden">
          <img
            src={property.mainImage}
            alt={property.title}
            loading="lazy"
            className={cn(
              "absolute inset-0 w-full h-full object-cover transition-transform duration-500",
              hovered ? "scale-[1.05]" : "scale-100"
            )}
          />
          <div className="absolute top-4 left-4 bg-[#e67e22] text-white py-1.5 px-3.5 text-[11px] tracking-[0.1em] uppercase font-medium">
            {formatStatus(property.listingStatus)}
          </div>
          <div className="absolute top-4 right-4 bg-[rgba(10,22,40,0.85)] text-white py-1.5 px-3.5 text-[11px] tracking-[0.1em] uppercase">
            {formatPropertyType(property.propertyType)}
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-lg font-medium text-[#06152D] mb-2 tracking-[-0.01em]">{property.title}</h3>
          <p className="text-[13px] text-neutral-500 mb-4">{property.city}, {property.state}</p>
          <div className="flex justify-between items-center border-t border-neutral-200 pt-4">
            <p className="text-xl font-semibold text-[#06152D]">{formatPrice(property.price)}</p>
            <div className="flex gap-4 text-[13px] text-neutral-500">
              {(property.bedrooms ?? 0) > 0 && <span>{property.bedrooms} Beds</span>}
              {formatSize(property) && <span>{formatSize(property)}</span>}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
