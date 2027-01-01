"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SALON_BRANCHES, SITE_CONFIG } from "@/data/kuhleData";

interface LocationsContactProps {
  onOpenBooking: (preselect?: {
    service?: string;
    branch?: string;
    designNote?: string;
  }) => void;
}

export default function LocationsContact({
  onOpenBooking,
}: LocationsContactProps) {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    SALON_BRANCHES[0].id
  );
  const [mapLoaded, setMapLoaded] = useState(false);

  const activeBranch =
    SALON_BRANCHES.find((b) => b.id === selectedBranchId) ?? SALON_BRANCHES[0];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full bg-[#F3EAE4]/60 border-t border-[#251A1C]/10 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <span className="block text-[0.68rem] uppercase tracking-[0.28em] text-[#591B35] font-medium mb-3">
              Cape Town Studios &amp; Concierge
            </span>
            <h2
              id="contact-heading"
              className="font-serif text-[2.85rem] sm:text-[3.85rem] lg:text-[4.6rem] leading-[0.98] tracking-[-0.02em] text-[#251A1C] font-normal"
            >
              Come <span className="italic font-light text-[#591B35]">see us.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[0.86rem]">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex items-center gap-2 text-[#251A1C] hover:text-[#591B35]"
            >
              <Phone className="h-4 w-4 text-[#591B35]" strokeWidth={1.6} />
              <span>{SITE_CONFIG.contact.whatsappDisplay}</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="inline-flex items-center gap-2 text-[#251A1C] hover:text-[#591B35]"
            >
              <Mail className="h-4 w-4 text-[#591B35]" strokeWidth={1.6} />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Interactive Branch Selector */}
          <div className="lg:col-span-5">
            <p className="text-[0.7rem] uppercase tracking-[0.24em] text-[#5F4E51] mb-4">
              Select a Cape Town Branch ({SALON_BRANCHES.length})
            </p>

            <div
              role="tablist"
              aria-label="Kuhle Nails and Beauty Cape Town Branches"
              className="divide-y divide-[#251A1C]/12 border-t border-b border-[#251A1C]/12"
            >
              {SALON_BRANCHES.map((branch, index) => {
                const isSelected = branch.id === activeBranch.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedBranchId(branch.id)}
                    className={`w-full py-4 px-3 text-left transition-colors flex items-baseline justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? "bg-[#FAF7F2] text-[#251A1C]"
                        : "hover:bg-[#FAF7F2]/50 text-[#5F4E51]"
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-serif text-[0.9rem] text-[#591B35]">
                        0{index + 1}
                      </span>
                      <div>
                        <p
                          className={`font-serif text-[1.35rem] leading-snug ${
                            isSelected
                              ? "text-[#591B35] font-medium"
                              : "text-[#251A1C]"
                          }`}
                        >
                          {branch.name}
                        </p>
                        <p className="text-[0.78rem] text-[#5F4E51]">
                          {branch.address}, {branch.city}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-[0.64rem] uppercase tracking-[0.2em] ${
                        isSelected ? "text-[#591B35]" : "text-transparent"
                      }`}
                    >
                      Active
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Branch Detail Card + Click-to-Load Lightweight Map */}
          <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#251A1C]/12 p-6 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#251A1C]/10">
              <div>
                <span className="text-[0.66rem] uppercase tracking-[0.24em] text-[#591B35]">
                  {activeBranch.suburb} · {activeBranch.city}
                </span>
                <h3 className="mt-1.5 font-serif text-[2rem] sm:text-[2.45rem] leading-tight text-[#251A1C] font-normal">
                  {activeBranch.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onOpenBooking({ branch: activeBranch.name })}
                className="inline-flex items-center gap-2 bg-[#591B35] px-5 py-3 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[#251A1C] cursor-pointer"
              >
                <span>Book This Branch</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Address, Hours & Direct Contact Grid */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-[0.9rem]">
              <div className="flex items-start gap-3">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#591B35] mt-1"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#5F4E51]">
                    Street Address
                  </p>
                  <p className="mt-1 font-medium text-[#251A1C]">
                    {activeBranch.address}
                  </p>
                  <p className="text-[#5F4E51]">
                    {activeBranch.city}
                    {activeBranch.postalCode
                      ? `, ${activeBranch.postalCode}`
                      : ""}
                  </p>
                  <a
                    href={activeBranch.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#591B35] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="h-4 w-4 shrink-0 text-[#591B35] mt-1"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#5F4E51]">
                    General Salon Hours
                  </p>
                  <p className="mt-1 font-medium text-[#251A1C]">
                    {activeBranch.hoursWeekday}
                  </p>
                  <p className="font-medium text-[#251A1C]">
                    {activeBranch.hoursWeekend}
                  </p>
                  <p className="mt-1 text-[0.75rem] text-[#5F4E51]">
                    {activeBranch.hoursNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Deferred On-Demand Interactive Map (Zero third-party iframe weight until clicked) */}
            <div className="mt-8">
              {!mapLoaded ? (
                <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#F3EAE4] border border-[#251A1C]/10 p-5">
                  <div>
                    <p className="font-serif text-[1.25rem] text-[#251A1C]">
                      Interactive Map Preview — {activeBranch.suburb}
                    </p>
                    <p className="text-[0.8rem] text-[#5F4E51]">
                      Load the live Google Map on demand or launch turn-by-turn
                      directions immediately.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => setMapLoaded(true)}
                      className="border border-[#251A1C]/25 bg-[#FAF7F2] px-4 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#251A1C] transition-colors hover:border-[#591B35] hover:text-[#591B35] cursor-pointer"
                    >
                      Load Interactive Map
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#251A1C]/12 bg-[#F3EAE4]">
                  <iframe
                    title={`Map showing ${activeBranch.name}`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(
                      activeBranch.embedQuery
                    )}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              )}
            </div>

            {/* Direct Contact & Social Bar */}
            <div className="mt-8 pt-6 border-t border-[#251A1C]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.contact.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#251A1C]/18 px-4 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#251A1C] transition-colors hover:border-[#591B35] hover:text-[#591B35]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#591B35]" />
                  <span>WhatsApp Concierge</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2 border border-[#251A1C]/18 px-4 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#251A1C] transition-colors hover:border-[#591B35] hover:text-[#591B35]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#591B35]" />
                  <span>Call Salon</span>
                </a>
              </div>

              <div className="flex items-center gap-5 text-[0.72rem] uppercase tracking-[0.2em] text-[#5F4E51]">
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-[#591B35]"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-[#591B35]"
                >
                  TikTok
                </a>
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-[#591B35]"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
