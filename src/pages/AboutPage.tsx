import { Link } from 'react-router-dom'
import { ArrowRight, Award, Compass, Eye } from 'lucide-react'
import { MEDIA } from '../data/media'
import { CORE_VALUES, LEADERSHIP_TEAM } from '../data/schoolData'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

const MILESTONES = [
  {
    year: '2004',
    title: 'Founding in Borrowdale',
    description:
      'Established by a coalition of Zimbabwean educators and civic leaders with 68 founding Primary learners and a bold vision for independent education.',
  },
  {
    year: '2010',
    title: 'Cambridge International Accreditation',
    description:
      'Opened our Secondary College and earned full Cambridge Assessment International Education status alongside ZIMSEC honours.',
  },
  {
    year: '2017',
    title: 'Early Childhood Botanical Sanctuary',
    description:
      'Inaugurated our purpose-built ECD studios designed around natural light, indigenous flora, and Reggio-inspired inquiry.',
  },
  {
    year: '2026',
    title: 'The Nyasha Moyo Research Library',
    description:
      'Completed our 24,000-volume sandstone and oak research library and Innovation Pavilion, cementing Aurelia among Southern Africa’s premier schools.',
  },
]

const ACHIEVEMENTS = [
  {
    figure: '99.1%',
    title: 'Cambridge A-Level Pass Rate',
    detail: '64% of all Upper Sixth entries awarded A* or A grades across 22 disciplines (Class of 2026).',
  },
  {
    figure: '14 Countries',
    title: 'Global University Destinations',
    detail: 'Alumni studying at UCT, Stellenbosch, Wits, Oxford, Edinburgh, Toronto, and leading Zimbabwean faculties.',
  },
  {
    figure: '12 National',
    title: 'Arts, Debate & STEM Honours',
    detail: 'Recognised in Zimbabwe National Debate, Allied Arts Eisteddfod, and Southern African Robotics Olympiads.',
  },
]

export function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About Aurelia Academy"
        title="Two Decades of Quiet Distinction in Harare"
        subtitle="Born of a belief that Zimbabwe’s young people belong at the forefront of global scholarship and principled leadership."
        image={MEDIA.campusArchitecture.url}
        imageAlt={MEDIA.campusArchitecture.alt}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Principal's Welcome Message */}
      <section className="py-24 lg:py-32 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <div className="overflow-hidden bg-[#DCE5DC] aspect-[4/5]">
                  <img
                    src={MEDIA.principalPortrait.url}
                    alt={MEDIA.principalPortrait.alt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-5 border-l-2 border-[#C5A46D] pl-4">
                  <p className="font-display text-xl text-[#123B32]">Dr. Nyarai Mukamba</p>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#525B56] mt-0.5">
                    Head of School &amp; Principal
                  </p>
                  <p className="text-xs text-[#525B56] mt-1">
                    PhD Educational Leadership (Oxford) &middot; MEd (UZ)
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="Principal’s Welcome"
                title="An Education Worthy of Your Child’s Promise"
              />
              <p className="text-base sm:text-[1.06rem] leading-[1.85] text-[#525B56]">
                Welcome to Aurelia Academy. When families step onto our Borrowdale campus for the first time, they often remark on two things at once: the serenity of our jacaranda-shaded grounds and the unmistakable intellectual energy inside our classrooms.
              </p>
              <p className="text-base sm:text-[1.06rem] leading-[1.85] text-[#525B56]">
                We believe that an extraordinary school does not force a choice between academic rigour and human warmth. At Aurelia, a Grade 3 child exploring indigenous botany in our teaching gardens and an Upper Sixth scholar defending an organic chemistry thesis share the same foundation: teachers who know them deeply, challenge them honestly, and believe fiercely in their potential.
              </p>
              <p className="text-base sm:text-[1.06rem] leading-[1.85] text-[#525B56]">
                Our ambition is straightforward yet profound—to nurture articulate, compassionate, globally competitive young Zimbabweans who carry both scholarly excellence and <em>Unhu</em> into every room they enter.
              </p>
              <div className="pt-4">
                <p className="font-serif italic text-2xl text-[#123B32]">
                  Warmest regards,
                </p>
                <p className="font-serif text-xl text-[#C5A46D] mt-1">
                  Dr. Nyarai Mukamba
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-28 bg-[#123B32] text-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <Reveal className="border-t border-[#C5A46D]/60 pt-8">
              <div className="inline-flex items-center gap-2.5 text-[#C5A46D] mb-4">
                <Compass className="h-5 w-5" />
                <span className="eyebrow">Our Mission</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl leading-tight">
                To cultivate fearless thinkers, creative makers, and ethical leaders.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#DCE5DC]/85">
                Through personalised teaching, international academic standards, and vibrant co-curricular life, we equip every learner from Early Childhood to Sixth Form to flourish intellectually, morally, and socially.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="border-t border-[#C5A46D]/60 pt-8">
              <div className="inline-flex items-center gap-2.5 text-[#C5A46D] mb-4">
                <Eye className="h-5 w-5" />
                <span className="eyebrow">Our Vision</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl leading-tight">
                To stand as Southern Africa’s benchmark for holistic, contemporary education.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#DCE5DC]/85">
                We envision a school community proudly grounded in Zimbabwean identity while seamlessly connected to the world’s leading universities, research institutions, and civic frontiers.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 lg:py-32 bg-[#EFECE3]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Core Values"
            title="The Compass That Guides Daily Life"
            subtitle="Four foundational principles lived out in classrooms, on sports fields, and in our pastoral houses."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((value, idx) => (
              <Reveal
                key={value.title}
                delay={idx * 0.06}
                className="bg-[#F7F5EF] p-8 border-t-2 border-[#123B32]"
              >
                <span className="eyebrow text-[#C5A46D] text-[0.66rem]">
                  0{idx + 1} &middot; {value.subtitle}
                </span>
                <h3 className="mt-4 font-display text-2xl text-[#123B32]">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#525B56]">
                  {value.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* History & Heritage Timeline */}
      <section className="py-24 lg:py-32 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Heritage"
                title="Built with Patience, Purpose &amp; Permanence"
                subtitle="From 68 founding learners in 2004 to a thriving 940-strong scholar community, every chapter has been guided by unhurried craftsmanship."
              />
              <div className="mt-10 overflow-hidden bg-[#DCE5DC] aspect-[4/3]">
                <img
                  src={MEDIA.campusLibrary.url}
                  alt={MEDIA.campusLibrary.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#123B32]/15 border-t border-b border-[#123B32]/15">
              {MILESTONES.map((milestone, idx) => (
                <Reveal key={milestone.year} delay={idx * 0.06} className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-3">
                    <span className="font-display text-3xl text-[#C5A46D]">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-2xl text-[#123B32]">
                      {milestone.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#525B56]">
                      {milestone.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 lg:py-32 bg-[#DCE5DC]/45">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Academic Leadership"
            title="Guided by Experienced Educators"
            subtitle="Our Senior Leadership Team brings decades of international and Southern African scholarship, pastoral wisdom, and curriculum leadership."
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {LEADERSHIP_TEAM.map((leader, idx) => (
              <Reveal key={leader.name} delay={idx * 0.08}>
                <article className="bg-[#F7F5EF] h-full flex flex-col border border-[#123B32]/10">
                  <div className="overflow-hidden bg-[#DCE5DC] aspect-[4/5]">
                    <img
                      src={MEDIA[leader.imageKey].url}
                      alt={leader.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <span className="eyebrow text-[#C5A46D] text-[0.65rem]">
                      {leader.role}
                    </span>
                    <h3 className="mt-2 font-display text-2xl text-[#123B32]">
                      {leader.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-[#525B56]">
                      {leader.credentials}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#525B56] flex-1">
                      {leader.bio}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* School Achievements */}
      <section className="py-24 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Institutional Honours"
              title="Recent Achievements &amp; Recognition"
            />
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2.5 bg-[#123B32] text-[#F7F5EF] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#1B5246] transition-colors self-start lg:self-end"
            >
              Arrange a Private Visit
              <ArrowRight className="h-4 w-4 text-[#C5A46D]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="p-8 border border-[#123B32]/15 bg-[#EFECE3]/60"
              >
                <Award className="h-6 w-6 text-[#C5A46D] mb-4" />
                <p className="font-display text-4xl text-[#123B32]">{item.figure}</p>
                <h3 className="mt-3 font-display text-xl text-[#123B32]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
