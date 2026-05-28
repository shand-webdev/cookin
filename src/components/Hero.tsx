"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Sparkles, ChefHat, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const benefitChips = [
    { text: "Prepared In Your Kitchen", icon: ChefHat },
    { text: "Customized To Your Taste", icon: Sparkles },
    { text: "Verified Cooks", icon: ShieldCheck },
    { text: "Available In 20 Minutes", icon: Clock },
  ];

  return (
    <section className="relative pt-24 md:pt-36 pb-16 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FFE8B0]/25 via-warm-bg to-warm-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column: 5 Columns (approx 41.6% width) */}
          <div className="lg:col-span-5 space-y-6 md:space-y-8 text-left z-10">
            
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/15 text-secondary border border-primary/20 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 text-secondary fill-secondary/15" />
              <span>Bengaluru's Premier Home Cooking</span>
            </motion.div>

            {/* Headlines & Subheadlines */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-dark tracking-tight leading-[1.08]">
                Home Cooking <br />
                <span className="font-serif font-normal italic text-secondary block mt-1">
                  In Bangalore
                </span>
              </h1>
              
              <div className="space-y-4">
                <p className="text-lg sm:text-xl font-bold text-dark/80 leading-relaxed font-heading">
                  Come home to fresh food every day.
                </p>
                <p className="text-sm sm:text-base font-semibold text-dark/60 leading-relaxed">
                  Verified cooks arrive at your home and prepare meals in your own kitchen, exactly the way you like them.
                </p>
                <p className="text-base sm:text-lg font-extrabold text-secondary flex items-center gap-2 font-heading">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
                  </span>
                  <span>Available in as little as 20 minutes.</span>
                </p>
              </div>
            </motion.div>

            <div className="w-full h-px bg-accent/15" />

            {/* Horizontal Airbnb-style benefit chips */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-3"
            >
              <div className="flex flex-wrap gap-2.5">
                {benefitChips.map((chip, idx) => {
                  const Icon = chip.icon;
                  return (
                    <div
                      key={idx}
                      className="inline-flex items-center gap-2 bg-accent/20 px-3.5 py-2 rounded-xl text-xs font-bold text-dark shadow-sm border border-accent/10"
                    >
                      <Icon className="w-4 h-4 text-secondary shrink-0" />
                      <span>{chip.text}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* CTAs & Trust Signal */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-3"
            >
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={onOpenBooking}
                  className="bg-primary hover:bg-primary/95 active:scale-[0.98] text-dark font-bold px-8 py-4 rounded-2xl text-base shadow-xl shadow-primary/20 hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book A Cook</span>
                </button>
                <a
                  href="#become-partner"
                  className="border-2 border-dark/15 hover:border-dark/30 hover:bg-dark/5 text-dark font-bold px-8 py-4 rounded-2xl text-base text-center transition-all duration-300"
                >
                  Become A Cook
                </a>
              </div>
              
              {/* Understated elegant trust line */}
              <p className="text-xs font-bold text-dark/45 tracking-wide pt-1">
                ✓ Serving Koramangala • HSR • Whitefield • Indiranagar
              </p>
            </motion.div>
          </div>

          {/* Right Visual Column: 7 Columns (approx 58.3% width) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 relative flex justify-center w-full"
          >
            {/* Glowing background ring */}
            <div className="absolute -inset-4 bg-accent/15 rounded-[3rem] blur-3xl -z-10 animate-pulse-subtle" />

            <div className="relative w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden border border-accent/20 shadow-2xl bg-white">
              <Image
                src="/assets/hero_cook.png"
                alt="Vetted trustworthy Indian female cooking partner wearing clean hairnet and yellow apron standing with hands folded in Namaste. In soft focus behind her, a happy couple enjoys their fresh home meal."
                fill
                priority
                className="object-cover hover:scale-[1.01] transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 55vw"
              />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
