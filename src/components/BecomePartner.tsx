import React from "react";
import Image from "next/image";
import { Handshake, CalendarRange, Landmark, ShieldCheck, ArrowUpRight } from "lucide-react";

export default function BecomePartner() {
  const benefits = [
    {
      title: "Earn on Your Schedule",
      desc: "Work whenever you want. Set your availability weekly and accept only the visits that fit your calendar.",
      icon: CalendarRange,
    },
    {
      title: "Weekly Payouts Guaranteed",
      desc: "No month-end waiting. Get your cooking earnings directly deposited into your bank account every single week.",
      icon: Landmark,
    },
    {
      title: "Gigs in Your Local Area",
      desc: "Choose only nearby households. Avoid long commutes across Bengaluru and work right inside your neighborhood.",
      icon: Handshake,
    },
    {
      title: "Complete Control & Dignity",
      desc: "You are the boss. Accept or decline requests instantly with zero penalty. Our guidelines guarantee workspace respect.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="become-partner" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="bg-[#FFE8B0]/20 rounded-[3rem] p-8 md:p-16 border border-primary/20 shadow-xl shadow-accent/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="text-xs uppercase tracking-wider font-extrabold text-secondary">
                Empowering Local Cooks
              </span>
              
              <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark tracking-tight leading-tight">
                Love Cooking? <span className="font-serif italic font-normal text-secondary">Earn On Your Own Schedule.</span>
              </h2>
              
              <p className="text-base sm:text-lg text-dark/70 font-semibold leading-relaxed">
                Become a Cook'in Partner. We don't hire employees or lock you into rigid kitchen shifts. We connect you with nearby families looking for clean, healthy home food, allowing you to run your own micro-business.
              </p>

              <div className="w-full h-px bg-primary/10 my-6" />

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {benefits.map((benefit, idx) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={idx} className="space-y-2 group">
                      <div className="flex items-center gap-2.5">
                        <span className="p-2 bg-primary/20 text-secondary rounded-xl group-hover:bg-primary group-hover:text-dark transition-colors duration-200 shrink-0">
                          <Icon className="w-4 h-4 stroke-[2.5]" />
                        </span>
                        <h4 className="font-bold text-dark text-sm font-heading">
                          {benefit.title}
                        </h4>
                      </div>
                      <p className="text-xs font-semibold text-dark/50 leading-relaxed pl-9">
                        {benefit.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Call to action */}
              <div className="pt-6">
                <a
                  href="https://wa.me/918076543210?text=Hi%20Cookin,%20I%20want%20to%20apply%20as%20a%20Cooking%20Partner%20in%20Bangalore."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-dark hover:bg-dark/95 active:scale-[0.98] text-white font-bold px-8 py-4 rounded-2xl text-base shadow-lg shadow-dark/20 transition-all duration-300"
                >
                  <span>Apply as Cooking Partner</span>
                  <ArrowUpRight className="w-5 h-5 text-primary" />
                </a>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="absolute -inset-4 bg-primary/5 rounded-[3rem] blur-2xl -z-10" />
              
              <div className="relative w-full aspect-[4/5] max-w-sm rounded-[2.5rem] overflow-hidden border border-accent/25 shadow-2xl bg-white">
                <Image
                  src="/assets/become_cook.png"
                  alt="A happy, warm local home cook in Bengaluru smiling while holding a fresh plate of home-cooked food"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
