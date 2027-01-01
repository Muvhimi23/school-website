"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/kuhleData";

interface NavbarProps {
  onOpenBooking: (preselect?: { service?: string; designNote?: string }) => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Gallery", href: "#gallery" },
  { label: "Academy", href: "#academy" },
  { label: "Our Story", href: "#story" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (mobileOpen) {
      html.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      html.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      html.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAF7F2]/94 backdrop-blur-md border-b border-[#251A1C]/10 py-3.5"
            : "bg-transparent py-5 lg:py-7"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Left: Editorial Wordmark */}
          <a
            href="#top"
            aria-label="Kuhle Nails and Beauty Home"
            className="group flex flex-col leading-none focus:outline-none"
          >
            <span className="font-bodoni text-[1.4rem] sm:text-[1.6rem] tracking-[0.22em] text-[#251A1C] transition-colors duration-300 group-hover:text-[#591B35]">
              KUHLE
            </span>
            <span className="mt-0.5 text-[0.55rem] uppercase tracking-[0.34em] text-[#5F4E51]">
              Nails &amp; Beauty
            </span>
          </a>

          {/* Centre: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-9"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="editorial-link whitespace-nowrap text-[0.72rem] xl:text-[0.78rem] uppercase tracking-[0.15em] xl:tracking-[0.18em] text-[#251A1C]/85 transition-colors duration-300 hover:text-[#591B35]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Prominent Book Appointment CTA & Mobile Trigger */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden sm:inline-flex items-center gap-2 bg-[#591B35] px-5 py-2.5 text-[0.73rem] font-medium uppercase tracking-[0.18em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#251A1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#591B35] cursor-pointer"
            >
              <span>Book Appointment</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="kuhle-mobile-menu"
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center gap-2.5 border border-[#251A1C]/20 px-3.5 py-2 text-[0.7rem] uppercase tracking-[0.22em] text-[#251A1C] transition-colors hover:border-[#591B35] hover:text-[#591B35] cursor-pointer"
            >
              <span>Menu</span>
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className="block h-[1px] w-4 bg-current" />
                <span className="block h-[1px] w-3 bg-current ml-auto" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Editorial Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="kuhle-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#591B35] text-[#FAF7F2] overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#FAF7F2]/15 px-5 py-5 sm:px-8">
              <div className="flex flex-col leading-none">
                <span className="font-bodoni text-[1.45rem] tracking-[0.22em] text-[#FAF7F2]">
                  KUHLE
                </span>
                <span className="mt-0.5 text-[0.55rem] uppercase tracking-[0.34em] text-[#DCA6AD]">
                  Nails &amp; Beauty
                </span>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 border border-[#FAF7F2]/25 px-3.5 py-2 text-[0.7rem] uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#591B35] cursor-pointer"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Body: Oversized Editorial Links + Supporting Photograph */}
            <div className="grid flex-1 grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 px-5 py-5 sm:px-8 items-center">
              <nav
                aria-label="Mobile Primary Navigation"
                className="md:col-span-7 flex flex-col gap-1.5 sm:gap-3"
              >
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.1 + idx * 0.04,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-baseline gap-3.5 py-0.5 text-[#FAF7F2] transition-colors hover:text-[#DCA6AD]"
                  >
                    <span className="text-[0.66rem] font-light tracking-[0.22em] text-[#C2A477]">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-[1.95rem] sm:text-[2.85rem] leading-[1.04] font-light tracking-tight group-hover:italic">
                      {item.label}
                    </span>
                  </motion.a>
                ))}
              </nav>

              {/* Supporting Beauty Photograph */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.55 }}
                className="md:col-span-5 flex flex-col gap-3"
              >
                <div className="relative h-36 sm:h-52 md:h-auto md:aspect-[4/5] w-full overflow-hidden bg-[#3E1124]">
                  <img
                    src="/images/hero-nails-burgundy.webp"
                    alt="Manicured hands with glossy burgundy nails"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3E1124]/60 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-3.5 right-3.5 text-[0.68rem] tracking-[0.16em] uppercase text-[#FAF7F2]/85">
                    {SITE_CONFIG.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking();
                  }}
                  className="flex w-full items-center justify-between bg-[#FAF7F2] px-5 py-4 text-[0.76rem] font-medium uppercase tracking-[0.2em] text-[#591B35] transition-colors hover:bg-[#F3EAE4] cursor-pointer"
                >
                  <span>Request Appointment</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </motion.div>
            </div>

            {/* Footer Contact Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF7F2]/15 px-5 py-4 sm:px-8 text-[0.72rem] tracking-[0.14em] text-[#FAF7F2]/75">
              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumberRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FAF7F2]"
              >
                WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}
              </a>
              <div className="flex items-center gap-5 uppercase">
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF7F2]"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF7F2]"
                >
                  TikTok
                </a>
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF7F2]"
                >
                  Facebook
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
