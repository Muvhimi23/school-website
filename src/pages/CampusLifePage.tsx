import { Link } from 'react-router-dom'
import { ArrowRight, HeartHandshake, Music, Shield, Trophy, Users } from 'lucide-react'
import { MEDIA } from '../data/media'
import { CAMPUS_SPACES } from '../data/schoolData'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

const SPORTS_DISCIPLINES = [
  'Field Hockey (AstroTurf)',
  'Cricket & Indoor Nets',
  'Swimming & Water Polo',
  'Rugby & Sevens',
  'Tennis (6 Championship Courts)',
  'Athletics & Cross-Country',
  'Basketball & Netball',
  'Rowing (Mazowe Dam)',
]

const CLUBS_AND_SOCIETIES = [
  { name: 'Debate & Public Speaking', focus: 'British Parliamentary & World Schools Debate' },
  { name: 'Robotics & AI Guild', focus: 'Autonomous design, coding & Southern African Olympiads' },
  { name: 'Model United Nations', focus: 'Diplomacy, global policy & regional conferences' },
  { name: 'Conservation & Eco-Stewards', focus: 'Indigenous reforestation & solar campus initiatives' },
  { name: 'Aurelia Literary Journal', focus: 'Student essays, Shona & English poetry, editorial photography' },
  { name: 'Interact & Community Service', focus: 'Weekly literacy mentoring & Harare civic partnerships' },
]

const HOUSES = [
  {
    name: 'Nyanga House',
    colour: '#123B32',
    motto: 'Endurance & Vision',
    description: 'Named for Zimbabwe’s Eastern Highlands, celebrating resilience and quiet strength.',
  },
  {
    name: 'Matopos House',
    colour: '#8C6D3F',
    motto: 'Wisdom & Permanence',
    description: 'Honouring ancient granite heritage, scholarly depth, and steadfast character.',
  },
  {
    name: 'Zambezi House',
    colour: '#2C5951',
    motto: 'Courage & Flow',
    description: 'Inspired by the great river’s vitality, teamwork, and adventurous spirit.',
  },
  {
    name: 'Dzimbahwe House',
    colour: '#4A3F35',
    motto: 'Craft & Legacy',
    description: 'Rooted in architectural mastery, creativity, and servant leadership.',
  },
]

const ANNUAL_EVENTS = [
  { term: 'Term 1', title: 'Founders’ Day & Inter-House Athletics Gala', month: 'March' },
  { term: 'Term 2', title: 'Southern African STEM & Innovation Expo', month: 'July' },
  { term: 'Term 3', title: 'Evening of Marimba & Chamber Music Under the Jacarandas', month: 'October' },
  { term: 'Term 3', title: 'Speech Night, Honours & Valedictory Dinner', month: 'November' },
]

export function CampusLifePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Campus Life"
        title="Where Character, Talent &amp; Joy Take Flight"
        subtitle="Life at Aurelia Academy extends far beyond the classroom—into emerald sports fields, sunlit music studios, spirited societies, and lifelong friendships."
        image={MEDIA.sportsAthletics.url}
        imageAlt={MEDIA.sportsAthletics.alt}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Campus Life' }]}
      />

      {/* Sports & Athletics */}
      <section className="py-24 lg:py-32 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="overflow-hidden bg-[#DCE5DC] aspect-[4/3]">
                <img
                  src={MEDIA.sportsAthletics.url}
                  alt={MEDIA.sportsAthletics.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-[#C5A46D]">
                <Trophy className="h-5 w-5" />
                <span className="eyebrow">Sports &amp; Athletics</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#123B32]">
                Vitality, Sportsmanship &amp; Regional Excellence
              </h2>
              <p className="text-base leading-relaxed text-[#525B56]">
                Every Aurelia student participates in structured afternoon sport across our championship playing fields and heated aquatic centre. Guided by national-level coaches, learners build physical literacy, composure under pressure, and camaraderie.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {SPORTS_DISCIPLINES.map((sport) => (
                  <div
                    key={sport}
                    className="flex items-center gap-2.5 text-sm text-[#252A27] border-b border-[#123B32]/10 pb-2.5"
                  >
                    <span className="h-1.5 w-1.5 bg-[#C5A46D] shrink-0" aria-hidden="true" />
                    <span>{sport}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Arts & Culture */}
      <section className="py-24 lg:py-32 bg-[#EFECE3]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 lg:order-2">
              <div className="overflow-hidden bg-[#DCE5DC] aspect-[4/3]">
                <img
                  src={MEDIA.artsMusic.url}
                  alt={MEDIA.artsMusic.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:order-1 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-[#C5A46D]">
                <Music className="h-5 w-5" />
                <span className="eyebrow">Arts &amp; Culture</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#123B32]">
                Marimba, Chamber Ensembles, Drama &amp; Fine Arts
              </h2>
              <p className="text-base leading-relaxed text-[#525B56]">
                Our Conservatoire and Fine Arts Wing is alive daily with the resonance of Zimbabwean marimba, classical strings, choral harmonies, theatre rehearsal, ceramics, and stone sculpture. Students perform regularly at the Harare Allied Arts Eisteddfod and our signature Jacaranda Spring Gala.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[#F7F5EF] p-5 border-t-2 border-[#123B32]">
                  <p className="font-display text-2xl text-[#123B32]">420-Seat</p>
                  <p className="mt-1 text-xs text-[#525B56]">Acoustic Theatre &amp; Recital Hall</p>
                </div>
                <div className="bg-[#F7F5EF] p-5 border-t-2 border-[#C5A46D]">
                  <p className="font-display text-2xl text-[#123B32]">14 Ensembles</p>
                  <p className="mt-1 text-xs text-[#525B56]">Choirs, Marimba, Strings &amp; Jazz</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Clubs & Societies */}
      <section className="py-24 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Clubs &amp; Societies"
            title="48+ Student-Led Pathways of Discovery"
            subtitle="Every learner belongs to at least one cultural, intellectual, or service society—building voice, initiative, and lifelong passions."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLUBS_AND_SOCIETIES.map((club, idx) => (
              <Reveal
                key={club.name}
                delay={idx * 0.05}
                className="p-7 border border-[#123B32]/15 bg-[#F7F5EF] hover:border-[#C5A46D] transition-colors"
              >
                <Users className="h-5 w-5 text-[#C5A46D] mb-4" />
                <h3 className="font-display text-2xl text-[#123B32]">{club.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">{club.focus}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Student Leadership & House System + Wellbeing */}
      <section className="py-24 lg:py-32 bg-[#123B32] text-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-[#C5A46D]">
                <Shield className="h-5 w-5" />
                <span className="eyebrow">Student Leadership &amp; Wellbeing</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl leading-tight">
                The Pastoral House System &amp; Student Care
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#DCE5DC]/85">
                Upon entry, every student joins one of four vertical Houses spanning Grade 1 through Upper Sixth. Older scholars mentor younger peers, creating a family-like sense of belonging across the entire campus.
              </p>
              <div className="p-6 bg-[#0B2620]/65 border border-[#C5A46D]/30 space-y-3">
                <div className="flex items-center gap-2.5 text-[#C5A46D]">
                  <HeartHandshake className="h-5 w-5" />
                  <span className="eyebrow">Dedicated Student Wellbeing</span>
                </div>
                <p className="text-sm leading-relaxed text-[#DCE5DC]/85">
                  Our full-time educational psychologist, campus wellness nurse, and personal form tutors partner closely with families to safeguard emotional resilience, digital balance, and joyful growth.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {HOUSES.map((house) => (
                <div
                  key={house.name}
                  className="p-7 border border-[#F7F5EF]/15 bg-[#0B2620]/45"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="h-3 w-3 shrink-0 border border-[#C5A46D]"
                      style={{ backgroundColor: house.colour }}
                      aria-hidden="true"
                    />
                    <span className="eyebrow text-[#C5A46D] text-[0.65rem]">
                      {house.motto}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-[#F7F5EF]">{house.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#DCE5DC]/80">
                    {house.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Signature School Events & Facilities Gallery */}
      <section className="py-24 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Traditions &amp; Calendar"
                title="Moments That Unite Our Community"
                subtitle="Seasonal traditions that families look forward to every academic year."
              />
            </div>
            <div className="lg:col-span-7 divide-y divide-[#123B32]/15 border-t border-b border-[#123B32]/15">
              {ANNUAL_EVENTS.map((ev) => (
                <div key={ev.title} className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="eyebrow text-[#C5A46D] text-[0.65rem]">{ev.term}</span>
                    <h3 className="font-display text-xl text-[#123B32] mt-0.5">{ev.title}</h3>
                  </div>
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#525B56] shrink-0">
                    {ev.month}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <SectionHeading
            eyebrow="Campus Facilities"
            title="Inside Our Borrowdale Grounds"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CAMPUS_SPACES.map((space) => (
              <article key={space.title} className="group">
                <div className="overflow-hidden bg-[#DCE5DC] aspect-[4/3]">
                  <img
                    src={MEDIA[space.imageKey].url}
                    alt={MEDIA[space.imageKey].alt}
                    loading="lazy"
                    className="h-full w-full object-cover img-zoom"
                  />
                </div>
                <p className="mt-4 eyebrow text-[#C5A46D] text-[0.65rem]">{space.category}</p>
                <h3 className="mt-1 font-display text-2xl text-[#123B32]">{space.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525B56]">{space.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2.5 bg-[#123B32] text-[#F7F5EF] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#1B5246] transition-colors"
            >
              Experience Campus Life in Person
              <ArrowRight className="h-4 w-4 text-[#C5A46D]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
