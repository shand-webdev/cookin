import React from "react";
import { Laptop, Heart, Flame, ShieldAlert, Users, Compass, Smile } from "lucide-react";

export default function WhoIsItFor() {
  const cards = [
    {
      title: "Working Professionals",
      desc: "No time or energy to chop vegetables and cook after a 10-hour work day. Skip the unhealthy takeouts.",
      outcome: "Come home to hot, fresh, custom dinners waiting for you.",
      icon: Laptop,
      color: "bg-orange-50 border-orange-100/50 hover:border-orange-300",
      iconColor: "bg-orange-100 text-orange-600",
    },
    {
      title: "Young Couples",
      desc: "End the daily debate over 'What should we order?' Enjoy fresh home-cooked meals together without chore arguments.",
      outcome: "More quality time together, zero dishwashing backlog.",
      icon: Heart,
      color: "bg-rose-50 border-rose-100/50 hover:border-rose-300",
      iconColor: "bg-rose-100 text-rose-600",
    },
    {
      title: "Senior Citizens",
      desc: "Get healthy, oil-restricted, low-sodium meals prepared safely in your kitchen. No need to lift heavy pots.",
      outcome: "Nourishing, easily digestible regional cuisine made with love.",
      icon: Smile,
      color: "bg-emerald-50 border-emerald-100/50 hover:border-emerald-300",
      iconColor: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "New Parents",
      desc: "One less major responsibility to worry about every single day. Keep your energy for your baby.",
      outcome: "Wholesome, lactation-friendly, and nutrient-dense home meals.",
      icon: Users,
      color: "bg-indigo-50 border-indigo-100/50 hover:border-indigo-300",
      iconColor: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "Students & PG Residents",
      desc: "Tired of repetitive, tasteless hostel mess food? Get clean, affordable, home-style comfort food cooked right near you.",
      outcome: "Authentic regional taste that makes you feel close to home.",
      icon: Compass,
      color: "bg-amber-50 border-amber-100/50 hover:border-amber-300",
      iconColor: "bg-amber-100 text-amber-600",
    },
    {
      title: "Busy Families",
      desc: "Nourish your growing children with healthy, preservative-free home-cooked meals every day. Feeds everyone together.",
      outcome: "A peaceful dining table, happy kids, and zero kitchen stress.",
      icon: Flame,
      color: "bg-blue-50 border-blue-100/50 hover:border-blue-300",
      iconColor: "bg-blue-100 text-blue-600",
    },
  ];

  return (
    <section id="who-is-it-for" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 md:mb-20">
          <span className="text-xs uppercase tracking-wider font-extrabold text-secondary">
            Who We Care For
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Designed For <span className="font-serif italic font-normal text-secondary">Every Lifestyle</span>
          </h2>
          <p className="text-base md:text-lg text-dark/60 font-medium">
            Whether you are racing between meetings, managing a toddler, or simply resting, Cook'in fits into your life to handle your biggest daily worry.
          </p>
        </div>

        {/* Audience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${card.color} hover:shadow-md`}
              >
                <div className="space-y-4">
                  <span className={`p-2.5 rounded-2xl inline-block ${card.iconColor}`}>
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </span>
                  
                  <h3 className="text-xl font-bold font-heading text-dark">
                    {card.title}
                  </h3>
                  
                  <p className="text-sm font-semibold text-dark/60 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-dark/5">
                  <p className="text-xs font-extrabold text-dark leading-tight flex items-start gap-1">
                    <span className="text-success shrink-0 font-extrabold">✓</span>
                    <span>{card.outcome}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
