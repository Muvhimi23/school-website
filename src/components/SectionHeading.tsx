interface SectionHeadingProps {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'
  const titleColor = light ? 'text-[#F7F5EF]' : 'text-[#123B32]'
  const subColor = light ? 'text-[#DCE5DC]/85' : 'text-[#525B56]'

  return (
    <div className={`${alignment} ${className}`}>
      <div
        className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}
      >
        <span className="h-[1px] w-7 bg-[#C5A46D]" aria-hidden="true" />
        <span className="eyebrow text-[#C5A46D]">{eyebrow}</span>
        {align === 'center' && <span className="h-[1px] w-7 bg-[#C5A46D]" aria-hidden="true" />}
      </div>
      <h2
        className={`mt-4 font-display text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-base sm:text-[1.05rem] leading-relaxed ${subColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
