"use client";

import React, { useState } from "react";
import { ArrowUpRight, AlertCircle, CheckCircle2 } from "lucide-react";
import {
  ACADEMY_OFFERINGS,
  buildAcademyWhatsAppUrl,
} from "@/data/kuhleData";

const INTEREST_AREAS = [
  "Nail Artistry & Technique Training",
  "Lashes & Brow Styling Training",
  "Business Mentorship Program",
  "Skills & Salon Entrepreneurship",
];

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function AcademySection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(INTEREST_AREAS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPreviewUrl, setSubmittedPreviewUrl] = useState<string | null>(
    null
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (phone.replace(/\D/g, "").length < 9) {
      next.phone = "Please enter a valid South African or international phone number.";
    }
    if (message.trim().length < 10) {
      next.message = "Please add a short note about your goals or experience level.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const url = buildAcademyWhatsAppUrl({
      fullName,
      email,
      phone,
      interest,
      message,
    });
    setSubmittedPreviewUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const scrollToFormWithInterest = (selectedInterest: string) => {
    setInterest(selectedInterest);
    const formEl = document.getElementById("academy-enquiry");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="academy"
      aria-labelledby="academy-heading"
      className="relative w-full bg-[#591B35] text-[#FAF7F2] py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      {/* Subtle architectural line accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#FAF7F2]/15"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Top Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-9 bg-[#C2A477]" aria-hidden="true" />
              <span className="text-[0.68rem] uppercase tracking-[0.28em] text-[#C2A477] font-medium">
                Kuhle Academy &amp; Mentorship
              </span>
            </div>

            <h2
              id="academy-heading"
              className="font-serif text-[2.85rem] sm:text-[4rem] lg:text-[4.85rem] leading-[0.98] tracking-[-0.02em] text-[#FAF7F2] font-normal"
            >
              <span className="block">Turn your passion</span>
              <span className="block">
                into a{" "}
                <span className="italic font-light text-[#DCA6AD]">
                  profession.
                </span>
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-[1.02rem] leading-[1.75] text-[#FAF7F2]/82">
              Learn the craft, build your confidence and take the next step
              towards your own beauty business. Since our beginnings in
              Khayelitsha, nurturing raw talent into skilled beauty technicians
              and entrepreneurs has stood at the heart of Kuhle.
            </p>

            {/* Dual Prominent CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  scrollToFormWithInterest(
                    "Nail Artistry & Technique Training"
                  )
                }
                className="inline-flex items-center gap-2.5 bg-[#FAF7F2] px-7 py-4 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-[#591B35] transition-colors hover:bg-[#F3EAE4] cursor-pointer"
              >
                <span>Explore Training</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={() =>
                  scrollToFormWithInterest(
                    "Business Mentorship Program"
                  )
                }
                className="inline-flex items-center gap-2.5 border border-[#FAF7F2]/35 px-7 py-4 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:border-[#FAF7F2] hover:bg-[#FAF7F2]/10 cursor-pointer"
              >
                <span>Enquire About Mentorship</span>
              </button>
            </div>
          </div>

          {/* Right Editorial Photography */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5] w-full overflow-hidden bg-[#3E1124] border border-[#FAF7F2]/15">
              <img
                src="/images/hero-academy-mentorship.webp"
                alt="Master beauty educator mentoring an apprentice nail technician at a sunlit studio station"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3E1124]/80 via-transparent to-transparent p-5">
                <p className="text-[0.65rem] uppercase tracking-[0.22em] text-[#FAF7F2]/85">
                  Practical Studio Mentorship · Editorial Concept Visual
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Confirmed Offerings Grid */}
        <div className="mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#FAF7F2]/15">
          {ACADEMY_OFFERINGS.map((offering, idx) => (
            <div
              key={offering.id}
              className={`py-8 sm:px-5 first:sm:pl-0 last:sm:pr-0 ${
                idx > 0
                  ? "border-t sm:border-t-0 lg:border-l border-[#FAF7F2]/15"
                  : ""
              } ${idx === 1 ? "sm:border-l border-[#FAF7F2]/15" : ""} ${
                idx >= 2
                  ? "sm:border-t lg:border-t-0 border-[#FAF7F2]/15"
                  : ""
              } ${idx === 3 ? "sm:border-l border-[#FAF7F2]/15" : ""}`}
            >
              <span className="font-serif text-[0.95rem] tracking-[0.2em] text-[#C2A477]">
                {offering.number}
              </span>
              <h3 className="mt-2.5 font-serif text-[1.55rem] leading-snug text-[#FAF7F2] font-normal">
                {offering.title}
              </h3>
              <p className="mt-3 text-[0.88rem] leading-[1.68] text-[#FAF7F2]/75">
                {offering.description}
              </p>
            </div>
          ))}
        </div>

        {/* Validated Academy & Mentorship Enquiry Form */}
        <div
          id="academy-enquiry"
          className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start scroll-mt-28"
        >
          <div className="lg:col-span-5">
            <span className="text-[0.68rem] uppercase tracking-[0.26em] text-[#C2A477]">
              Direct Intake &amp; Mentorship Desk
            </span>
            <h3 className="mt-3 font-serif text-[2.2rem] sm:text-[2.75rem] leading-[1.05] font-normal">
              Start your{" "}
              <span className="italic font-light text-[#DCA6AD]">
                conversation.
              </span>
            </h3>
            <p className="mt-4 text-[0.94rem] leading-[1.7] text-[#FAF7F2]/78">
              Complete your details below to connect directly with our training
              and mentorship coordinator on WhatsApp with your enquiry neatly
              prefilled. We will share current intake schedules, studio
              locations, and programme details tailored to your goals.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-[#3E1124]/75 border border-[#FAF7F2]/15 p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="academy-name"
                  className="block text-[0.68rem] uppercase tracking-[0.22em] text-[#FAF7F2]/80 mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="academy-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName)
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  placeholder="e.g. Zinhle Dlamini"
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full bg-[#591B35]/60 border border-[#FAF7F2]/25 px-4 py-3 text-[0.92rem] text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 focus:border-[#C2A477] focus:outline-none"
                />
                {errors.fullName ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[0.76rem] text-[#F4DFDF]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                ) : null}
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="academy-email"
                  className="block text-[0.68rem] uppercase tracking-[0.22em] text-[#FAF7F2]/80 mb-2"
                >
                  Email Address *
                </label>
                <input
                  id="academy-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.co.za"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full bg-[#591B35]/60 border border-[#FAF7F2]/25 px-4 py-3 text-[0.92rem] text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 focus:border-[#C2A477] focus:outline-none"
                />
                {errors.email ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[0.76rem] text-[#F4DFDF]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                ) : null}
              </div>

              {/* Phone Number */}
              <div>
                <label
                  htmlFor="academy-phone"
                  className="block text-[0.68rem] uppercase tracking-[0.22em] text-[#FAF7F2]/80 mb-2"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="academy-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone)
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="+27 82 000 0000"
                  aria-invalid={Boolean(errors.phone)}
                  className="w-full bg-[#591B35]/60 border border-[#FAF7F2]/25 px-4 py-3 text-[0.92rem] text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 focus:border-[#C2A477] focus:outline-none"
                />
                {errors.phone ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[0.76rem] text-[#F4DFDF]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                ) : null}
              </div>

              {/* Area of Interest */}
              <div>
                <label
                  htmlFor="academy-interest"
                  className="block text-[0.68rem] uppercase tracking-[0.22em] text-[#FAF7F2]/80 mb-2"
                >
                  Area of Interest
                </label>
                <select
                  id="academy-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="h-[48px] w-full bg-[#591B35] border border-[#FAF7F2]/25 px-4 text-[0.9rem] text-[#FAF7F2] focus:border-[#C2A477] focus:outline-none"
                >
                  {INTEREST_AREAS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#3E1124]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="mt-5">
              <label
                htmlFor="academy-message"
                className="block text-[0.68rem] uppercase tracking-[0.22em] text-[#FAF7F2]/80 mb-2"
              >
                Your Goals &amp; Message *
              </label>
              <textarea
                id="academy-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message)
                    setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell us whether you are a complete beginner, an active nail/lash tech seeking refinement, or looking for salon business mentorship..."
                aria-invalid={Boolean(errors.message)}
                className="w-full bg-[#591B35]/60 border border-[#FAF7F2]/25 px-4 py-3 text-[0.92rem] text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 focus:border-[#C2A477] focus:outline-none"
              />
              {errors.message ? (
                <p className="mt-1.5 flex items-center gap-1.5 text-[0.76rem] text-[#F4DFDF]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.message}</span>
                </p>
              ) : null}
            </div>

            <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 bg-[#FAF7F2] px-8 py-4 text-[0.76rem] font-medium uppercase tracking-[0.2em] text-[#591B35] transition-colors hover:bg-[#F3EAE4] cursor-pointer"
              >
                <span>Continue Enquiry on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <span className="text-[0.72rem] text-[#FAF7F2]/65">
                Opens WhatsApp with your details prefilled.
              </span>
            </div>

            {submittedPreviewUrl ? (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#FAF7F2]/15 pt-4 text-[0.8rem] text-[#F4DFDF]">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#C2A477]" />
                  <span>Enquiry ready for WhatsApp.</span>
                </span>
                <a
                  href={submittedPreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline uppercase tracking-[0.16em] text-[0.72rem] text-[#FAF7F2]"
                >
                  Open WhatsApp Link Again →
                </a>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
