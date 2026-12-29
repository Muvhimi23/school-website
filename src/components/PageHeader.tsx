import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

interface PageHeaderProps {
  eyebrow: string
  title: string
  subtitle: string
  image: string
  imageAlt: string
  breadcrumbs: { label: string; to?: string }[]
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumbs,
}: PageHeaderProps) {
  const prefersReduced = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-[#123B32] text-[#F7F5EF]">
      {/* Background photographic canvas */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2620]/95 via-[#123B32]/82 to-[#123B32]/50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-24 pb-20 lg:pt-32 lg:pb-28">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#DCE5DC]/75">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.label} className="inline-flex items-center gap-2">
                {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#C5A46D]" />}
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="transition-colors hover:text-[#C5A46D]"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#C5A46D]">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#C5A46D]" aria-hidden="true" />
            <span className="eyebrow text-[#C5A46D]">{eyebrow}</span>
          </div>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.08] text-[#F7F5EF]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#DCE5DC]/90">
            {subtitle}
          </p>
        </motion.div>
      </div>

      <div className="relative h-[3px] w-full bg-gradient-to-r from-[#C5A46D]/80 via-[#C5A46D]/25 to-transparent" />
    </section>
  )
}
