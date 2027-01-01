"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { SERVICES_CATALOGUE, SITE_CONFIG } from "@/data/kuhleData";

interface ServicesMenuProps {
  onOpenBooking: (preselect?: { service?: string; designNote?: string }) => void;
}

export default function ServicesMenu({ onOpenBooking }: ServicesMenuProps) {
  const [featuredId, setFeaturedId] = useState<string>(
    SERVICES_CATALOGUE[0].id
  );
  const [expandedId, setExpandedId] = useState<string | null>(
    SERVICES_CATALOGUE[0].id
  );

  const featuredService =
    SERVICES_CATALOGUE.find((s) => s.id === featuredId) ??
    SERVICES_CATALOGUE[0];

  const toggleExpand = (id: string) => {
    setFeaturedId(id);
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full bg-[#F3EAE4]/65 border-t border-[#251A1C]/10 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-20">
          <div>
            <span className="block text-[0.68rem] uppercase tracking-[0.28em] text-[#591B35] font-medium mb-3">
              Signature Treatments
            </span>
            <h2
              id="services-heading"
              className="font-serif text-[2.75rem] sm:text-[3.75rem] lg:text-[4.5rem] leading-[0.98] tracking-[-0.02em] text-[#251A1C] font-normal"
            >
              The Beauty <span className="italic font-light text-[#591B35]">Menu</span>
            </h2>
          </div>

          <p className="max-w-md text-[0.92rem] leading-[1.68] text-[#5F4E51]">
            Verified salon treatments across our Cape Town studios. Select any
            category to inspect variations, indicative ZAR pricing, and estimated
            session times.
          </p>
        </div>

        {/* Desktop Asymmetric Layout: Sticky Editorial Image Left + Numbered Rows Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Photograph (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E8DDD5]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={featuredService.id}
                  src={featuredService.image}
                  alt={featuredService.imageAlt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-center"
                />
              </AnimatePresence>

              <div className="absolute inset-x-4 bottom-4 bg-[#FAF7F2]/93 backdrop-blur-md border border-[#251A1C]/10 px-5 py-4 text-[#251A1C]">
                <div className="flex items-center justify-between text-[0.64rem] uppercase tracking-[0.22em] text-[#5F4E51]">
                  <span>{featuredService.number} · Featured Ritual</span>
                  <span>{featuredService.durationSummary}</span>
                </div>
                <p className="mt-1 font-serif text-[1.45rem] italic font-normal text-[#591B35]">
                  {featuredService.title}
                </p>
              </div>
            </div>

            <p className="mt-3 text-[0.68rem] tracking-[0.14em] uppercase text-[#5F4E51]">
              Editorial Concept Visual · Final pricing confirmed per branch on
              WhatsApp
            </p>
          </div>

          {/* Right Numbered Service Catalogue Rows */}
          <div className="lg:col-span-7 border-t border-[#251A1C]/15">
            {SERVICES_CATALOGUE.map((service) => {
              const isExpanded = expandedId === service.id;

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setFeaturedId(service.id)}
                  onFocus={() => setFeaturedId(service.id)}
                  className="border-b border-[#251A1C]/15 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(service.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`service-panel-${service.id}`}
                    className="group flex w-full items-center justify-between py-6 sm:py-8 text-left focus:outline-none cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span className="font-serif text-[1rem] sm:text-[1.15rem] tracking-[0.16em] text-[#591B35]">
                        {service.number}
                      </span>
                      <div>
                        <h3 className="font-serif text-[1.95rem] sm:text-[2.55rem] lg:text-[2.85rem] leading-[1.05] text-[#251A1C] font-normal transition-all duration-300 group-hover:text-[#591B35] group-hover:translate-x-1">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-[0.82rem] text-[#5F4E51]">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`ml-4 flex h-10 w-10 shrink-0 items-center justify-center border transition-all duration-300 ${
                        isExpanded
                          ? "border-[#591B35] bg-[#591B35] text-[#FAF7F2]"
                          : "border-[#251A1C]/18 text-[#251A1C] group-hover:border-[#591B35] group-hover:text-[#591B35]"
                      }`}
                    >
                      {isExpanded ? (
                        <Minus className="h-4 w-4" strokeWidth={1.5} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  {/* Expandable Service Details */}
                  <AnimatePresence initial={false}>
                    {isExpanded ? (
                      <motion.div
                        id={`service-panel-${service.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pt-1 sm:pl-14">
                          {/* Integrated Mobile Photograph */}
                          <div className="lg:hidden mb-5 aspect-[16/10] w-full overflow-hidden bg-[#E8DDD5]">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              loading="lazy"
                              className="h-full w-full object-cover object-center"
                            />
                          </div>

                          <p className="max-w-xl text-[0.94rem] leading-[1.7] text-[#5F4E51]">
                            {service.description}
                          </p>

                          {/* Variations Table */}
                          <div className="mt-6 divide-y divide-[#251A1C]/10 border-t border-b border-[#251A1C]/10">
                            {service.variations.map((variation) => (
                              <div
                                key={variation.name}
                                className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-[0.88rem]"
                              >
                                <span className="font-medium text-[#251A1C]">
                                  {variation.name}
                                </span>
                                <div className="flex items-center gap-4 text-[#5F4E51]">
                                  {variation.duration ? (
                                    <span className="text-[0.76rem] uppercase tracking-[0.14em]">
                                      {variation.duration}
                                    </span>
                                  ) : null}
                                  <span className="font-serif text-[1.05rem] font-medium text-[#591B35]">
                                    {variation.priceZar ?? "Enquire for pricing"}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Action Row */}
                          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                            <span className="text-[0.72rem] uppercase tracking-[0.16em] text-[#5F4E51]">
                              {service.startingPriceLabel}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                onOpenBooking({ service: service.title })
                              }
                              className="inline-flex items-center gap-2.5 bg-[#591B35] px-6 py-3.5 text-[0.73rem] font-medium uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[#251A1C] cursor-pointer"
                            >
                              <span>Book {service.title}</span>
                              <ArrowUpRight
                                className="h-4 w-4"
                                strokeWidth={1.6}
                              />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Optional Direct Link to Existing Online Catalogue */}
            {SITE_CONFIG.externalBookingPortal.enabled ? (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[0.8rem] text-[#5F4E51]">
                <span>
                  Looking for a custom nail art combination, hair treatment, or
                  soak-off add-on?
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({ service: "Custom Treatment Consultation" })
                  }
                  className="editorial-link font-medium uppercase tracking-[0.18em] text-[#591B35]"
                >
                  Enquire via WhatsApp →
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
