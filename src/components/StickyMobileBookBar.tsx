"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface StickyMobileBookBarProps {
  onOpenBooking: () => void;
}

export default function StickyMobileBookBar({
  onOpenBooking,
}: StickyMobileBookBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[#251A1C]/15 bg-[#FAF7F2]/95 backdrop-blur-md px-4 py-3 shadow-[0_-8px_24px_rgba(37,26,28,0.08)]">
      <button
        type="button"
        onClick={onOpenBooking}
        className="flex w-full items-center justify-between bg-[#591B35] px-5 py-3.5 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-[#FAF7F2] active:bg-[#251A1C]"
      >
        <span>Book Appointment</span>
        <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
      </button>
    </div>
  );
}
