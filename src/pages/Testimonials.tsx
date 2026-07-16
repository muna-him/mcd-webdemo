import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'

gsap.registerPlugin(ScrollTrigger)

export default function Testimonials() {
  const { data: testimonials, isLoading, isError } = trpc.testimonial.list.useQuery()

  useEffect(() => {
    if (isLoading) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-testimonial').forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
      })
    })
    return () => ctx.revert()
  }, [isLoading])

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
        <title>Testimonials | Mcdavidson Technologies</title>
        <meta name="description" content="Hear from our satisfied clients about their experience working with Mcdavidson Technologies." />
        <meta property="og:title" content="Testimonials | Mcdavidson Technologies" />
        <meta property="og:type" content="website" />
      </Helmet>
      <section className="relative w-full min-h-[40vh] bg-[#06152D] flex items-center pt-[120px] px-[clamp(20px,4vw,60px)] pb-[60px]">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">Client Stories</p>
          <h1 className="text-[clamp(36px,5vw,72px)] font-normal tracking-[-0.03em] leading-[1.05] text-white">
            Testimonials
          </h1>
          <p className="text-base leading-7 text-white/75 max-w-[600px] mt-4">
            Hear from our satisfied clients about their experience working with Mcdavidson Technologies.
          </p>
        </div>
      </section>

      <section className="bg-neutral-100 px-[clamp(20px,4vw,60px)] py-20">
        <div className="max-w-[1400px] mx-auto grid grid-cols-[repeat(auto-fill,minmax(min(100%,400px),1fr))] gap-6">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white p-8 border-t-[3px] border-t-[#e67e22]">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Skeleton key={j} className="w-[18px] h-[18px]" />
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
            <div className="col-span-full text-center py-20 px-5">
              <p className="text-xl text-[#06152D] mb-3">No testimonials yet</p>
              <p className="text-sm text-neutral-500">Check back later for client stories.</p>
            </div>
          ) : (
            testimonials.map((t) => (
              <div
                key={t.id}
                className="reveal-testimonial bg-white p-8 border-t-[3px] border-t-[#e67e22]"
              >
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating ?? 5 }).map((_, j) => (
                    <span key={j} className="text-[#e67e22] text-lg">★</span>
                  ))}
                </div>
                <p className="text-[15px] leading-7 text-neutral-600 mb-6 italic">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#06152D] flex items-center justify-center text-[#e67e22] text-lg font-semibold">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-base font-medium text-[#06152D]">{t.name}</p>
                    <p className="text-[13px] text-neutral-500">{[t.role, t.company].filter(Boolean).join(' · ')}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="bg-white px-[clamp(20px,4vw,60px)] py-20">
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="text-[clamp(24px,3vw,36px)] font-normal tracking-[-0.02em] text-[#06152D] mb-4">
            Share Your Experience
          </h2>
          <p className="text-base text-neutral-500 leading-7 mb-8">
            Have you worked with Mcdavidson Technologies? We'd love to hear about your experience.
          </p>
          <Link to="/contact" className="text-[13px] font-medium tracking-[0.14em] text-white bg-[#e67e22] py-4 px-9 uppercase no-underline inline-block">
            Submit Your Testimonial
          </Link>
        </div>
      </section>
    </>
  )
}
