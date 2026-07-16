import { useParams, Link } from 'react-router'
import { Helmet } from 'react-helmet-async'
import { trpc } from '@/providers/trpc'
import { Skeleton } from '@/components/ui/skeleton'

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const { data: post, isLoading, isError } = trpc.blog.getBySlug.useQuery({ slug: slug! }, { enabled: !!slug })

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
        <p className="text-xl text-[#0a1628]">Article not found.</p>
        <Link to="/blog" className="text-[13px] tracking-[0.14em] py-[14px] px-8 border border-[#0a1628] text-[#0a1628] no-underline uppercase">
          ← Back to Blog
        </Link>
      </div>
    )
  }

  const paragraphs = post.content.split(/\n\n+/).filter((p: string) => p.trim())

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{post?.title ? `${post.title} | Mcdavidson Technologies` : 'Blog Post | Mcdavidson Technologies'}</title>
        <meta name="description" content={post?.excerpt?.slice(0, 160) ?? 'Blog post from Mcdavidson Technologies.'} />
      </Helmet>
      <div className="max-w-[800px] mx-auto pt-[140px] px-[clamp(24px,4vw,60px)] pb-20">
        <Link to="/blog" className="text-[12px] tracking-[0.14em] text-[#e67e22] no-underline uppercase mb-8 inline-block">
          ← Back to Blog
        </Link>
        <div className="flex gap-4 mb-5 items-center">
          {post.category && <span className="text-xs text-[#e67e22] tracking-[0.1em] uppercase font-medium">{post.category}</span>}
          <span className="text-xs text-[#999999]">{new Date(post.publishedAt).toISOString().split('T')[0]}</span>
        </div>
        <h1 className="text-[clamp(28px,4vw,48px)] font-normal tracking-[-0.03em] leading-[1.1] text-[#0a1628] mb-10">
          {post.title}
        </h1>
        <div className="flex flex-col gap-5">
          {paragraphs.map((paragraph: string, i: number) => (
            <p key={i} className="text-[17px] leading-[1.8] text-neutral-600">{paragraph}</p>
          ))}
        </div>
        <div className="mt-[60px] pt-8 border-t border-neutral-200 flex gap-4 items-center flex-wrap">
          <span className="text-[13px] text-neutral-500">Interested in this topic?</span>
          <Link to="/contact" className="text-[13px] font-medium tracking-[0.1em] text-white bg-[#e67e22] py-3 px-6 uppercase no-underline">
            Talk to an Expert
          </Link>
        </div>
      </div>
    </div>
  )
}
