import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Clock, MapPin, Mail, ChevronDown, Plus, Minus, Calculator, Sparkles, Send, Check } from "lucide-react";
import { EstimateInput } from "../types";

export function ContactPage() {
  // Calculator states
  const [serviceType, setServiceType] = useState<"roofing" | "siding" | "gutters" | "chimney" | "repairs">("roofing");
  const [size, setSize] = useState<number>(2000);
  const [materialTier, setMaterialTier] = useState<"standard" | "premium" | "ultra">("premium");
  const [condition, setCondition] = useState<"good" | "damaged" | "emergency">("good");

  // Booking details
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingLocked, setBookingLocked] = useState(false);

  // FAQ state (Questions? We've got answers.)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Calculate real-time estimated ranges
  const getCalculatedPrice = () => {
    let basePricePerSqFt = 0;
    if (serviceType === "roofing") basePricePerSqFt = 4.5;
    else if (serviceType === "siding") basePricePerSqFt = 6.0;
    else if (serviceType === "gutters") basePricePerSqFt = 1.8;
    else if (serviceType === "chimney") basePricePerSqFt = 3.5; // treated as size index
    else if (serviceType === "repairs") basePricePerSqFt = 2.5;

    let tierMultiplier = 1.0;
    if (materialTier === "premium") tierMultiplier = 1.45;
    if (materialTier === "ultra") tierMultiplier = 2.1;

    let conditionMultiplier = 1.0;
    if (condition === "damaged") conditionMultiplier = 1.25;
    if (condition === "emergency") conditionMultiplier = 1.5;

    // Base math
    let priceScalar = size;
    if (serviceType === "chimney") {
      // Chimneys don't measure in massive sq ft. Cap or adjust size scale
      priceScalar = Math.min(size / 10, 150); 
    }

    const calculatedPrice = priceScalar * basePricePerSqFt * tierMultiplier * conditionMultiplier;
    
    // Return low/high range bounds
    const lowBound = Math.round(calculatedPrice * 0.92);
    const highBound = Math.round(calculatedPrice * 1.08);

    return { lowBound, highBound };
  };

  const { lowBound, highBound } = getCalculatedPrice();

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !clientEmail) return;
    setBookingLocked(true);
  };

  const resetBooking = () => {
    setClientName("");
    setClientPhone("");
    setClientEmail("");
    setBookingDate("");
    setBookingLocked(false);
  };

  const faqsList = [
    {
      q: "How long does it take to deliver my estimation?",
      a: "Our digital estimator provides a secure, immediate ballpark calculation. For physical drone scans and certified GAF warranties, we typically deliver your complete physical, itemized contract in hand or via email within 2 to 4 hours after a 30-minute on-site inspection."
    },
    {
      q: "What if my roof has active leaks right now?",
      a: "Select the 'Emergency / Active Leak' condition in our calculator or call our 24/7 hotline directly at (201) 555-ROOF. Our rapid emergency response tarping crew is dispatched and on-site to secure active punctures within 2 hours across northern New Jersey."
    },
    {
      q: "Can I request changes or material upgrades after scheduling?",
      a: "Absolutely. Our drone scans formulate the baseline wood dimensions. When our specialist meets you, they bring real material color boards (slate samples, GAF HDZ Shingles, gutter gauges) allowing you to fine-tune your material, color, and warranty tiers."
    },
    {
      q: "Do you coordinate or speak directly with home insurance adjusters?",
      a: "Yes. Every emergency and repair contract includes high-resolution drone photography and infrared moisture diagrams. We coordinate line-by-line using standard claims software to secure your payout directly with your provider."
    },
    {
      q: "Is the in-person drone audit and consultation truly free?",
      a: "100% free with zero obligation. Splendor believes in absolute transparency. We scan your home, supply a detailed printout of your plywood state and flashing joints, and let you make an informed decision on your own timeline."
    }
  ];

  return (
    <div className="relative z-10 mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-12 text-left">
      
      {/* 1. Header Grid */}
      <div className="mb-12 text-center lg:text-left">
        <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-[var(--ember)] font-extrabold tracking-wider uppercase mb-3">
          <Phone className="h-3.5 w-3.5" />
          Request Valuation
        </span>
        <h1 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] font-medium tracking-tight text-zinc-950 dark:text-white leading-none">
          Secure Your Estimate. <span className="italic font-normal text-[var(--ember-glow)]">No Hidden Fees.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-800 dark:text-foreground/80 font-medium">
          Calculate real-time balls-on estimations using our interactive calculator below, and immediately reserve a certified inspector to verify your rafter health.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* 2. Left Side: Core Contact Info & Area Coverage (Clean minimalist cards) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          
          <div className="glass-panel rounded-2xl p-6 border-black/5 dark:border-white/5 bg-white/70 dark:bg-zinc-950/20 text-left">
            <h3 className="font-serif text-lg sm:text-xl font-medium text-zinc-950 dark:text-white mb-4">
              Connect with Our Dispatchers
            </h3>
            
            <div className="flex flex-col gap-4 text-xs sm:text-[13px] font-semibold text-zinc-800 dark:text-foreground/85">
              
              <a href="tel:2015557663" className="flex items-center gap-3.5 p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-all group">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-[var(--storm-orange)]/15 border border-[var(--storm-orange)]/25 text-[var(--storm-orange)]">
                  <Phone className="h-4.5 w-4.5 group-hover:rotate-12 transition-transform duration-200" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-zinc-950/60 dark:text-muted-foreground/60">Call Emergency Storm Line</p>
                  <p className="font-display text-sm font-black text-zinc-950 dark:text-white mt-0.5">(201) 555-ROOF</p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3 rounded-xl">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-[var(--ember)]/15 border border-[var(--ember)]/25 text-[var(--ember)]">
                  <Clock className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-zinc-950/60 dark:text-muted-foreground/60">Dispatcher Office Hours</p>
                  <p className="font-display text-sm font-black text-zinc-950 dark:text-white mt-0.5">24/7 Response Desk</p>
                </div>
              </div>

              <a href="mailto:inspections@splendorroofing.com" className="flex items-center gap-3.5 p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-all group">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-zinc-950/60 dark:text-muted-foreground/60">Digital Estimations Mail</p>
                  <p className="font-display text-sm font-black text-zinc-950 dark:text-white mt-0.5">inspections@splendorroofing.com</p>
                </div>
              </a>

            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 border-black/5 dark:border-white/5 bg-white/70 dark:bg-zinc-950/20 text-left flex-1">
            <h3 className="font-serif text-lg sm:text-xl font-medium text-zinc-950 dark:text-white mb-3">
              Northern New Jersey Service Region
            </h3>
            <p className="text-xs text-zinc-800 dark:text-foreground/75 font-semibold leading-relaxed mb-4">
              We dispatched from local staging hubs allowing prompt on-site surveys in under 2 hours:
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              {[
                "Bergen County", "Essex County",
                "Passaic County", "Hudson County",
                "Morris County", "Union County",
                "Middlesex County", "Monmouth County"
              ].map((county) => (
                <div key={county} className="flex items-center gap-2 px-3 py-2 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl">
                  <MapPin className="h-3.5 w-3.5 text-[var(--ember)] shrink-0" />
                  <span className="text-zinc-900 dark:text-foreground/90 truncate">{county}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 3. Right Side: Complete Interactive Estimator & Booking Module */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 bg-white/85 dark:bg-zinc-950/45 relative h-full flex flex-col justify-between">
            <div className="pointer-events-none absolute -left-[20%] -bottom-[20%] z-0 h-[50%] w-[50%] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.06)_0%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,transparent_75%)]" />

            <div className="relative z-10">
              
              {/* Estimator Heading */}
              <div className="flex items-center gap-2.5 mb-5 border-b border-black/10 dark:border-white/10 pb-4">
                <Calculator className="h-5 w-5 text-[var(--ember)]" />
                <h3 className="font-serif text-lg sm:text-xl font-medium text-zinc-950 dark:text-white">
                  Interactive Cost Estimator
                </h3>
              </div>

              {/* Calculator Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                
                {/* 1. Category */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-950 dark:text-muted-foreground/80 mb-1.5 pl-1">
                    Select Service
                  </label>
                  <select
                    value={serviceType}
                    onChange={(e: any) => setServiceType(e.target.value)}
                    className="w-full rounded-xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 px-3.5 py-2.5 text-xs font-bold text-zinc-950 dark:text-white outline-none focus:border-[var(--ember)] cursor-pointer"
                  >
                    <option value="roofing">Roof Replacement</option>
                    <option value="siding">Full Siding Wrap</option>
                    <option value="gutters">Seamless Gutters</option>
                    <option value="chimney">Chimney Restoration</option>
                    <option value="repairs">Emergency Leak Fix</option>
                  </select>
                </div>

                {/* 2. Material Tier */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-950 dark:text-muted-foreground/80 mb-1.5 pl-1">
                    Material Specification
                  </label>
                  <select
                    value={materialTier}
                    onChange={(e: any) => setMaterialTier(e.target.value)}
                    className="w-full rounded-xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 px-3.5 py-2.5 text-xs font-bold text-zinc-950 dark:text-white outline-none focus:border-[var(--ember)] cursor-pointer"
                  >
                    <option value="standard">Standard Builder Grade</option>
                    <option value="premium">Premium GAF Elite Brand</option>
                    <option value="ultra">Ultra Luxury Seamed Metal / Wood</option>
                  </select>
                </div>

                {/* 3. Roof Condition */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-950 dark:text-muted-foreground/80 mb-1.5 pl-1">
                    Project Urgency / State
                  </label>
                  <select
                    value={condition}
                    onChange={(e: any) => setCondition(e.target.value)}
                    className="w-full rounded-xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 px-3.5 py-2.5 text-xs font-bold text-zinc-950 dark:text-white outline-none focus:border-[var(--ember)] cursor-pointer"
                  >
                    <option value="good">Standard Upgrade (Good State)</option>
                    <option value="damaged">Water Leaking / Wood Rot</option>
                    <option value="emergency">Storm Blowoff (Immediate Tarps)</option>
                  </select>
                </div>

                {/* 4. House Sizing Slider */}
                <div>
                  <div className="flex justify-between items-center mb-1.5 px-1 text-[10px] font-black uppercase tracking-wider text-zinc-950 dark:text-muted-foreground/80">
                    <span>House Footprint Size</span>
                    <span className="text-[var(--ember)] font-display font-black text-xs lowercase">
                      {size} {serviceType === "chimney" ? "line-idx" : "sq ft"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="6000"
                    step="100"
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="w-full h-1.5 bg-black/10 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-[var(--ember)] focus:outline-none"
                  />
                  <div className="flex justify-between text-[8px] font-bold text-zinc-900/60 dark:text-muted-foreground/40 mt-1 uppercase">
                    <span>500</span>
                    <span>3000 max-medium</span>
                    <span>6000</span>
                  </div>
                </div>

              </div>

              {/* REAL-TIME COST RANGE BOX (Extremely visual, glowing numbers matching image 1 pricing card styles) */}
              <div className="rounded-2xl p-5 border border-black/5 dark:border-white/5 bg-zinc-50/70 dark:bg-zinc-900/10 text-center relative overflow-hidden group/price shadow-md mb-6">
                <div className="pointer-events-none absolute inset-0 -translate-x-[150%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-price:translate-x-[150%]" />
                
                <span className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-950 dark:text-muted-foreground/70 mb-1.5 inline-block">
                  Immediate Ballpark Range
                </span>
                
                <div className="flex items-center justify-center gap-2">
                  <span className="text-3xl sm:text-4xl font-display font-black text-zinc-950 dark:text-white tracking-tight">
                    ${lowBound.toLocaleString()}
                  </span>
                  <span className="text-zinc-800 dark:text-muted-foreground/60 text-lg font-bold">—</span>
                  <span className="text-3xl sm:text-4xl font-display font-black text-[var(--ember-glow)] tracking-tight">
                    ${highBound.toLocaleString()}
                  </span>
                </div>
                
                <p className="text-[10px] font-semibold text-zinc-800/85 dark:text-foreground/50 mt-2 leading-relaxed">
                  *Includes labor, local permits, standard GAF weather armor, cleanups, and disposal fees.
                </p>
              </div>

              {/* Form segment or Confirmation overlay */}
              <AnimatePresence mode="wait">
                {!bookingLocked ? (
                  <motion.form
                    key="form"
                    onSubmit={handleBookingSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-3 pt-4 border-t border-black/15 dark:border-white/5"
                  >
                    <h4 className="text-xs font-black uppercase tracking-widest text-zinc-950 dark:text-white mb-2">
                      Lock In Free Drone Validation Survey
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Your Name"
                        className="rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-3.5 py-3 text-[12.5px] font-bold text-zinc-950 dark:text-white outline-none focus:border-[var(--ember)]"
                      />
                      <input
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="Phone Number"
                        className="rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-3.5 py-3 text-[12.5px] font-bold text-zinc-950 dark:text-white outline-none focus:border-[var(--ember)]"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="email"
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="Email Address"
                        className="rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-3.5 py-3 text-[12.5px] font-bold text-zinc-950 dark:text-white outline-none focus:border-[var(--ember)]"
                      />
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="rounded-xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 px-3.5 py-3 text-[12.5px] font-bold text-zinc-950 dark:text-white outline-none focus:border-[var(--ember)] cursor-pointer"
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-3 flex items-center justify-center gap-2 rounded-full py-3.5 px-5 font-display text-xs font-black uppercase tracking-wider text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.4)] theme-transition cursor-pointer w-full"
                      style={{
                        background: "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%), linear-gradient(180deg, var(--btn-gradient-from), var(--btn-gradient-to))",
                        boxShadow: "var(--btn-glow-shadow)",
                      }}
                    >
                      Book Free Validation Survey
                      <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="pt-4 border-t border-black/15 dark:border-white/5 text-center flex flex-col items-center gap-3.5 text-emerald-600 dark:text-emerald-400"
                  >
                    <div className="grid h-12 w-12 place-items-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                      <Check className="h-6 w-6 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-zinc-950 dark:text-white">
                        Appointment Confirmed, {clientName}!
                      </h4>
                      <p className="text-xs text-zinc-800 dark:text-foreground/75 font-semibold mt-1 max-w-lg leading-relaxed">
                        We have reserved your complimentary in-person drone survey for <span className="text-[var(--ember-glow)] font-black">{bookingDate || "your chosen date"}</span>. A certified field technician will contact you at <span className="font-black">{clientPhone}</span> shortly to coordinate entry.
                      </p>
                    </div>
                    <button
                      onClick={resetBooking}
                      className="text-[10.5px] font-black uppercase tracking-wider text-zinc-800 hover:text-black dark:text-foreground/60 dark:hover:text-foreground bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-4 py-2 rounded-full cursor-pointer"
                    >
                      Calculate New Estimate
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        </div>

      </div>

      {/* 4. ACCORDION FAQ ROW (Questions? We've got answers. Matching image 1) */}
      <div className="mt-16 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-[10.5px] font-black uppercase tracking-widest text-[var(--ember)] mb-2 inline-block">
            FAQS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-white tracking-tight">
            Questions? We've got answers.
          </h2>
          <p className="text-xs sm:text-sm text-zinc-800 dark:text-foreground/70 font-semibold mt-1">
            We've compiled answers to our most popular inquiries below.
          </p>
        </div>

        <div className="flex flex-col gap-3.5">
          {faqsList.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="glass-card-interactive rounded-2xl overflow-hidden transition-all duration-300 border-black/5 dark:border-white/5 bg-zinc-50/50 dark:bg-zinc-900/10"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-display text-[13.5px] sm:text-[14.5px] font-black text-zinc-950 dark:text-foreground transition-colors duration-200 hover:text-[var(--ember-glow)] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <div className="grid h-6 w-6 place-items-center rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 shrink-0 text-[var(--ember)]">
                    {isOpen ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-black/5 dark:border-white/5 text-[12.5px] sm:text-[13.5px] leading-relaxed text-zinc-800 dark:text-foreground/75 font-semibold">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
