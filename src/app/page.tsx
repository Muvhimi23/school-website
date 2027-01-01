"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BrandStatement from "@/components/BrandStatement";
import ServicesMenu from "@/components/ServicesMenu";
import NailLookbook from "@/components/NailLookbook";
import PortfolioGallery from "@/components/PortfolioGallery";
import AcademySection from "@/components/AcademySection";
import OurStory from "@/components/OurStory";
import LocationsContact from "@/components/LocationsContact";
import Footer from "@/components/Footer";
import BookingDrawer, { BookingPreselect } from "@/components/BookingDrawer";
import StickyMobileBookBar from "@/components/StickyMobileBookBar";

export default function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreselect, setBookingPreselect] = useState<
    BookingPreselect | undefined
  >(undefined);

  const handleOpenBooking = (preselect?: BookingPreselect) => {
    setBookingPreselect(preselect);
    setBookingOpen(true);
  };

  return (
    <>
      <Navbar onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        <HeroSection onOpenBooking={handleOpenBooking} />
        <BrandStatement />
        <ServicesMenu onOpenBooking={handleOpenBooking} />
        <NailLookbook onOpenBooking={handleOpenBooking} />
        <PortfolioGallery onOpenBooking={handleOpenBooking} />
        <AcademySection />
        <OurStory />
        <LocationsContact onOpenBooking={handleOpenBooking} />
      </main>

      <Footer onOpenBooking={() => handleOpenBooking()} />

      <StickyMobileBookBar onOpenBooking={() => handleOpenBooking()} />

      <BookingDrawer
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preselect={bookingPreselect}
      />
    </>
  );
}
