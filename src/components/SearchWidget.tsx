import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { Search, MapPin, Home, Tag, Check, X } from 'lucide-react'
import { trpc } from '@/providers/trpc'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

type Tab = 'buy' | 'rent' | 'land'

const TABS: { id: Tab; label: string }[] = [
  { id: 'buy',  label: 'Buy'  },
  { id: 'rent', label: 'Rent' },
  { id: 'land', label: 'Land' },
]

const QUICK_FILTERS = [
  { id: 'verified', label: 'Title Verified' },
  { id: 'diaspora', label: 'Diaspora Friendly' },
  { id: 'plan',     label: 'Payment Plan' },
  { id: 'instant',  label: 'Quick Allocation' },
]

const DEFAULT_LOCATIONS = [
  'Enugu',
  'Independence Layout',
  'GRA Enugu',
  'Trans-Ekulu',
  'New Haven',
  'Abuja',
  'Lagos',
  'Delta',
]

const PRICE_OPTIONS: Record<Tab, { label: string; value: string }[]> = {
  buy: [
    { label: 'Any Price', value: '' },
    { label: 'Up to ₦50M', value: '50000000' },
    { label: 'Up to ₦100M', value: '100000000' },
    { label: 'Up to ₦200M', value: '200000000' },
    { label: 'Up to ₦500M', value: '500000000' },
    { label: 'Up to ₦1B', value: '1000000000' },
  ],
  rent: [
    { label: 'Any Price', value: '' },
    { label: 'Up to ₦500K/yr', value: '500000' },
    { label: 'Up to ₦1M/yr', value: '1000000' },
    { label: 'Up to ₦3M/yr', value: '3000000' },
    { label: 'Up to ₦5M/yr', value: '5000000' },
  ],
  land: [
    { label: 'Any Price', value: '' },
    { label: 'Up to ₦5M', value: '5000000' },
    { label: 'Up to ₦20M', value: '20000000' },
    { label: 'Up to ₦50M', value: '50000000' },
    { label: 'Up to ₦100M', value: '100000000' },
  ],
}

export function SearchWidget() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<Tab>('buy')
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [price, setPrice] = useState('')
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const { data: propertiesData } = trpc.property.list.useQuery()

  const locationSuggestions = useMemo(() => {
    const items = propertiesData?.items ?? []
    const unique = new Set<string>(DEFAULT_LOCATIONS)
    for (const p of items) {
      if (p.city) unique.add(p.city)
      if (p.state) unique.add(p.state)
    }
    return Array.from(unique)
  }, [propertiesData?.items])

  const liveMatchCount = useMemo(() => {
    const items = propertiesData?.items
    if (!items) return null
    const maxPrice = price ? Number(price) : 0
    const q = location.trim().toLowerCase()
    const effectiveType = activeTab === 'land' ? (propertyType || 'land') : propertyType
    const effectiveStatus = activeTab === 'rent' ? 'for_rent' : activeTab === 'buy' ? 'for_sale' : ''

    return items.filter(p => {
      if (effectiveStatus && p.listingStatus !== effectiveStatus) return false
      if (effectiveType && p.propertyType !== effectiveType) return false
      if (maxPrice > 0 && Number(p.price) > maxPrice) return false
      if (q) {
        const hay = `${p.title} ${p.city} ${p.state} ${p.fullAddress}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (activeFilters.length > 0) {
        const tags = (p.filterTags ?? []).map(t => t.toLowerCase())
        const hay = `${p.title} ${p.description} ${(p.features ?? []).join(' ')}`.toLowerCase()
        const ok = activeFilters.every(f => {
          const key = f.toLowerCase()
          if (tags.includes(key)) return true
          if (key === 'verified') return hay.includes('c of o') || hay.includes('verified') || hay.includes('consent')
          if (key === 'diaspora') return hay.includes('diaspora') || hay.includes('virtual')
          if (key === 'plan') return hay.includes('plan') || hay.includes('installment')
          if (key === 'instant') return hay.includes('allocation') || hay.includes('instant') || hay.includes('quick')
          return hay.includes(key)
        })
        if (!ok) return false
      }
      return true
    }).length
  }, [propertiesData?.items, activeTab, location, propertyType, price, activeFilters])

  const toggleFilter = (id: string) => {
    setActiveFilters(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (location.trim()) params.append('location', location.trim())
    if (price) params.append('price', price)
    if (activeTab === 'land') {
      params.append('type', propertyType || 'land')
    } else {
      if (propertyType) params.append('type', propertyType)
      params.append('status', activeTab === 'rent' ? 'for_rent' : 'for_sale')
    }
    if (activeFilters.length) params.append('filters', activeFilters.join(','))
    navigate(`/projects?${params.toString()}`)
  }

  const hasActiveCriteria =
    Boolean(location.trim() || propertyType || price || activeFilters.length > 0) ||
    activeTab !== 'buy'

  return (
    <div className="w-full max-w-4xl mx-auto rounded-xl bg-white border border-neutral-200 overflow-hidden">
      {/* ─── Tab Bar ─────────────────────────── */}
      <div className="flex items-center border-b border-neutral-100 px-2 pt-2 overflow-x-auto scrollbar-none">
        {TABS.map(tab => (
          <button
            key={tab.id}
            type="button"
            id={`search-tab-${tab.id}`}
            onClick={() => {
              setActiveTab(tab.id)
              setPrice('')
              setPropertyType(tab.id === 'land' ? 'land' : '')
            }}
            className={cn(
              'relative min-h-[44px] px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors rounded-t-lg shrink-0 cursor-pointer',
              activeTab === tab.id
                ? 'text-[#080D16]'
                : 'text-neutral-600 hover:text-neutral-900'
            )}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-[#C5A355]" />
            )}
          </button>
        ))}
      </div>

      {/* ─── Search Fields ───────────────────── */}
      <form onSubmit={handleSearch} className="p-3 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.5fr_1.2fr_1fr_auto] gap-2.5 sm:gap-3 items-stretch">
          {/* Location */}
          <div className={cn(
            'flex items-center gap-2 pl-4 pr-2 py-2 rounded-xl border transition-all duration-200 min-h-[48px] min-w-0',
            'bg-neutral-50/80 border-neutral-200/80 focus-within:border-[#C5A355] focus-within:bg-white'
          )}>
            <MapPin className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
            <input
              id="search-location"
              type="text"
              list="search-location-options"
              aria-label="Search location"
              placeholder="City, area or address..."
              className="bg-transparent outline-none text-neutral-800 placeholder:text-neutral-500 w-full text-base sm:text-sm min-w-0"
              value={location}
              onChange={e => setLocation(e.target.value)}
            />
            {location && (
              <button
                type="button"
                onClick={() => setLocation('')}
                aria-label="Clear location"
                className="w-7 h-7 rounded-full flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/70 shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            <datalist id="search-location-options">
              {locationSuggestions.map(loc => (
                <option key={loc} value={loc} />
              ))}
            </datalist>
          </div>

          {/* Property type select */}
          <div className={cn(
            'flex items-center gap-2 pl-4 pr-1 rounded-xl border transition-all duration-200 relative min-h-[48px] min-w-0',
            'bg-neutral-50/80 border-neutral-200/80 focus-within:border-[#C5A355] focus-within:bg-white'
          )}>
            <Home className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
            <Select
              value={propertyType || 'all'}
              onValueChange={(val) => setPropertyType(val === 'all' ? '' : val)}
            >
              <SelectTrigger
                id="search-type"
                aria-label="Property type"
                className="border-0 bg-transparent shadow-none px-1.5 py-0 min-h-[46px] sm:min-h-[44px] focus-visible:ring-0 focus-visible:ring-offset-0 text-neutral-700"
              >
                <SelectValue placeholder={activeTab === 'land' ? 'Land / Plot' : 'All Property Types'} />
              </SelectTrigger>
              <SelectContent variant="light">
                <SelectItem value="all">
                  {activeTab === 'land' ? 'Land / Plot' : 'All Property Types'}
                </SelectItem>
                <SelectItem value="duplex">Duplex</SelectItem>
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="villa">Villa</SelectItem>
                <SelectItem value="land">Land / Plot</SelectItem>
                <SelectItem value="office_space">Office Space</SelectItem>
                <SelectItem value="warehouse">Warehouse</SelectItem>
                <SelectItem value="commercial_property">Commercial Property</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Price select */}
          <div className={cn(
            'flex items-center gap-2 pl-4 pr-1 rounded-xl border transition-all duration-200 relative min-h-[48px] min-w-0',
            'bg-neutral-50/80 border-neutral-200/80 focus-within:border-[#C5A355] focus-within:bg-white'
          )}>
            <Tag className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
            <Select
              value={price || 'all'}
              onValueChange={(val) => setPrice(val === 'all' ? '' : val)}
            >
              <SelectTrigger
                id="search-price"
                aria-label="Maximum price"
                className="border-0 bg-transparent shadow-none px-1.5 py-0 min-h-[46px] sm:min-h-[44px] focus-visible:ring-0 focus-visible:ring-offset-0 text-neutral-700"
              >
                <SelectValue placeholder="Any Price" />
              </SelectTrigger>
              <SelectContent variant="light">
                {PRICE_OPTIONS[activeTab].map(opt => (
                  <SelectItem key={opt.value || 'all'} value={opt.value || 'all'}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Search CTA */}
          <button
            id="search-submit-btn"
            type="submit"
            className="sm:col-span-2 md:col-span-1 flex items-center justify-center gap-2 min-h-[48px] px-6 sm:px-7 py-3 rounded-lg font-semibold text-xs sm:text-sm tracking-[0.04em] uppercase bg-[#C5A355] text-[#080D16] hover:bg-[#d4b263] active:scale-[0.97] transition-all duration-200 w-full cursor-pointer whitespace-nowrap"
          >
            <Search className="w-4 h-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
            {liveMatchCount !== null && hasActiveCriteria ? `Search (${liveMatchCount})` : 'Search'}
          </button>
        </div>

        {/* ─── Quick Filter Tags ──────────────── */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
          {QUICK_FILTERS.map(filter => {
            const active = activeFilters.includes(filter.id)
            return (
              <button
                key={filter.id}
                id={`search-filter-${filter.id}`}
                type="button"
                aria-pressed={active}
                onClick={() => toggleFilter(filter.id)}
                className={cn(
                  'inline-flex items-center gap-1 sm:gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 cursor-pointer border',
                  active
                    ? 'text-[#8A691E] border-[#C5A355] bg-[#C5A355]/15'
                    : 'text-neutral-600 border-neutral-200 bg-neutral-50 hover:border-neutral-300 hover:text-neutral-900'
                )}
              >
                {active && <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />}
                {filter.label}
              </button>
            )
          })}
        </div>
      </form>
    </div>
  )
}
