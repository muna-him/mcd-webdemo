import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { BRAND, CONTACT } from '@/const'
import { trpc } from '@/providers/trpc'

export default function Terms() {
  const { data: cmsPage } = trpc.page.getBySlug.useQuery({ slug: 'terms' })
  const cmsParagraphs = (cmsPage?.content ?? '')
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <>
      <Helmet>
        <title>{cmsPage?.title || 'Terms of Service'} | Mcdavidson Technologies Limited</title>
        <meta name="description" content={cmsPage?.excerpt || 'Terms of Service for Mcdavidson Technologies Limited.'} />
        <link rel="canonical" href="https://mcdavidsontechnologies.com/terms" />
      </Helmet>

      <section className="relative w-full bg-[#080D16] pt-[calc(var(--header-h)+2.5rem)] pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <p className="eyebrow-dark mb-3">Legal</p>
          <h1 className="text-white">
            {cmsPage?.title || 'Terms of Service'}
          </h1>
          <p className="text-sm sm:text-base text-white/75 mt-3">
            Effective Date: {new Date().getFullYear()} &middot; {BRAND.fullName}
          </p>
        </div>
      </section>

      <section className="bg-[hsl(40,20%,98%)] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto cms-card p-6 sm:p-10 space-y-6 text-neutral-700 text-base leading-relaxed">
          {cmsParagraphs.length > 0 ? (
            cmsParagraphs.map((paragraph, i) => (
              <p key={i} className="whitespace-pre-line">{paragraph}</p>
            ))
          ) : (
            <>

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
            </>
          )}
        </div>
      </section>
    </>
  )
}
