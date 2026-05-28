"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="relative pt-24 md:pt-36 pb-16 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FFE8B0]/25 via-warm-bg to-warm-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8 text-left z-10">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/15 text-secondary border border-primary/20 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 text-secondary fill-secondary/15" />
              <span>Bengaluru's First Home Cooking Platform</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-dark tracking-tight leading-[1.08]">
                Come Home To
                <span className="font-serif font-normal italic text-secondary block mt-1 sm:mt-2">
                  Fresh Food.
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-serif text-dark/60 font-medium italic mt-2">
                Fresh Home-Cooked Food. Without Cooking.
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-dark/70 font-medium leading-relaxed max-w-xl"
            >
              Get verified, background-checked partners who arrive at your home and prepare hot, customized meals in your own kitchen. No shopping, no cutting, and we clean up the utensils. 
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                onClick={onOpenBooking}
                className="bg-primary hover:bg-primary/95 active:scale-[0.98] text-dark font-bold px-8 py-4 rounded-2xl text-base shadow-xl shadow-primary/20 hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Book Your First Dinner</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <a
                href="#become-partner"
                className="border-2 border-dark/15 hover:border-dark/30 hover:bg-dark/5 text-dark font-bold px-8 py-4 rounded-2xl text-base text-center transition-all duration-300"
              >
                Earn by Cooking
              </a>
            </motion.div>

            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-3 text-sm text-dark/60 font-semibold pt-4"
            >
              <div className="flex items-center gap-1.5 text-success bg-success/10 px-3 py-1 rounded-full text-xs">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Aadhaar & Police Verified Partners</span>
              </div>
              <span className="w-1.5 h-1.5 rounded-full bg-dark/20" />
              <span>4.9★ Average Rating</span>
            </motion.div>
          </div>

          {/* Right Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative flex justify-center"
          >
            {/* Background design accents */}
            <div className="absolute -inset-4 bg-accent/25 rounded-[3rem] blur-2xl -z-10 animate-pulse-subtle" />
            <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-primary/10 blur-xl" />

            <div className="relative w-full aspect-[4/3] max-w-lg lg:max-w-none rounded-[2.5rem] overflow-hidden border border-accent/25 shadow-2xl bg-white">
              <Image
                src="/assets/hero_family.png"
                alt="A warm Bengaluru Indian family enjoying a fresh home-cooked dinner together around a sunlit wooden table"
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Float trust badge */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-accent/15 shadow-xl flex items-center gap-3">
              <div className="p-2.5 bg-accent/30 rounded-xl text-secondary">
                <ShieldCheck className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <p className="text-xs font-bold text-dark leading-none">Can I trust this person in my home?</p>
                <p className="text-[10px] text-dark/60 mt-1 leading-none">Absolutely. Every cooking partner has clean police & background reports.</p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
