"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FaqItem({ question, answer, isOpen, onToggle }: FaqItemProps) {
  return (
    <div className="border-b border-accent/15 last:border-0 bg-white">
      <button
        onClick={onToggle}
        className="w-full py-6 px-4 md:px-6 flex justify-between items-center text-left hover:bg-warm-bg/30 transition-colors duration-200 group"
      >
        <span className="font-bold text-dark text-base md:text-lg font-heading pr-4 group-hover:text-secondary transition-colors">
          {question}
        </span>
        <span className={`p-1.5 rounded-full bg-accent/25 text-dark/70 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
          <ChevronDown className="w-5 h-5 stroke-[2.5]" />
        </span>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-6 px-4 md:px-6 text-sm font-semibold text-dark/65 leading-relaxed bg-white">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Who buys the groceries and ingredients?",
      answer: "You do! This gives you 100% control over quality, hygiene, and cost. You purchase fresh vegetables from your preferred store, choose your oil brand (olive, mustard, cold-pressed), and supply the grains. Our partner cooks using the fresh ingredients you provide.",
    },
    {
      question: "How do you vet your home cooking partners?",
      answer: "Safety is our real product. We conduct a rigorous, two-layer vetting process: first, instant biometric government database identity verification via secure Aadhaar integration. Second, a mandatory, in-person criminal background history clearance conducted by local police stations near their residence.",
    },
    {
      question: "What happens if a cooking partner is late or cancels?",
      answer: "We have active operational backups. Because our cooks are grouped into neighborhood hubs, if your regular partner runs into an emergency or cancellation, we automatically notify you and dispatch an Aadhaar-verified substitute cook from your neighborhood hub to ensure your dinner is still handled.",
    },
    {
      question: "Can I book a cook on a recurring subscription basis?",
      answer: "Absolutely. Most of our Bengaluru families prefer daily slots (e.g. every evening from 6:30 PM to 8 PM). After your first trial visit, you can lock in your preferred cook and slot on a weekly or monthly subscription basis with zero contract fees.",
    },
    {
      question: "What cuisines are they trained to prepare?",
      answer: "Our partners are highly skilled home cooks fluent in South Indian (traditional Kannada, Tamil, Andhra styles), North Indian (Punjabi, Mughlai), Bengali style, and wholesome basic continental or diet preparations. You can coordinate your exact menu preferences seamlessly before they start.",
    },
    {
      question: "Do they wash the cooking utensils and clean up?",
      answer: "Yes, they take care of everything. They wash all utensils, mixing bowls, and pots used during the preparation, wipe down the cooking counters, and clean the gas stove surfaces, leaving your kitchen clean and smelling wonderful.",
    },
  ];

  return (
    <section id="faq-section" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-wider font-extrabold text-secondary">
            Resolving Anxieties
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Frequently Asked <span className="font-serif italic font-normal text-secondary">Questions</span>
          </h2>
          <p className="text-base md:text-lg text-dark/60 font-medium">
            Everything you need to know about safety, logistics, and expectation limits.
          </p>
        </div>

        {/* Faqs Accordion */}
        <div className="rounded-3xl border border-accent/20 overflow-hidden shadow-lg bg-white">
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
