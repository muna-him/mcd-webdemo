import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { BRAND, CONTACT } from '@/const'

export default function Privacy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Mcdavidson Technologies Limited</title>
        <meta name="description" content="Privacy Policy for Mcdavidson Technologies Limited." />
        <link rel="canonical" href="https://mcdavidsontechnologies.com/privacy" />
      </Helmet>

      <section className="relative w-full bg-obsidian pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-gold/40 text-gold bg-gold/10 mb-4">
            Draft — To be reviewed by the company
          </span>
          <h1 className="text-[clamp(32px,4.5vw,56px)] font-bold tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-white/75 mt-3">
            Effective Date: {new Date().getFullYear()} &middot; {BRAND.fullName}
          </p>
        </div>
      </section>

      <section className="bg-[hsl(40,20%,98%)] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto cms-card p-6 sm:p-10 space-y-6 text-neutral-700 text-base leading-relaxed">
          <p className="text-sm font-semibold text-[#8A691E] bg-gold/10 border border-gold/30 rounded-xl px-4 py-3">
            Notice: This is a standard template draft and is pending formal legal review and approval by {BRAND.fullName}.
          </p>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-neutral-900">1. Information We Collect</h2>
            <p>
              When you submit a property enquiry, request a construction quote, or contact {BRAND.fullName}, we collect only the contact details and project preferences you voluntarily provide (such as your name, email address, phone/WhatsApp number, preferred location, and budget range).
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-neutral-900">2. How We Use Information</h2>
            <p>
              We use your information strictly to respond to your enquiries, arrange property viewings or project consultations, verify documentation requests, and improve our website services. We do not sell your personal data to third parties.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-neutral-900">3. Data Security &amp; Retention</h2>
            <p>
              We take reasonable technical and organizational measures to protect your submitted information and retain it only as long as necessary to fulfill your request or meet applicable Nigerian statutory obligations.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-neutral-900">4. Contact Us</h2>
            <p>
              To request access, correction, or deletion of your contact information, email{' '}
              <a href={`mailto:${CONTACT.email}`} className="text-primary underline hover:no-underline">
                {CONTACT.email}
              </a>{' '}
              or visit our <Link to="/contact" className="text-primary underline hover:no-underline">Contact page</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
