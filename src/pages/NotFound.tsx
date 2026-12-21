import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Mcdavidson Technologies Limited</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="min-h-[80vh] flex items-center justify-center bg-obsidian flex-col gap-6 px-4 py-24 text-center">
        <p className="text-[clamp(72px,14vw,140px)] font-bold text-white/10 leading-none tracking-[-0.04em] select-none">
          404
        </p>
        <h1 className="text-[clamp(24px,3.5vw,40px)] font-bold text-white tracking-tight">
          Page Not Found
        </h1>
        <p className="text-base text-white/75 max-w-md leading-relaxed">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-8 py-3.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase no-underline text-[#080D16] bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform duration-200 hover:scale-105 active:scale-[0.97]"
        >
          Back to Home <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </>
  )
}
