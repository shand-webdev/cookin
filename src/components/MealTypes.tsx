import React from "react";
import { Sparkles, Soup, CookingPot, Cake, Apple, HeartHandshake, ShieldCheck } from "lucide-react";

export default function MealTypes() {
  const mealCategories = [
    {
      title: "Daily Wholesome Dinner",
      desc: "Fresh, warm comfort meals made exactly to your evening preference. Steaming dal, custom stir-fries, and hand-rolled rotis.",
      tag: "Most Popular",
      icon: CookingPot,
    },
    {
      title: "Nutritious Daily Lunch",
      desc: "Healthy office-packed lunch or home lunch tailored to stay light. Balanced grains, vegetables, and regional gravies.",
      tag: "Healthy",
      icon: Soup,
    },
    {
      title: "Traditional Breakfast",
      desc: "Start your morning with fresh, hot idli, piping dosas, customized parathas, or clean poha prepared right on time.",
      tag: "Fresh Start",
      icon: Sparkles,
    },
    {
      title: "Kids Special Meals",
      desc: "Zero preservative, colorful, easily chewable, and non-spicy meals designed to keep your little ones healthy and happy.",
      tag: "Pure Care",
      icon: Apple,
    },
    {
      title: "Senior Citizen Nourishment",
      desc: "Extremely clean, low-oil, low-sodium meals prepared softly with digestible ingredients according to medical specifications.",
      tag: "High Health",
      icon: HeartHandshake,
    },
    {
      title: "Festival & Party Cooking",
      desc: "Authentic, grand feast preparation for family occasions, pujas, festivals, or friendly dinners up to 12 guests.",
      tag: "Special Gigs",
      icon: Cake,
    },
  ];

  return (
    <section id="meal-types" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 md:mb-20">
          <span className="text-xs uppercase tracking-wider font-extrabold text-secondary">
            Flexible Service Scope
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Wholesome Care for <span className="font-serif italic font-normal text-secondary">Every Occasion</span>
          </h2>
          <p className="text-base md:text-lg text-dark/60 font-medium">
            Our cooking partners are highly versatile home cooks fluent in diverse regional cuisines and specialized dietary preparations.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {mealCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="bg-warm-bg/40 border border-accent/15 hover:border-primary/20 rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between hover:shadow-md hover:bg-white group"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="p-3 bg-accent/20 text-secondary rounded-2xl group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </span>
                    <span className="text-[10px] font-extrabold text-secondary bg-accent/30 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {category.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-dark group-hover:text-secondary transition-colors duration-200">
                    {category.title}
                  </h3>
                  
                  <p className="text-sm font-semibold text-dark/60 leading-relaxed">
                    {category.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-accent/10 flex items-center gap-1 text-[11px] font-extrabold text-success uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Customized to your taste</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
