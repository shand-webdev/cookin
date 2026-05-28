import React from "react";
import { Check, X, ShieldAlert, BadgeInfo } from "lucide-react";

export default function ComparisonTable() {
  const comparisons = [
    {
      metric: "Freshness",
      delivery: "Traveled 45 mins cold in traffic; reheated in microwave",
      cookin: "Made hot and fresh, served straight from your stove to your plate",
      success: true,
    },
    {
      metric: "Customization",
      delivery: "Rigid restaurant recipes. Cannot alter oil type, spices, or salt",
      cookin: "100% control. Use your own olive/mustard oil, preferred spices, and salt",
      success: true,
    },
    {
      metric: "Health & Additives",
      delivery: "High sodium, hidden MSG, food colorings, and reused commercial oil",
      cookin: "Zero preservatives or artificial colors. Clean home ingredients",
      success: true,
    },
    {
      metric: "Cost for Families",
      delivery: "Inflated menu prices + surges + packaging + taxes + delivery fees",
      cookin: "Cost-effective. Bulk groceries paired with flat service rates",
      success: true,
    },
    {
      metric: "Plastic Waste",
      delivery: "A mountain of plastic containers, boxes, and wrappers every day",
      cookin: "Zero packaging waste. Served directly on your own clean plates",
      success: true,
    },
    {
      metric: "Kitchen Cleanup",
      delivery: "Left with smelly packaging garbage and containers to wash/discard",
      cookin: "Partner wipes gas stoves, wipes counters, and washes all cooking pots used",
      success: true,
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#FFE8B0]/10 border-t border-accent/15">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 md:mb-20">
          <span className="text-xs uppercase tracking-wider font-extrabold text-secondary">
            Comparative Value
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            How We Compare <span className="font-serif italic font-normal text-secondary">to Delivery Apps</span>
          </h2>
          <p className="text-base md:text-lg text-dark/60 font-medium">
            Let's evaluate the daily outcomes. Cook'in is designed to return health, taste control, and budget back into your household.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-3xl border border-accent/20 bg-white shadow-xl shadow-dark/5">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-accent/10 border-b border-accent/15">
                <th className="p-6 text-sm font-extrabold text-dark uppercase tracking-wider w-[20%]">
                  Outcome Dimension
                </th>
                <th className="p-6 text-sm font-extrabold text-dark/50 uppercase tracking-wider w-[40%]">
                  Food Delivery Apps
                </th>
                <th className="p-6 text-sm font-extrabold text-secondary uppercase tracking-wider w-[40%] bg-accent/20">
                  ⚡ Cook'in Home Cooking
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-accent/10">
              {comparisons.map((row, index) => (
                <tr key={index} className="hover:bg-warm-bg/30 transition-colors duration-150">
                  <td className="p-6 text-sm font-bold text-dark font-heading">
                    {row.metric}
                  </td>
                  <td className="p-6 text-xs sm:text-sm font-semibold text-dark/60">
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span>{row.delivery}</span>
                    </div>
                  </td>
                  <td className="p-6 text-xs sm:text-sm font-bold text-dark bg-accent/5">
                    <div className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-success shrink-0 mt-0.5 stroke-[3]" />
                      <span>{row.cookin}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Conversion hook below table */}
        <div className="mt-12 text-center">
          <p className="text-xs font-semibold text-dark/55 flex items-center justify-center gap-1">
            <BadgeInfo className="w-4 h-4 text-secondary" />
            <span>Unlike marketplace broker companies, we take full responsibility for partner vetting and background checks.</span>
          </p>
        </div>

      </div>
    </section>
  );
}
