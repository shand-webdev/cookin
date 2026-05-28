import React from "react";
import { ShieldCheck, UserCheck, Search, Sparkles, Star, MapPin } from "lucide-react";

export default function TrustBar() {
  const trustItems = [
    { label: "Aadhaar Verified", icon: ShieldCheck, desc: "Identity secured" },
    { label: "Police Verified", icon: UserCheck, desc: "Criminal checks clear" },
    { label: "Background Checked", icon: Search, desc: "References vetted" },
    { label: "Hygiene Trained", icon: Sparkles, desc: "Hairnet & glove wearers" },
    { label: "4.9★ Average Rating", icon: Star, desc: "Bengaluru's top choice" },
    { label: "Active in Bengaluru", icon: MapPin, desc: "Ready near you" },
  ];

  return (
    <div className="relative z-10 w-full px-6 md:px-8 -mt-6 md:-mt-8">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl border border-accent/20 shadow-xl shadow-dark/5 p-6 md:p-8">
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xs uppercase tracking-wider font-extrabold text-secondary">
              Our Vetting Promise
            </h3>
            <p className="text-lg font-bold text-dark font-heading mt-0.5">
              Trust is Our Real Product
            </p>
          </div>
          
          <div className="w-px h-12 bg-accent/20 hidden md:block" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 w-full lg:w-auto flex-1">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex flex-col items-center text-center p-3 rounded-2xl hover:bg-warm-bg/50 transition-colors duration-200 group"
                >
                  <span className="p-2 rounded-xl bg-success/10 text-success group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-bold text-dark mt-2.5 leading-none">
                    {item.label}
                  </span>
                  <span className="text-[9px] font-semibold text-dark/40 mt-1 leading-none">
                    {item.desc}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
