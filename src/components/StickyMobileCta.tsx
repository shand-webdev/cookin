"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface StickyMobileCtaProps {
  onOpenBooking: () => void;
}

export default function StickyMobileCta({ onOpenBooking }: StickyMobileCtaProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show the sticky mobile CTA once scrolled down 400px (past hero)
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="fixed bottom-0 left-0 right-0 z-40 lg:hidden p-4 bg-white/95 backdrop-blur-md border-t border-accent/20 shadow-[0_-8px_30px_rgb(0,0,0,0.06)]"
        >
          <div className="max-w-md mx-auto flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-success text-[10px] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 fill-success/10" />
                <span>Verified</span>
              </div>
              <p className="text-xs font-bold text-dark mt-0.5 leading-none">Dinner is Handled</p>
              <p className="text-[10px] text-dark/50 mt-1 leading-none">Fresh home-cooked food</p>
            </div>
            
            <button
              onClick={onOpenBooking}
              className="flex-1 bg-primary hover:bg-primary/95 active:scale-[0.98] text-dark font-bold text-sm py-3 px-5 rounded-xl shadow-md shadow-primary/20 hover:shadow-lg transition-all duration-200 text-center flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-secondary fill-secondary/10" />
              <span>Book Dinner Now</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
