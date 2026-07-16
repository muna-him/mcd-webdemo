import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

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
        <title>Blog | Mcdavidson Technologies</title>
        <meta name="description" content="Expert insights, market analysis, and practical guides for property buyers and investors in Nigeria." />
        <meta property="og:title" content="Blog | Mcdavidson Technologies" />
        <meta property="og:type" content="website" />
      </Helmet>
      <section className="relative w-full min-h-[40vh] bg-[#06152D] flex items-center pt-[120px] px-[clamp(20px,4vw,60px)] pb-[60px]">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">Insights</p>
          <h1 className="text-[clamp(36px,5vw,72px)] font-normal tracking-[-0.03em] leading-[1.05] text-white">
            Our Blog
          </h1>
          <p className="text-base leading-7 text-white/75 max-w-[600px] mt-4">
            Expert insights, market analysis, and practical guides for property buyers and investors in Nigeria.
          </p>
        </div>
      </section>

      <section className="bg-white px-[clamp(20px,4vw,60px)] pt-10 pb-5 border-b border-neutral-200">
        <div className="max-w-[1400px] mx-auto flex flex-wrap gap-3">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="shrink-0 w-[100px] h-9" />
            ))
          ) : (
            categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat!)}
                aria-label={`Filter by ${cat}`}
                aria-pressed={selectedCategory === cat}
                className={cn(
                  'px-5 py-2 text-[13px] tracking-[0.08em] uppercase cursor-pointer font-[inherit] transition-all duration-[0.25s]',
                  selectedCategory === cat
                    ? 'border border-[#e67e22] bg-[#e67e22] text-white'
                    : 'border border-neutral-200 bg-transparent text-[#06152D]'
                )}
              >
                {cat}
              </button>
            ))
          )}
        </div>
      </section>

      <section className="bg-neutral-100 px-[clamp(20px,4vw,60px)] py-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-[repeat(auto-fill,minmax(min(100%,360px),1fr))] gap-8">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white overflow-hidden">
                <Skeleton className="w-full h-[220px]" />
                <div className="p-6">
                  <div className="flex gap-3 mb-3">
                    <Skeleton className="w-20 h-3.5" />
                    <Skeleton className="w-15 h-3.5" />
                  </div>
                  <Skeleton className="w-[90%] h-5 mb-3" />
                  <Skeleton className="w-full h-3.5" />
                  <Skeleton className="w-[70%] h-3.5 mt-2" />
                </div>
              </div>
            ))
          ) : filteredPosts.length === 0 ? (
            <div className="col-span-full text-center py-20 px-5">
              <p className="text-xl text-[#06152D] mb-3">No blog posts found</p>
              <p className="text-sm text-neutral-500">Check back later for new content.</p>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="reveal-blog block no-underline"
              >
                <div className="bg-white overflow-hidden transition-shadow duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)]">
                  <div className="relative pb-[60%] overflow-hidden">
                    <img src={post.coverImage ?? '/images/properties/property-01.jpg'} alt={post.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="flex gap-3 mb-3">
                      {post.category && <span className="text-[11px] text-[#e67e22] tracking-[0.1em] uppercase font-medium">{post.category}</span>}
                      <span className="text-[11px] text-neutral-400">{new Date(post.publishedAt).toISOString().split('T')[0]}</span>
                    </div>
                    <h3 className="text-lg font-medium text-[#06152D] leading-[1.4] tracking-[-0.01em]">{post.title}</h3>
                    {post.excerpt && <p className="text-sm text-neutral-500 leading-relaxed mt-3">{post.excerpt}</p>}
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
