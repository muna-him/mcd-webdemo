import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Sparkles,
  Star,
  Quote,
  MessageSquare,
  Send,
  FileText,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Testimonials() {
  const { data: testimonials, isLoading, isError } = trpc.testimonial.list.useQuery()

  useEffect(() => {
    if (isLoading) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-testimonial').forEach((el) => {
        gsap.from(el, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      })
    })
    return () => ctx.revert()
  }, [isLoading])

  if (isError) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[hsl(40,20%,98%)]">
        <div className="text-center cms-card p-10 max-w-md mx-4 space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-500 flex items-center justify-center mx-auto">
            <FileText className="w-7 h-7" />
          </div>
          <p className="text-lg font-bold text-neutral-900">Unable to Load Content</p>
          <p className="text-sm text-neutral-500">Please check your connection and try again.</p>
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform hover:scale-105 cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Client Testimonials & Success Stories | Mcdavidson Technologies Limited</title>
        <meta
          name="description"
          content="Hear from our satisfied clients about their experience working with Mcdavidson Technologies."
        />
        <meta property="og:title" content="Testimonials | Mcdavidson Technologies" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ─── Hero Header ─────────────────────────── */}
      <section className="relative w-full min-h-[46vh] bg-obsidian flex items-center pt-[130px] px-4 sm:px-8 pb-[60px] overflow-hidden">
        <div
          aria-hidden
          className="absolute -top-32 -right-32 w-[550px] h-[550px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(197,163,85,0.18) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -left-32 w-[550px] h-[550px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)" }}
        />

        <div className="max-w-[1400px] mx-auto w-full relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-[0.2em] border border-gold/40 text-gold bg-gold/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            Client Success Stories
          </div>
          <h1 className="text-[clamp(36px,5.5vw,76px)] font-bold tracking-[-0.04em] leading-[1.04] text-white max-w-3xl">
            What Our Clients <span className="gold-text">Say About Us</span>
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-white/70 max-w-2xl mt-4">
            Real feedback from property investors, homeowners, and corporate clients who trusted Mcdavidson Technologies with their projects.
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
                className="reveal-testimonial cms-card p-7 sm:p-8 transition-all duration-300 hover:shadow-luxury hover:-translate-y-1 relative overflow-hidden group"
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
                <p className="text-sm leading-7 text-neutral-600 mb-6 italic relative z-10">
                  &ldquo;{t.content}&rdquo;
                </p>

                {/* Author info */}
                <div className="flex items-center gap-4 pt-4 border-t border-border/60">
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
      <section className="bg-obsidian py-16 sm:py-24 px-4 sm:px-8 relative overflow-hidden text-center">
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(circle at 50% 120%, rgba(197,163,85,0.15) 0%, transparent 60%)' }}
        />
        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-[0.2em] border border-gold/40 text-gold bg-gold/10">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            Your Story Matters
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Share Your Experience With Us
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-white/70">
            Have you worked with Mcdavidson Technologies? We'd love to hear about your experience and feature your success story.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform hover:scale-105 no-underline"
            >
              <Send className="w-4 h-4" />
              <span>Submit Your Testimonial</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
