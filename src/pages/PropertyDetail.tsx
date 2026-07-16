import { useState } from 'react'
import { useParams, Link } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { CONTACT } from '@/const'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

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

export default function PropertyDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { data: property, isLoading, isError } = trpc.property.getBySlug.useQuery({ slug: slug! }, { enabled: !!slug })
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
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    if (!formData.fullName || !formData.email || !formData.phone) {
      setSubmitError('Please fill in all required fields.')
      return
    }
    createEnquiry.mutate({
      fullName: formData.fullName, email: formData.email, phone: formData.phone,
      whatsapp: formData.whatsapp || undefined, message: formData.message || undefined,
      budgetRange: formData.budgetRange || undefined, preferredLocation: formData.preferredLocation || undefined,
    })
  }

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
            <Skeleton className="w-3/5 h-[14px] mb-7" />
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="w-full h-5" />
              ))}
            </div>
          </div>
          <div>
            <Skeleton className="w-full h-[400px]" />
          </div>
        </div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white flex-col gap-5 p-10">
        <p className="text-xl text-[#06152D]">Property not found.</p>
        <Link to="/projects" className="text-[13px] tracking-[0.14em] py-[14px] px-8 border border-[#06152D] text-[#06152D] no-underline uppercase">
          ← Back to Projects
        </Link>
      </div>
    )
  }

  const descriptionParagraphs = property.description.split(/\n\n+/).filter((p: string) => p.trim())
  const location = [property.fullAddress, property.city, property.state].filter(Boolean).join(', ')

  return (
    <div className="bg-white min-h-screen">
      <Helmet>
        <title>{property?.title ? `${property.title} | Mcdavidson Technologies` : 'Property Details | Mcdavidson Technologies'}</title>
        <meta name="description" content={property?.description?.slice(0, 160) ?? 'Property details from Mcdavidson Technologies.'} />
      </Helmet>
      {/* Hero Image */}
      <div className="relative w-full h-[clamp(400px,70vh,720px)] overflow-hidden bg-[#06152D]">
        <img src={property.mainImage} alt={`${property.title} - property gallery image`} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,22,40,0.3)_0%,rgba(10,22,40,0)_40%,rgba(10,22,40,0.6)_100%)]" />
        <Link to="/projects" className="absolute top-[clamp(100px,14vh,140px)] left-[clamp(24px,4vw,60px)] text-[12px] tracking-[0.16em] py-3 px-6 border border-white bg-[rgba(10,22,40,0.5)] text-white no-underline uppercase backdrop-blur-[6px]">
          ← Back
        </Link>
        <div className="absolute bottom-[clamp(32px,5vw,60px)] left-[clamp(24px,4vw,60px)] right-[clamp(24px,4vw,60px)] text-white">
          <p className="text-[12px] tracking-[0.2em] uppercase opacity-80 mb-3">
            {formatPropertyType(property.propertyType)} · {location}
          </p>
          <h1 className="text-[clamp(32px,5vw,64px)] font-normal tracking-[-0.03em] leading-[1.05] m-0 max-w-[900px]">
            {property.title}
          </h1>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-[1400px] mx-auto pt-20 px-[clamp(24px,4vw,60px)] pb-[120px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-[clamp(40px,5vw,80px)] items-start">
        {/* Left: description + features */}
        <div>
          <div className="flex gap-4 mb-9 items-center">
            <span className="text-xs text-[#e67e22] tracking-[0.1em] uppercase font-medium">{formatStatus(property.listingStatus)}</span>
          </div>

          {descriptionParagraphs.map((paragraph: string, i: number) => (
            <p key={i} className="text-base leading-[1.8] text-neutral-600 mb-5 max-w-[680px]">{paragraph}</p>
          ))}

          {/* Key Details */}
          <div className="mt-12 p-8 bg-neutral-100">
            <p className="text-[11px] tracking-[0.22em] text-[#06152D] uppercase mb-5 font-medium">Property Details</p>
            <div className="grid grid-cols-2 gap-4">
              <DetailRow label="Property Type" value={formatPropertyType(property.propertyType)} />
              <DetailRow label="Status" value={formatStatus(property.listingStatus)} />
              {(property.bedrooms ?? 0) > 0 && <DetailRow label="Bedrooms" value={`${property.bedrooms}`} />}
              {(property.bathrooms ?? 0) > 0 && <DetailRow label="Bathrooms" value={`${property.bathrooms}`} />}
              {formatSize(property) && <DetailRow label="Property Size" value={formatSize(property)} />}
              <DetailRow label="Location" value={location} />
            </div>
          </div>

          {/* Features */}
          {property.features && property.features.length > 0 && (
            <div className="mt-12 pt-8 border-t border-neutral-200">
              <p className="text-[11px] tracking-[0.22em] text-[#06152D] uppercase mb-7 font-medium">Features & Amenities</p>
              <ul className="list-none p-0 m-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-[14px_40px]">
                {property.features.map((f: string) => (
                  <li key={f} className="text-[15px] leading-[1.6] text-neutral-600 pl-5 relative">
                    <span className="absolute left-0 top-[10px] w-2 h-0.5 bg-[#e67e22]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right: enquiry panel */}
        <aside className="sticky top-[100px] border border-neutral-200 p-8 bg-white">
          <p className="text-[11px] tracking-[0.22em] uppercase text-neutral-500 mb-3">Price</p>
          <p className="text-[clamp(28px,3vw,40px)] font-semibold tracking-[-0.03em] leading-none text-[#06152D] mb-6">
            {formatPrice(property.price)}
          </p>

          {!formOpen ? (
            <>
              <button
                onClick={() => setFormOpen(true)}
                className="w-full text-[13px] font-medium tracking-[0.16em] text-white bg-[#e67e22] border-none py-4 px-6 cursor-pointer uppercase transition-colors duration-[250ms] font-['Helvetica_Neue',sans-serif] mb-3 hover:bg-[#d35400]"
              >
                Enquire Now
              </button>
              <a
                href={`https://wa.me/234${CONTACT.whatsapp[0].replace(/^0/, '')}?text=I'm interested in ${property.title} (${property.slug})`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center text-[13px] font-medium tracking-[0.16em] text-[#06152D] bg-white border border-[#06152D] py-4 px-6 cursor-pointer uppercase no-underline font-['Helvetica_Neue',sans-serif] transition-all duration-[250ms] hover:bg-[#06152D] hover:text-white"
              >
                WhatsApp Us
              </a>
            </>
          ) : submitted ? (
            <div className="border border-[rgba(26,107,58,0.3)] p-6 text-sm leading-[1.6] text-[#1a6b3a] bg-[#e8f5e9]">
              Thank you! Our team will contact you within 24 hours.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {submitError && <div className="border border-[rgba(255,100,100,0.5)] py-3 px-4 text-[13px] text-[rgba(255,100,100,0.9)]">{submitError}</div>}
              <Field label="Full Name *" type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
              <Field label="Email *" type="email" name="email" value={formData.email} onChange={handleChange} />
              <Field label="Phone *" type="tel" name="phone" value={formData.phone} onChange={handleChange} />
              <Field label="WhatsApp" type="tel" name="whatsapp" value={formData.whatsapp} onChange={handleChange} />
              <Field label="Budget Range" type="text" name="budgetRange" placeholder="e.g. 50M - 100M" value={formData.budgetRange} onChange={handleChange} />
              <TextareaField label="Message" name="message" placeholder="Tell us more about what you're looking for..." value={formData.message} onChange={handleChange} />
              <button type="submit" disabled={createEnquiry.isPending} className={cn(
                "mt-1 py-4 px-6 text-[13px] font-medium tracking-[0.16em] text-white bg-[#e67e22] border-none uppercase",
                createEnquiry.isPending ? "cursor-wait opacity-60" : "cursor-pointer"
              )}>
                {createEnquiry.isPending ? 'Submitting...' : 'Submit Enquiry'}
              </button>
              <button type="button" onClick={() => setFormOpen(false)} className="text-[12px] text-neutral-500 bg-transparent border-none cursor-pointer uppercase p-2">Cancel</button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-neutral-200">
            <p className="text-[11px] tracking-[0.14em] text-neutral-500 uppercase mb-3">Contact Directly</p>
            {CONTACT.phones.map((phone) => (
              <a key={phone} href={`tel:+234${phone}`} className="block text-sm text-[#06152D] no-underline mb-1.5">+234 {phone}</a>
            ))}
            <a href={`mailto:${CONTACT.email}`} className="block text-sm text-[#06152D] no-underline mt-2">{CONTACT.email}</a>
          </div>
        </aside>
      </div>
    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-neutral-500 mb-1">{label}</p>
      <p className="text-[15px] font-medium text-[#06152D]">{value}</p>
    </div>
  )
}

function Field({ label, type, name, placeholder, value, onChange }: { label: string; type: string; name: string; placeholder?: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  const id = `prop-field-${name}`
  return (
    <label htmlFor={id} className="block">
      <span className="text-[11px] tracking-[0.16em] text-neutral-500 uppercase mb-1 block">{label}</span>
      <input id={id} type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} aria-label={label.replace(' *', '')} className="w-full py-3 text-[14px] bg-transparent text-[#06152D] border-b border-neutral-200 outline-none font-[inherit]" />
    </label>
  )
}

function TextareaField({ label, name, placeholder, value, onChange }: { label: string; name: string; placeholder?: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void }) {
  const id = `prop-field-${name}`
  return (
    <label htmlFor={id} className="block">
      <span className="text-[11px] tracking-[0.16em] text-neutral-500 uppercase mb-1 block">{label}</span>
      <textarea id={id} name={name} placeholder={placeholder} rows={3} value={value} onChange={onChange} aria-label={label} className="w-full py-3 text-[14px] bg-transparent text-[#06152D] border-b border-neutral-200 outline-none font-[inherit] resize-y" />
    </label>
  )
}
