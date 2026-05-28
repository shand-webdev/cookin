"use client";

import React, { useState, useEffect } from "react";
import { X, Calendar, Clock, MapPin, Phone, User, Check, Sparkles, Shield, CookingPot, Utensils, HeartHandshake } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 1 | 2 | 3 | 4;

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState<Step>(1);
  const [mealType, setMealType] = useState("Dinner");
  const [spice, setSpice] = useState("Medium");
  const [oil, setOil] = useState("Healthy (Minimal)");
  const [cuisine, setCuisine] = useState("South Indian");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("Evening (6:30 PM - 8:30 PM)");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState("HSR Layout");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isMatching, setIsMatching] = useState(false);

  // Set default date to tomorrow
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDate(tomorrow.toISOString().split("T")[0]);
  }, []);

  const handleNext = () => {
    if (step < 3) {
      setStep((step + 1) as Step);
    } else if (step === 3) {
      if (!name || !phone || !address) {
        alert("Please fill in your name, phone, and address.");
        return;
      }
      // Start matching simulation
      setStep(4);
      setIsMatching(true);
      setTimeout(() => {
        setIsMatching(false);
      }, 3500); // 3.5 seconds matching simulation
    }
  };

  const handleBack = () => {
    if (step > 1 && step < 4) {
      setStep((step - 1) as Step);
    }
  };

  const handleReset = () => {
    setStep(1);
    setIsMatching(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={step === 4 ? undefined : onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="relative w-full max-w-xl bg-warm-bg rounded-3xl overflow-hidden shadow-2xl border border-accent/20 z-10 font-sans"
        >
          {/* Header */}
          <div className="px-8 pt-8 pb-4 flex justify-between items-center border-b border-accent/10">
            <div>
              {step < 4 ? (
                <>
                  <span className="text-xs uppercase tracking-wider font-semibold text-secondary">
                    Step {step} of 3
                  </span>
                  <h3 className="text-2xl font-bold font-heading text-dark mt-0.5">
                    {step === 1 && "What's for Dinner?"}
                    {step === 2 && "Customize Your Meal"}
                    {step === 3 && "Where & When?"}
                  </h3>
                </>
              ) : (
                <h3 className="text-2xl font-bold font-heading text-dark">
                  {isMatching ? "Finding Your Partner" : "Dinner is Handled!"}
                </h3>
              )}
            </div>
            {step < 4 && (
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-accent/20 text-dark/70 hover:text-dark transition-colors duration-200"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Body */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-sm font-semibold text-dark/80 mb-3">
                      Select Meal Type
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: "Dinner", label: "Dinner", desc: "Fresh hot evening meal", icon: CookingPot },
                        { id: "Lunch", label: "Lunch", desc: "Mid-day wholesome meal", icon: Utensils },
                        { id: "Breakfast", label: "Breakfast", desc: "Start your day fresh", icon: Sparkles },
                        { id: "FullDay", label: "Lunch + Dinner", desc: "Complete daily care", icon: HeartHandshake },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setMealType(item.id)}
                            className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 ${
                              mealType === item.id
                                ? "bg-accent/30 border-primary shadow-md shadow-accent/10"
                                : "bg-white border-accent/10 hover:border-accent/40"
                            }`}
                          >
                            <div className="flex justify-between items-start w-full">
                              <span className={`p-2 rounded-xl ${mealType === item.id ? "bg-primary/20 text-secondary" : "bg-warm-bg text-dark/60"}`}>
                                <Icon className="w-5 h-5" />
                              </span>
                              {mealType === item.id && (
                                <span className="bg-primary text-dark p-0.5 rounded-full">
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </span>
                              )}
                            </div>
                            <div className="mt-4">
                              <p className="font-semibold text-dark font-heading">{item.label}</p>
                              <p className="text-xs text-dark/60 mt-0.5">{item.desc}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-4 bg-white rounded-2xl border border-accent/10 flex items-start gap-4">
                    <Shield className="w-8 h-8 text-success shrink-0" />
                    <div>
                      <h4 className="font-semibold text-dark text-sm">Aadhaar & Police Verified Partners</h4>
                      <p className="text-xs text-dark/60 mt-0.5">
                        Your safety is our priority. Every cooking partner is fully vetted with mandatory identity and criminal background checks before they enter your home.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {/* Spice Level */}
                  <div>
                    <label className="block text-sm font-semibold text-dark/80 mb-2">
                      Spice Level Preference
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Mild", "Medium", "Spicy"].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSpice(opt)}
                          className={`py-3 px-4 rounded-xl border font-semibold text-center transition-all ${
                            spice === opt
                              ? "bg-accent/40 border-primary text-dark font-bold"
                              : "bg-white border-accent/10 text-dark/70 hover:border-accent/30"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Oil Level */}
                  <div>
                    <label className="block text-sm font-semibold text-dark/80 mb-2">
                      Oil & Health Style
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Healthy (Minimal)", "Moderate", "Traditional"].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setOil(opt)}
                          className={`py-3 px-2 rounded-xl border text-sm font-semibold text-center transition-all ${
                            oil === opt
                              ? "bg-accent/40 border-primary text-dark font-bold"
                              : "bg-white border-accent/10 text-dark/70 hover:border-accent/30"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cuisine */}
                  <div>
                    <label className="block text-sm font-semibold text-dark/80 mb-2">
                      Preferred Cuisine Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {["South Indian", "North Indian", "Kannada Traditional", "Bengali style", "Ghar Ka Khana (Basic)", "Continental / Other"].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setCuisine(opt)}
                          className={`py-3 px-4 rounded-xl border text-left flex justify-between items-center transition-all ${
                            cuisine === opt
                              ? "bg-accent/40 border-primary text-dark font-bold"
                              : "bg-white border-accent/10 text-dark/70 hover:border-accent/30"
                          }`}
                        >
                          <span className="truncate">{opt}</span>
                          {cuisine === opt && <Check className="w-4 h-4 text-secondary shrink-0" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-dark/70 mb-1 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-secondary" /> Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full p-3 rounded-xl border border-accent/20 bg-white text-dark text-sm focus:outline-none focus:border-primary font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-dark/70 mb-1 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-secondary" /> Preferred Time
                      </label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full p-3 rounded-xl border border-accent/20 bg-white text-dark text-sm focus:outline-none focus:border-primary font-semibold"
                      >
                        <option>Morning (7:30 AM - 9:30 AM)</option>
                        <option>Afternoon (12:00 PM - 2:00 PM)</option>
                        <option>Evening (6:30 PM - 8:30 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-dark/70 mb-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-secondary" /> Bengaluru Neighborhood
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full p-3 rounded-xl border border-accent/20 bg-white text-dark text-sm focus:outline-none focus:border-primary font-semibold"
                    >
                      {["HSR Layout", "Koramangala", "Indiranagar", "Whitefield", "JP Nagar", "Jayanagar", "Bellandur", "Hebbal", "Electronic City"].map((loc) => (
                        <option key={loc}>{loc}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-dark/70 mb-1">
                      Full Address / Apartment & Flat No.
                    </label>
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. Flat 402, Oakwood Apartments, 12th Main Road..."
                      rows={2}
                      className="w-full p-3 rounded-xl border border-accent/20 bg-white text-dark text-sm placeholder:text-dark/40 focus:outline-none focus:border-primary focus:ring-0"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-dark/70 mb-1 flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-secondary" /> Your Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full p-3 rounded-xl border border-accent/20 bg-white text-dark text-sm placeholder:text-dark/40 focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-dark/70 mb-1 flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-secondary" /> Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98765 43210"
                        className="w-full p-3 rounded-xl border border-accent/20 bg-white text-dark text-sm placeholder:text-dark/40 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-8 flex flex-col items-center justify-center text-center space-y-6"
                >
                  {isMatching ? (
                    <>
                      <div className="relative w-24 h-24 flex items-center justify-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                          className="absolute inset-0 border-4 border-accent border-t-secondary rounded-full"
                        />
                        <CookingPot className="w-10 h-10 text-secondary animate-pulse" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-lg font-bold text-dark font-heading">
                          Matching you with a vetted partner...
                        </p>
                        <p className="text-sm text-dark/60 px-4">
                          Checking background-verified home cooks specializing in <span className="font-semibold text-dark">{cuisine}</span> style near <span className="font-semibold text-dark">{area}</span>...
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring" }}
                        className="w-20 h-20 bg-success/15 border-2 border-success rounded-full flex items-center justify-center text-success"
                      >
                        <Check className="w-10 h-10 stroke-[3]" />
                      </motion.div>
                      <div className="space-y-3 px-2">
                        <h4 className="text-2xl font-bold font-heading text-dark">
                          Fresh Food is Handled!
                        </h4>
                        <p className="text-sm text-dark/70">
                          Hi <span className="font-semibold text-dark">{name}</span>, your home-cooked <span className="font-semibold text-dark">{mealType}</span> has been confirmed for <span className="font-semibold text-dark">{date}</span>.
                        </p>
                        <p className="text-xs text-dark/60 bg-white border border-accent/10 p-3 rounded-xl max-w-sm mx-auto">
                          Our Aadhaar-verified partner will arrive at your home in <span className="font-semibold">{area}</span> around <span className="font-semibold">{timeSlot.split(" ")[0]}</span> with sterilized gear.
                        </p>
                      </div>
                      <button
                        onClick={handleReset}
                        className="w-full max-w-xs bg-primary hover:bg-primary/95 text-dark font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-primary/20 transition-all duration-300"
                      >
                        Awesome, Thank You!
                      </button>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Controls */}
          {step < 4 && (
            <div className="px-8 py-6 bg-white border-t border-accent/10 flex justify-between items-center">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1}
                className={`text-sm font-semibold transition-colors ${
                  step === 1 ? "text-dark/20 cursor-not-allowed" : "text-dark/70 hover:text-dark"
                }`}
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="bg-primary hover:bg-primary/95 text-dark font-bold px-6 py-3 rounded-xl shadow-md shadow-primary/10 transition-all duration-300 flex items-center gap-1 text-sm"
              >
                {step === 3 ? "Complete Booking" : "Continue"}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
