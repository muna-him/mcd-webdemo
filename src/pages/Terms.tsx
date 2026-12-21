import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { BRAND, CONTACT } from '@/const'

export default function Terms() {
  return (
    <>
      <Helmet>
        <title>Terms of Service | Mcdavidson Technologies Limited</title>
        <meta name="description" content="Terms of Service for Mcdavidson Technologies Limited." />
        <link rel="canonical" href="https://mcdavidsontechnologies.com/terms" />
      </Helmet>

      <section className="relative w-full bg-obsidian pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-gold/40 text-gold bg-gold/10 mb-4">
            Draft — To be reviewed by the company
          </span>
          <h1 className="text-[clamp(32px,4.5vw,56px)] font-bold tracking-tight text-white">
            Terms of Service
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
            <h2 className="text-xl font-bold text-neutral-900">1. Website Use &amp; Property Information</h2>
            <p>
              All property listings, construction specifications, prices, and project descriptions on this website are provided for general informational purposes and are subject to formal contract documentation, physical inspection, and title verification.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-neutral-900">2. Intellectual Property</h2>
            <p>
              All logos, text, photography, and architectural visuals published on this website belong to {BRAND.fullName} or its respective licensors and may not be reproduced without written consent.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-neutral-900">3. Limitation of Liability</h2>
            <p>
              While we strive to keep listings and project updates accurate, {BRAND.fullName} makes no warranty regarding uninterrupted availability or real-time pricing changes prior to a signed agreement.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-neutral-900">4. Inquiries &amp; Governing Law</h2>
            <p>
              These terms are governed by the laws of the Federal Republic of Nigeria. For questions, contact{' '}
              <a href={`mailto:${CONTACT.email}`} className="text-primary underline hover:no-underline">
                {CONTACT.email}
              </a>{' '}
              or reach us via the <Link to="/contact" className="text-primary underline hover:no-underline">Contact page</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
