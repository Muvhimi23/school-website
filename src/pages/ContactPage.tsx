import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { MEDIA } from '../data/media'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/SectionHeading'

interface ContactFormState {
  name: string
  email: string
  phone: string
  department: string
  message: string
}

const INITIAL_CONTACT: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  department: 'Admissions Office',
  message: '',
}

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const validate = () => {
    const next: Partial<Record<keyof ContactFormState, string>> = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSent(true)
    }, 600)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Contact Us"
        title="We Would Be Delighted to Welcome You"
        subtitle="Reach our Admissions Registrar, Academic Offices, or Campus Reception in Borrowdale Brooke, Harare."
        image={MEDIA.campusArchitecture.url}
        imageAlt={MEDIA.campusArchitecture.alt}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      {/* Contact Details + Form */}
      <section className="py-24 lg:py-32 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <SectionHeading
                eyebrow="Harare Campus"
                title="Direct Contacts &amp; Visiting Hours"
              />

              <div className="space-y-6 text-sm text-[#525B56]">
                <div className="flex items-start gap-4 pb-6 border-b border-[#123B32]/12">
                  <MapPin className="h-5 w-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <p className="eyebrow text-[#123B32] text-[0.68rem]">Physical Address</p>
                    <p className="mt-1.5 text-base text-[#252A27]">
                      14 Aurelia Ridge Road,<br />
                      Borrowdale Brooke, Harare, Zimbabwe
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-6 border-b border-[#123B32]/12">
                  <Phone className="h-5 w-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <p className="eyebrow text-[#123B32] text-[0.68rem]">Telephone</p>
                    <p className="mt-1.5 text-base text-[#252A27]">
                      Main Reception: +263 24 288 4920<br />
                      Admissions Direct: +263 77 291 4400
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-6 border-b border-[#123B32]/12">
                  <Mail className="h-5 w-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <p className="eyebrow text-[#123B32] text-[0.68rem]">Email Directory</p>
                    <p className="mt-1.5 text-base text-[#252A27]">
                      Admissions: admissions@aureliaacademy.ac.zw<br />
                      General Enquiries: info@aureliaacademy.ac.zw
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <p className="eyebrow text-[#123B32] text-[0.68rem]">Office Hours</p>
                    <p className="mt-1.5 text-base text-[#252A27]">
                      Monday – Friday: 07:30 – 16:30 CAT<br />
                      Saturday (By Appointment): 08:30 – 12:00 CAT
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 bg-[#EFECE3] p-8 sm:p-10 lg:p-12 border border-[#123B32]/12">
              {sent ? (
                <div className="py-10 text-center space-y-5" role="status">
                  <div className="inline-flex h-14 w-14 items-center justify-center bg-[#123B32] text-[#C5A46D] mx-auto">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <span className="eyebrow text-[#C5A46D] block">Message Sent</span>
                  <h3 className="font-display text-3xl text-[#123B32]">
                    Thank You for Reaching Out
                  </h3>
                  <p className="text-sm sm:text-base text-[#525B56] max-w-md mx-auto">
                    Your message for our <strong className="text-[#123B32]">{form.department}</strong> has been received. A member of our team will reply promptly during office hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setForm(INITIAL_CONTACT)
                    }}
                    className="inline-flex items-center gap-2 border border-[#123B32] px-6 py-3 text-xs font-semibold tracking-[0.15em] uppercase text-[#123B32] hover:bg-[#123B32] hover:text-[#F7F5EF] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <span className="eyebrow text-[#C5A46D]">Direct Enquiry</span>
                    <h3 className="mt-2 font-display text-3xl text-[#123B32]">
                      Send Us a Message
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full border border-[#123B32]/25 bg-[#F7F5EF] px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-red-700" role="alert">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full border border-[#123B32]/25 bg-[#F7F5EF] px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                      />
                      {errors.email && <p className="mt-1.5 text-xs text-red-700" role="alert">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                        Phone Number (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+263 77 123 4567"
                        className="w-full border border-[#123B32]/25 bg-[#F7F5EF] px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-dept" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                        Department
                      </label>
                      <select
                        id="contact-dept"
                        value={form.department}
                        onChange={(e) => setForm({ ...form, department: e.target.value })}
                        className="w-full border border-[#123B32]/25 bg-[#F7F5EF] px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                      >
                        <option value="Admissions Office">Admissions Office</option>
                        <option value="Head of School’s Office">Head of School’s Office</option>
                        <option value="Academics & Curriculum">Academics &amp; Curriculum</option>
                        <option value="Bursar & Accounts">Bursar &amp; Accounts</option>
                        <option value="Sports & Co-Curricular">Sports &amp; Co-Curricular</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#123B32] mb-2">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How may our team assist you?"
                      aria-invalid={Boolean(errors.message)}
                      className="w-full border border-[#123B32]/25 bg-[#F7F5EF] px-4 py-3 text-sm text-[#252A27] focus:border-[#123B32] focus:outline-none"
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-red-700" role="alert">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2.5 bg-[#123B32] text-[#F7F5EF] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#1B5246] transition-colors disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#C5A46D]" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message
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

      {/* Architectural Embedded Map Section — Borrowdale, Harare */}
      <section className="bg-[#123B32] text-[#F7F5EF] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-4">
              <span className="eyebrow text-[#C5A46D]">Find Our Campus</span>
              <h2 className="font-display text-3xl text-[#F7F5EF]">
                Borrowdale Brooke, Northern Harare
              </h2>
              <p className="text-sm leading-relaxed text-[#DCE5DC]/85">
                Located 18 minutes north of Harare’s central business district along Borrowdale Road, with secure visitor parking and supervised shuttle routes across the city.
              </p>
              <div className="pt-2 text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
                17.7340&deg; S, 31.1165&deg; E &middot; Harare, Zimbabwe
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border border-[#C5A46D]/35 bg-[#0B2620] overflow-hidden aspect-[16/8]">
                <iframe
                  title="Aurelia Academy Location Map — Borrowdale, Harare, Zimbabwe"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=31.075%2C-17.765%2C31.155%2C-17.710&layer=mapnik&marker=-17.7340%2C31.1165"
                  className="h-full w-full grayscale-[25%] contrast-[1.05]"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
