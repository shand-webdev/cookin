import React from "react";
import { Check, X, ShieldAlert, Sparkles } from "lucide-react";

export default function WhatsIncluded() {
  const included = [
    "Complete meal preparation and execution",
    "Vegetable washing, peeling, and chopping",
    "Fresh chapati, phulka, or roti rolling & puffing",
    "Post-cooking kitchen counter wiping & gas stove cleaning",
    "Deep cleaning of all utensils used during the cooking process",
    "Custom recipe alterations during cooking (oil, spice, salt)",
  ];

  const excluded = [
    "Grocery shopping or procurement of raw ingredients",
    "Deep cleaning of the entire kitchen, chimney, or exhaust fans",
    "Washing old sink backlogs of dishes from previous meals",
    "Large event catering or cooking for parties larger than 12 guests",
    "Cleaning of dining tables, floors, or general house cleaning",
    "Ironing, dusting, or other domestic helper chores",
  ];

  return (
    <section id="whats-included" className="py-20 md:py-28 bg-[#FFE8B0]/5 border-t border-accent/15 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 md:mb-20">
          <span className="text-xs uppercase tracking-wider font-extrabold text-secondary">
            Absolute Transparency
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Setting the <span className="font-serif italic font-normal text-secondary">Right Expectations</span>
          </h2>
          <p className="text-base md:text-lg text-dark/60 font-medium">
            To make this relationship successful and stress-free, we define exactly what falls under our standard home-cooking visits.
          </p>
        </div>

        {/* Comparison Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
          
          {/* Included (Green/Success Card) */}
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-success/20 shadow-md flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="p-2.5 bg-success/10 text-success rounded-xl">
                  <Check className="w-6 h-6 stroke-[3]" />
                </span>
                <div>
                  <h3 className="text-xl font-bold font-heading text-dark">
                    What is Included
                  </h3>
                  <p className="text-xs text-success font-bold uppercase tracking-wider">
                    Our standard service promise
                  </p>
                </div>
              </div>
              
              <div className="w-full h-px bg-success/10" />

              <ul className="space-y-4">
                {included.map((item, index) => (
                  <li key={index} className="flex items-start gap-3.5 group">
                    <span className="p-1 bg-success/10 text-success rounded-lg shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-sm font-bold text-dark/70 group-hover:text-dark transition-colors duration-200">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-accent/10 flex items-center gap-2 text-xs font-bold text-success">
              <Sparkles className="w-4 h-4 text-success" />
              <span>Leaves your kitchen smelling amazing and looking perfectly neat!</span>
            </div>
          </div>

          {/* Excluded (Red/Charcoal Card) */}
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-accent/15 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="p-2.5 bg-accent/25 text-dark/60 rounded-xl">
                  <X className="w-6 h-6 stroke-[3]" />
                </span>
                <div>
                  <h3 className="text-xl font-bold font-heading text-dark">
                    What is Not Included
                  </h3>
                  <p className="text-xs text-dark/40 font-semibold uppercase tracking-wider">
                    Outside our service scope
                  </p>
                </div>
              </div>
              
              <div className="w-full h-px bg-accent/10" />

              <ul className="space-y-4">
                {excluded.map((item, index) => (
                  <li key={index} className="flex items-start gap-3.5 group">
                    <span className="p-1 bg-red-50 text-red-500 rounded-lg shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-sm font-semibold text-dark/60 group-hover:text-dark/80 transition-colors duration-200">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-accent/10 flex items-center gap-2 text-xs font-semibold text-dark/50">
              <ShieldAlert className="w-4 h-4 text-secondary shrink-0" />
              <span>Clarified to safeguard the dignity and working hours of our partners.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
