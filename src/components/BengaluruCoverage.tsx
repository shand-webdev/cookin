import React from "react";
import { MapPin, ShieldCheck } from "lucide-react";

export default function BengaluruCoverage() {
  const areas = [
    { name: "HSR Layout", active: "50+ Vetted Partners" },
    { name: "Koramangala", active: "40+ Vetted Partners" },
    { name: "Indiranagar", active: "35+ Vetted Partners" },
    { name: "Whitefield", active: "60+ Vetted Partners" },
    { name: "JP Nagar", active: "30+ Vetted Partners" },
    { name: "Jayanagar", active: "25+ Vetted Partners" },
    { name: "Bellandur", active: "45+ Vetted Partners" },
    { name: "Hebbal", active: "20+ Vetted Partners" },
    { name: "Electronic City", active: "40+ Vetted Partners" },
    { name: "Marathahalli", active: "30+ Vetted Partners" },
    { name: "Malleshwaram", active: "15+ Vetted Partners" },
    { name: "Sadashivanagar", active: "12+ Vetted Partners" },
  ];

  return (
    <section id="bengaluru-coverage" className="py-20 md:py-24 bg-[#FFE8B0]/5 border-t border-accent/15">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-wider font-extrabold text-secondary">
            Local Operations
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Active Across <span className="font-serif italic font-normal text-secondary">Bengaluru</span>
          </h2>
          <p className="text-base md:text-lg text-dark/60 font-medium">
            We are rapidly expanding neighborhood hubs to keep matching speeds fast and verify local emergency redundancies.
          </p>
        </div>

        {/* Areas Chips Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {areas.map((area) => (
            <div
              key={area.name}
              className="p-4 bg-white border border-accent/15 hover:border-primary/20 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-3.5 group"
            >
              <span className="p-2.5 bg-accent/20 text-secondary rounded-xl group-hover:scale-105 transition-transform duration-300 shrink-0">
                <MapPin className="w-4 h-4 stroke-[2]" />
              </span>
              <div className="text-left min-w-0">
                <p className="font-bold text-dark text-sm truncate font-heading leading-tight">
                  {area.name}
                </p>
                <p className="text-[10px] font-semibold text-success mt-0.5 leading-none flex items-center gap-0.5">
                  <ShieldCheck className="w-3 h-3 shrink-0" />
                  <span>{area.active}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Localized statement */}
        <div className="mt-16 text-center max-w-md mx-auto p-4 bg-white rounded-2xl border border-accent/10 shadow-sm">
          <p className="text-xs font-semibold text-dark/60">
            📍 Don't see your neighborhood?
          </p>
          <p className="text-[11px] text-dark/40 mt-1 leading-normal">
            We are opening hubs weekly. Standard matching is currently guaranteed for properties within 5km of ORR, Sarjapur, and Indiranagar.
          </p>
        </div>

      </div>
    </section>
  );
}
