"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Info,
  X,
} from "lucide-react";
import {
  PREFERRED_TIME_SLOTS,
  SALON_BRANCHES,
  SERVICES_CATALOGUE,
  SITE_CONFIG,
  buildAppointmentWhatsAppUrl,
} from "@/data/kuhleData";

export interface BookingPreselect {
  service?: string;
  branch?: string;
  designNote?: string;
}

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  preselect?: BookingPreselect;
}

const STEP_LABELS = [
  "Service",
  "Branch",
  "Date & Time",
  "Details",
  "Review",
] as const;

export default function BookingDrawer({
  isOpen,
  onClose,
  preselect,
}: BookingDrawerProps) {
  const [step, setStep] = useState(1);
  const [service, setService] = useState(SERVICES_CATALOGUE[0].title);
  const [branch, setBranch] = useState(SALON_BRANCHES[0].name);
  const [date, setDate] = useState("");
  const [time, setTime] = useState<string>(PREFERRED_TIME_SLOTS[0]);
  const [clientName, setClientName] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [minDateString, setMinDateString] = useState("2027-01-01");

  // Compute today's local YYYY-MM-DD after mount so SSR and client match cleanly
  useEffect(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    setMinDateString(`${yyyy}-${mm}-${dd}`);
  }, []);

  // Apply preselected service, branch, or nail design reference whenever opened
  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);

    if (preselect?.service) {
      setService(preselect.service);
    }
    if (preselect?.branch) {
      setBranch(preselect.branch);
    }
    if (preselect?.designNote) {
      setNotes((prev) =>
        prev.includes(preselect.designNote!)
          ? prev
          : preselect.designNote!
      );
    }
    // Start at step 2 if service was explicitly preselected, otherwise step 1
    setStep(preselect?.service ? 2 : 1);
  }, [isOpen, preselect]);

  // Lock background scroll & trap Escape key
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const serviceOptions = useMemo(
    () => [
      ...SERVICES_CATALOGUE.map((s) => ({
        title: s.title,
        subtitle: s.startingPriceLabel,
      })),
      {
        title: "Custom Nail Art / Combination Set",
        subtitle: "Describe your inspiration in notes · Priced on WhatsApp",
      },
    ],
    []
  );

  const validateCurrentStep = (): boolean => {
    setErrorMsg(null);
    if (step === 1 && !service.trim()) {
      setErrorMsg("Please select a treatment to continue.");
      return false;
    }
    if (step === 2 && !branch.trim()) {
      setErrorMsg("Please select your preferred Cape Town branch.");
      return false;
    }
    if (step === 3) {
      if (!date) {
        setErrorMsg("Please choose a preferred appointment date.");
        return false;
      }
      if (date < minDateString) {
        setErrorMsg("Past dates cannot be selected. Please pick today or a future date.");
        return false;
      }
      if (!time) {
        setErrorMsg("Please select a preferred time window.");
        return false;
      }
    }
    if (step === 4) {
      if (clientName.trim().length < 2) {
        setErrorMsg("Please enter your name so our team can address your booking.");
        return false;
      }
    }
    return true;
  };

  const goNext = () => {
    if (!validateCurrentStep()) return;
    setStep((prev) => Math.min(5, prev + 1));
  };

  const goBack = () => {
    setErrorMsg(null);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const whatsAppUrl = buildAppointmentWhatsAppUrl({
    name: clientName || "Guest",
    service,
    branch,
    date,
    time,
    notes,
  });

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-drawer-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#251A1C]/55 backdrop-blur-[2px]"
          />

          {/* Slide-over Editorial Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col justify-between bg-[#FAF7F2] text-[#251A1C] shadow-2xl overflow-y-auto"
          >
            {/* Header */}
            <div className="border-b border-[#251A1C]/12 px-6 py-5 sm:px-8">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[0.62rem] uppercase tracking-[0.26em] text-[#591B35] font-medium">
                    WhatsApp Appointment Concierge
                  </span>
                  <h2
                    id="booking-drawer-title"
                    className="mt-0.5 font-serif text-[1.75rem] sm:text-[2rem] leading-tight font-normal"
                  >
                    Request Your{" "}
                    <span className="italic font-light text-[#591B35]">
                      Visit
                    </span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close appointment booking drawer"
                  className="flex h-10 w-10 items-center justify-center border border-[#251A1C]/18 text-[#251A1C] transition-colors hover:border-[#591B35] hover:bg-[#591B35] hover:text-[#FAF7F2] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* 5-Step Progress Indicator */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-[0.62rem] uppercase tracking-[0.18em] text-[#5F4E51] mb-2">
                  <span>
                    Step 0{step} of 05 — {STEP_LABELS[step - 1]}
                  </span>
                  <span>{Math.round((step / 5) * 100)}%</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
                  {STEP_LABELS.map((label, idx) => {
                    const sNum = idx + 1;
                    const activeOrDone = sNum <= step;
                    return (
                      <div
                        key={label}
                        className={`h-1 transition-colors duration-300 ${
                          activeOrDone ? "bg-[#591B35]" : "bg-[#251A1C]/12"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step Body */}
            <div className="flex-1 px-6 py-6 sm:px-8 overflow-y-auto">
              {errorMsg ? (
                <div
                  role="alert"
                  className="mb-5 border-l-2 border-[#591B35] bg-[#F4DFDF]/70 px-4 py-3 text-[0.84rem] text-[#591B35]"
                >
                  {errorMsg}
                </div>
              ) : null}

              {/* STEP 1: Choose Service */}
              {step === 1 ? (
                <div className="space-y-3">
                  <p className="text-[0.86rem] text-[#5F4E51] mb-4">
                    Select the primary service you would like to request:
                  </p>
                  {serviceOptions.map((opt) => {
                    const selected = service === opt.title;
                    return (
                      <button
                        key={opt.title}
                        type="button"
                        onClick={() => setService(opt.title)}
                        className={`flex w-full items-center justify-between border p-4 text-left transition-all cursor-pointer ${
                          selected
                            ? "border-[#591B35] bg-[#F3EAE4]/70"
                            : "border-[#251A1C]/14 hover:border-[#591B35]/50"
                        }`}
                      >
                        <div>
                          <p className="font-serif text-[1.25rem] text-[#251A1C]">
                            {opt.title}
                          </p>
                          <p className="text-[0.75rem] text-[#5F4E51]">
                            {opt.subtitle}
                          </p>
                        </div>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? "border-[#591B35] bg-[#591B35] text-[#FAF7F2]"
                              : "border-[#251A1C]/25"
                          }`}
                        >
                          {selected ? <Check className="h-3.5 w-3.5" /> : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {/* STEP 2: Choose Verified Cape Town Branch */}
              {step === 2 ? (
                <div className="space-y-3">
                  <p className="text-[0.86rem] text-[#5F4E51] mb-4">
                    Choose your preferred Kuhle Cape Town studio:
                  </p>
                  {SALON_BRANCHES.map((b) => {
                    const selected = branch === b.name;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBranch(b.name)}
                        className={`flex w-full items-center justify-between border p-4 text-left transition-all cursor-pointer ${
                          selected
                            ? "border-[#591B35] bg-[#F3EAE4]/70"
                            : "border-[#251A1C]/14 hover:border-[#591B35]/50"
                        }`}
                      >
                        <div>
                          <p className="font-serif text-[1.2rem] text-[#251A1C]">
                            {b.name}
                          </p>
                          <p className="text-[0.76rem] text-[#5F4E51]">
                            {b.address}, {b.city}
                          </p>
                        </div>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? "border-[#591B35] bg-[#591B35] text-[#FAF7F2]"
                              : "border-[#251A1C]/25"
                          }`}
                        >
                          {selected ? <Check className="h-3.5 w-3.5" /> : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {/* STEP 3: Select Preferred Date & Time */}
              {step === 3 ? (
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-[0.7rem] uppercase tracking-[0.22em] text-[#5F4E51] mb-2"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={minDateString}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full border border-[#251A1C]/22 bg-white px-4 py-3.5 text-[0.95rem] text-[#251A1C] focus:border-[#591B35] focus:outline-none"
                    />
                    <p className="mt-1.5 text-[0.74rem] text-[#5F4E51]">
                      General hours: Mon–Fri 08:00–20:00 · Sat–Sun 08:00–17:00.
                    </p>
                  </div>

                  <div>
                    <span className="block text-[0.7rem] uppercase tracking-[0.22em] text-[#5F4E51] mb-2.5">
                      Preferred Time Window *
                    </span>
                    <div className="grid grid-cols-1 gap-2.5">
                      {PREFERRED_TIME_SLOTS.map((slot) => {
                        const selected = time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`flex items-center justify-between border px-4 py-3.5 text-left text-[0.88rem] transition-colors cursor-pointer ${
                              selected
                                ? "border-[#591B35] bg-[#F3EAE4]/70 font-medium text-[#591B35]"
                                : "border-[#251A1C]/15 text-[#251A1C] hover:border-[#591B35]/50"
                            }`}
                          >
                            <span>{slot}</span>
                            {selected ? <Check className="h-4 w-4" /> : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}

              {/* STEP 4: Client Name & Optional Design Notes */}
              {step === 4 ? (
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="booking-client-name"
                      className="block text-[0.7rem] uppercase tracking-[0.22em] text-[#5F4E51] mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="booking-client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Thandiwe Mokoena"
                      className="w-full border border-[#251A1C]/22 bg-white px-4 py-3.5 text-[0.95rem] text-[#251A1C] placeholder:text-[#5F4E51]/50 focus:border-[#591B35] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-[0.7rem] uppercase tracking-[0.22em] text-[#5F4E51] mb-2"
                    >
                      Nail Design Reference or Notes (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Soak-off needed first, preferred nail length/shape, or selected Lookbook shade..."
                      className="w-full border border-[#251A1C]/22 bg-white px-4 py-3 text-[0.92rem] text-[#251A1C] placeholder:text-[#5F4E51]/50 focus:border-[#591B35] focus:outline-none"
                    />
                  </div>
                </div>
              ) : null}

              {/* STEP 5: Review & Honest WhatsApp Confirmation Notice */}
              {step === 5 ? (
                <div className="space-y-6">
                  <div className="border border-[#251A1C]/15 bg-[#F3EAE4]/55 p-5 space-y-3.5 text-[0.9rem]">
                    <div className="flex justify-between gap-4 border-b border-[#251A1C]/10 pb-2.5">
                      <span className="text-[#5F4E51]">Name</span>
                      <span className="font-medium text-[#251A1C] text-right">
                        {clientName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#251A1C]/10 pb-2.5">
                      <span className="text-[#5F4E51]">Service</span>
                      <span className="font-medium text-[#591B35] text-right">
                        {service}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#251A1C]/10 pb-2.5">
                      <span className="text-[#5F4E51]">Preferred Branch</span>
                      <span className="font-medium text-[#251A1C] text-right">
                        {branch}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#251A1C]/10 pb-2.5">
                      <span className="text-[#5F4E51]">Preferred Date</span>
                      <span className="font-medium text-[#251A1C] text-right">
                        {date}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#251A1C]/10 pb-2.5">
                      <span className="text-[#5F4E51]">Preferred Time</span>
                      <span className="font-medium text-[#251A1C] text-right">
                        {time}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#5F4E51] text-[0.8rem]">
                        Additional Notes
                      </span>
                      <p className="mt-1 text-[#251A1C]">
                        {notes.trim() ? notes : "None"}
                      </p>
                    </div>
                  </div>

                  {/* Transparent WhatsApp Confirmation Explanation */}
                  <div className="flex items-start gap-3 border border-[#C2A477]/50 bg-[#FAF7F2] p-4 text-[0.82rem] leading-[1.6] text-[#5F4E51]">
                    <Info className="h-4 w-4 shrink-0 text-[#591B35] mt-0.5" />
                    <p>
                      <strong className="text-[#251A1C] font-medium">
                        How confirmation works:
                      </strong>{" "}
                      Submitting below opens WhatsApp with your request neatly
                      formatted for{" "}
                      <span className="text-[#251A1C]">
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </span>
                      . Your appointment slot and final pricing are confirmed
                      directly by the salon team via WhatsApp reply.
                    </p>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Footer Controls */}
            <div className="border-t border-[#251A1C]/12 bg-[#FAF7F2] px-6 py-5 sm:px-8">
              <div className="flex items-center justify-between gap-3">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center gap-2 border border-[#251A1C]/22 px-5 py-3.5 text-[0.73rem] uppercase tracking-[0.18em] text-[#251A1C] transition-colors hover:border-[#591B35] hover:text-[#591B35] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="text-[0.7rem] uppercase tracking-[0.18em] text-[#5F4E51]">
                    Cape Town Studios
                  </span>
                )}

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-2.5 bg-[#591B35] px-7 py-3.5 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[#251A1C] cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 justify-center items-center gap-2.5 bg-[#591B35] px-6 py-3.5 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[#251A1C]"
                  >
                    <span>Send Request on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
