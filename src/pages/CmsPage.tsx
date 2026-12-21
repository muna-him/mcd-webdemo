import { Link, useParams } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import NotFound from '@/pages/NotFound'

export default function CmsPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data: page, isLoading, isError } = trpc.page.getBySlug.useQuery(
    { slug: slug! },
    { enabled: Boolean(slug) }
  )

  if (isLoading) {
    return (
      <div className="min-h-[75vh] bg-[#080D16] flex items-center justify-center px-4">
        <div className="space-y-4 w-full max-w-2xl">
          <Skeleton className="h-10 w-2/3 bg-white/10" />
          <Skeleton className="h-4 w-1/2 bg-white/10" />
          <Skeleton className="h-48 w-full rounded-xl bg-white/10" />
        </div>
      </div>
    )
  }

  if (isError || !page) {
    return <NotFound />
  }

  const paragraphs = (page.content ?? '')
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <div className="min-h-[100svh] bg-white">
      <Helmet>
        <title>{page.title} | Mcdavidson Technologies Limited</title>
        <meta
          name="description"
          content={page.excerpt?.slice(0, 160) || `${page.title} — Mcdavidson Technologies Limited.`}
        />
        {slug && <link rel="canonical" href={`https://mcdavidsontechnologies.com/${slug}`} />}
      </Helmet>

      <section className="relative w-full bg-[#080D16] pt-[calc(var(--header-h)+2.5rem)] pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-white mb-4">{page.title}</h1>
          {page.excerpt && (
            <p className="text-base leading-relaxed text-white/80 max-w-[65ch]">
              {page.excerpt}
            </p>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {page.coverImage && (
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 aspect-[16/9]">
              <img
                src={page.coverImage}
                alt={page.title}
                width={1200}
                height={675}
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-4">
            {paragraphs.map((paragraph, i) => (
              <p key={i} className="text-base sm:text-[17px] leading-[1.7] text-neutral-700 whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-8 mt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-neutral-600">Have questions about this page?</p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-lg text-xs font-semibold uppercase tracking-[0.04em] text-[#080D16] bg-[#C5A355] hover:bg-[#d4b263] active:scale-[0.97] no-underline transition-colors"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
