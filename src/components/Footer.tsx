import React from "react";
import { CookingPot, ShieldCheck, Heart, Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white pt-20 pb-10 font-sans border-t border-accent/15">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          
          {/* Logo & Narrative Column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <a href="#" className="flex items-center gap-2 group">
              <span className="p-2.5 rounded-xl bg-primary text-dark flex items-center justify-center">
                <CookingPot className="w-6 h-6" />
              </span>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-extrabold font-heading tracking-tight leading-none text-white">
                  Cook'in
                </span>
                <span className="text-[10px] font-semibold text-primary tracking-widest uppercase mt-0.5 leading-none">
                  Bengaluru
                </span>
              </div>
            </a>
            
            <p className="text-sm font-semibold text-white/50 leading-relaxed max-w-sm">
              Fresh home-cooked food made right in your kitchen, exactly to your taste, oil, and health preferences. Background-checked and hygiene-trained partners serving Bengaluru.
            </p>

            <div className="inline-flex items-center gap-2 bg-success/15 text-success border border-success/20 px-3 py-1.5 rounded-full text-xs font-bold">
              <ShieldCheck className="w-4 h-4 fill-success/10" />
              <span>100% Aadhaar & Police Verified Partners</span>
            </div>
          </div>

          {/* Nav Links Column */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-primary font-heading">
              Our Platform
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Why Cook'in?", href: "#why-cookin" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "What's Included", href: "#whats-included" },
                { label: "Hygiene & Trust", href: "#hygiene-safety" },
                { label: "Become Partner", href: "#become-partner" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm font-semibold text-white/60 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Service Coordinates Column */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-primary font-heading">
              Contact & Support
            </h4>
            
            <div className="space-y-3.5">
              <div className="flex items-center gap-3 text-sm font-semibold text-white/60">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>HSR Layout Sector 2, Outer Ring Road, Bengaluru</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm font-semibold text-white/60">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+91-80-COOKIN-NOW (266546)</span>
              </div>

              <div className="flex items-center gap-3 text-sm font-semibold text-white/60">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>care@cookin.in</span>
              </div>
            </div>

            <button
              onClick={onOpenBooking}
              className="w-full bg-primary hover:bg-primary/95 text-dark font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-primary/10 transition-all duration-300 text-center text-sm"
            >
              Book Your First Dinner
            </button>
          </div>

        </div>

        {/* Bottom copyright block */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold text-white/40">
          <p>© {currentYear} Cook'in Technologies Private Limited. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>in Bengaluru, Karnataka</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
