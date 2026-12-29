import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Quote,
} from 'lucide-react'
import { MEDIA } from '../data/media'
import {
  ACADEMIC_DIVISIONS,
  CAMPUS_SPACES,
  SCHOOL_STATS,
  TESTIMONIALS,
  WHY_AURELIA_PILLARS,
} from '../data/schoolData'
import { NEWS_ARTICLES } from '../data/newsData'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { AnimatedCounter } from '../components/AnimatedCounter'

export function HomePage() {
  const prefersReduced = useReducedMotion()
  const [activeCampusIndex, setActiveCampusIndex] = useState(0)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const featuredNews = NEWS_ARTICLES.slice(0, 3)
  const activeSpace = CAMPUS_SPACES[activeCampusIndex]

  return (
    <div className="overflow-x-clip">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[86vh] lg:min-h-[90vh] flex flex-col justify-between bg-[#0B2620] text-[#F7F5EF] overflow-hidden">
        {/* Full-bleed Hero Photography */}
        <div className="absolute inset-0">
          <img
            src={MEDIA.outdoorCampus.url}
            alt={MEDIA.outdoorCampus.alt}
            className="h-full w-full object-cover object-[65%_28%] scale-[1.01]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2620]/95 via-[#0B2620]/74 to-[#0B2620]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2620]/85 via-transparent to-[#0B2620]/30" />
        </div>

        {/* Hero Copy */}
        <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10 pt-24 pb-16 lg:pt-36 lg:pb-24 flex-1 flex items-center">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-[1px] w-10 bg-[#C5A46D]" aria-hidden="true" />
              <span className="eyebrow text-[#C5A46D]">
                Harare, Zimbabwe &middot; ECD, Primary &amp; Secondary
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.65rem] leading-[1.04] tracking-[-0.02em] text-[#F7F5EF]">
              Where Potential Becomes{' '}
              <span className="italic font-serif font-normal text-[#DEC79A]">
                Possibility.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#DCE5DC]/92">
              Aurelia Academy is an independent co-educational institution in Borrowdale, Harare, uniting international academic rigour with Southern African heritage, character, and purposeful leadership.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 bg-[#C5A46D] text-[#0B2620] px-7 py-4 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#DEC79A] transition-colors"
              >
                Explore Our School
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2.5 border border-[#F7F5EF]/40 bg-[#0B2620]/35 backdrop-blur-[2px] text-[#F7F5EF] px-7 py-4 text-xs font-semibold tracking-[0.16em] uppercase hover:border-[#C5A46D] hover:text-[#DEC79A] transition-colors"
              >
                Begin Your Application
                <ArrowUpRight className="h-4 w-4 text-[#C5A46D]" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Integrated Architectural Campus Strip */}
        <div className="relative border-t border-[#F7F5EF]/15 bg-[#0B2620]/70 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[#C5A46D] shrink-0 mt-0.5" />
              <div>
                <p className="eyebrow text-[#C5A46D]">Location</p>
                <p className="mt-1 text-[#F7F5EF]/90">Borrowdale Brooke, Harare</p>
              </div>
            </div>
            <div>
              <p className="eyebrow text-[#C5A46D]">Educational Pathway</p>
              <p className="mt-1 text-[#F7F5EF]/90">Ages 3–18 &middot; ECD to Upper Sixth</p>
            </div>
            <div>
              <p className="eyebrow text-[#C5A46D]">Accreditation</p>
              <p className="mt-1 text-[#F7F5EF]/90">Cambridge International &amp; ZIMSEC</p>
            </div>
            <div>
              <p className="eyebrow text-[#C5A46D]">Class Environment</p>
              <p className="mt-1 text-[#F7F5EF]/90">1:10 Educator-to-Student Ratio</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION & EDUCATIONAL PHILOSOPHY */}
      <section className="py-24 lg:py-32 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-7">
              <SectionHeading
                eyebrow="Our Philosophy"
                title="Rooted in Zimbabwe. Educated for the World."
              />
              <p className="text-base sm:text-[1.06rem] leading-[1.8] text-[#525B56]">
                Founded in 2004 on eighteen tranquil hectares in northern Harare, Aurelia Academy was established with a singular conviction: that young people in Southern Africa deserve an education equal in depth, beauty, and ambition to the finest independent schools anywhere in the world—without ever losing the warmth and humanity of their own heritage.
              </p>
              <p className="text-base sm:text-[1.06rem] leading-[1.8] text-[#525B56]">
                We teach children not what to think, but how to inquire, discern, collaborate, and lead. Every day balances disciplined scholarship with artistic expression, sporting vitality, and pastoral care rooted in <em>Unhu</em>.
              </p>

              <blockquote className="border-l-2 border-[#C5A46D] pl-6 py-1 my-6">
                <p className="font-serif italic text-xl sm:text-2xl text-[#123B32] leading-snug">
                  “We measure an education by the curiosity of a child’s questions and the generosity of the adult they become.”
                </p>
                <footer className="mt-2.5 text-xs tracking-[0.16em] uppercase text-[#525B56]">
                  Dr. Nyarai Mukamba &mdash; Head of School
                </footer>
              </blockquote>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#123B32] border-b border-[#123B32]/40 pb-2 hover:border-[#C5A46D] hover:text-[#1B5246] transition-colors"
                >
                  Discover Our Story
                  <ArrowRight className="h-4 w-4 text-[#C5A46D] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative">
                {/* Restrained gold architectural frame offset */}
                <div
                  className="hidden sm:block absolute -top-5 -right-5 w-full h-full border border-[#C5A46D]/50 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden bg-[#DCE5DC] aspect-[4/5]">
                  <img
                    src={MEDIA.introTeacher.url}
                    alt={MEDIA.introTeacher.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-[#525B56]">
                  <span className="tracking-[0.14em] uppercase">Personalised Mentorship</span>
                  <span className="font-serif italic text-sm text-[#123B32]">
                    Junior &amp; Senior Academic Studios
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="editorial-rule" />
      </div>

      {/* 3. ACADEMIC EXCELLENCE (ECD, PRIMARY, SECONDARY) — ASYMMETRICAL EDITORIAL SPREADS */}
      <section className="py-24 lg:py-32 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
            <SectionHeading
              eyebrow="Academic Excellence"
              title="A Seamless Journey from First Wonder to University Readiness"
              subtitle="Three distinct yet seamlessly connected divisions designed around how young minds grow, question, and excel at every stage."
            />
            <Link
              to="/academics"
              className="shrink-0 inline-flex items-center gap-2.5 bg-[#123B32] text-[#F7F5EF] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#1B5246] transition-colors self-start lg:self-end"
            >
              View Full Curriculum
              <ArrowRight className="h-4 w-4 text-[#C5A46D]" />
            </Link>
          </div>

          <div className="space-y-16 lg:space-y-24">
            {ACADEMIC_DIVISIONS.map((division, idx) => {
              const reversed = idx % 2 === 1
              const media = MEDIA[division.imageKey]
              return (
                <Reveal key={division.id}>
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    <div
                      className={`lg:col-span-6 ${
                        reversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <Link
                        to={`/academics#${division.id}`}
                        className="group block overflow-hidden bg-[#DCE5DC] aspect-[4/3]"
                      >
                        <img
                          src={media.url}
                          alt={media.alt}
                          loading="lazy"
                          className="h-full w-full object-cover img-zoom"
                        />
                      </Link>
                    </div>

                    <div
                      className={`lg:col-span-6 ${
                        reversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                      }`}
                    >
                      <div className="flex items-baseline gap-4 mb-4">
                        <span className="font-serif text-4xl text-[#C5A46D]">
                          {division.code}
                        </span>
                        <span className="eyebrow text-[#525B56]">
                          {division.ages} &middot; {division.grades}
                        </span>
                      </div>

                      <h3 className="font-display text-3xl sm:text-4xl text-[#123B32] leading-tight">
                        {division.title}
                      </h3>

                      <p className="mt-5 text-base leading-relaxed text-[#525B56]">
                        {division.summary}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-[#123B32]/12 pt-5">
                        {division.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-[#252A27]"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C5A46D]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8">
                        <Link
                          to={`/academics#${division.id}`}
                          className="group inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#123B32] hover:text-[#1B5246]"
                        >
                          Explore {division.title}
                          <ArrowRight className="h-4 w-4 text-[#C5A46D] transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY AURELIA — ARCHITECTURAL FOREST GREEN GRID */}
      <section className="py-24 lg:py-32 bg-[#123B32] text-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <SectionHeading
              eyebrow="The Aurelia Distinction"
              title="Why Families Across Zimbabwe Choose Aurelia Academy"
              light
            />
            <p className="max-w-md text-sm leading-relaxed text-[#DCE5DC]/80">
              Six enduring commitments shape daily life across our classrooms, laboratories, studios, and playing fields.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#F7F5EF]/15">
            {WHY_AURELIA_PILLARS.map((pillar, index) => (
              <Reveal
                key={pillar.number}
                delay={index * 0.05}
                className="p-8 lg:p-10 border-r border-b border-[#F7F5EF]/15 hover:bg-[#1B5246]/45 transition-colors"
              >
                <span className="font-serif text-3xl text-[#C5A46D]">
                  {pillar.number}
                </span>
                <h3 className="mt-5 font-display text-2xl text-[#F7F5EF]">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#DCE5DC]/82">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SCHOOL EXPERIENCE — EDITORIAL PHOTOGRAPHIC COLLAGE */}
      <section className="py-24 lg:py-32 bg-[#EFECE3]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <SectionHeading
              eyebrow="Beyond the Classroom"
              title="A Rich, Balanced School Experience"
              subtitle="Sport, music, debate, robotics, visual arts, and outdoor conservation are never afterthoughts—they are vital arenas where courage and community take root."
            />
            <Link
              to="/campus-life"
              className="group shrink-0 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#123B32] border-b border-[#123B32]/40 pb-2 hover:border-[#C5A46D] self-start lg:self-end"
            >
              Explore Campus Life
              <ArrowRight className="h-4 w-4 text-[#C5A46D] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Large Primary Feature */}
            <Reveal className="lg:col-span-7 group">
              <Link to="/campus-life" className="block relative overflow-hidden bg-[#123B32] aspect-[16/11]">
                <img
                  src={MEDIA.sportsAthletics.url}
                  alt={MEDIA.sportsAthletics.alt}
                  loading="lazy"
                  className="h-full w-full object-cover img-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2620]/85 via-[#0B2620]/15 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-7 sm:p-9 text-[#F7F5EF]">
                  <span className="eyebrow text-[#C5A46D]">Athletics &amp; Team Sport</span>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl">
                    Hockey, Cricket, Swimming, Rugby &amp; Track
                  </h3>
                  <p className="mt-2 text-sm text-[#DCE5DC]/85 max-w-lg">
                    Competitive regional fixtures balanced with inclusive physical literacy and specialist coaching.
                  </p>
                </div>
              </Link>
            </Reveal>

            {/* Stacked Editorial Right Column */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">
              <Reveal delay={0.1} className="group flex-1">
                <Link to="/campus-life" className="block relative overflow-hidden bg-[#123B32] aspect-[16/10] lg:h-full">
                  <img
                    src={MEDIA.artsMusic.url}
                    alt={MEDIA.artsMusic.alt}
                    loading="lazy"
                    className="h-full w-full object-cover img-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2620]/88 via-[#0B2620]/20 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-[#F7F5EF]">
                    <span className="eyebrow text-[#C5A46D]">Arts &amp; Culture</span>
                    <h3 className="mt-1.5 font-display text-2xl">
                      Marimba, Chamber Music &amp; Fine Arts
                    </h3>
                  </div>
                </Link>
              </Reveal>

              <Reveal delay={0.18} className="group flex-1">
                <Link to="/campus-life" className="block relative overflow-hidden bg-[#123B32] aspect-[16/10] lg:h-full">
                  <img
                    src={MEDIA.outdoorCampus.url}
                    alt={MEDIA.outdoorCampus.alt}
                    loading="lazy"
                    className="h-full w-full object-cover img-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2620]/88 via-[#0B2620]/20 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-[#F7F5EF]">
                    <span className="eyebrow text-[#C5A46D]">Societies &amp; Stewardship</span>
                    <h3 className="mt-1.5 font-display text-2xl">
                      Debate, Robotics &amp; Eco-Leadership
                    </h3>
                  </div>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CAMPUS SHOWCASE — INTERACTIVE ARCHITECTURAL INDEX */}
      <section className="py-24 lg:py-32 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Campus Showcase"
            title="Spaces Designed to Inspire Quiet Focus and Bold Discovery"
            subtitle="Explore our 18-hectare Borrowdale Brooke campus—thoughtfully crafted around natural light, indigenous flora, and purpose-built academic pavilions."
            className="mb-14"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Architectural Index List */}
            <div className="lg:col-span-5 divide-y divide-[#123B32]/15 border-t border-b border-[#123B32]/15">
              {CAMPUS_SPACES.map((space, idx) => {
                const isActive = idx === activeCampusIndex
                return (
                  <button
                    key={space.title}
                    type="button"
                    onClick={() => setActiveCampusIndex(idx)}
                    className={`w-full text-left py-5 px-4 transition-colors flex items-start justify-between gap-4 ${
                      isActive
                        ? 'bg-[#123B32] text-[#F7F5EF]'
                        : 'hover:bg-[#DCE5DC]/40 text-[#252A27]'
                    }`}
                  >
                    <div>
                      <span
                        className={`eyebrow text-[0.65rem] ${
                          isActive ? 'text-[#C5A46D]' : 'text-[#525B56]'
                        }`}
                      >
                        {space.category}
                      </span>
                      <h3
                        className={`mt-1 font-display text-xl ${
                          isActive ? 'text-[#F7F5EF]' : 'text-[#123B32]'
                        }`}
                      >
                        {space.title}
                      </h3>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 mt-2 transition-transform ${
                        isActive ? 'text-[#C5A46D] translate-x-1' : 'text-[#123B32]/40'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            {/* Active Space Panoramic View */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden bg-[#DCE5DC] aspect-[16/10]">
                <img
                  key={activeSpace.title}
                  src={MEDIA[activeSpace.imageKey].url}
                  alt={MEDIA[activeSpace.imageKey].alt}
                  className="h-full w-full object-cover transition-opacity duration-500"
                />
              </div>
              <div className="mt-6 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                <div className="max-w-xl">
                  <span className="eyebrow text-[#C5A46D]">{activeSpace.category}</span>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl text-[#123B32]">
                    {activeSpace.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525B56]">
                    {activeSpace.description}
                  </p>
                </div>
                <Link
                  to="/admissions"
                  className="shrink-0 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#123B32] border border-[#123B32]/25 px-5 py-3 hover:bg-[#123B32] hover:text-[#F7F5EF] transition-colors"
                >
                  Tour Campus
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A46D]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SCHOOL STATISTICS — SAGE ARCHITECTURAL BAND */}
      <section className="py-20 lg:py-24 bg-[#DCE5DC]/75 border-y border-[#123B32]/12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="eyebrow text-[#123B32]">Aurelia in Figures</span>
              <h2 className="mt-2 font-display text-3xl text-[#123B32]">
                A Thriving, Intimate Learning Community
              </h2>
            </div>
            <p className="text-xs text-[#525B56] max-w-xs">
              * Figures below are illustrative institutional benchmarks for Aurelia Academy’s Harare campus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {SCHOOL_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-t-2 border-[#123B32] pt-6"
              >
                <div className="font-display text-4xl sm:text-5xl text-[#123B32]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm font-semibold tracking-[0.06em] uppercase text-[#252A27]">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525B56]">
                  {stat.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS — EDITORIAL VOICES */}
      <section className="py-24 lg:py-32 bg-[#F7F5EF]">
        <div className="mx-auto max-w-5xl px-6 lg:px-10 text-center">
          <div className="inline-flex items-center justify-center gap-3 mb-8">
            <span className="h-[1px] w-8 bg-[#C5A46D]" aria-hidden="true" />
            <span className="eyebrow text-[#C5A46D]">Community Voices</span>
            <span className="h-[1px] w-8 bg-[#C5A46D]" aria-hidden="true" />
          </div>

          <Quote className="h-9 w-9 text-[#C5A46D]/60 mx-auto mb-6" aria-hidden="true" />

          <blockquote className="min-h-[150px] sm:min-h-[130px] flex items-center justify-center">
            <p className="font-serif italic text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.35] text-[#123B32]">
              “{TESTIMONIALS[activeTestimonial].quote}”
            </p>
          </blockquote>

          <div className="mt-8">
            <p className="text-sm font-semibold tracking-[0.08em] uppercase text-[#252A27]">
              {TESTIMONIALS[activeTestimonial].author}
            </p>
            <p className="mt-1 text-xs text-[#525B56]">
              {TESTIMONIALS[activeTestimonial].relation} &middot;{' '}
              <span className="text-[#123B32] font-medium">
                {TESTIMONIALS[activeTestimonial].division}
              </span>
            </p>
          </div>

          {/* Selector tabs */}
          <div className="mt-10 flex items-center justify-center gap-3">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.author}
                type="button"
                onClick={() => setActiveTestimonial(idx)}
                aria-label={`Read testimonial from ${item.author}`}
                className={`h-2 transition-all duration-300 ${
                  idx === activeTestimonial
                    ? 'w-12 bg-[#123B32]'
                    : 'w-4 bg-[#123B32]/25 hover:bg-[#C5A46D]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="editorial-rule" />
      </div>

      {/* 9. NEWS & EVENTS — EDITORIAL JOURNAL */}
      <section className="py-24 lg:py-32 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <SectionHeading
              eyebrow="The Aurelia Chronicle"
              title="News, Dispatches &amp; Campus Events"
              subtitle="Stories of scholarship, music, athletics, and community fellowship from our Harare campus."
            />
            <Link
              to="/news"
              className="group shrink-0 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#123B32] border-b border-[#123B32]/40 pb-2 hover:border-[#C5A46D] self-start lg:self-end"
            >
              All Stories &amp; Events
              <ArrowRight className="h-4 w-4 text-[#C5A46D] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {featuredNews.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.08}>
                <article className="group h-full flex flex-col">
                  <Link
                    to={`/news/${article.slug}`}
                    className="block overflow-hidden bg-[#DCE5DC] aspect-[4/3]"
                  >
                    <img
                      src={MEDIA[article.imageKey].url}
                      alt={article.title}
                      loading="lazy"
                      className="h-full w-full object-cover img-zoom"
                    />
                  </Link>
                  <div className="mt-5 flex items-center gap-3 text-xs text-[#525B56]">
                    <span className="eyebrow text-[#C5A46D] text-[0.66rem]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#123B32]/60" />
                      {article.date}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl leading-snug text-[#123B32] group-hover:text-[#1B5246] transition-colors">
                    <Link to={`/news/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#525B56] flex-1">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#123B32]/10">
                    <Link
                      to={`/news/${article.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#123B32] group-hover:text-[#C5A46D] transition-colors"
                    >
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. PROMINENT ADMISSIONS CTA */}
      <section className="relative overflow-hidden bg-[#123B32] text-[#F7F5EF] py-24 lg:py-32">
        <div className="absolute inset-0 opacity-20">
          <img
            src={MEDIA.campusArchitecture.url}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0B2620]/75" />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-[1px] w-8 bg-[#C5A46D]" aria-hidden="true" />
            <span className="eyebrow text-[#C5A46D]">Admissions 2027 &amp; 2028</span>
            <span className="h-[1px] w-8 bg-[#C5A46D]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] text-[#F7F5EF]">
            Begin Your Child’s Journey at Aurelia Academy
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-[#DCE5DC]/90">
            We invite prospective families to visit our Borrowdale campus, meet our Heads of Division, and discover an education crafted for lasting distinction.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/admissions#enquiry-form"
              className="inline-flex items-center gap-2.5 bg-[#C5A46D] text-[#0B2620] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#DEC79A] transition-colors"
            >
              Submit an Admissions Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 border border-[#F7F5EF]/35 text-[#F7F5EF] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase hover:border-[#C5A46D] hover:text-[#DEC79A] transition-colors"
            >
              Contact Admissions Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
