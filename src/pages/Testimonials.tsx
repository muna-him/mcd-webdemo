import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { QueryErrorState } from '@/components/QueryErrorState'
import {
  Star,
  Quote,
  MessageSquare,
  Send,
} from 'lucide-react'

export default function Testimonials() {
  const { data: testimonials, isLoading, isError, refetch, isFetching } = trpc.testimonial.list.useQuery()



  if (isError) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[hsl(40,20%,98%)] p-6 pt-32">
        <QueryErrorState
          title="Unable to load testimonials"
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Client Testimonials &amp; Success Stories | Mcdavidson Technologies Limited</title>
        <meta
          name="description"
          content="Hear from our satisfied clients about their experience working with Mcdavidson Technologies Limited."
        />
        <link rel="canonical" href="https://mcdavidsontechnologies.com/testimonials" />
        <meta property="og:title" content="Testimonials | Mcdavidson Technologies Limited" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ─── Hero Header ─────────────────────────── */}
      <section className="relative w-full bg-[#080D16] flex items-center pt-[calc(var(--header-h)+2.5rem)] px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto w-full">
          <p className="eyebrow-dark mb-3">Client Feedback</p>
          <h1 className="text-white max-w-3xl mb-4">
            What Our Clients <span className="text-[#C5A355]">Say About Us</span>
          </h1>
          <p className="text-base leading-relaxed text-white/80 max-w-[65ch]">
            Feedback from property buyers, homeowners, and corporate clients who worked with Mcdavidson Technologies Limited.
          </p>
        </div>
      </section>

      {/* ─── Testimonials Grid ───────────────────── */}
      <section className="bg-[hsl(40,20%,98%)] px-4 sm:px-8 py-16 sm:py-24 min-h-[60vh]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-[repeat(auto-fill,minmax(min(100%,400px),1fr))] gap-6">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="cms-card p-8">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Skeleton key={j} className="w-5 h-5 rounded" />
                  ))}
                </div>
                <Skeleton className="w-full h-[60px] mb-6" />
                <div className="flex items-center gap-4">
                  <Skeleton className="w-12 h-12 rounded-full" />
                  <div>
                    <Skeleton className="w-[120px] h-4 mb-1" />
                    <Skeleton className="w-[160px] h-[13px]" />
                  </div>
                </div>
              </div>
            ))
          ) : !testimonials || testimonials.length === 0 ? (
            <div className="col-span-full text-center py-24 px-5">
              <div className="w-16 h-16 rounded-2xl bg-neutral-100 border border-border/80 flex items-center justify-center mx-auto mb-5">
                <MessageSquare className="w-8 h-8 text-neutral-400" />
              </div>
              <p className="text-xl font-bold text-neutral-900 mb-2">No Testimonials Yet</p>
              <p className="text-sm text-neutral-500">Check back later for client stories and reviews.</p>
            </div>
          ) : (
            testimonials.map((t) => (
              <div
                key={t.id}
                className="reveal-testimonial cms-card p-7 sm:p-8 transition-all duration-300 hover:shadow-luxury hover:-translate-y-1 relative overflow-hidden group flex flex-col h-full"
              >
                {/* Decorative quote mark */}
                <div className="absolute -top-2 -right-2 opacity-[0.06] group-hover:opacity-[0.1] transition-opacity duration-500">
                  <Quote className="w-24 h-24 text-gold" />
                </div>

                {/* Star rating */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating ?? 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className="w-[18px] h-[18px] text-gold fill-gold"
                    />
                  ))}
                  {Array.from({ length: 5 - (t.rating ?? 5) }).map((_, j) => (
                    <Star
                      key={`empty-${j}`}
                      className="w-[18px] h-[18px] text-neutral-200"
                    />
                  ))}
                </div>

                {/* Testimonial content */}
                <p className="text-sm leading-7 text-neutral-600 mb-6 italic relative z-10 flex-1">
                  &ldquo;{t.content}&rdquo;
                </p>

                {/* Author info */}
                <div className="flex items-center gap-4 pt-4 border-t border-border/60 mt-auto">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold shrink-0 shadow-gold-glow"
                    style={{ background: 'linear-gradient(135deg, hsl(220 47% 10%) 0%, hsl(220 47% 16%) 100%)' }}
                  >
                    <span className="gold-text">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-neutral-900">{t.name}</p>
                    <p className="text-xs text-neutral-500 font-medium">
                      {[t.role, t.company].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* ─── Bottom CTA ──────────────────────────── */}
      <section className="bg-[#080D16] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <p className="eyebrow-dark">Your Story Matters</p>
          <h2 className="text-white">
            Share Your Experience With Us
          </h2>
          <p className="text-base leading-relaxed text-white/80 max-w-[60ch] mx-auto">
            Have you worked with Mcdavidson Technologies Limited? We would be glad to hear your feedback.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-8 py-3 rounded-lg text-xs font-semibold uppercase tracking-[0.04em] text-[#080D16] bg-[#C5A355] hover:bg-[#d4b263] active:scale-[0.97] transition-all no-underline"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Submit Your Testimonial</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
