"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BUSINESS_PILLARS } from "@/data/kuhleData";

gsap.registerPlugin(ScrollTrigger);

export default function BrandStatement() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".kuhle-statement-line", {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".kuhle-pillar-item", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".kuhle-pillars-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="brand-statement-heading"
      className="relative w-full border-t border-[#251A1C]/10 bg-[#FAF7F2] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Editorial Eyebrow */}
        <div className="flex items-center justify-between border-b border-[#251A1C]/10 pb-5 mb-12 lg:mb-16">
          <span className="text-[0.68rem] uppercase tracking-[0.28em] text-[#591B35] font-medium">
            The Kuhle Ethos
          </span>
          <span className="text-[0.68rem] uppercase tracking-[0.24em] text-[#5F4E51]">
            Est. October 2018 · Cape Town
          </span>
        </div>

        {/* Magazine-style Statement with Inline Editorial Photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <h2
              id="brand-statement-heading"
              className="font-serif text-[2.65rem] sm:text-[3.85rem] lg:text-[4.9rem] xl:text-[5.5rem] leading-[1.02] tracking-[-0.02em] text-[#251A1C] font-normal"
            >
              <span className="kuhle-statement-line block">
                <span className="italic font-light text-[#591B35]">
                  Redefining
                </span>{" "}
                Beauty
              </span>
              <span className="kuhle-statement-line flex flex-wrap items-center gap-x-4 sm:gap-x-6 mt-1">
                <span>Across</span>
                <span className="inline-block h-12 w-20 sm:h-16 sm:w-28 lg:h-20 lg:w-36 overflow-hidden align-middle bg-[#F3EAE4] border border-[#251A1C]/10">
                  <img
                    src="/images/gallery-gold-chrome.webp"
                    alt="Manicured nails with champagne gold detail"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </span>
                <span className="italic font-light">Africa.</span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 kuhle-statement-line">
            <p className="text-[0.98rem] sm:text-[1.03rem] leading-[1.75] text-[#5F4E51]">
              Born in Khayelitsha with a clear conviction: luxury self-care
              should never feel out of reach. Kuhle brings together immaculate
              nail and lash artistry, accessible everyday pricing, and hands-on
              training that empowers the next generation of beauty
              entrepreneurs.
            </p>
          </div>
        </div>

        {/* Four Business Pillars separated by fine editorial hairlines */}
        <div className="kuhle-pillars-grid mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#251A1C]/12">
          {BUSINESS_PILLARS.map((pillar, index) => (
            <div
              key={pillar.number}
              className={`kuhle-pillar-item pt-7 pb-6 sm:px-5 first:sm:pl-0 last:sm:pr-0 ${
                index > 0
                  ? "border-t sm:border-t-0 lg:border-l border-[#251A1C]/10"
                  : ""
              } ${index === 1 ? "sm:border-l border-[#251A1C]/10" : ""} ${
                index >= 2 ? "sm:border-t lg:border-t-0 border-[#251A1C]/10" : ""
              } ${index === 3 ? "sm:border-l border-[#251A1C]/10" : ""}`}
            >
              <span className="font-serif italic text-[1.05rem] text-[#C2A477]">
                {pillar.number}.
              </span>
              <h3 className="mt-2 font-serif text-[1.5rem] text-[#251A1C] font-normal">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[0.88rem] leading-[1.68] text-[#5F4E51]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
