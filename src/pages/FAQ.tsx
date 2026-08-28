import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import {
  Sparkles,
  ChevronDown,
  HelpCircle,
  MessageCircle,
  PhoneCall,
  FileText,
} from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<string | null>(null)
  const { data: faqItems, isLoading, isError } = trpc.faq.list.useQuery()

  const faqs = useMemo(() => {
    if (!faqItems) return []
    const grouped = new Map<string, { q: string; a: string }[]>()
    for (const item of faqItems) {
      const cat = item.category ?? 'General'
      if (!grouped.has(cat)) grouped.set(cat, [])
      grouped.get(cat)!.push({ q: item.question, a: item.answer })
    }
    return Array.from(grouped.entries()).map(([category, questions]) => ({ category, questions }))
  }, [faqItems])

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
        <title>Help Center & FAQ | Mcdavidson Technologies Limited</title>
        <meta
          name="description"
          content="Frequently asked questions about Mcdavidson Technologies services, property buying, construction, and support."
        />
        <meta property="og:title" content="FAQ | Mcdavidson Technologies" />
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
            Help Center & Knowledge Base
          </div>
          <h1 className="text-[clamp(36px,5.5vw,76px)] font-bold tracking-[-0.04em] leading-[1.04] text-white max-w-3xl">
            Frequently Asked <span className="gold-text">Questions</span>
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-white/70 max-w-2xl mt-4">
            Find quick answers to common questions about property purchases, construction timelines, payment plans, and more.
          </p>
        </div>
      </section>

      {/* ─── FAQ Accordion ───────────────────────── */}
      <section className="bg-[hsl(40,20%,98%)] px-4 sm:px-8 py-16 sm:py-24 min-h-[60vh]">
        <div className="max-w-[900px] mx-auto">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="mb-12">
                <Skeleton className="w-[160px] h-6 rounded-full mb-6" />
                <div className="flex flex-col gap-3">
                  {Array.from({ length: 3 }).map((_, j) => (
                    <Skeleton key={j} className="w-full h-[68px] rounded-2xl" />
                  ))}
                </div>
              </div>
            ))
          ) : faqs.length === 0 ? (
            <div className="text-center py-24 px-5">
              <div className="w-16 h-16 rounded-2xl bg-neutral-100 border border-border/80 flex items-center justify-center mx-auto mb-5">
                <HelpCircle className="w-8 h-8 text-neutral-400" />
              </div>
              <p className="text-xl font-bold text-neutral-900 mb-2">No FAQs Available</p>
              <p className="text-sm text-neutral-500">Check back later for answers to common questions.</p>
            </div>
          ) : (
            faqs.map((category) => (
              <div key={category.category} className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'linear-gradient(135deg, #C5A355 0%, #F0D080 100%)' }}
                  >
                    <HelpCircle className="w-5 h-5 text-obsidian" />
                  </div>
                  <h2 className="text-lg font-bold text-neutral-900 tracking-tight">
                    {category.category}
                  </h2>
                </div>
                <div className="flex flex-col gap-3">
                  {category.questions.map((item, idx) => {
                    const key = `${category.category}-${idx}`
                    const isOpen = openIndex === key
                    return (
                      <div
                        key={key}
                        className={cn(
                          'cms-card overflow-hidden transition-all duration-300',
                          isOpen ? 'shadow-luxury' : 'hover:shadow-md'
                        )}
                      >
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : key)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${key}`}
                          className={cn(
                            'w-full py-5 px-6 text-left border-none cursor-pointer flex justify-between items-center transition-colors duration-200 bg-white',
                          )}
                        >
                          <span className="text-sm sm:text-base font-semibold text-neutral-900 pr-4">{item.q}</span>
                          <span
                            className={cn(
                              'w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300',
                              isOpen
                                ? 'bg-gradient-to-r from-[#C5A355] to-[#F0D080] rotate-180'
                                : 'bg-neutral-100 text-neutral-500'
                            )}
                          >
                            <ChevronDown className={cn('w-4 h-4', isOpen ? 'text-obsidian' : 'text-neutral-500')} />
                          </span>
                        </button>
                        <div
                          id={`faq-answer-${key}`}
                          role="region"
                          className={cn(
                            'overflow-hidden transition-all duration-300',
                            isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                          )}
                        >
                          <div className="px-6 pb-5 pt-1 border-t border-border/60">
                            <p className="text-sm leading-7 text-neutral-600">{item.a}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))
          )}

          {/* ─── Bottom CTA ────────────────────────── */}
          <div className="cms-card p-8 sm:p-10 text-center space-y-4 mt-10 bg-obsidian relative overflow-hidden rounded-3xl">
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(circle at 50% 120%, rgba(197,163,85,0.15) 0%, transparent 60%)' }}
            />
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border border-gold/30 text-gold bg-gold/8">
                <MessageCircle className="w-3 h-3 text-gold" />
                Need More Help?
              </div>
              <p className="text-lg sm:text-xl font-bold text-white">
                Still Have Questions?
              </p>
              <p className="text-sm text-white/60 max-w-md mx-auto">
                Our team is available to assist you with any inquiries about property, construction, or investment opportunities.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform hover:scale-105 no-underline"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
