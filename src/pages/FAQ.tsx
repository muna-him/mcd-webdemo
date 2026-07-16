import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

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
      <div className="min-h-[40vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-gray-900 mb-2">Unable to load content</p>
          <p className="text-gray-600 mb-4">Please check your connection and try again.</p>
          <button onClick={() => window.location.reload()} className="text-primary underline hover:no-underline">
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>FAQ | Mcdavidson Technologies</title>
        <meta name="description" content="Frequently asked questions about Mcdavidson Technologies services, property buying, construction, and support." />
        <meta property="og:title" content="FAQ | Mcdavidson Technologies" />
        <meta property="og:type" content="website" />
      </Helmet>
      <section className="relative w-full min-h-[40vh] bg-[#06152D] flex items-center pt-[120px] px-[clamp(20px,4vw,60px)] pb-[60px]">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">Help Center</p>
          <h1 className="text-[clamp(36px,5vw,72px)] font-normal tracking-[-0.03em] leading-[1.05] text-white">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      <section className="bg-white px-[clamp(20px,4vw,60px)] py-20">
        <div className="max-w-[900px] mx-auto">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="mb-12">
                <Skeleton className="w-[140px] h-[22px] mb-6" />
                <div className="flex flex-col gap-2">
                  {Array.from({ length: 3 }).map((_, j) => (
                    <Skeleton key={j} className="w-full h-[60px]" />
                  ))}
                </div>
              </div>
            ))
          ) : faqs.length === 0 ? (
            <div className="text-center py-20 px-5">
              <p className="text-xl text-[#06152D] mb-3">No FAQs available</p>
              <p className="text-sm text-neutral-500">Check back later for answers to common questions.</p>
            </div>
          ) : (
            faqs.map((category) => (
              <div key={category.category} className="mb-12">
                <h2 className="text-xl font-medium text-[#06152D] mb-6 pb-3 border-b-2 border-[#e67e22] inline-block">
                  {category.category}
                </h2>
                <div className="flex flex-col gap-2">
                  {category.questions.map((item, idx) => {
                    const key = `${category.category}-${idx}`
                    const isOpen = openIndex === key
                    return (
                      <div key={key} className="border border-neutral-200">
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : key)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${key}`}
                          className={cn(
                            'w-full py-5 px-6 text-left border-none cursor-pointer flex justify-between items-center font-[inherit] transition-colors duration-200',
                            isOpen ? 'bg-neutral-100' : 'bg-white'
                          )}
                        >
                          <span className="text-base font-medium text-[#06152D]">{item.q}</span>
                          <span className="text-xl text-[#e67e22] shrink-0 ml-4">{isOpen ? '−' : '+'}</span>
                        </button>
                        {isOpen && (
                          <div id={`faq-answer-${key}`} role="region" className="px-6 pb-5 bg-neutral-100">
                            <p className="text-[15px] leading-7 text-neutral-600">{item.a}</p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))
          )}

          <div className="text-center p-10 bg-neutral-100 mt-10">
            <p className="text-lg text-[#06152D] mb-3">Still have questions?</p>
            <p className="text-sm text-neutral-500 mb-6">Our team is happy to help you with any inquiries.</p>
            <Link to="/contact" className="text-[13px] font-medium tracking-[0.14em] text-white bg-[#e67e22] py-3.5 px-8 uppercase no-underline inline-block">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
