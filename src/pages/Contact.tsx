import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { CONTACT } from '@/const'
import { trpc } from '@/providers/trpc'
import { cn } from '@/lib/utils'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', whatsapp: '', message: '', budgetRange: '', preferredLocation: '',
  })

  const createEnquiry = trpc.enquiry.create.useMutation({
    onSuccess: () => { setSubmitted(true); setSubmitError(null) },
    onError: (err) => { setSubmitError(err.message || 'Something went wrong.') },
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    if (!formData.fullName || !formData.email || !formData.phone) {
      setSubmitError('Please fill in all required fields (Full Name, Email, Phone).')
      return
    }
    createEnquiry.mutate({
      fullName: formData.fullName, email: formData.email, phone: formData.phone,
      whatsapp: formData.whatsapp || undefined, message: formData.message || undefined,
      budgetRange: formData.budgetRange || undefined, preferredLocation: formData.preferredLocation || undefined,
    })
  }

  return (
    <>
      <Helmet>
        <title>Contact Us | Mcdavidson Technologies</title>
        <meta name="description" content="Get in touch with Mcdavidson Technologies. Phone, email, WhatsApp, and office address in Enugu." />
        <meta property="og:title" content="Contact Us | Mcdavidson Technologies" />
        <meta property="og:type" content="website" />
      </Helmet>
      {/* Page Hero */}
      <section className="relative w-full min-h-[40vh] bg-[#06152D] flex items-center pt-[120px] px-[clamp(20px,4vw,60px)] pb-[60px]">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">Get In Touch</p>
          <h1 className="text-[clamp(36px,5vw,72px)] font-normal tracking-[-0.03em] leading-[1.05] text-white">
            Contact Us
          </h1>
          <p className="text-base leading-[1.7] text-white/75 max-w-[600px] mt-4">
            Ready to find your dream property or discuss a project? We're here to help. Reach out to our team today.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white p-0">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] min-h-[600px]">
          {/* Contact Info */}
          <div className="bg-[#06152D] p-[clamp(40px,5vw,80px)] text-white">
            <h2 className="text-[clamp(24px,3vw,36px)] font-normal tracking-[-0.02em] mb-10">
              Let's Talk
            </h2>

            <div className="flex flex-col gap-8">
              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#e67e22] uppercase mb-2.5">Phone</p>
                {CONTACT.phones.map((phone) => (
                  <a key={phone} href={`tel:+234${phone}`} className="block text-base text-white/85 no-underline mb-1.5">
                    +234 {phone}
                  </a>
                ))}
              </div>

              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#e67e22] uppercase mb-2.5">Email</p>
                <a href={`mailto:${CONTACT.email}`} className="text-base text-white/85 no-underline">
                  {CONTACT.email}
                </a>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#e67e22] uppercase mb-2.5">Office Address</p>
                <p className="text-base text-white/85 leading-[1.6]">
                  {CONTACT.address}
                </p>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#e67e22] uppercase mb-2.5">WhatsApp</p>
                {CONTACT.whatsapp.slice(0, 2).map((wa) => (
                  <a key={wa} href={`https://wa.me/234${wa.replace(/^0/, '')}`} target="_blank" rel="noopener noreferrer" className="block text-base text-white/85 no-underline mb-1.5">
                    +234 {wa}
                  </a>
                ))}
              </div>

              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#e67e22] uppercase mb-2.5">Social Media</p>
                <div className="flex gap-5">
                  <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white/70 hover:text-[#e67e22] transition-colors duration-250">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/70 hover:text-[#e67e22] transition-colors duration-250">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </a>
                  <a href="https://wa.me/2348037077366" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="text-white/70 hover:text-[#e67e22] transition-colors duration-250">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="p-[clamp(40px,5vw,80px)]">
            <h2 className="text-[clamp(24px,3vw,36px)] font-normal tracking-[-0.02em] text-[#06152D] mb-4">
              Send an Enquiry
            </h2>
            <p className="text-[15px] text-neutral-500 mb-9">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>

            {submitted ? (
              <div className="border border-[rgba(26,107,58,0.3)] p-8 text-[15px] leading-[1.6] text-[#1a6b3a] bg-[#e8f5e9]">
                <p className="font-medium mb-2">Thank you for your enquiry!</p>
                <p>Our team will contact you within 24 hours. You can also reach us directly via WhatsApp or phone for urgent matters.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {submitError && (
                  <div className="border border-[rgba(255,100,100,0.5)] py-3.5 px-[18px] text-[13px] text-[rgba(255,100,100,0.9)]">
                    {submitError}
                  </div>
                )}
                <div className="grid grid-cols-2 gap-5">
                  <Field label="Full Name *" type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
                  <Field label="Email *" type="email" name="email" value={formData.email} onChange={handleChange} />
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <Field label="Phone *" type="tel" name="phone" value={formData.phone} onChange={handleChange} />
                  <Field label="WhatsApp" type="tel" name="whatsapp" value={formData.whatsapp} onChange={handleChange} />
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <Field label="Budget Range" type="text" name="budgetRange" placeholder="e.g. 50M - 100M" value={formData.budgetRange} onChange={handleChange} />
                  <Field label="Preferred Location" type="text" name="preferredLocation" placeholder="e.g. Independence Layout" value={formData.preferredLocation} onChange={handleChange} />
                </div>
                <TextareaField label="Message" name="message" placeholder="Tell us about the property you're looking for..." value={formData.message} onChange={handleChange} />
                <button
                  type="submit"
                  disabled={createEnquiry.isPending}
                  aria-label="Send enquiry"
                  className={cn(
                    "mt-2 py-[18px] px-6 text-[13px] font-medium tracking-[0.16em] text-white bg-[#e67e22] border-none uppercase transition-all duration-[250ms]",
                    createEnquiry.isPending ? "cursor-wait opacity-60" : "cursor-pointer"
                  )}
                >
                  {createEnquiry.isPending ? 'Submitting...' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function Field({ label, type, name, placeholder, value, onChange }: { label: string; type: string; name: string; placeholder?: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  const id = `field-${name}`
  return (
    <label htmlFor={id} className="block">
      <span className="text-[11px] tracking-[0.16em] text-neutral-500 uppercase mb-1 block">{label}</span>
      <input id={id} type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} className="w-full py-3 text-[15px] bg-transparent text-[#06152D] border-b border-neutral-200 outline-none font-[inherit]" />
    </label>
  )
}

function TextareaField({ label, name, placeholder, value, onChange }: { label: string; name: string; placeholder?: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void }) {
  const id = `field-${name}`
  return (
    <label htmlFor={id} className="block">
      <span className="text-[11px] tracking-[0.16em] text-neutral-500 uppercase mb-1 block">{label}</span>
      <textarea id={id} name={name} placeholder={placeholder} rows={4} value={value} onChange={onChange} className="w-full py-3 text-[15px] bg-transparent text-[#06152D] border-b border-neutral-200 outline-none font-[inherit] resize-y" />
    </label>
  )
}
