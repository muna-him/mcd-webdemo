import { useParams, Link } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { QueryErrorState } from '@/components/QueryErrorState'

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const { data: post, isLoading, isError, refetch, isFetching } = trpc.blog.getBySlug.useQuery({ slug: slug! }, { enabled: !!slug })

  if (isError) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[hsl(40,20%,98%)] p-6 pt-32">
        <QueryErrorState
          title="Unable to load article"
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-[800px] mx-auto pt-[140px] px-[clamp(24px,4vw,60px)] pb-20">
          <Skeleton className="w-[100px] h-[14px] mb-8" />
          <div className="flex gap-4 mb-5">
            <Skeleton className="w-[100px] h-[14px]" />
            <Skeleton className="w-[80px] h-[14px]" />
          </div>
          <Skeleton className="w-4/5 h-10 mb-10" />
          <div className="flex flex-col gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="w-full h-5" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-5">
        <p className="text-xl text-[#06152D]">Article not found.</p>
        <Link to="/blog" className="text-[13px] tracking-[0.14em] py-[14px] px-8 border border-[#06152D] text-[#06152D] no-underline uppercase">
          ← Back to Blog
        </Link>
      </div>
    )
  }

  const paragraphs = post.content.split(/\n\n+/).filter((p: string) => p.trim())

  return (
    <div className="min-h-[100svh] bg-white">
      <Helmet>
        <title>{post?.title ? `${post.title} | Mcdavidson Technologies Limited` : 'Blog Post | Mcdavidson Technologies Limited'}</title>
        <meta name="description" content={post?.excerpt?.slice(0, 160) ?? 'Blog post from Mcdavidson Technologies Limited.'} />
        {slug && <link rel="canonical" href={`https://mcdavidsontechnologies.com/blog/${slug}`} />}
      </Helmet>
      <div className="max-w-3xl mx-auto pt-32 px-4 sm:px-6 lg:px-8 pb-20">
        <Link to="/blog" className="text-xs font-semibold tracking-[0.08em] text-[#8A691E] hover:text-[#080D16] no-underline uppercase mb-8 inline-flex items-center min-h-[44px] transition-colors">
          ← Back to Blog
        </Link>
        <div className="flex gap-4 mb-5 items-center flex-wrap">
          {post.category && <span className="eyebrow-light">{post.category}</span>}
          <span className="text-xs text-neutral-600 tabular-nums">{new Date(post.publishedAt).toISOString().split('T')[0]}</span>
        </div>
        <h1 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.01em] leading-[1.15] text-[#080D16] mb-10">
          {post.title}
        </h1>
        <div className="flex flex-col gap-5">
          {paragraphs.map((paragraph: string, i: number) => (
            <p key={i} className="text-base sm:text-[17px] leading-[1.7] text-neutral-700">{paragraph}</p>
          ))}
        </div>
        <div className="mt-14 pt-8 border-t border-neutral-200 flex gap-4 items-center justify-between flex-wrap">
          <span className="text-sm text-neutral-600">Interested in this topic?</span>
          <Link to="/contact" className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-lg text-xs font-semibold tracking-[0.04em] text-[#080D16] bg-[#C5A355] hover:bg-[#d4b263] active:scale-[0.97] uppercase no-underline transition-colors">
            Talk to an Expert
          </Link>
        </div>
      </div>
    </div>
  )
}
