import React from "react";
import { AlertCircle, CheckCircle2, ChevronRight, Ban, HelpCircle, Utensils, Heart } from "lucide-react";

export default function WhyCookin() {
  const frustrations = [
    { text: "Oily & high-sodium restaurant food", icon: AlertCircle },
    { text: "Cold deliveries after 45 minutes in traffic", icon: AlertCircle },
    { text: "Mountains of single-use plastic containers to discard", icon: AlertCircle },
    { text: "Inflated prices, surge fees, and tax markups", icon: AlertCircle },
    { text: "Zero customization—stuck with rigid recipes", icon: AlertCircle },
  ];

  const outcomes = [
    { text: "100% control over oil, spice, and salt levels", icon: CheckCircle2 },
    { text: "Served hot, straight from your stove to your plate", icon: CheckCircle2 },
    { text: "Zero plastic packaging—uses your own clean dinnerware", icon: CheckCircle2 },
    { text: "Highly affordable, wholesome home cooking for family size", icon: CheckCircle2 },
    { text: "Customized to your exact taste, diet, and mood every day", icon: CheckCircle2 },
  ];

  return (
    <section id="why-cookin" className="py-20 md:py-28 bg-warm-bg scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 md:mb-20">
          <span className="text-xs uppercase tracking-wider font-extrabold text-secondary">
            The Daily Dilemma
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Tired Of Ordering Food <span className="font-serif italic font-normal text-secondary">Every Day?</span>
          </h2>
          <p className="text-base md:text-lg text-dark/60 font-medium">
            We love convenience, but delivery apps have compromised our health, budget, and appetite. Here is why the shift is happening.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
          
          {/* Pain Points (Delivery Apps) */}
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-accent/15 shadow-md flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="p-2.5 bg-red-100 text-red-600 rounded-xl">
                  <Ban className="w-6 h-6" />
                </span>
                <div>
                  <h3 className="text-xl font-bold font-heading text-dark">
                    Daily Food Delivery Apps
                  </h3>
                  <p className="text-xs text-dark/40 font-semibold uppercase tracking-wider">
                    The compromises you make
                  </p>
                </div>
              </div>
              
              <div className="w-full h-px bg-accent/10" />

              <ul className="space-y-4">
                {frustrations.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <li key={index} className="flex items-start gap-3.5 group">
                      <Icon className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold text-dark/70 group-hover:text-dark transition-colors duration-200">
                        {item.text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-accent/10 flex items-center gap-2 text-xs font-bold text-red-500">
              <HelpCircle className="w-4 h-4" />
              <span>It feels convenient, but leaves you feeling sluggish & regretful.</span>
            </div>
          </div>

          {/* Solution (Cook'in Outcomes) */}
          <div className="bg-[#FFE8B0]/30 rounded-3xl p-8 md:p-10 border border-primary/20 shadow-lg shadow-accent/5 flex flex-col justify-between relative overflow-hidden">
            {/* Background blur highlight */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="p-2.5 bg-success/20 text-success rounded-xl">
                  <Heart className="w-6 h-6 fill-success/10" />
                </span>
                <div>
                  <h3 className="text-xl font-bold font-heading text-dark">
                    Coming Home To Cook'in
                  </h3>
                  <p className="text-xs text-secondary font-bold uppercase tracking-wider">
                    Wholesome Home Comfort
                  </p>
                </div>
              </div>

              <div className="w-full h-px bg-primary/10" />

              <ul className="space-y-4">
                {outcomes.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <li key={index} className="flex items-start gap-3.5 group">
                      <Icon className="w-5 h-5 text-success shrink-0 mt-0.5" />
                      <span className="text-sm font-bold text-dark group-hover:text-secondary transition-colors duration-200">
                        {item.text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-primary/15 flex items-center gap-2 text-xs font-extrabold text-success">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Ghar ka khana, fresh home ingredients, zero plastic, maximum health.</span>
            </div>
          </div>

        </div>

        {/* Short strategic transition summary */}
        <div className="mt-16 text-center max-w-xl mx-auto p-5 bg-[#FFE8B0]/20 rounded-2xl border border-primary/10">
          <p className="text-sm font-bold text-dark">
            🌿 "I don't have to worry about dinner anymore."
          </p>
          <p className="text-xs text-dark/60 mt-1">
            Enjoy wholesome home cooking prepared hot in your kitchen on your own schedule.
          </p>
        </div>

      </div>
    </section>
  );
}
