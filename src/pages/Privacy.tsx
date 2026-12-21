import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { BRAND, CONTACT } from '@/const'
import { trpc } from '@/providers/trpc'

export default function Privacy() {
  const { data: cmsPage } = trpc.page.getBySlug.useQuery({ slug: 'privacy' })
  const cmsParagraphs = (cmsPage?.content ?? '')
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <>
      <Helmet>
        <title>{cmsPage?.title || 'Privacy Policy'} | Mcdavidson Technologies Limited</title>
        <meta name="description" content={cmsPage?.excerpt || 'Privacy Policy for Mcdavidson Technologies Limited.'} />
        <link rel="canonical" href="https://mcdavidsontechnologies.com/privacy" />
      </Helmet>

      <section className="relative w-full bg-[#080D16] pt-[calc(var(--header-h)+2.5rem)] pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <p className="eyebrow-dark mb-3">Legal</p>
          <h1 className="text-white">
            {cmsPage?.title || 'Privacy Policy'}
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
            </>
          )}
        </div>
      </section>
    </>
  )
}
