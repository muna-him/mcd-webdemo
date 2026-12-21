import { RefreshCw, WifiOff } from 'lucide-react'

interface QueryErrorStateProps {
  title?: string
  message?: string
  onRetry: () => void
  isRetrying?: boolean
  dark?: boolean
}

export function QueryErrorState({
  title = 'Unable to load content',
  message = 'Our servers took too long to respond. Please check your connection and try again.',
  onRetry,
  isRetrying = false,
  dark = false,
}: QueryErrorStateProps) {
  return (
    <div
      className={
        dark
          ? 'rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10 text-center max-w-md mx-auto'
          : 'rounded-3xl border border-border bg-white p-8 sm:p-10 text-center shadow-luxury max-w-md mx-auto'
      }
      role="alert"
    >
      <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center mx-auto mb-4">
        <WifiOff className="w-5 h-5 text-gold" aria-hidden="true" />
      </div>
      <h3 className={dark ? 'text-lg font-bold text-white mb-2' : 'text-lg font-bold text-neutral-900 mb-2'}>
        {title}
      </h3>
      <p className={dark ? 'text-sm text-white/70 mb-6 leading-relaxed' : 'text-sm text-neutral-600 mb-6 leading-relaxed'}>
        {message}
      </p>
      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow transition-transform hover:scale-105 disabled:opacity-60 cursor-pointer"
      >
        <RefreshCw className={`w-4 h-4 ${isRetrying ? 'animate-spin' : ''}`} aria-hidden="true" />
        {isRetrying ? 'Retrying...' : 'Try again'}
      </button>
    </div>
  )
}
