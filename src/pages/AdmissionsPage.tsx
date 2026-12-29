import { useState } from 'react'
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  Loader2,
  Mail,
  Phone,
  X,
} from 'lucide-react'
import { MEDIA } from '../data/media'
import { ADMISSIONS_FAQS, ADMISSIONS_STEPS } from '../data/schoolData'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

interface FormState {
  parentName: string
  email: string
  phone: string
  studentName: string
  entryYear: string
  educationLevel: string
  additionalInfo: string
}

const INITIAL_FORM: FormState = {
  parentName: '',
  email: '',
  phone: '',
  studentName: '',
  entryYear: '2027',
  educationLevel: 'Primary School (Grades 1–7)',
  additionalInfo: '',
}

const ENTRY_REQUIREMENTS = [
  {
    level: 'Early Childhood Development',
    ages: 'Ages 3 – 5 (Reception, ECD A & B)',
    items: [
      'Certified copy of child’s birth certificate and immunisation card',
      'Informal, play-based readiness morning with our ECD specialists',
      'Parent welcome conversation with the Head of Junior School',
    ],
  },
  {
    level: 'Primary School',
    ages: 'Ages 6 – 12 (Grades 1 – 7)',
    items: [
      'Most recent two termly school reports and transfer clearance (if applicable)',
      'Age-appropriate English literacy and mathematical reasoning assessment',
      'Confidential recommendation from current Head of School',
    ],
  },
  {
    level: 'Secondary & Sixth Form',
    ages: 'Ages 13 – 18 (Form 1 – Upper Sixth)',
    items: [
      'Entrance assessments in English, Mathematics, and Verbal Reasoning (Form 1–4)',
      'Minimum of five Grade B or higher IGCSE/O-Level passes for Lower Sixth entry',
      'Formal scholar and family interview with Senior Leadership',
    ],
  },
]

export function AdmissionsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [prospectusModalOpen, setProspectusModalOpen] = useState(false)
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submittedRef, setSubmittedRef] = useState<string | null>(null)

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.parentName.trim() || form.parentName.trim().length < 2) {
      next.parentName = 'Please enter the parent or guardian’s full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid contact phone number (e.g. +263 77 123 4567).'
    }
    if (!form.studentName.trim() || form.studentName.trim().length < 2) {
      next.studentName = 'Please enter the prospective student’s full name.'
    }
    if (!form.entryYear) {
      next.entryYear = 'Please select an intended year of entry.'
    }
    if (!form.educationLevel) {
      next.educationLevel = 'Please select an education level.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    // Simulated frontend submission state (no backend configured)
    window.setTimeout(() => {
      const refCode = `AUR-${form.entryYear}-${Math.floor(1000 + Math.random() * 9000)}`
      setSubmitting(false)
      setSubmittedRef(refCode)
    }, 650)
  }

  const handleDownloadProspectusText = () => {
    const content = [
      'AURELIA ACADEMY — HARARE, ZIMBABWE',
      '2027/2028 PROSPECTUS SUMMARY (ILLUSTRATIVE PORTFOLIO EDITION)',
      '============================================================',
      '',
      'Location: 14 Aurelia Ridge Road, Borrowdale Brooke, Harare',
      'Divisions: Early Childhood Development (Ages 3-5), Primary (Grades 1-7), Secondary & Sixth Form (Forms 1-6)',
      'Curricula: Cambridge Assessment International Education & ZIMSEC Pathways',
      'Admissions Contact: admissions@aureliaacademy.ac.zw | +263 24 288 4920',
      '',
      'Thank you for your interest in Aurelia Academy.',
    ].join('\n')

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'Aurelia-Academy-Prospectus-Overview.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Admissions"
        title="Welcoming Families Who Share Our Ambition"
        subtitle="We are delighted you are considering Aurelia Academy. Our admissions process is personal, transparent, and designed to help every family feel truly known."
        image={MEDIA.primaryClass.url}
        imageAlt={MEDIA.primaryClass.alt}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Admissions' }]}
      />

      {/* Introduction + Prospectus Banner */}
      <section className="py-20 lg:py-28 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="Joining Our Community"
                title="A Thoughtful, Personal Journey from First Conversation to First Day"
              />
              <p className="text-base leading-[1.82] text-[#525B56]">
                Aurelia Academy welcomes learners of diverse backgrounds, nationalities, and talents across Harare, Zimbabwe, and the international diplomatic and diaspora community. We look for curiosity, kindness, and readiness to engage wholeheartedly in academic and co-curricular life.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="p-6 bg-[#EFECE3] border-l-2 border-[#C5A46D]">
                  <Calendar className="h-5 w-5 text-[#123B32] mb-2.5" />
                  <p className="font-display text-xl text-[#123B32]">Primary Entry Points</p>
                  <p className="mt-1.5 text-sm text-[#525B56]">
                    Reception / ECD A, Grade 1, Form 1, and Lower Sixth (January &amp; September intakes).
                  </p>
                </div>
                <div className="p-6 bg-[#EFECE3] border-l-2 border-[#C5A46D]">
                  <Phone className="h-5 w-5 text-[#123B32] mb-2.5" />
                  <p className="font-display text-xl text-[#123B32]">Admissions Office</p>
                  <p className="mt-1.5 text-sm text-[#525B56]">
                    Mon–Fri, 07:30 – 16:30 CAT<br />
                    +263 24 288 4920
                  </p>
                </div>
              </div>
            </div>

            {/* Downloadable Prospectus Card */}
            <div className="lg:col-span-5 bg-[#123B32] text-[#F7F5EF] p-8 sm:p-10">
              <span className="eyebrow text-[#C5A46D]">2027 / 2028 Edition</span>
              <h3 className="mt-3 font-display text-3xl leading-snug">
                The Aurelia Academy Prospectus
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#DCE5DC]/85">
                Explore our full curriculum guide, pastoral house structure, scholarship criteria, transport routes, and termly fee schedule in one curated publication.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => setProspectusModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 bg-[#C5A46D] text-[#0B2620] px-5 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#DEC79A] transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  Preview Prospectus
                </button>
                <button
                  type="button"
                  onClick={handleDownloadProspectusText}
                  className="inline-flex items-center justify-center gap-2 border border-[#F7F5EF]/30 text-[#F7F5EF] px-5 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase hover:border-[#C5A46D] hover:text-[#DEC79A] transition-colors"
                >
                  <Download className="h-4 w-4 text-[#C5A46D]" />
                  Download Summary
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Illustrated Application Process */}
      <section className="py-24 bg-[#EFECE3]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="How to Apply"
            title="Five Clear Steps to Enrolment"
            subtitle="Our Admissions Registrar guides your family seamlessly through each stage."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {ADMISSIONS_STEPS.map((item, idx) => (
              <Reveal
                key={item.step}
                delay={idx * 0.06}
                className="bg-[#F7F5EF] p-7 border-t-2 border-[#123B32] flex flex-col"
              >
                <span className="font-serif text-4xl text-[#C5A46D]">{item.step}</span>
                <h3 className="mt-4 font-display text-xl text-[#123B32] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#525B56] flex-1">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Entry Requirements */}
      <section className="py-24 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Entry Requirements"
            title="Admissions Criteria by Division"
            className="mb-14"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {ENTRY_REQUIREMENTS.map((req) => (
              <div
                key={req.level}
                className="p-8 border border-[#123B32]/15 bg-[#F7F5EF] flex flex-col"
              >
                <span className="eyebrow text-[#C5A46D] text-[0.66rem]">{req.ages}</span>
                <h3 className="mt-2 font-display text-2xl text-[#123B32]">{req.level}</h3>
                <ul className="mt-6 space-y-3.5 text-sm text-[#525B56] flex-1">
                  {req.items.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-[#C5A46D] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions Enquiry Form */}
      <section id="enquiry-form" className="scroll-mt-24 py-24 lg:py-32 bg-[#DCE5DC]/45">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Admissions Enquiry"
                title="Begin Your Child’s Application"
                subtitle="Complete this form to receive personalised entry guidance, fee information, and an invitation for a private campus tour."
              />
              <div className="space-y-4 pt-2 text-sm text-[#525B56]">
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#123B32]" />
                  <span>admissions@aureliaacademy.ac.zw</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#123B32]" />
                  <span>+263 24 288 4920 / +263 77 291 4400</span>
                </p>
              </div>
              <p className="text-xs leading-relaxed text-[#525B56] border-t border-[#123B32]/15 pt-5">
                Note: This portfolio demonstration validates all fields client-side and displays an instant confirmation reference without transmitting data to an external server.
              </p>
            </div>

            <div className="lg:col-span-7 bg-[#F7F5EF] p-8 sm:p-10 lg:p-12 border border-[#123B32]/12 shadow-[0_16px_44px_-24px_rgba(18,59,50,0.2)]">
              {submittedRef ? (
                <div className="py-8 text-center space-y-5" role="status">
                  <div className="inline-flex h-14 w-14 items-center justify-center bg-[#123B32] text-[#C5A46D] mx-auto">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <p className="eyebrow text-[#C5A46D]">Enquiry Received</p>
                  <h3 className="font-display text-3xl text-[#123B32]">
                    Thank You, {form.parentName}
                  </h3>
                  <p className="text-sm sm:text-base text-[#525B56] max-w-md mx-auto leading-relaxed">
                    Your admissions enquiry for <strong className="text-[#123B32]">{form.studentName}</strong> ({form.educationLevel}, {form.entryYear} entry) has been recorded with reference{' '}
                    <span className="font-semibold text-[#123B32]">{submittedRef}</span>. Our Admissions Registrar will respond within two working days.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null)
                      setForm(INITIAL_FORM)
                    }}
                    className="inline-flex items-center gap-2 border border-[#123B32] text-[#123B32] px-6 py-3 text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#123B32] hover:text-[#F7F5EF] transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="parentName" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                        Parent / Guardian Name *
                      </label>
                      <input
                        id="parentName"
                        type="text"
                        value={form.parentName}
                        onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                        placeholder="e.g. Mrs. Rumbidzai Chikwanda"
                        aria-invalid={Boolean(errors.parentName)}
                        className="w-full border border-[#123B32]/25 bg-white px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                      />
                      {errors.parentName && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">{errors.parentName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full border border-[#123B32]/25 bg-white px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+263 77 123 4567"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full border border-[#123B32]/25 bg-white px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="studentName" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                        Student Name *
                      </label>
                      <input
                        id="studentName"
                        type="text"
                        value={form.studentName}
                        onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                        placeholder="Prospective student's full name"
                        aria-invalid={Boolean(errors.studentName)}
                        className="w-full border border-[#123B32]/25 bg-white px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                      />
                      {errors.studentName && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">{errors.studentName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="entryYear" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                        Intended Year of Entry *
                      </label>
                      <select
                        id="entryYear"
                        value={form.entryYear}
                        onChange={(e) => setForm({ ...form, entryYear: e.target.value })}
                        className="w-full border border-[#123B32]/25 bg-white px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                      >
                        <option value="2027">2027</option>
                        <option value="2028">2028</option>
                        <option value="2029">2029</option>
                        <option value="Mid-Year Transfer">Mid-Year Transfer</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="educationLevel" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                        Education Level *
                      </label>
                      <select
                        id="educationLevel"
                        value={form.educationLevel}
                        onChange={(e) => setForm({ ...form, educationLevel: e.target.value })}
                        className="w-full border border-[#123B32]/25 bg-white px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                      >
                        <option value="Early Childhood Development (Ages 3–5)">
                          Early Childhood Development (Ages 3–5)
                        </option>
                        <option value="Primary School (Grades 1–7)">
                          Primary School (Grades 1–7)
                        </option>
                        <option value="Secondary School (Forms 1–4)">
                          Secondary School (Forms 1–4)
                        </option>
                        <option value="Sixth Form (Lower & Upper Sixth)">
                          Sixth Form (Lower &amp; Upper Sixth)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="additionalInfo" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                      Additional Information
                    </label>
                    <textarea
                      id="additionalInfo"
                      rows={4}
                      value={form.additionalInfo}
                      onChange={(e) => setForm({ ...form, additionalInfo: e.target.value })}
                      placeholder="Share your child’s interests, preferred campus tour dates, boarding or scholarship enquiries..."
                      className="w-full border border-[#123B32]/25 bg-white px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#123B32] text-[#F7F5EF] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#1B5246] transition-colors disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#C5A46D]" />
                        Submitting Enquiry...
                      </>
                    ) : (
                      <>
                        Submit Admissions Enquiry
                        <ArrowRight className="h-4 w-4 text-[#C5A46D]" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="py-24 bg-[#F7F5EF]">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Key Admissions Information"
            align="center"
            className="mb-14"
          />

          <div className="divide-y divide-[#123B32]/15 border-t border-b border-[#123B32]/15">
            {ADMISSIONS_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-6 text-left flex items-center justify-between gap-6 group"
                  >
                    <span className="font-display text-xl sm:text-2xl text-[#123B32] group-hover:text-[#1B5246] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C5A46D] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-[#525B56]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Prospectus Preview Modal */}
      {prospectusModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2620]/70 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="prospectus-modal-title"
        >
          <div className="bg-[#F7F5EF] max-w-xl w-full p-8 sm:p-10 border border-[#C5A46D]/40 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setProspectusModalOpen(false)}
              aria-label="Close prospectus preview"
              className="absolute top-5 right-5 p-2 text-[#525B56] hover:text-[#123B32]"
            >
              <X className="h-5 w-5" />
            </button>
            <span className="eyebrow text-[#C5A46D]">Aurelia Academy Prospectus</span>
            <h3 id="prospectus-modal-title" className="mt-2 font-display text-3xl text-[#123B32]">
              2027 / 2028 Admissions Guide
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#525B56]">
              Our printed and digital prospectus includes detailed subject handbooks for ECD, Primary, IGCSE, and A-Levels, alongside our Borrowdale campus map, weekly boarding guide, and scholarship calendar.
            </p>
            <div className="mt-6 bg-[#EFECE3] p-5 text-xs space-y-2 text-[#252A27]">
              <p><strong>Term Dates:</strong> Three-term Zimbabwean academic calendar (Jan, May, Sep)</p>
              <p><strong>Class Sizes:</strong> Max 16 (ECD), Max 20 (Primary &amp; Secondary), Max 14 (Sixth Form)</p>
              <p><strong>Bursaries:</strong> Merit Scholarships &amp; Ubuntu Bursaries open each June</p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadProspectusText}
                className="inline-flex items-center gap-2 bg-[#123B32] text-[#F7F5EF] px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#1B5246]"
              >
                <Download className="h-4 w-4 text-[#C5A46D]" />
                Download Overview (.txt)
              </button>
              <button
                type="button"
                onClick={() => setProspectusModalOpen(false)}
                className="inline-flex items-center gap-2 border border-[#123B32]/25 px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase text-[#123B32] hover:bg-[#DCE5DC]/40"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
