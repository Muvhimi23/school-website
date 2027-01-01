"use client";

import React from "react";
import { SITE_CONFIG } from "@/data/kuhleData";

export default function OurStory() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="relative w-full bg-[#FAF7F2] border-t border-[#251A1C]/10 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Magazine Editorial Photograph */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#F3EAE4]">
                <img
                  src="/images/story-studio.webp"
                  alt="Sunlit modern Cape Town beauty salon interior with beauty technicians preparing their workstation"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-[0.66rem] uppercase tracking-[0.2em] text-[#5F4E51]">
                <span>Khayelitsha to Greater Cape Town</span>
                <span>Studio Mood · Editorial Concept</span>
              </div>
            </div>
          </div>

          {/* Right Human-Centred Editorial Narrative */}
          <div className="lg:col-span-6">
            <span className="block text-[0.68rem] uppercase tracking-[0.28em] text-[#591B35] font-medium mb-3">
              Our Story · Since {SITE_CONFIG.foundedYear}
            </span>

            <h2
              id="story-heading"
              className="font-serif text-[2.85rem] sm:text-[3.85rem] lg:text-[4.6rem] leading-[0.98] tracking-[-0.02em] text-[#251A1C] font-normal"
            >
              More than{" "}
              <span className="italic font-light text-[#591B35]">beauty.</span>
            </h2>

            {/* Magazine Pull Quote */}
            <blockquote className="mt-8 border-l-2 border-[#591B35] pl-6 py-1">
              <p className="font-serif italic text-[1.45rem] sm:text-[1.75rem] leading-[1.35] text-[#251A1C] font-light">
                &ldquo;Luxury self-care should not be a rare privilege—it should
                be a welcoming ritual that uplifts both the woman in the chair
                and the artist across the table.&rdquo;
              </p>
            </blockquote>

            {/* Verified Business History */}
            <div className="mt-8 space-y-5 text-[0.96rem] sm:text-[1rem] leading-[1.78] text-[#5F4E51]">
              <p>
                Kuhle Nails and Beauty first opened its doors in{" "}
                <strong className="font-medium text-[#251A1C]">
                  Khayelitsha, Cape Town in October 2018
                </strong>
                , inspired by a simple observation: stepping into a calm,
                caring beauty space has the power to restore a person&rsquo;s
                spirit—and that experience belonged within everyday monthly
                reach.
              </p>
              <p>
                What began as a single neighbourhood studio has grown steadily
                into a trusted multi-branch Cape Town beauty house spanning
                Khayelitsha, Mandalay, Bellville, and Parklands. Along the way,
                Kuhle has remained fiercely dedicated to local job creation,
                nurturing aspiring technicians from zero prior experience into
                confident professionals, and mentoring emerging beauty founders.
              </p>
            </div>

            {/* Subtle Editorial Milestone Strip (Verified Facts Only) */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-[#251A1C]/12 pt-7">
              <div>
                <span className="block font-serif text-[2rem] leading-none text-[#591B35]">
                  2018
                </span>
                <span className="mt-1.5 block text-[0.68rem] uppercase tracking-[0.2em] text-[#5F4E51]">
                  Founded in Khayelitsha
                </span>
              </div>
              <div>
                <span className="block font-serif text-[2rem] leading-none text-[#591B35]">
                  Cape Town
                </span>
                <span className="mt-1.5 block text-[0.68rem] uppercase tracking-[0.2em] text-[#5F4E51]">
                  Multi-Branch Presence
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block font-serif text-[2rem] leading-none text-[#591B35]">
                  4 Pillars
                </span>
                <span className="mt-1.5 block text-[0.68rem] uppercase tracking-[0.2em] text-[#5F4E51]">
                  Service · Training · Mentorship
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
