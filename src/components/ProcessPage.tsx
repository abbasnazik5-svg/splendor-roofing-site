import React from "react";
import { motion } from "motion/react";
import { processSteps } from "../data";
import { ArrowUpRight, ShieldCheck, CheckCircle, Sparkles, MessageSquare, Award } from "lucide-react";

export function ProcessPage() {
  return (
    <div className="relative z-10 mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-12 text-left">
      {/* Header section (Velocity Image 1 style layout) */}
      <div className="mb-14 text-center">
        <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-[var(--ember)] font-extrabold tracking-wider uppercase mb-3">
          <Award className="h-3.5 w-3.5" />
          Our Method
        </span>
        <h1 className="font-serif text-[clamp(2.2rem,4.8vw,4.2rem)] font-medium tracking-tight text-zinc-950 dark:text-white leading-none">
          The Process. <span className="italic font-normal text-[var(--ember-glow)]">Fast, Clear, Done.</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-zinc-800 dark:text-foreground/80 font-medium">
          We combine advanced drone scanning, 100% itemized digital contracts, and master-certified construction to deliver a flawless, stress-free experience.
        </p>
      </div>

      {/* Process Bento Grid: 3 stunning large columns with bottom amber glow base lighting */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {processSteps.map((step, i) => {
          return (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between border-black/5 dark:border-white/5 bg-white/70 dark:bg-zinc-950/40 relative group/step h-full"
            >
              {/* Backglow: Radial light mesh representing amber base illumination in picture 1 */}
              <div className="pointer-events-none absolute -bottom-[10%] left-1/2 -translate-x-1/2 z-0 h-[45%] w-[80%] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.06)_0%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(251,146,60,0.12)_0%,transparent_75%)] transition-all duration-700 group-hover/step:h-[60%] group-hover/step:opacity-100" />

              <div className="relative z-10">
                {/* Step badge and line */}
                <div className="flex items-center justify-between gap-4 mb-8">
                  <span className="font-display text-4xl sm:text-5xl font-black text-black/5 dark:text-white/5 group-hover/step:text-[var(--ember-glow)]/20 transition-colors duration-500">
                    {step.number}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[var(--ember)] bg-[var(--ember)]/10 px-3 py-1 rounded-full">
                    {step.tag}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-xs sm:text-[13px] text-[var(--ember-glow)] font-black uppercase tracking-wider mb-1">
                    {step.subtitle}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-zinc-950 dark:text-white mb-3 leading-snug group-hover/step:text-[var(--ember)] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] leading-relaxed text-zinc-800 dark:text-foreground/75 font-medium">
                    {step.desc}
                  </p>
                </div>
              </div>

              {/* Step indicator micro-visualizer */}
              <div className="relative z-10 mt-8 pt-5 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                <span className="text-[10px] font-black text-zinc-950 dark:text-muted-foreground/50 uppercase tracking-widest">
                  Status: Guaranteed
                </span>
                <div className="flex gap-1.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${i >= 0 ? "bg-[var(--ember)]" : "bg-zinc-800"}`} />
                  <span className={`h-1.5 w-1.5 rounded-full ${i >= 1 ? "bg-[var(--ember)]" : "bg-zinc-800"}`} />
                  <span className={`h-1.5 w-1.5 rounded-full ${i >= 2 ? "bg-[var(--ember)]" : "bg-zinc-800"}`} />
                </div>
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* Trust guarantees strip below bento cards */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        
        <div className="flex gap-4 items-start">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--ember)]/10 border border-[var(--ember)]/20">
            <MessageSquare className="h-4.5 w-4.5 text-[var(--ember)]" />
          </div>
          <div>
            <h4 className="font-display text-[14px] font-black tracking-tight text-zinc-950 dark:text-white">Daily Photo Updates</h4>
            <p className="text-xs text-zinc-800 dark:text-foreground/70 font-semibold mt-0.5 leading-relaxed">
              We send direct, hourly text updates with high-resolution photos of your deck and roof alignment as we build.
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <CheckCircle className="h-4.5 w-4.5 text-emerald-500" />
          </div>
          <div>
            <h4 className="font-display text-[14px] font-black tracking-tight text-zinc-950 dark:text-white">100% Cleanup Certified</h4>
            <p className="text-xs text-zinc-800 dark:text-foreground/70 font-semibold mt-0.5 leading-relaxed">
              Our teams use multi-stage magnetic nail sweepers over lawn, driveway, and shrubs, assuring safety for pets and vehicles.
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--ember)]/10 border border-[var(--ember)]/20">
            <Sparkles className="h-4.5 w-4.5 text-[var(--ember)]" />
          </div>
          <div>
            <h4 className="font-display text-[14px] font-black tracking-tight text-zinc-950 dark:text-white">No-Fuss Settlement</h4>
            <p className="text-xs text-zinc-800 dark:text-foreground/70 font-semibold mt-0.5 leading-relaxed">
              We coordinate with New Jersey claims adjusters on-site, providing full infrared imaging to handle insurance fast.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
