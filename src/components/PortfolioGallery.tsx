"use client";

import React, { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Maximize2,
} from "lucide-react";
import {
  GALLERY_ITEMS,
  GalleryItem,
  SITE_CONFIG,
  buildLookRequestWhatsAppUrl,
} from "@/data/kuhleData";

interface PortfolioGalleryProps {
  onOpenBooking: (preselect?: { service?: string; designNote?: string }) => void;
}

const CATEGORIES = [
  "All",
  "Nails",
  "Pedicures",
  "Lashes & Brows",
  "Academy & Studio",
] as const;

export default function PortfolioGallery({
  onOpenBooking,
}: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  };

  const showNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 45) showPrev();
    if (deltaX < -45) showNext();
    touchStartX.current = null;
  };

  // Per instructions: Use "Beauty Inspiration" when displaying concept inspiration images,
  // and switch cleanly to "Made by Kuhle." once real portfolio photos are placed in config.
  const sectionTitle = SITE_CONFIG.portfolioUsesConceptImagery
    ? "Beauty Inspiration."
    : "Made by Kuhle.";

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative w-full bg-[#F3EAE4]/45 border-t border-[#251A1C]/10 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Editorial Heading + Instagram Link */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-14">
          <div>
            <span className="block text-[0.68rem] uppercase tracking-[0.28em] text-[#591B35] font-medium mb-3">
              {SITE_CONFIG.portfolioUsesConceptImagery
                ? "Curated Lookbook & Salon Mood"
                : "Authentic Salon Portfolio"}
            </span>
            <h2
              id="gallery-heading"
              className="font-serif text-[2.75rem] sm:text-[3.8rem] lg:text-[4.5rem] leading-[0.98] tracking-[-0.02em] text-[#251A1C] font-normal"
            >
              {SITE_CONFIG.portfolioUsesConceptImagery ? (
                <>
                  Beauty{" "}
                  <span className="italic font-light text-[#591B35]">
                    Inspiration.
                  </span>
                </>
              ) : (
                sectionTitle
              )}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-8">
            <p className="max-w-sm text-[0.86rem] leading-[1.6] text-[#5F4E51]">
              {SITE_CONFIG.portfolioUsesConceptImagery
                ? "Editorial concept studies illustrating our signature palette. Visit our official Instagram for daily live client sets."
                : "A curated archive of manicures, pedicures, and lash artistry crafted inside our Cape Town studios."}
            </p>
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 border border-[#251A1C]/20 px-4 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#251A1C] transition-colors hover:border-[#591B35] hover:bg-[#591B35] hover:text-[#FAF7F2]"
            >
              <span>{SITE_CONFIG.socials.instagramHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter gallery by beauty category"
          className="flex flex-wrap items-center gap-2 sm:gap-3 border-b border-[#251A1C]/12 pb-5 mb-10"
        >
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-[0.72rem] uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                  active
                    ? "bg-[#591B35] text-[#FAF7F2]"
                    : "bg-transparent text-[#5F4E51] hover:text-[#251A1C]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Masonry-Inspired Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7 items-start"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              // Intentional asymmetric magazine spans across 12-col desktop grid
              const colSpanMap: Record<number, string> = {
                0: "lg:col-span-5",
                1: "lg:col-span-4 lg:mt-10",
                2: "lg:col-span-3",
                3: "lg:col-span-4",
                4: "lg:col-span-5 lg:-mt-8",
                5: "lg:col-span-3 lg:mt-6",
                6: "lg:col-span-4",
                7: "lg:col-span-3 lg:mt-8",
                8: "lg:col-span-5",
              };

              const aspectMap: Record<GalleryItem["aspectClass"], string> = {
                tall: "aspect-[3/4]",
                portrait: "aspect-[4/5]",
                square: "aspect-square",
                wide: "aspect-[16/11]",
              };

              const spanClass = colSpanMap[idx % 9] ?? "lg:col-span-4";
              const ratioClass = aspectMap[item.aspectClass];

              return (
                <motion.figure
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={`${spanClass} group relative`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open full-screen view of ${item.title}`}
                    className={`relative block w-full ${ratioClass} overflow-hidden bg-[#E8DDD5] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#591B35] cursor-pointer`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      style={{ objectPosition: item.focalPoint ?? "center" }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Subtle Editorial Hover Curtain */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#251A1C]/70 via-[#251A1C]/10 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

                    <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center bg-[#FAF7F2]/90 text-[#251A1C] opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 text-[#FAF7F2]">
                      <span className="text-[0.6rem] uppercase tracking-[0.22em] text-[#DCA6AD]">
                        {item.category}
                      </span>
                      <p className="font-serif text-[1.35rem] leading-tight">
                        {item.title}
                      </p>
                    </div>
                  </button>

                  <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                    <div>
                      <p className="font-serif text-[1.2rem] text-[#251A1C]">
                        {item.title}
                      </p>
                      <p className="text-[0.72rem] text-[#5F4E51]">
                        {item.editorialNote}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking({
                          service: item.serviceMatch,
                          designNote: `Gallery Reference: ${item.title}`,
                        })
                      }
                      className="shrink-0 text-[0.66rem] font-medium uppercase tracking-[0.18em] text-[#591B35] hover:underline cursor-pointer"
                    >
                      Request →
                    </button>
                  </figcaption>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Editorial Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery detail: ${activeItem.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#251A1C]/96 backdrop-blur-md text-[#FAF7F2] p-4 sm:p-8"
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.22em] text-[#FAF7F2]/75">
                <span>
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredItems.length).padStart(2, "0")}
                </span>
                <span>·</span>
                <span>{activeItem.category}</span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex items-center gap-2 border border-[#FAF7F2]/25 px-3.5 py-2 text-[0.7rem] uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#251A1C] cursor-pointer"
              >
                <span>Close</span>
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Lightbox Stage */}
            <div className="my-auto mx-auto grid w-full max-w-5xl grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center py-4">
              <div className="lg:col-span-7 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.id}
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="max-h-[58vh] lg:max-h-[72vh] w-auto object-contain"
                  />
                </AnimatePresence>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-4">
                <span className="text-[0.65rem] uppercase tracking-[0.24em] text-[#C2A477]">
                  {activeItem.editorialNote}
                </span>
                <h3 className="font-serif text-[2.2rem] sm:text-[2.75rem] leading-[1.05] font-normal">
                  {activeItem.title}
                </h3>

                <div className="mt-2 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href={buildLookRequestWhatsAppUrl({
                      designName: activeItem.title,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#591B35] px-6 py-3.5 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#591B35]"
                  >
                    <span>Request This Look on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      const chosen = activeItem;
                      closeLightbox();
                      onOpenBooking({
                        service: chosen.serviceMatch,
                        designNote: `Gallery Reference: ${chosen.title}`,
                      });
                    }}
                    className="inline-flex items-center justify-center border border-[#FAF7F2]/30 px-6 py-3.5 text-[0.74rem] uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#251A1C] cursor-pointer"
                  >
                    <span>Book Matching Service</span>
                  </button>

                  <a
                    href={SITE_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2 text-[0.7rem] uppercase tracking-[0.2em] text-[#DCA6AD] hover:text-[#FAF7F2]"
                  >
                    <span>See Live Client Sets on Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Lightbox Footer Controls */}
            <div className="flex items-center justify-between">
              <span className="hidden sm:inline text-[0.68rem] uppercase tracking-[0.18em] text-[#FAF7F2]/55">
                Use ← / → keys or swipe to browse
              </span>
              <div className="flex items-center gap-2.5 ml-auto">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous gallery photograph"
                  className="flex h-11 w-11 items-center justify-center border border-[#FAF7F2]/25 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#251A1C] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next gallery photograph"
                  className="flex h-11 w-11 items-center justify-center border border-[#FAF7F2]/25 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#251A1C] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
