import React from "react";
import Image from "next/image";
import { ShieldCheck, Eye, Sparkles, CheckCircle, Verified } from "lucide-react";

export default function HygieneStandards() {
  const standards = [
    {
      title: "Mandatory Aadhaar Verification",
      desc: "Every cooking partner goes through instant government database checks to verify their primary identity and address.",
    },
    {
      title: "Local Police Verification",
      desc: "We run mandatory, local police station record clearances on all applicants to verify zero criminal histories.",
    },
    {
      title: "Sterile Hygiene Gear Compliance",
      desc: "Our partners wear clean kitchen aprons, hairnets, face masks, and use sanitized chopping boards and knives.",
    },
    {
      title: "Mandatory Hygiene & Cooking Training",
      desc: "Certified hygiene trainers train every partner on hand sanitization, clean food preparation, and cross-contamination prevention.",
    },
  ];

  return (
    <section id="hygiene-safety" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Custom Image */}
          <div className="lg:col-span-5 relative flex justify-center order-last lg:order-first">
            <div className="absolute -inset-4 bg-success/5 rounded-[3rem] blur-2xl -z-10" />
            
            <div className="relative w-full aspect-[4/3] max-w-md lg:max-w-none rounded-[2.5rem] overflow-hidden border border-success/10 shadow-2xl bg-white">
              <Image
                src="/assets/hygiene_cook.png"
                alt="Hygiene trained professional cook in Bengaluru wearing a hairnet and clean apron preparing vegetables safely"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
            
            {/* Absolute Trust badge overlay */}
            <div className="absolute -top-6 -right-4 bg-white border-2 border-success p-3 rounded-2xl shadow-xl flex items-center gap-2">
              <Verified className="w-6 h-6 text-success fill-success/15" />
              <div className="text-left">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-secondary leading-none">Security</p>
                <p className="text-xs font-bold text-dark mt-0.5 leading-none">100% Vetted Gigs</p>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Checklist */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-xs uppercase tracking-wider font-extrabold text-secondary">
              Safety First, Convenience Second
            </span>
            
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark tracking-tight leading-tight">
              Can I Trust This <span className="font-serif italic font-normal text-secondary">Person in My Home?</span>
            </h2>
            
            <p className="text-base sm:text-lg text-dark/70 font-semibold leading-relaxed">
              We understand that inviting someone into your kitchen is a matter of profound trust. That is why Cook'in implements verification standards that are twice as strict as typical delivery gig platforms.
            </p>

            <div className="w-full h-px bg-accent/15 my-6" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {standards.map((std, i) => (
                <div key={i} className="space-y-2 group">
                  <div className="flex items-center gap-2">
                    <span className="p-1 bg-success/10 text-success rounded-lg group-hover:bg-success group-hover:text-white transition-colors duration-200">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </span>
                    <h4 className="font-bold text-dark text-sm font-heading">
                      {std.title}
                    </h4>
                  </div>
                  <p className="text-xs font-semibold text-dark/50 leading-relaxed pl-7">
                    {std.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-[#FFE8B0]/20 rounded-2xl border border-primary/10 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <p className="text-xs font-bold text-dark/75 leading-relaxed">
                <strong>Our Safety Guarantee:</strong> We require all partners to undergo identity match check-ins via selfie matches at the start of every visit, ensuring the correct, background-checked person arrives at your home.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
