import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { CONTACT } from '@/const'
import { trpc } from '@/providers/trpc'
import { cn } from '@/lib/utils'
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Send,
} from 'lucide-react'

export default function Contact() {
  const [searchParams] = useSearchParams()
  const subjectParam = searchParams.get('subject') || ''
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    message: subjectParam ? `Regarding: ${subjectParam}\n\n` : '',
    budgetRange: '',
    preferredLocation: '',
  })

  const [prevSubject, setPrevSubject] = useState(subjectParam)
  if (subjectParam !== prevSubject) {
    setPrevSubject(subjectParam)
    if (subjectParam && !formData.message.startsWith(`Regarding: ${subjectParam}`)) {
      setFormData((prev) => ({
        ...prev,
        message: `Regarding: ${subjectParam}\n\n${prev.message}`,
      }))
    }
  }

  const createEnquiry = trpc.enquiry.create.useMutation({
    onSuccess: () => {
      setSubmitted(true)
      setSubmitError(null)
    },
    onError: (err) => {
      setSubmitError(err.message || 'Something went wrong. Please try again.')
    },
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    if (!formData.fullName || !formData.email || !formData.phone) {
      setSubmitError('Please fill in all required fields (Full Name, Email, and Phone Number).')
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
    })
  }

  return (
    <>
      <Helmet>
        <title>Contact & Concierge | Mcdavidson Technologies Limited</title>
        <meta
          name="description"
          content="Connect with Mcdavidson Technologies Limited. Schedule property tours, verify land titles, and request construction quotes in Enugu, Abuja, and Lagos."
        />
        <link rel="canonical" href="https://mcdavidsontechnologies.com/contact" />
        <meta property="og:title" content="Contact Us | Mcdavidson Technologies Limited" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ─── Hero Header ─────────────────────────── */}
      <section className="relative w-full bg-[#080D16] flex items-center pt-[calc(var(--header-h)+2.5rem)] px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto w-full">
          <p className="eyebrow-dark mb-3">Client Concierge &amp; Inquiries</p>
          <h1 className="text-white max-w-3xl mb-4">
            Discuss Your Next <span className="text-[#C5A355]">Property or Project</span>
          </h1>
          <p className="text-base leading-relaxed text-white/80 max-w-[65ch]">
            Book a site inspection, verify land titles, or request a construction quote with our team in Enugu, Abuja, Lagos, and Delta.
          </p>
        </div>
      </section>

      {/* ─── Contact Cards & Form Container ───────── */}
      <section className="bg-[hsl(40,20%,98%)] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 min-h-[60vh]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Communication Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl bg-obsidian p-8 sm:p-10 text-white relative border border-white/10 space-y-8">

              <div>
                <span className="badge-gold text-[10px] uppercase font-bold">
                  Direct Line & WhatsApp
                </span>
                <h2 className="text-2xl font-bold text-white tracking-tight mt-2">
                  Head Office & Advisory
                </h2>
                <p className="text-xs text-white/60 mt-1">
                  Prompt support for local buyers & international diaspora investors.
                </p>
              </div>

              <div className="space-y-6">
                {/* Phone Numbers */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#C5A355]/15 border border-[#C5A355]/30 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#C5A355]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#C5A355] font-bold">Direct Call</p>
                    <div className="space-y-1 mt-1">
                      {CONTACT.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:+234${phone}`}
                          className="block text-sm sm:text-base font-semibold text-white hover:text-[#C5A355] transition-colors no-underline"
                        >
                          +234 {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#C5A355]/15 border border-[#C5A355]/30 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#C5A355]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#C5A355] font-bold">Corporate Email</p>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="block text-sm sm:text-base font-semibold text-white hover:text-[#C5A355] transition-colors no-underline mt-1"
                    >
                      {CONTACT.email}
                    </a>
                  </div>
                </div>

                {/* Physical Office Address */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#C5A355]/15 border border-[#C5A355]/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#C5A355]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#C5A355] font-bold">Office Address</p>
                    <p className="text-sm font-medium text-white/80 leading-relaxed mt-1">
                      {CONTACT.address}
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#C5A355]/15 border border-[#C5A355]/30 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#C5A355]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#C5A355] font-bold">Office Hours</p>
                    <p className="text-sm font-medium text-white/80 mt-1">
                      Mon – Sat: 8:00 AM – 6:00 PM (WAT)
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Trust Badges */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60 font-medium">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Verified C of O
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-gold" /> Fast Response
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form */}
          <div className="lg:col-span-7 cms-card p-7 sm:p-10 border border-border shadow-luxury space-y-6">
            <div>
              <span className="badge-gold text-[10px] uppercase font-bold">
                Online Inquiry Form
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight mt-2">
                Send a Confidential Inquiry
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                Provide your requirements below and our senior advisor will contact you within 24 hours.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 sm:p-8 space-y-3 text-emerald-900 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold">Thank You! Your Inquiry Has Been Submitted.</h3>
                <p className="text-xs sm:text-sm text-emerald-700 leading-relaxed">
                  A representative from Mcdavidson Technologies has received your message and will reach out via phone or email shortly. For instant inquiries, you can also message us directly on WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({
                      fullName: '',
                      email: '',
                      phone: '',
                      whatsapp: '',
                      message: '',
                      budgetRange: '',
                      preferredLocation: '',
                    })
                  }}
                  className="mt-2 text-xs font-bold uppercase tracking-wider text-emerald-800 underline hover:no-underline cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                {submitError && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-fullName" className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      type="text"
                      name="fullName"
                      placeholder="e.g. Chief Emeka Okafor"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 text-base sm:text-sm bg-neutral-100/80 border border-neutral-200/80 rounded-xl outline-none focus:border-gold focus:bg-white transition-all text-neutral-900"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                      Email Address <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="name@domain.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 text-base sm:text-sm bg-neutral-100/80 border border-neutral-200/80 rounded-xl outline-none focus:border-gold focus:bg-white transition-all text-neutral-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                      Phone Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      placeholder="+234 803 000 0000"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 text-base sm:text-sm bg-neutral-100/80 border border-neutral-200/80 rounded-xl outline-none focus:border-gold focus:bg-white transition-all text-neutral-900"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-whatsapp" className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                      WhatsApp Number (Optional)
                    </label>
                    <input
                      id="contact-whatsapp"
                      type="tel"
                      name="whatsapp"
                      placeholder="+234 803 000 0000"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      className="w-full px-4 py-3 text-base sm:text-sm bg-neutral-100/80 border border-neutral-200/80 rounded-xl outline-none focus:border-gold focus:bg-white transition-all text-neutral-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-budget" className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                      Investment Budget (Optional)
                    </label>
                    <input
                      id="contact-budget"
                      type="text"
                      name="budgetRange"
                      placeholder="e.g. ₦50M – ₦150M"
                      value={formData.budgetRange}
                      onChange={handleChange}
                      className="w-full px-4 py-3 text-base sm:text-sm bg-neutral-100/80 border border-neutral-200/80 rounded-xl outline-none focus:border-gold focus:bg-white transition-all text-neutral-900"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-location" className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                      Preferred Location (Optional)
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      name="preferredLocation"
                      placeholder="e.g. Independence Layout, GRA"
                      value={formData.preferredLocation}
                      onChange={handleChange}
                      className="w-full px-4 py-3 text-base sm:text-sm bg-neutral-100/80 border border-neutral-200/80 rounded-xl outline-none focus:border-gold focus:bg-white transition-all text-neutral-900"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                    Your Requirements &amp; Questions
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about the property type, land size, construction specifications, or specific viewing dates..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-base sm:text-sm bg-neutral-100/80 border border-neutral-200/80 rounded-xl outline-none focus:border-gold focus:bg-white transition-all text-neutral-900 resize-y"
                  />
                </div>

                {subjectParam && (
                  <div className="rounded-lg bg-[#C5A355]/10 border border-[#C5A355]/30 px-4 py-2.5 text-xs font-semibold text-[#8A691E]">
                    {subjectParam}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={createEnquiry.isPending}
                  className={cn(
                    'inline-flex items-center justify-center gap-2 min-h-[44px] px-8 py-3 rounded-lg text-xs font-semibold uppercase tracking-[0.04em] text-[#080D16] bg-[#C5A355] hover:bg-[#d4b263] active:scale-[0.97] transition-colors w-full sm:w-auto',
                    createEnquiry.isPending ? 'opacity-70 cursor-wait' : 'cursor-pointer'
                  )}
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{createEnquiry.isPending ? 'Sending Inquiry...' : 'Submit Inquiry'}</span>
                </button>
                <p className="text-xs text-neutral-600">
                  By submitting, you agree to our{' '}
                  <Link to="/privacy" className="text-[#8A691E] underline hover:text-[#080D16]">Privacy Policy</Link>
                  {' '}and{' '}
                  <Link to="/terms" className="text-[#8A691E] underline hover:text-[#080D16]">Terms of Service</Link>.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
