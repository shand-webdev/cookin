import React from "react";
import { SearchCheck, ShieldAlert, BadgeCheck, UtensilsCrossed, CalendarClock, ChefHat } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Choose Your Meal",
      desc: "Select what you want to eat tomorrow or today. Specify your cuisine preference, spice level, and oil limits.",
      sub: "No rigid recipes—we cook what you crave.",
      icon: CalendarClock,
    },
    {
      num: "02",
      title: "Vetted Partner Arrives",
      desc: "A background-verified, Aadhaar-checked cooking partner arrives at your door equipped with professional hygiene gear.",
      sub: "Wearing face masks, aprons, and hairnets.",
      icon: ChefHat,
    },
    {
      num: "03",
      title: "Fresh Dinner is Served",
      desc: "Your meal is prepared hot in your kitchen. We wash the cooking utensils used and leave your counters sparkling.",
      sub: "Sit down to delicious ghar ka khana.",
      icon: UtensilsCrossed,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-[#FFE8B0]/10 border-y border-accent/15 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 md:mb-20">
          <span className="text-xs uppercase tracking-wider font-extrabold text-secondary">
            Three Wholesome Steps
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            How It <span className="font-serif italic font-normal text-secondary">Works</span>
          </h2>
          <p className="text-base md:text-lg text-dark/60 font-medium">
            We've stripped away the complexity of traditional services. No contract negotiations, no broker fees—just fresh food on demand.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 relative">
          
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[28%] left-[10%] right-[10%] h-0.5 border-t-2 border-dashed border-accent/35 -z-10" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white rounded-3xl p-8 border border-accent/10 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 flex flex-col justify-between relative group"
              >
                <div>
                  {/* Icon & Number Badge */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="p-3 bg-accent/20 text-secondary rounded-2xl group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </span>
                    <span className="text-5xl font-black font-heading text-accent/35 leading-none">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-dark mb-3">
                    {step.title}
                  </h3>
                  
                  <p className="text-sm font-semibold text-dark/60 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-accent/5 flex items-center gap-1.5 text-xs font-bold text-secondary">
                  <BadgeCheck className="w-4 h-4 text-success" />
                  <span>{step.sub}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
