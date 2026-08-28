import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Search, MapPin, Home, Tag, ChevronDown, Check } from 'lucide-react'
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
    params.append('type', TYPE_BY_TAB[activeTab])
    if (activeTab === 'rent') params.append('status', 'for_rent')
    if (activeFilters.length) params.append('filters', activeFilters.join(','))
    navigate(`/projects?${params.toString()}`)
  }

  return (
    <div
      className="w-full max-w-4xl mx-auto"
      style={{
        background: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        borderRadius: '20px',
        boxShadow: '0 32px 80px rgba(6,21,45,0.20), 0 4px 16px rgba(6,21,45,0.08)',
        border: '1px solid rgba(255,255,255,0.8)',
        overflow: 'hidden',
      }}
    >
      {/* ─── Tab Bar ─────────────────────────── */}
      <div className="flex items-center border-b border-neutral-100 px-2 pt-2 overflow-x-auto scrollbar-none">
        {TABS.map(tab => (
          <button
            key={tab.id}
            id={`search-tab-${tab.id}`}
            onClick={() => { setActiveTab(tab.id); setPrice(''); }}
            className={cn(
              'relative px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors rounded-t-lg shrink-0',
              activeTab === tab.id
                ? 'text-primary'
                : 'text-neutral-400 hover:text-neutral-600'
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
            'flex items-center gap-2.5 sm:gap-3 px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl border transition-all duration-200',
            'bg-neutral-50/80 border-neutral-200/80 focus-within:border-primary focus-within:bg-white focus-within:shadow-md'
          )}>
            <MapPin className="w-4 h-4 text-neutral-400 shrink-0" />
            <input
              id="search-location"
              type="text"
              placeholder="City, area or address..."
              className="bg-transparent outline-none text-neutral-800 placeholder:text-neutral-400 w-full text-xs sm:text-sm"
              value={location}
              onChange={e => setLocation(e.target.value)}
            />
          </div>

          {/* Property type icon */}
          <div className={cn(
            'flex items-center gap-2.5 sm:gap-3 px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl border transition-all duration-200',
            'bg-neutral-50/80 border-neutral-200/80'
          )}>
            <Home className="w-4 h-4 text-neutral-400 shrink-0" />
            <span className="text-xs sm:text-sm text-neutral-500 truncate">
              {activeTab === 'buy' ? 'Residential / Commercial' : activeTab === 'rent' ? 'Rental Property' : 'Land / Plot'}
            </span>
          </div>

          {/* Price select */}
          <div className={cn(
            'flex items-center gap-2 px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl border transition-all duration-200 relative',
            'bg-neutral-50/80 border-neutral-200/80 focus-within:border-primary focus-within:bg-white'
          )}>
            <Tag className="w-4 h-4 text-neutral-400 shrink-0" />
            <select
              id="search-price"
              className="bg-transparent border-none outline-none text-xs sm:text-sm text-neutral-700 w-full appearance-none cursor-pointer pr-5"
              value={price}
              onChange={e => setPrice(e.target.value)}
            >
              {PRICE_OPTIONS[activeTab].map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-neutral-400 absolute right-4 pointer-events-none" />
          </div>

          {/* Search CTA */}
          <button
            id="search-submit-btn"
            type="submit"
            className="sm:col-span-2 md:col-span-1 flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm tracking-widest uppercase text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] w-full"
            style={{
              background: 'linear-gradient(135deg, hsl(221 83% 53%), hsl(221 83% 45%))',
              boxShadow: '0 4px 20px hsl(221 83% 53% / 0.4)',
            }}
          >
            <Search className="w-4 h-4" strokeWidth={2.5} />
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
                  'inline-flex items-center gap-1 sm:gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer',
                  active
                    ? 'text-primary border-primary/40 bg-primary/8'
                    : 'text-neutral-500 border-neutral-200 bg-neutral-50 hover:border-neutral-300 hover:text-neutral-700'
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
