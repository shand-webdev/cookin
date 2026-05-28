"use client";

import React, { useState, useEffect } from "react";
import { CookingPot, Menu, X, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface HeaderProps {
  onOpenBooking: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#why-cookin", label: "Why Cook'in" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#whats-included", label: "What's Included" },
    { href: "#hygiene-safety", label: "Hygiene & Trust" },
    { href: "#become-partner", label: "Earn by Cooking" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-warm-bg/90 backdrop-blur-md border-b border-accent/10 py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="p-2 rounded-xl bg-primary text-dark group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
              <CookingPot className="w-6 h-6" />
            </span>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-extrabold font-heading tracking-tight text-dark leading-none">
                Cook'in
              </span>
              <span className="text-[10px] font-semibold text-secondary tracking-widest uppercase mt-0.5 leading-none">
                Bengaluru
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-dark/75 hover:text-dark transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Call to Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-success bg-success/10 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Aadhaar Verified</span>
            </div>
            <button
              onClick={onOpenBooking}
              className="bg-primary hover:bg-primary/95 text-dark font-bold px-5 py-2.5 rounded-full text-sm shadow-md shadow-primary/10 hover:shadow-lg transition-all duration-300"
            >
              Book Your Dinner
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-accent/20 text-dark transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black/45 backdrop-blur-sm lg:hidden"
            />

            {/* Content Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 z-30 w-4/5 max-w-xs bg-warm-bg border-l border-accent/15 p-8 flex flex-col justify-between lg:hidden"
            >
              <div className="space-y-8 mt-16">
                <a
                  href="#"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 group pb-6 border-b border-accent/10"
                >
                  <span className="p-2 rounded-xl bg-primary text-dark flex items-center justify-center">
                    <CookingPot className="w-6 h-6" />
                  </span>
                  <span className="text-xl font-extrabold font-heading text-dark">Cook'in</span>
                </a>

                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-base font-bold text-dark/80 hover:text-dark transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-success bg-success/10 p-3 rounded-2xl justify-center">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <span>Aadhaar & Police Verified Partners</span>
                </div>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full bg-primary hover:bg-primary/95 text-dark font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-primary/10 transition-all duration-300 text-center"
                >
                  Book Your Dinner
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
