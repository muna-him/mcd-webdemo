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
      <section className="relative w-full min-h-[40vh] bg-[#0a1628] flex items-center pt-[120px] px-[clamp(20px,4vw,60px)] pb-[60px]">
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
          <div className="bg-[#0a1628] p-[clamp(40px,5vw,80px)] text-white">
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
                  <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-sm text-white/70 no-underline">Facebook</a>
                  <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-sm text-white/70 no-underline">Instagram</a>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="p-[clamp(40px,5vw,80px)]">
            <h2 className="text-[clamp(24px,3vw,36px)] font-normal tracking-[-0.02em] text-[#0a1628] mb-4">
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
      <input id={id} type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} className="w-full py-3 text-[15px] bg-transparent text-[#0a1628] border-b border-neutral-200 outline-none font-[inherit]" />
    </label>
  )
}

function TextareaField({ label, name, placeholder, value, onChange }: { label: string; name: string; placeholder?: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void }) {
  const id = `field-${name}`
  return (
    <label htmlFor={id} className="block">
      <span className="text-[11px] tracking-[0.16em] text-neutral-500 uppercase mb-1 block">{label}</span>
      <textarea id={id} name={name} placeholder={placeholder} rows={4} value={value} onChange={onChange} className="w-full py-3 text-[15px] bg-transparent text-[#0a1628] border-b border-neutral-200 outline-none font-[inherit] resize-y" />
    </label>
  )
}
