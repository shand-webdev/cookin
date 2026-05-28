"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import WhyCookin from "@/components/WhyCookin";
import HowItWorks from "@/components/HowItWorks";
import WhoIsItFor from "@/components/WhoIsItFor";
import WhatsIncluded from "@/components/WhatsIncluded";
import MealTypes from "@/components/MealTypes";
import ComparisonTable from "@/components/ComparisonTable";
import HygieneStandards from "@/components/HygieneStandards";
import BengaluruCoverage from "@/components/BengaluruCoverage";
import BecomePartner from "@/components/BecomePartner";
import Testimonials from "@/components/Testimonials";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import StickyMobileCta from "@/components/StickyMobileCta";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="min-h-screen bg-warm-bg flex flex-col font-sans selection:bg-primary/30 selection:text-dark">
      {/* Navigation Header */}
      <Header onOpenBooking={handleOpenBooking} />

      {/* Main Sections */}
      <main className="flex-1">
        {/* Section 1: Hero */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* Section 2: Trust Badging Bar */}
        <TrustBar />

        {/* Section 3: Why Cook'in Exists */}
        <WhyCookin />

        {/* Section 4: How It Works */}
        <HowItWorks />

        {/* Section 5: Who Is It For */}
        <WhoIsItFor />

        {/* Section 6: What's Included & Not Included */}
        <WhatsIncluded />

        {/* Section 7: Meal & Service Showcase */}
        <MealTypes />

        {/* Section 8: Delivery Apps vs Cook'in Outcomes Comparison */}
        <ComparisonTable />

        {/* Section 9: Hygiene, Verification & Safety Standards */}
        <HygieneStandards />

        {/* Section 10: Bengaluru Operations & Coverage neighborhood grid */}
        <BengaluruCoverage />

        {/* Section 11: Become a Gig Partner */}
        <BecomePartner />

        {/* Section 12: Customer Testimonials */}
        <Testimonials />

        {/* Section 13: FAQ friction remover accordion */}
        <FaqSection />

        {/* Section 14: Final CTA emotionally resonant banner */}
        <section className="relative py-24 md:py-36 bg-dark text-white overflow-hidden text-center border-t border-accent/15">
          {/* Subtle background ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl -z-10" />
          
          <div className="max-w-4xl mx-auto px-6 md:px-8 space-y-8 z-10">
            <span className="text-xs uppercase tracking-widest font-extrabold text-primary">
              Your Dinners are Handled
            </span>
            
            <h2 className="text-4xl md:text-6xl font-extrabold font-heading tracking-tight leading-tight max-w-3xl mx-auto">
              Stop Ordering Food. <br />
              <span className="font-serif italic font-normal text-primary mt-2 block">
                Start Coming Home To It.
              </span>
            </h2>
            
            <p className="text-base sm:text-lg text-white/60 font-semibold max-w-xl mx-auto leading-relaxed">
              Fresh home ingredients. Wholesome kitchen aromas. Background-verified neighbors. Experience the daily comfort of authentic ghar ka khana.
            </p>
            
            <div className="pt-4">
              <button
                onClick={handleOpenBooking}
                className="bg-primary hover:bg-primary/95 active:scale-[0.98] text-dark font-extrabold px-10 py-5 rounded-2xl text-lg shadow-xl shadow-primary/25 hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                Book Your First Dinner
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Sticky Bottom CTA for Mobile devices */}
      <StickyMobileCta onOpenBooking={handleOpenBooking} />

      {/* Stateful Multi-step interactive Booking Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={handleCloseBooking} />
    </div>
  );
}
