"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/kuhleData";

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const currentYear = 2027;

  return (
    <footer className="relative w-full bg-[#591B35] text-[#FAF7F2] pt-20 pb-24 sm:pb-14 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Top Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-[#FAF7F2]/15">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="text-[0.68rem] uppercase tracking-[0.3em] text-[#C2A477]">
              {SITE_CONFIG.brandName}
            </p>
            <p className="mt-3 font-serif italic text-[2rem] sm:text-[2.4rem] leading-[1.15] text-[#FAF7F2] font-light">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 bg-[#FAF7F2] px-6 py-3.5 text-[0.73rem] font-medium uppercase tracking-[0.2em] text-[#591B35] transition-colors hover:bg-[#F3EAE4] cursor-pointer"
              >
                <span>Request Appointment</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3">
            <h3 className="text-[0.68rem] uppercase tracking-[0.26em] text-[#C2A477] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[0.88rem] text-[#FAF7F2]/82">
              <li>
                <a href="#top" className="hover:text-[#FAF7F2]">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FAF7F2]">
                  The Beauty Menu
                </a>
              </li>
              <li>
                <a href="#lookbook" className="hover:text-[#FAF7F2]">
                  Find Your Next Set
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FAF7F2]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#academy" className="hover:text-[#FAF7F2]">
                  Beauty Academy &amp; Mentorship
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#FAF7F2]">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FAF7F2]">
                  Cape Town Branches
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="md:col-span-4">
            <h3 className="text-[0.68rem] uppercase tracking-[0.26em] text-[#C2A477] mb-4">
              Bookings &amp; Socials
            </h3>
            <ul className="space-y-2.5 text-[0.88rem] text-[#FAF7F2]/82">
              <li>
                <a
                  href={SITE_CONFIG.contact.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF7F2]"
                >
                  WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hover:text-[#FAF7F2]"
                >
                  Telephone: {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-[#FAF7F2]"
                >
                  Email: {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-[0.72rem] uppercase tracking-[0.2em] text-[#DCA6AD]">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FAF7F2]"
              >
                Instagram ↗
              </a>
              <a
                href={SITE_CONFIG.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FAF7F2]"
              >
                TikTok ↗
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FAF7F2]"
              >
                Facebook ↗
              </a>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="py-10 sm:py-14 border-b border-[#FAF7F2]/12 select-none">
          <p
            aria-hidden="true"
            className="font-bodoni text-center text-[19vw] lg:text-[15.5rem] leading-[0.82] tracking-[0.14em] text-[#FAF7F2]/[0.94]"
          >
            KUHLE
          </p>
        </div>

        {/* Legal & Configurable VakaStack Credit */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.74rem] tracking-[0.08em] text-[#FAF7F2]/65">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>

          {SITE_CONFIG.developerCredit.enabled ? (
            <a
              href={SITE_CONFIG.developerCredit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FAF7F2]/65 transition-colors hover:text-[#FAF7F2]"
            >
              {SITE_CONFIG.developerCredit.text}
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
