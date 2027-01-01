"use client";

import React, { useState, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/kuhleData";

interface HeroSectionProps {
  onOpenBooking: (preselect?: { service?: string; designNote?: string }) => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const slide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setCursorOffset({
      x: relX * 14,
      y: relY * 14,
    });
  };

  const handleMouseLeave = () => {
    setCursorOffset({ x: 0, y: 0 });
  };

  const handlePrimaryAction = () => {
    if (slide.primaryCta.action === "academy") {
      const academyEl = document.getElementById("academy-enquiry");
      if (academyEl) {
        academyEl.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    onOpenBooking({ service: slide.primaryCta.preselectService });
  };

  return (
    <section
      id="top"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Featured Editorial Collections"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#FAF7F2] pt-24 pb-12 sm:pt-28 lg:pt-32 lg:pb-16 flex flex-col justify-between"
    >
      {/* Subtle architectural hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-20 h-px bg-[#251A1C]/[0.06] hidden lg:block"
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 flex-1 flex flex-col justify-center">
        {/* DEDICATED MOBILE & TABLET COMPOSITION (< lg) */}
        <div className="lg:hidden flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[0.66rem] uppercase tracking-[0.28em] text-[#591B35] font-medium">
              {slide.eyebrow}
            </span>
            <span className="font-serif text-[0.95rem] tracking-[0.18em] text-[#5F4E51]">
              {slide.number} <span className="text-[#251A1C]/30">/</span> 03
            </span>
          </div>

          {/* Dominant Art-Directed Portrait Frame on Mobile */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F3EAE4]">
            <AnimatePresence mode="wait">
              <motion.img
                key={slide.id}
                src={slide.primaryImage}
                alt={slide.primaryImageAlt}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-center"
              />
            </AnimatePresence>

            {/* Editorial Concept Badge */}
            <div className="absolute top-3.5 left-3.5 bg-[#FAF7F2]/88 backdrop-blur-sm px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-[#251A1C]/80">
              {slide.categoryLabel}
            </div>

            {/* Secondary Overlapping Thumbnail Inset */}
            <div className="absolute -bottom-px right-0 w-24 sm:w-32 aspect-[3/4] border-t-4 border-l-4 border-[#FAF7F2] overflow-hidden bg-[#F3EAE4] shadow-sm">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${slide.id}-sec-mob`}
                  src={slide.secondaryImage}
                  alt={slide.secondaryImageAlt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Editorial Headline overlapping below image */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${slide.id}-mob-copy`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-serif text-[3.3rem] sm:text-[4.25rem] leading-[0.94] tracking-[-0.02em] text-[#251A1C] font-normal">
                  <span className="block">{slide.headlineTop}</span>
                  <span className="block italic font-light text-[#591B35]">
                    {slide.headlineItalic}
                  </span>
                  <span className="block">{slide.headlineBottom}</span>
                </h1>

                <p className="mt-4 max-w-md text-[0.96rem] leading-[1.65] text-[#5F4E51]">
                  {slide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Mobile CTAs */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handlePrimaryAction}
                className="inline-flex items-center justify-center gap-2.5 bg-[#591B35] px-6 py-4 text-[0.76rem] font-medium uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[#251A1C] cursor-pointer"
              >
                <span>{slide.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <a
                href={slide.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 border border-[#251A1C]/20 px-6 py-4 text-[0.76rem] uppercase tracking-[0.2em] text-[#251A1C] transition-colors hover:border-[#591B35] hover:text-[#591B35]"
              >
                <span>{slide.secondaryCta.label}</span>
              </a>
            </div>

            {/* Mobile Collection Controls */}
            <div className="mt-7 flex items-center justify-between border-t border-[#251A1C]/12 pt-4">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View slide ${s.number}: ${s.categoryLabel}`}
                    className={`px-2.5 py-1 text-[0.66rem] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? "bg-[#591B35] text-[#FAF7F2]"
                        : "text-[#5F4E51] hover:text-[#251A1C]"
                    }`}
                  >
                    {s.number}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous hero look"
                  className="flex h-10 w-10 items-center justify-center border border-[#251A1C]/18 text-[#251A1C] transition-colors hover:border-[#591B35] hover:text-[#591B35] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next hero look"
                  className="flex h-10 w-10 items-center justify-center border border-[#251A1C]/18 text-[#251A1C] transition-colors hover:border-[#591B35] hover:text-[#591B35] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP ASYMMETRIC EDITORIAL COMPOSITION (lg+) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 relative">
          {/* Left Column: Oversized Expressive Typography overlapping right edge */}
          <div className="lg:col-span-6 xl:col-span-6 relative z-20 pr-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="h-px w-9 bg-[#591B35]" aria-hidden="true" />
                  <span className="text-[0.72rem] font-medium uppercase tracking-[0.3em] text-[#591B35]">
                    {slide.eyebrow}
                  </span>
                </div>

                {/* Oversized Editorial Headline (90px–124px on desktop) extending visually toward photography */}
                <h1 className="font-serif text-[5.6rem] xl:text-[7.4rem] leading-[0.9] tracking-[-0.025em] text-[#251A1C] font-normal lg:-mr-24 xl:-mr-32 drop-shadow-[0_1px_12px_rgba(250,247,242,0.45)]">
                  <span className="block">{slide.headlineTop}</span>
                  <span className="block italic font-light text-[#591B35] pl-4 xl:pl-8">
                    {slide.headlineItalic}
                  </span>
                  <span className="block">{slide.headlineBottom}</span>
                </h1>

                <p className="mt-8 max-w-[27rem] text-[1.02rem] leading-[1.7] text-[#5F4E51] font-normal">
                  {slide.description}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className="group relative inline-flex items-center gap-3 bg-[#591B35] px-8 py-4 text-[0.76rem] font-medium uppercase tracking-[0.22em] text-[#FAF7F2] transition-all duration-400 hover:bg-[#251A1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#591B35] cursor-pointer"
                  >
                    <span>{slide.primaryCta.label}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.6}
                    />
                  </button>

                  <a
                    href={slide.secondaryCta.href}
                    className="editorial-link py-2 text-[0.76rem] font-medium uppercase tracking-[0.22em] text-[#251A1C] hover:text-[#591B35]"
                  >
                    {slide.secondaryCta.label}
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Manual Editorial Collection Switcher */}
            <div className="mt-14 pt-6 border-t border-[#251A1C]/12 max-w-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-[1.45rem] text-[#251A1C]">
                    {slide.number}
                  </span>
                  <span className="text-[0.75rem] text-[#251A1C]/35">/</span>
                  <span className="font-serif text-[1.05rem] text-[#5F4E51]">
                    0{HERO_SLIDES.length}
                  </span>
                  <span className="ml-2 text-[0.68rem] uppercase tracking-[0.24em] text-[#591B35]">
                    — {slide.categoryLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous featured look"
                    className="flex h-10 w-10 items-center justify-center border border-[#251A1C]/15 text-[#251A1C] transition-all duration-300 hover:border-[#591B35] hover:bg-[#591B35] hover:text-[#FAF7F2] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next featured look"
                    className="flex h-10 w-10 items-center justify-center border border-[#251A1C]/15 text-[#251A1C] transition-all duration-300 hover:border-[#591B35] hover:bg-[#591B35] hover:text-[#FAF7F2] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* Direct Chapter Tabs */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {HERO_SLIDES.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`text-left pt-2 border-t transition-colors cursor-pointer ${
                        active
                          ? "border-[#591B35] text-[#251A1C]"
                          : "border-[#251A1C]/12 text-[#5F4E51]/75 hover:text-[#251A1C]"
                      }`}
                    >
                      <span className="block whitespace-nowrap text-[0.6rem] xl:text-[0.63rem] uppercase tracking-[0.16em]">
                        {item.number} · {item.categoryLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Dominant Art-Directed Campaign Photograph + Overlapping Secondary Detail */}
          <div className="lg:col-span-6 xl:col-span-6 relative z-10 flex justify-end">
            <div className="relative w-full max-w-[35rem] xl:max-w-[38rem]">
              {/* Primary Tall Editorial Frame */}
              <motion.div
                animate={{
                  x: cursorOffset.x * 0.65,
                  y: cursorOffset.y * 0.65,
                }}
                transition={{ type: "spring", stiffness: 90, damping: 24, mass: 0.6 }}
                className="relative aspect-[4/5] w-[88%] ml-auto overflow-hidden bg-[#F3EAE4]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.id}
                    initial={{
                      opacity: 0,
                      clipPath: "inset(6% 0% 6% 0%)",
                      scale: 1.05,
                    }}
                    animate={{
                      opacity: 1,
                      clipPath: "inset(0% 0% 0% 0%)",
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.985,
                    }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    <img
                      src={slide.primaryImage}
                      alt={slide.primaryImageAlt}
                      className="h-full w-full object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Editorial Top-Right Caption Pill (never clipped by bottom-left detail study) */}
                <div className="pointer-events-none absolute top-4 right-4 bg-[#FAF7F2]/90 backdrop-blur-sm px-3 py-1.5 border border-[#251A1C]/10">
                  <p className="text-[0.58rem] uppercase tracking-[0.18em] text-[#251A1C]">
                    {slide.caption}
                  </p>
                </div>
              </motion.div>

              {/* Overlapping Secondary Nail/Beauty Detail Study */}
              <motion.div
                animate={{
                  x: cursorOffset.x * -0.85,
                  y: cursorOffset.y * -0.85,
                }}
                transition={{ type: "spring", stiffness: 80, damping: 22, mass: 0.7 }}
                className="absolute -bottom-6 left-0 z-20 w-[36%] aspect-[3/4] border-[6px] border-[#FAF7F2] bg-[#F3EAE4] overflow-hidden shadow-[0_20px_50px_rgba(37,26,28,0.12)]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${slide.id}-secondary`}
                    src={slide.secondaryImage}
                    alt={slide.secondaryImageAlt}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
