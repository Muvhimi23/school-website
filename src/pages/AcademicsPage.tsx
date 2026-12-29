import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CheckCircle2, Compass, Cpu, Globe2, Microscope } from 'lucide-react'
import { MEDIA } from '../data/media'
import { ACADEMIC_DIVISIONS } from '../data/schoolData'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

const METHODOLOGY_PILLARS = [
  {
    icon: BookOpen,
    title: 'Seminar & Inquiry Learning',
    description:
      'Lessons privilege Socratic dialogue, primary-source reading, and collaborative problem solving over passive note-taking.',
  },
  {
    icon: Microscope,
    title: 'Applied Scientific Research',
    description:
      'Weekly laboratory investigations from Grade 4 onward build experimental precision, data literacy, and scientific curiosity.',
  },
  {
    icon: Cpu,
    title: 'Digital & Computational Fluency',
    description:
      'Coding, robotics, and ethical AI literacy are woven seamlessly into mathematics, design technology, and humanities research.',
  },
  {
    icon: Globe2,
    title: 'Multilingual & African Perspective',
    description:
      'English fluency is paired with Shona heritage studies and French, anchoring global citizenship in deep regional awareness.',
  },
]

const ASSESSMENT_PRINCIPLES = [
  {
    label: 'Formative Dialogue',
    detail:
      'Continuous weekly feedback, portfolio reviews, and individual academic tutorials ensure no student drifts unnoticed.',
  },
  {
    label: 'Termly Scholar Reports',
    detail:
      'Comprehensive narrative reports accompany attainment grades, evaluating effort, analytical growth, and intellectual independence.',
  },
  {
    label: 'External Benchmarks',
    detail:
      'Cambridge Checkpoint (Grade 6 & Form 2), IGCSE (Form 4), ZIMSEC options, and International AS/A-Levels (Forms 5–6).',
  },
]

const ENRICHMENT_LIST = [
  'Oxbridge, Ivy League & Southern African University Advisory',
  'Annual Southern African Model United Nations (MUN) Delegation',
  'Mathematics, Physics & Informatics Olympiad Preparation',
  'Visiting Authors, Scientists & Diplomats Lecture Series',
  'Individual Learning Support & Gifted Scholar Extension',
  'Fieldwork Expeditions: Nyanga, Matopos & Mana Pools Ecology',
]

export function AcademicsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Academic Life"
        title="Scholarship Rooted in Curiosity, Discipline &amp; Purpose"
        subtitle="An internationally accredited continuum from Early Childhood Development through Cambridge International A-Levels."
        image={MEDIA.campusLibrary.url}
        imageAlt={MEDIA.campusLibrary.alt}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Academics' }]}
      />

      {/* Academic Philosophy Overview */}
      <section className="py-20 lg:py-28 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Academic Philosophy"
                title="Depth Over Speed. Understanding Over Memorisation."
              />
            </div>
            <div className="lg:col-span-7 space-y-5 text-base leading-[1.82] text-[#525B56]">
              <p>
                At Aurelia Academy, our curriculum is structured to honour the developmental rhythm of childhood and adolescence. Rather than rushing through syllabi, our educators create space for genuine mastery—asking students to read deeply, write persuasively, test hypotheses, and connect disciplines.
              </p>
              <p>
                By uniting the internationally portable rigour of{' '}
                <strong className="font-semibold text-[#123B32]">
                  Cambridge Assessment International Education
                </strong>{' '}
                with Zimbabwean cultural literacy and optional{' '}
                <strong className="font-semibold text-[#123B32]">ZIMSEC</strong> pathways, our graduates transition effortlessly to top universities locally, across Africa, and worldwide.
              </p>

              {/* Quick Division Jump Links */}
              <div className="pt-4 flex flex-wrap gap-3">
                {ACADEMIC_DIVISIONS.map((div) => (
                  <a
                    key={div.id}
                    href={`#${div.id}`}
                    className="inline-flex items-center gap-2 border border-[#123B32]/25 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#123B32] hover:bg-[#123B32] hover:text-[#F7F5EF] transition-colors"
                  >
                    <span className="text-[#C5A46D]">{div.code}</span>
                    {div.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ECD, Primary, Secondary Detailed Programmes */}
      <section className="py-12 lg:py-20 bg-[#EFECE3]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-20 lg:space-y-28">
          {ACADEMIC_DIVISIONS.map((division, idx) => {
            const media = MEDIA[division.imageKey]
            const isEven = idx % 2 === 1
            return (
              <Reveal key={division.id}>
                <div
                  id={division.id}
                  className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#F7F5EF] p-7 sm:p-10 lg:p-12 border border-[#123B32]/10"
                >
                  <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : ''}`}>
                    <div className="overflow-hidden bg-[#DCE5DC] aspect-[4/3]">
                      <img
                        src={media.url}
                        alt={media.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-4 p-4 bg-[#DCE5DC]/50 border-l-2 border-[#C5A46D]">
                      <p className="eyebrow text-[0.64rem] text-[#123B32]">Curriculum Framework</p>
                      <p className="mt-1 text-sm font-medium text-[#252A27]">
                        {division.curriculum}
                      </p>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : ''}`}>
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif text-4xl text-[#C5A46D]">{division.code}</span>
                      <span className="eyebrow text-[#525B56]">
                        {division.ages} &middot; {division.grades}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-3xl sm:text-4xl text-[#123B32]">
                      {division.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#252A27]">
                      {division.summary}
                    </p>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525B56]">
                      {division.philosophy}
                    </p>

                    <div className="mt-6 pt-6 border-t border-[#123B32]/12">
                      <p className="eyebrow text-[#123B32] text-[0.68rem] mb-4">
                        Key Programme Pillars
                      </p>
                      <ul className="space-y-3">
                        {division.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm text-[#252A27]">
                            <CheckCircle2 className="h-4 w-4 text-[#C5A46D] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-24 lg:py-32 bg-[#123B32] text-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Pedagogy"
            title="How Learning Happens at Aurelia"
            subtitle="Contemporary teaching methods anchored in intellectual discipline and personal mentorship."
            light
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {METHODOLOGY_PILLARS.map((item, idx) => {
              const Icon = item.icon
              return (
                <Reveal
                  key={item.title}
                  delay={idx * 0.06}
                  className="p-7 border border-[#F7F5EF]/15 bg-[#0B2620]/45"
                >
                  <Icon className="h-6 w-6 text-[#C5A46D] mb-5" />
                  <h3 className="font-display text-xl text-[#F7F5EF]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#DCE5DC]/82">
                    {item.description}
                  </p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Assessment & Academic Enrichment */}
      <section className="py-24 lg:py-32 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Assessment Approach */}
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Assessment Approach"
                title="Meaningful Feedback That Fuels Growth"
                subtitle="Assessment at Aurelia is diagnostic, transparent, and designed to empower students to take ownership of their learning."
              />
              <div className="mt-10 space-y-6">
                {ASSESSMENT_PRINCIPLES.map((item, i) => (
                  <div
                    key={item.label}
                    className="border-l-2 border-[#C5A46D] pl-6 py-1"
                  >
                    <p className="eyebrow text-[#123B32] text-[0.68rem]">
                      0{i + 1} &middot; {item.label}
                    </p>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#525B56]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Enrichment */}
            <div className="lg:col-span-6 bg-[#DCE5DC]/55 p-8 sm:p-10 lg:p-12 border border-[#123B32]/12">
              <div className="inline-flex items-center gap-2.5 text-[#123B32] mb-3">
                <Compass className="h-5 w-5 text-[#C5A46D]" />
                <span className="eyebrow">Academic Enrichment</span>
              </div>
              <h3 className="font-display text-3xl text-[#123B32]">
                Extending Ambitious Minds Beyond the Syllabus
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#525B56]">
                Every scholar benefits from structured academic extension, visiting speakers, and dedicated university readiness counselling.
              </p>

              <ul className="mt-7 space-y-3.5">
                {ENRICHMENT_LIST.map((entry) => (
                  <li key={entry} className="flex items-start gap-3 text-sm text-[#252A27]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#123B32]" aria-hidden="true" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 pt-6 border-t border-[#123B32]/15">
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2.5 bg-[#123B32] text-[#F7F5EF] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#1B5246] transition-colors"
                >
                  Enquire About Academic Entry
                  <ArrowRight className="h-4 w-4 text-[#C5A46D]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
