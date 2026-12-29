interface BrandCrestProps {
  variant?: 'light' | 'dark'
  compact?: boolean
  className?: string
}

export function BrandCrest({ variant = 'dark', compact = false, className = '' }: BrandCrestProps) {
  const primaryText = variant === 'light' ? 'text-[#F7F5EF]' : 'text-[#123B32]'
  const secondaryText = variant === 'light' ? 'text-[#C5A46D]' : 'text-[#525B56]'
  const shieldStroke = '#C5A46D'
  const shieldFill = variant === 'light' ? 'rgba(197, 164, 109, 0.08)' : '#123B32'
  const monogramFill = '#F7F5EF'

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <svg
        width={compact ? 38 : 44}
        height={compact ? 42 : 48}
        viewBox="0 0 48 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural shield */}
        <path
          d="M24 3L43 10.5V26.5C43 38.4 35 46.8 24 51C13 46.8 5 38.4 5 26.5V10.5L24 3Z"
          fill={shieldFill}
          stroke={shieldStroke}
          strokeWidth="1.4"
        />
        {/* Inner fine gold border */}
        <path
          d="M24 6.8L39.4 12.9V26.3C39.4 36.1 32.8 43.1 24 46.7C15.2 43.1 8.6 36.1 8.6 26.3V12.9L24 6.8Z"
          stroke={shieldStroke}
          strokeWidth="0.7"
          strokeOpacity="0.65"
        />
        {/* Rising Zimbabwean sun / chevron ornament */}
        <path
          d="M17.5 16.5L24 13.5L30.5 16.5"
          stroke={shieldStroke}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {/* Editorial Serif 'A' Monogram */}
        <path
          d="M24 18.5L31.8 38H28.3L26.5 33.2H21.5L19.7 38H16.2L24 18.5ZM25.6 30.6L24 26.1L22.4 30.6H25.6Z"
          fill={monogramFill}
        />
        <circle cx="24" cy="41.8" r="1.2" fill={shieldStroke} />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display tracking-[0.14em] uppercase ${
            compact ? 'text-[1.05rem]' : 'text-[1.22rem]'
          } ${primaryText}`}
        >
          Aurelia Academy
        </span>
        <span
          className={`mt-1 text-[0.64rem] font-medium tracking-[0.26em] uppercase ${secondaryText}`}
        >
          Harare &middot; Est. 2004
        </span>
      </div>
    </div>
  )
}
