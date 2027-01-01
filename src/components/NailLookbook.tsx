"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Share2, Sparkles } from "lucide-react";
import {
  NAIL_LOOKBOOK_SWATCHES,
  NailLookSwatch,
  buildLookRequestWhatsAppUrl,
} from "@/data/kuhleData";

interface NailLookbookProps {
  onOpenBooking: (preselect?: { service?: string; designNote?: string }) => void;
}

export default function NailLookbook({ onOpenBooking }: NailLookbookProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    NAIL_LOOKBOOK_SWATCHES[0].slug
  );
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareOrigin, setShareOrigin] = useState("https://kuhlenails.com");

  // Sync URL query param (?look=cherry-red) and origin on initial load after hydration
  useEffect(() => {
    setShareOrigin(window.location.origin + window.location.pathname);
    const params = new URLSearchParams(window.location.search);
    const lookParam = params.get("look");
    if (
      lookParam &&
      NAIL_LOOKBOOK_SWATCHES.some((item) => item.slug === lookParam)
    ) {
      setSelectedSlug(lookParam);
    }
  }, []);

  const selectedLook: NailLookSwatch =
    NAIL_LOOKBOOK_SWATCHES.find((item) => item.slug === selectedSlug) ??
    NAIL_LOOKBOOK_SWATCHES[0];

  const handleSelectSwatch = (slug: string) => {
    setSelectedSlug(slug);
    setCopiedLink(false);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("look", slug);
      window.history.replaceState({}, "", `${url.pathname}${url.search}#lookbook`);
    }
  };

  const getShareableUrl = () => {
    const base = shareOrigin.endsWith("/") ? shareOrigin : `${shareOrigin}/`;
    return `${base}?look=${selectedLook.slug}#lookbook`;
  };

  const handleCopyShareLink = async () => {
    const shareUrl = getShareableUrl();
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Kuhle Nail Lookbook — ${selectedLook.name}`,
          text: `Look at the ${selectedLook.name} (${selectedLook.editorialTitle}) nail set at Kuhle Nails and Beauty`,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      // Fallback copy if share cancelled
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2600);
      } catch {
        // Ignore clipboard rejection
      }
    }
  };

  const whatsAppRequestUrl = buildLookRequestWhatsAppUrl({
    designName: selectedLook.name,
    shareUrl: getShareableUrl(),
  });

  return (
    <section
      id="lookbook"
      aria-labelledby="lookbook-heading"
      className="relative w-full bg-[#FAF7F2] border-t border-[#251A1C]/10 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Top Editorial Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <span className="inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.28em] text-[#591B35] font-medium mb-3">
              <Sparkles className="h-3.5 w-3.5 text-[#C2A477]" strokeWidth={1.6} />
              <span>Interactive Shade Atelier</span>
            </span>
            <h2
              id="lookbook-heading"
              className="font-serif text-[2.75rem] sm:text-[3.8rem] lg:text-[4.5rem] leading-[0.98] tracking-[-0.02em] text-[#251A1C] font-normal"
            >
              Find Your <span className="italic font-light text-[#591B35]">Next Set.</span>
            </h2>
          </div>

          <p className="max-w-md text-[0.92rem] leading-[1.68] text-[#5F4E51]">
            Explore seven timeless salon shades curated for natural warmth and
            high-gloss longevity. Tap a lacquer swatch to inspect the look and
            send your reference straight to our team on WhatsApp.
          </p>
        </div>

        {/* Luxury Cosmetics Product Selector Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: High-Resolution Editorial Macro Nail Photography */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F3EAE4] border border-[#251A1C]/10">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedLook.id}
                  src={selectedLook.image}
                  alt={selectedLook.imageAlt}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-center"
                />
              </AnimatePresence>

              {/* Transparent Disclosure Badge distinguishing Concept Inspiration */}
              {selectedLook.isConceptInspiration ? (
                <div className="absolute top-4 left-4 bg-[#FAF7F2]/90 backdrop-blur-sm px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-[#251A1C]">
                  Concept Inspiration · Shade Reference
                </div>
              ) : null}

              {/* Swatch Pill Indicator */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-[#FAF7F2]/92 backdrop-blur-md px-4 py-3 border border-[#251A1C]/10">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 rounded-full border border-[#251A1C]/20 shadow-inner"
                    style={{
                      background: selectedLook.swatchSecondaryHex
                        ? `linear-gradient(135deg, ${selectedLook.swatchHex} 65%, ${selectedLook.swatchSecondaryHex} 65%)`
                        : selectedLook.swatchHex,
                    }}
                  />
                  <div>
                    <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#5F4E51]">
                      Selected Shade
                    </p>
                    <p className="font-serif text-[1.15rem] leading-none text-[#251A1C]">
                      {selectedLook.name} —{" "}
                      <span className="italic text-[#591B35]">
                        {selectedLook.editorialTitle}
                      </span>
                    </p>
                  </div>
                </div>

                <span className="hidden sm:inline-block text-[0.65rem] uppercase tracking-[0.18em] text-[#5F4E51]">
                  {selectedLook.finish}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Cosmetics Shade Selector & Conversion Controls */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            {/* Swatch Bar */}
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#251A1C]/12">
                <span className="text-[0.7rem] uppercase tracking-[0.24em] text-[#5F4E51]">
                  Select Polish Swatch ({NAIL_LOOKBOOK_SWATCHES.length} Shades)
                </span>
                <span className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#591B35]">
                  {selectedLook.name}
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Nail polish colour swatches"
                className="mt-6 flex flex-wrap gap-3.5 sm:gap-4"
              >
                {NAIL_LOOKBOOK_SWATCHES.map((swatch) => {
                  const isSelected = swatch.slug === selectedLook.slug;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={swatch.name}
                      onClick={() => handleSelectSwatch(swatch.slug)}
                      className={`group flex flex-col items-center gap-2 focus:outline-none cursor-pointer`}
                    >
                      <span
                        className={`relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full p-1 transition-all duration-300 ${
                          isSelected
                            ? "ring-2 ring-[#591B35] ring-offset-2 ring-offset-[#FAF7F2] scale-105"
                            : "ring-1 ring-[#251A1C]/18 hover:ring-[#591B35]/60"
                        }`}
                      >
                        <span
                          className="h-full w-full rounded-full shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-3px_6px_rgba(0,0,0,0.2)]"
                          style={{
                            background: swatch.swatchSecondaryHex
                              ? `linear-gradient(135deg, ${swatch.swatchHex} 64%, ${swatch.swatchSecondaryHex} 64%)`
                              : swatch.swatchHex,
                          }}
                        />
                      </span>
                      <span
                        className={`text-[0.65rem] uppercase tracking-[0.14em] transition-colors ${
                          isSelected
                            ? "font-semibold text-[#591B35]"
                            : "text-[#5F4E51] group-hover:text-[#251A1C]"
                        }`}
                      >
                        {swatch.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Look Editorial Specification */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedLook.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 pt-8 border-t border-[#251A1C]/12"
              >
                <span className="text-[0.68rem] uppercase tracking-[0.24em] text-[#C2A477] font-medium">
                  {selectedLook.undertone}
                </span>
                <h3 className="mt-2 font-serif text-[2.25rem] sm:text-[2.85rem] leading-[1.04] text-[#251A1C] font-normal">
                  {selectedLook.name}{" "}
                  <span className="italic font-light text-[#591B35]">
                    — {selectedLook.editorialTitle}
                  </span>
                </h3>

                <p className="mt-4 text-[0.96rem] leading-[1.72] text-[#5F4E51]">
                  {selectedLook.description}
                </p>

                {/* Specification Metadata Grid */}
                <dl className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-b border-[#251A1C]/10 py-4 text-[0.8rem]">
                  <div>
                    <dt className="text-[0.64rem] uppercase tracking-[0.2em] text-[#5F4E51]">
                      Shape Profile
                    </dt>
                    <dd className="mt-1 font-medium text-[#251A1C]">
                      {selectedLook.shape}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.64rem] uppercase tracking-[0.2em] text-[#5F4E51]">
                      Topcoat Finish
                    </dt>
                    <dd className="mt-1 font-medium text-[#251A1C]">
                      {selectedLook.finish}
                    </dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-[0.64rem] uppercase tracking-[0.2em] text-[#5F4E51]">
                      Booking Guide
                    </dt>
                    <dd className="mt-1 font-medium text-[#591B35]">
                      {selectedLook.recommendedService}
                    </dd>
                  </div>
                </dl>

                {/* Conversion Actions: Direct WhatsApp Request + Booking Drawer + Shareable Reference URL */}
                <div className="mt-8 flex flex-col sm:flex-row flex-wrap xl:flex-nowrap items-stretch sm:items-center gap-3">
                  <a
                    href={whatsAppRequestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 whitespace-nowrap items-center justify-center gap-2 bg-[#591B35] px-5 py-4 text-[0.73rem] font-medium uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:bg-[#251A1C]"
                  >
                    <span>Request This Look</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        service: selectedLook.recommendedService,
                        designNote: `Requested Lookbook Shade: ${selectedLook.name} (${selectedLook.editorialTitle})`,
                      })
                    }
                    className="inline-flex whitespace-nowrap items-center justify-center border border-[#251A1C]/22 px-5 py-4 text-[0.73rem] font-medium uppercase tracking-[0.17em] text-[#251A1C] transition-colors hover:border-[#591B35] hover:text-[#591B35] cursor-pointer"
                  >
                    <span>Add to Booking</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    aria-label="Copy shareable link to this nail design"
                    className="inline-flex whitespace-nowrap items-center justify-center gap-2 border border-[#251A1C]/15 px-4 py-4 text-[0.72rem] uppercase tracking-[0.16em] text-[#5F4E51] transition-colors hover:border-[#251A1C] hover:text-[#251A1C] cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#591B35]" />
                        <span className="text-[#591B35]">Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
