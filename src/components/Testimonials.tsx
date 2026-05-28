import React from "react";
import { Quote, Star, ShieldCheck } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      quote: "Opening the door after a exhausting 12-hour sprint at my HSR tech startup and smelling hot, freshly puffed chapati and dal in my own kitchen is an indescribable feeling of care. I don't have to worry about dinner anymore. No plastic containers, no cold food, just clean home comfort.",
      name: "Ananya Sharma",
      role: "Lead Software Architect",
      location: "HSR Layout, Sector 3",
      rating: 5,
    },
    {
      quote: "Cooking three healthy, low-salt meals daily became physically painful for my husband and me. The Cook'in partner who visits our home is extraordinarily respectful, background-verified, and prepares custom Kannada regional style food exactly to our health standards. It has brought back peace and health to our golden years.",
      name: "Siddharth & Lalitha Gowda",
      role: "Retired Bank Manager & Teacher",
      location: "JP Nagar, 5th Phase",
      rating: 5,
    },
    {
      quote: "With two young school-going children and both of us managing full-time corporate jobs in Whitefield, dinner was always a source of stress and fast-food compromises. Since starting Cook'in, our kids are eating nutritious veggies, our food expenses are lower, and we actually sit together at a clean dining table.",
      name: "Karan & Ritu Mehta",
      role: "Product Manager & HR Consultant",
      location: "Whitefield, Hope Farm",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#FFE8B0]/10 border-y border-accent/15">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 md:mb-20">
          <span className="text-xs uppercase tracking-wider font-extrabold text-secondary">
            Real Bengaluru Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Loved by Homes <span className="font-serif italic font-normal text-secondary">Near You</span>
          </h2>
          <p className="text-base md:text-lg text-dark/60 font-medium">
            Hear how daily home cooking has returned time, health, and peace of mind back to households across the city.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border border-accent/15 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Quote Mark Decoration */}
              <div className="absolute top-6 right-8 text-accent/30 pointer-events-none group-hover:scale-105 transition-transform">
                <Quote className="w-12 h-12 fill-current rotate-180" />
              </div>

              <div className="space-y-6">
                {/* Stars */}
                <div className="flex items-center gap-0.5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary stroke-[1.5]" />
                  ))}
                </div>

                <p className="text-sm font-bold text-dark/75 leading-relaxed relative z-10 italic">
                  "{rev.quote}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-accent/10 flex flex-col items-start gap-1">
                <h4 className="font-bold text-dark text-base font-heading">
                  {rev.name}
                </h4>
                <p className="text-[11px] font-semibold text-dark/40 leading-none">
                  {rev.role}
                </p>
                <div className="flex items-center gap-1 text-[10px] font-extrabold text-success uppercase tracking-wider mt-2 bg-success/5 px-2 py-0.5 rounded-md">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{rev.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
