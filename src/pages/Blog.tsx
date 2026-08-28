import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import {
  Sparkles,
  ArrowRight,
  Calendar,
  Tag,
  BookOpen,
  FileText,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const { data, isLoading, isError } = trpc.blog.list.useQuery()
  const blogPosts = data?.items ?? []

  const categories = ['All', ...new Set(blogPosts.map(p => p.category).filter(Boolean) as string[])]

  const filteredPosts = selectedCategory === 'All'
    ? blogPosts
    : blogPosts.filter((p) => p.category === selectedCategory)

  useEffect(() => {
    if (isLoading) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-blog').forEach((el) => {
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
        <title>Insights & Market Intelligence | Mcdavidson Technologies Limited</title>
        <meta
          name="description"
          content="Expert insights, market analysis, and practical guides for property buyers and investors in Nigeria."
        />
        <meta property="og:title" content="Blog | Mcdavidson Technologies" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ─── Hero Header ─────────────────────────── */}
      <section className="relative w-full min-h-[46vh] bg-obsidian flex items-center pt-[130px] px-4 sm:px-8 pb-[60px] overflow-hidden">
        {/* Ambient atmospheric glow orbs */}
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
            Insights & Market Intelligence
          </div>
          <h1 className="text-[clamp(36px,5.5vw,76px)] font-bold tracking-[-0.04em] leading-[1.04] text-white max-w-3xl">
            Expert Analysis for <span className="gold-text">Smarter Investments</span>
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-white/70 max-w-2xl mt-4">
            In-depth market reports, property investment guides, and construction industry intelligence curated by our senior advisory team.
          </p>
        </div>
      </section>

      {/* ─── Sticky Category Filter Pills ────────── */}
      <section className="sticky top-16 z-30 bg-[hsl(40,20%,98%)]/95 backdrop-blur-xl border-b border-border/60 px-4 sm:px-8 py-4">
        <div className="max-w-[1400px] mx-auto flex flex-wrap gap-2.5">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="shrink-0 w-[100px] h-9 rounded-full" />
            ))
          ) : (
            categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat!)}
                aria-label={`Filter by ${cat}`}
                aria-pressed={selectedCategory === cat}
                className={cn(
                  'px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-all duration-300',
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-[#C5A355] to-[#F0D080] text-obsidian shadow-gold-glow'
                    : 'bg-white border border-border/80 text-neutral-600 hover:border-gold/40 hover:text-obsidian'
                )}
              >
                {cat}
              </button>
            ))
          )}
        </div>
      </section>

      {/* ─── Blog Posts Grid ─────────────────────── */}
      <section className="bg-[hsl(40,20%,98%)] px-4 sm:px-8 py-16 sm:py-24 min-h-[60vh]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-[repeat(auto-fill,minmax(min(100%,360px),1fr))] gap-8">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="cms-card overflow-hidden">
                <Skeleton className="w-full h-[220px] rounded-t-2xl" />
                <div className="p-6 space-y-3">
                  <div className="flex gap-3">
                    <Skeleton className="w-20 h-5 rounded-full" />
                    <Skeleton className="w-24 h-5 rounded-full" />
                  </div>
                  <Skeleton className="w-[90%] h-5" />
                  <Skeleton className="w-full h-3.5" />
                  <Skeleton className="w-[70%] h-3.5" />
                </div>
              </div>
            ))
          ) : filteredPosts.length === 0 ? (
            <div className="col-span-full text-center py-24 px-5">
              <div className="w-16 h-16 rounded-2xl bg-neutral-100 border border-border/80 flex items-center justify-center mx-auto mb-5">
                <BookOpen className="w-8 h-8 text-neutral-400" />
              </div>
              <p className="text-xl font-bold text-neutral-900 mb-2">No Articles Found</p>
              <p className="text-sm text-neutral-500">
                {selectedCategory !== 'All'
                  ? `No articles in the "${selectedCategory}" category yet. Try selecting a different category.`
                  : 'Check back later for new content and market insights.'}
              </p>
              {selectedCategory !== 'All' && (
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform hover:scale-105 cursor-pointer"
                >
                  View All Articles
                </button>
              )}
            </div>
          ) : (
            filteredPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="reveal-blog group block no-underline"
              >
                <div className="cms-card overflow-hidden transition-all duration-300 hover:shadow-luxury hover:-translate-y-1">
                  {/* Cover Image with Zoom Effect */}
                  <div className="relative h-[220px] overflow-hidden">
                    <img
                      src={post.coverImage ?? '/images/properties/property-01.jpg'}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    {/* Read indicator on hover */}
                    <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md rounded-full px-3 py-1.5 flex items-center gap-1.5 text-obsidian text-xs font-bold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      Read Article <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3">
                      {post.category && (
                        <span className="badge-gold text-[10px] uppercase font-bold flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          {post.category}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-[11px] text-neutral-400 font-medium">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.publishedAt).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-neutral-900 leading-snug tracking-tight group-hover:text-gold transition-colors duration-300">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="text-sm text-neutral-500 leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>
    </>
  )
}
