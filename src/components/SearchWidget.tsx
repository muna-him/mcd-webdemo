import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Search, MapPin, Home, Tag, Check } from 'lucide-react'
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
  { id: 'verified',  label: 'Title Verified' },
  { id: 'diaspora',  label: 'Diaspora Friendly' },
  { id: 'plan',      label: 'Payment Plan' },
  { id: 'instant',   label: 'Quick Allocation' },
]

const PRICE_OPTIONS: Record<Tab, { label: string; value: string }[]> = {
  buy: [
    { label: 'Any Price',     value: '' },
    { label: '₦50M',         value: '50000000' },
    { label: '₦100M',        value: '100000000' },
    { label: '₦200M',        value: '200000000' },
    { label: '₦500M',        value: '500000000' },
    { label: '₦1B+',         value: '1000000000' },
  ],
  rent: [
    { label: 'Any Price',     value: '' },
    { label: '₦500K/yr',     value: '500000' },
    { label: '₦1M/yr',       value: '1000000' },
    { label: '₦3M/yr',       value: '3000000' },
    { label: '₦5M/yr',       value: '5000000' },
  ],
  land: [
    { label: 'Any Price',     value: '' },
    { label: '₦5M',          value: '5000000' },
    { label: '₦20M',         value: '20000000' },
    { label: '₦50M',         value: '50000000' },
    { label: '₦100M',        value: '100000000' },
  ],
}

const TYPE_BY_TAB: Record<Tab, string> = {
  buy:  'residential',
  rent: 'residential',
  land: 'land',
}

export function SearchWidget() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<Tab>('buy')
  const [location, setLocation]   = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [price, setPrice]         = useState('')
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const toggleFilter = (id: string) => {
    setActiveFilters(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (location) params.append('location', location)
    if (price)    params.append('price', price)
    params.append('type', propertyType || TYPE_BY_TAB[activeTab])
    if (activeTab === 'rent') params.append('status', 'for_rent')
    if (activeFilters.length) params.append('filters', activeFilters.join(','))
    navigate(`/projects?${params.toString()}`)
  }

  return (
    <div
      className="w-full max-w-4xl mx-auto rounded-xl bg-white border border-neutral-200 overflow-hidden"
    >
      {/* ─── Tab Bar ─────────────────────────── */}
      <div className="flex items-center border-b border-neutral-100 px-2 pt-2 overflow-x-auto scrollbar-none">
        {TABS.map(tab => (
          <button
            key={tab.id}
            type="button"
            id={`search-tab-${tab.id}`}
            onClick={() => { setActiveTab(tab.id); setPrice(''); setPropertyType(tab.id === 'land' ? 'land' : ''); }}
            className={cn(
              'relative min-h-[44px] px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors rounded-t-lg shrink-0 cursor-pointer',
              activeTab === tab.id
                ? 'text-primary'
                : 'text-neutral-600 hover:text-neutral-900'
            )}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span
                className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full"
                style={{ background: 'linear-gradient(90deg, hsl(221 83% 53%), hsl(38 65% 52%))' }}
              />
            )}
          </button>
        ))}
      </div>

      {/* ─── Search Fields ───────────────────── */}
      <form onSubmit={handleSearch} className="p-3 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.5fr_1.2fr_1fr_auto] gap-2.5 sm:gap-3 items-stretch">
          {/* Location */}
          <div className={cn(
            'flex items-center gap-2.5 sm:gap-3 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl border transition-all duration-200 min-h-[48px] min-w-0',
            'bg-neutral-50/80 border-neutral-200/80 focus-within:border-primary focus-within:bg-white focus-within:shadow-md'
          )}>
            <MapPin className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
            <input
              id="search-location"
              type="text"
              aria-label="Search location"
              placeholder="City, area or address..."
              className="bg-transparent outline-none text-neutral-800 placeholder:text-neutral-500 w-full text-base sm:text-sm min-w-0"
              value={location}
              onChange={e => setLocation(e.target.value)}
            />
          </div>

          {/* Property type select */}
          <div className={cn(
            'flex items-center gap-2 pl-4 pr-1 rounded-xl border transition-all duration-200 relative min-h-[48px] min-w-0',
            'bg-neutral-50/80 border-neutral-200/80 focus-within:border-primary focus-within:bg-white'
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
                <SelectItem value="commercial_property">Commercial Property</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Price select */}
          <div className={cn(
            'flex items-center gap-2 pl-4 pr-1 rounded-xl border transition-all duration-200 relative min-h-[48px] min-w-0',
            'bg-neutral-50/80 border-neutral-200/80 focus-within:border-primary focus-within:bg-white'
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
            className="sm:col-span-2 md:col-span-1 flex items-center justify-center gap-2 min-h-[48px] px-6 sm:px-8 py-3 rounded-lg font-semibold text-xs sm:text-sm tracking-[0.04em] uppercase bg-[#C5A355] text-[#080D16] hover:bg-[#d4b263] active:scale-[0.97] transition-all duration-200 w-full cursor-pointer"
          >
            <Search className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
            Search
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
                onClick={() => toggleFilter(filter.id)}
                className={cn(
                  'inline-flex items-center gap-1 sm:gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer',
                  active
                    ? 'text-primary border-primary/40 bg-primary/8'
                    : 'text-neutral-600 border-neutral-200 bg-neutral-50 hover:border-neutral-300 hover:text-neutral-900'
                )}
                style={{ border: '1px solid' }}
              >
                {active && <Check className="w-3 h-3" strokeWidth={3} />}
                {filter.label}
              </button>
            )
          })}
        </div>
      </form>
    </div>
  )
}
