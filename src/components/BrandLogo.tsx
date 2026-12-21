import { useState } from 'react'
import { cn } from '@/lib/utils'

interface BrandLogoProps {
  variant?: 'dark' | 'light'
  className?: string
  compact?: boolean
}

/**
 * BrandLogo — consistent transparent brand mark across Header, Footer, and Auth.
 * Uses transparent PNG with an inline SVG + wordmark fallback so no white box or empty frame ever appears.
 */
export function BrandLogo({ variant = 'dark', className, compact = false }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false)

  if (imgFailed) {
    return (
      <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="1"
            y="1"
            width="34"
            height="34"
            rx="8"
            fill={variant === 'light' ? 'rgba(255,255,255,0.08)' : '#080D16'}
            stroke="#C5A355"
            strokeWidth="1.5"
          />
          <path
            d="M9 25V11L18 19L27 11V25"
            stroke="#C5A355"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className={cn(
            'font-bold tracking-[0.14em] uppercase leading-none whitespace-nowrap',
            compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base',
            variant === 'light' ? 'text-white' : 'text-[#080D16]'
          )}
        >
          Mcdavidson
        </span>
      </span>
    )
  }

  return (
    <img
      src="/images/MCD_Logo_nobg.png"
      alt="Mcdavidson Technologies"
      width={compact ? 118 : 136}
      height={compact ? 48 : 56}
      onError={() => setImgFailed(true)}
      className={cn(
        'w-auto object-contain transition-all duration-300 ease-out shrink-0',
        compact ? 'h-11 sm:h-12' : 'h-12 sm:h-14',
        variant === 'light'
          ? 'brightness-0 invert drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]'
          : 'brightness-100',
        className
      )}
    />
  )
}
