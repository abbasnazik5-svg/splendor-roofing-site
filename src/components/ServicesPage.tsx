import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { serviceDetails } from "../data";
import { ChevronDown, Plus, Minus, ArrowRight, Shield, Calendar, Layers, CheckCircle2 } from "lucide-react";
import { ServiceDetail } from "../types";

interface ServicesPageProps {
  onNavigateToContact: (serviceName: string) => void;
  initialServiceId?: string;
}

export function ServicesPage({ onNavigateToContact, initialServiceId }: ServicesPageProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>(initialServiceId || "roofing");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const activeService = serviceDetails.find((s) => s.id === activeServiceId) || serviceDetails[0];

  const handleTabChange = (id: string) => {
    setActiveServiceId(id);
    setOpenFaqIndex(null); // Reset FAQ when switching services
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-12 text-left">
      {/* Header section with precise elegant layout */}
      <div className="mb-10 text-center lg:text-left">
        <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-[var(--ember)] font-extrabold tracking-wider uppercase mb-3">
          <Layers className="h-3.5 w-3.5" />
          Our Craftsmanship
        </span>
        <h1 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] font-medium tracking-tight text-zinc-950 dark:text-white leading-none">
          Bundled Solutions. <span className="italic font-normal text-[var(--ember-glow)]">Uncompromising Quality.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-800 dark:text-foreground/80 font-medium">
          Select a category below to explore our GAF-certified technical specs, premium materials, and warrantied installation methods.
        </p>
      </div>

      {/* Grid containing services nav bar and details card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        
        {/* Left Column: Premium Vertical Services Selector (matches picture 1 menu and picture 4 layout) */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-3 lg:pb-0 lg:overflow-visible scrollbar-thin scrollbar-thumb-zinc-800">
          {serviceDetails.map((service) => {
            const Icon = service.icon;
            const isActive = service.id === activeServiceId;
            return (
              <button
                key={service.id}
                onClick={() => handleTabChange(service.id)}
                className={`flex items-center gap-3 rounded-2xl px-5 py-4 text-left transition-all duration-500 shrink-0 lg:shrink w-auto lg:w-full relative group/tab ${
                  isActive
                    ? "glass-card-interactive border-[var(--ember)]/40 shadow-[0_0_24px_rgba(251,146,60,0.15)] bg-white dark:bg-black/40 text-black dark:text-white"
                    : "glass-pill border-black/5 dark:border-white/5 bg-white/40 dark:bg-black/10 text-zinc-900/80 dark:text-foreground/60 hover:text-black dark:hover:text-foreground"
                }`}
              >
                <div
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-500 border ${
                    isActive
                      ? "bg-[var(--ember)]/15 border-[var(--ember)] text-[var(--ember)]"
                      : "bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-zinc-900/70 dark:text-foreground/50 group-hover/tab:border-[var(--ember)]/35 group-hover/tab:text-[var(--ember)]"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div className="hidden sm:block">
                  <p className="font-display text-[14px] font-black tracking-tight">{service.title.split(" ")[1] || service.title.split(" ")[0]}</p>
                  <p className="text-[10px] font-bold text-zinc-800/80 dark:text-foreground/45">New Jersey Spec</p>
                </div>
                {isActive && (
                  <div className="absolute right-4 hidden lg:block h-2 w-2 rounded-full bg-[var(--ember)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column: Complete Service Spec Sheet (stunning, animated glass panels) */}
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeServiceId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel rounded-3xl p-6 sm:p-8 md:p-10 text-left bg-white/70 dark:bg-zinc-950/40 relative"
            >
              {/* Decorative radial glows behind active content (matching image 1 & 4 card glows) */}
              <div className="pointer-events-none absolute -right-[20%] -top-[20%] z-0 h-[60%] w-[60%] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.06)_0%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,transparent_75%)]" />

              <div className="relative z-10">
                {/* Badge and Title */}
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-[var(--ember)]/10 dark:bg-[var(--ember)]/15 border border-[var(--ember)]/25 text-[var(--ember)] px-3 py-1 rounded-full">
                    Active Specification
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full flex items-center gap-1">
                    <Shield className="h-3 w-3" /> Fully Certified
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {activeService.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[var(--ember-glow)] font-semibold tracking-wide italic">
                  "{activeService.tagline}"
                </p>

                <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-zinc-800 dark:text-foreground/80 font-medium">
                  {activeService.description}
                </p>

                {/* Split list: Features checklist & booking card */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                  
                  {/* Features Checklist */}
                  <div className="md:col-span-7 flex flex-col gap-3">
                    <h3 className="font-display text-xs font-black uppercase tracking-widest text-zinc-950 dark:text-muted-foreground/85 mb-2">
                      Technical Installation Standards
                    </h3>
                    <div className="grid grid-cols-1 gap-3.5">
                      {activeService.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3 group/item">
                          <div className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          </div>
                          <span className="text-xs sm:text-[13.5px] font-bold text-zinc-900/90 dark:text-foreground/80 group-hover/item:text-black dark:group-hover/item:text-white transition-colors duration-200">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Immediate CTA Booking Card (Velocity Image 1 visual style card) */}
                  <div className="md:col-span-5">
                    <div className="glass-card-interactive rounded-2xl p-5 flex flex-col justify-between h-full bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 group/cta">
                      {/* Sweep highlight */}
                      <div className="pointer-events-none absolute inset-0 -translate-x-[150%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover/cta:translate-x-[150%]" />
                      
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Calendar className="h-4 w-4 text-[var(--ember)]" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-[var(--ember)]">Book Estimate</span>
                        </div>
                        <h4 className="font-serif text-lg font-medium text-zinc-950 dark:text-white leading-snug">
                          Need {activeService.title.split(" ")[1] || "Work"} on your NJ home?
                        </h4>
                        <p className="mt-2 text-xs text-zinc-800 dark:text-foreground/70 font-semibold leading-relaxed">
                          Request a drone scan and physical audit. Receive a complete 100% transparent itemized pricing proposal backed by our GAF certified specialists.
                        </p>
                      </div>

                      <button
                        onClick={() => onNavigateToContact(activeService.title)}
                        className="mt-6 flex items-center justify-center gap-2 rounded-full py-3 px-5 font-display text-xs font-black uppercase tracking-wider text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.4)] theme-transition cursor-pointer w-full"
                        style={{
                          background: "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%), linear-gradient(180deg, var(--btn-gradient-from), var(--btn-gradient-to))",
                          boxShadow: "var(--btn-glow-shadow)",
                        }}
                      >
                        Request Free Audit
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Material Comparison Grid (Sleek 3D Table Cards matching image 3 and 1 tables) */}
                <div className="mt-10">
                  <h3 className="font-display text-xs font-black uppercase tracking-widest text-zinc-950 dark:text-muted-foreground/85 mb-4">
                    Premium Material Tiers & Specifications
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {activeService.materials.map((mat, i) => (
                      <div
                        key={i}
                        className="glass-card-interactive rounded-2xl p-5 flex flex-col justify-between border-black/5 dark:border-white/5 bg-zinc-50/50 dark:bg-zinc-900/20 group/mat"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[10px] font-black uppercase tracking-widest bg-zinc-200 dark:bg-zinc-800/80 text-zinc-900 dark:text-foreground/80 px-2 py-0.5 rounded-full">
                              Tier {i + 1}
                            </span>
                            <span className="font-display text-xs font-black text-[var(--ember)] tracking-widest">
                              {mat.cost}
                            </span>
                          </div>
                          <h4 className="font-serif text-[15px] font-medium text-zinc-950 dark:text-white leading-tight mb-2 group-hover/mat:text-[var(--ember)] transition-colors duration-300">
                            {mat.name}
                          </h4>
                          <p className="text-[11.5px] leading-relaxed text-zinc-800 dark:text-foreground/75 font-semibold">
                            {mat.desc}
                          </p>
                        </div>
                        <div className="mt-4 pt-3.5 border-t border-black/10 dark:border-white/10 flex justify-between items-center text-[10.5px]">
                          <span className="font-black text-zinc-950 dark:text-muted-foreground/60">LIFESPAN</span>
                          <span className="font-display font-black text-[var(--ember-glow)]">{mat.lifespan}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Accordion FAQs for specific Service (Velocity matching image 1 FAQs) */}
                <div className="mt-10">
                  <h3 className="font-display text-xs font-black uppercase tracking-widest text-zinc-950 dark:text-muted-foreground/85 mb-4">
                    Frequently Asked Questions ({activeService.title.split(" ")[1] || "Spec"})
                  </h3>
                  <div className="flex flex-col gap-3">
                    {activeService.faqs.map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div
                          key={idx}
                          className="glass-card-interactive rounded-2xl overflow-hidden transition-all duration-300 border-black/5 dark:border-white/5 bg-zinc-50/50 dark:bg-zinc-900/10"
                        >
                          <button
                            onClick={() => toggleFaq(idx)}
                            className="w-full flex items-center justify-between gap-4 p-5 text-left font-display text-[13.5px] font-black text-zinc-950 dark:text-foreground transition-colors duration-200 hover:text-[var(--ember-glow)] cursor-pointer"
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
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                              >
                                <div className="px-5 pb-5 pt-1 border-t border-black/5 dark:border-white/5 text-[12.5px] leading-relaxed text-zinc-800 dark:text-foreground/75 font-semibold">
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
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
