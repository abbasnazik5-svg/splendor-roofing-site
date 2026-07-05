import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projectsList, services } from "../data";
import { MapPin, Clock, ShieldCheck, Star, Award, Grid, RefreshCw } from "lucide-react";
import { ProjectItem } from "../types";
import { ProjectBlueprint } from "./ProjectBlueprint";

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  // Track Before/After toggle states for each project card: key: projectId, value: true if "After", false if "Before"
  const [toggleState, setToggleState] = useState<Record<string, boolean>>({});

  const handleFilterChange = (id: string) => {
    setActiveFilter(id);
  };

  const handleToggleState = (id: string, isAfter: boolean) => {
    setToggleState((prev) => ({ ...prev, [id]: isAfter }));
  };

  const filteredProjects = activeFilter === "all"
    ? projectsList
    : projectsList.filter((p) => p.category === activeFilter);

  return (
    <div className="relative z-10 mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-12 text-left">
      {/* Header section */}
      <div className="mb-10 text-center lg:text-left flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-[var(--ember)] font-extrabold tracking-wider uppercase mb-3">
            <Award className="h-3.5 w-3.5" />
            Completed Projects
          </span>
          <h1 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] font-medium tracking-tight text-zinc-950 dark:text-white leading-none">
            Our Historic Gallery. <span className="italic font-normal text-[var(--ember-glow)]">Proven Durability.</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-800 dark:text-foreground/80 font-medium">
            Explore our real-world New Jersey residential restoration cases. Toggle the <span className="text-[var(--ember)] font-black">Before / After</span> controls to see how we replace weathered failures with certified GAF master craftsmanship.
          </p>
        </div>

        {/* Categories count stats (Velocity image 6 style indicators) */}
        <div className="flex gap-4 shrink-0 justify-center lg:justify-start">
          <div className="glass-pill rounded-2xl px-5 py-3 text-center border-black/5 dark:border-white/5 min-w-[95px]">
            <p className="text-xl font-display font-black text-zinc-950 dark:text-white">{projectsList.length}</p>
            <p className="text-[9px] font-black uppercase text-zinc-800/80 dark:text-foreground/45 mt-0.5">Total Builds</p>
          </div>
          <div className="glass-pill rounded-2xl px-5 py-3 text-center border-black/5 dark:border-white/5 min-w-[95px]">
            <p className="text-xl font-display font-black text-emerald-500">100%</p>
            <p className="text-[9px] font-black uppercase text-emerald-600/90 dark:text-emerald-500/80 mt-0.5">GAF Inspected</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs (Velocity / Forma AI themed glow slider) */}
      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => handleFilterChange("all")}
          className={`flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-extrabold tracking-wide uppercase transition-all duration-300 ${
            activeFilter === "all"
              ? "glass-card-interactive border-[var(--ember)]/40 text-black dark:text-white bg-white dark:bg-black/30"
              : "glass-pill text-zinc-950 dark:text-foreground/60 border-black/5 dark:border-white/5 hover:text-black dark:hover:text-foreground"
          }`}
        >
          <Grid className="h-3.5 w-3.5" />
          All Projects
        </button>
        {services.map((s) => (
          <button
            key={s.id}
            onClick={() => handleFilterChange(s.id)}
            className={`flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-extrabold tracking-wide uppercase transition-all duration-300 ${
              activeFilter === s.id
                ? "glass-card-interactive border-[var(--ember)]/40 text-black dark:text-white bg-white dark:bg-black/30"
                : "glass-pill text-zinc-950 dark:text-foreground/60 border-black/5 dark:border-white/5 hover:text-black dark:hover:text-foreground"
            }`}
          >
            <s.icon className="h-3.5 w-3.5 text-[var(--ember)]" />
            {s.label}
          </button>
        ))}
      </div>

      {/* Projects Grid (matches layout from image 1 and 4 bento style card systems) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((p) => {
            const isAfterActive = toggleState[p.id] !== false; // defaults to 'After' active (true)
            
            return (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card-interactive rounded-3xl overflow-hidden flex flex-col justify-between border-black/5 dark:border-white/5 bg-white/70 dark:bg-zinc-950/40 relative group/proj text-left"
              >
                {/* 1. Before/After Interactive Stage */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-zinc-900 border-b border-black/10 dark:border-white/10">
                  {/* Custom Vector Blueprints */}
                  <ProjectBlueprint projectId={p.id} isAfterActive={isAfterActive} />

                  {/* High contrast glass tint vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30 pointer-events-none" />

                  {/* Top-left category tag */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5">
                    <span className="glass-pill px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-white border-white/20 bg-black/40">
                      {p.category}
                    </span>
                  </div>

                  {/* Top-right stars */}
                  <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-black/40 border border-white/10 px-2.5 py-0.5 rounded-full">
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                    <span className="text-[10px] font-black text-white">{p.rating}.0</span>
                  </div>

                  {/* BEFORE / AFTER Slider Control Tabs (Extremely elegant, tactile widget) */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full p-1 shadow-2xl">
                    <button
                      onClick={() => handleToggleState(p.id, false)}
                      className={`px-3.5 py-1.5 rounded-full text-[9px] font-black tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                        !isAfterActive
                          ? "bg-[var(--storm-orange)] text-white shadow-md"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      Before
                    </button>
                    <div className="h-3 w-[1px] bg-white/10" />
                    <button
                      onClick={() => handleToggleState(p.id, true)}
                      className={`px-3.5 py-1.5 rounded-full text-[9px] font-black tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                        isAfterActive
                          ? "bg-emerald-500 text-white shadow-md"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      After
                    </button>
                  </div>

                  {/* Live slider status label (faded subtle HUD label on top) */}
                  <div className="absolute top-1/2 left-4 -translate-y-1/2 pointer-events-none">
                    <span className={`text-[11px] font-black uppercase tracking-[0.25em] bg-black/50 border border-white/5 px-2.5 py-1 rounded text-white theme-transition ${
                      isAfterActive ? "text-emerald-400 border-emerald-500/20" : "text-[var(--storm-orange)] border-[var(--storm-orange)]/20"
                    }`}>
                      {isAfterActive ? "AFTER: Completed Build" : "BEFORE: Weathered Leak"}
                    </span>
                  </div>
                </div>

                {/* 2. Project Meta Details Section */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2.5 mb-2">
                      <h3 className="font-serif text-lg sm:text-xl font-medium text-zinc-950 dark:text-white leading-tight">
                        {p.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-zinc-800 dark:text-foreground/70 font-semibold mb-3">
                      <MapPin className="h-3.5 w-3.5 text-[var(--ember)]" />
                      <span>{p.location}</span>
                    </div>

                    <p className="text-xs sm:text-[12.5px] leading-relaxed text-zinc-800 dark:text-foreground/85 font-medium mb-5">
                      {p.description}
                    </p>
                  </div>

                  {/* 3. Specs / Stats footer layout (Sleek rows with icons) */}
                  <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-col gap-2 text-[11px] font-bold">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-950 dark:text-muted-foreground/60 flex items-center gap-1.5 uppercase">
                        <Clock className="h-3 w-3 text-[var(--ember)]" /> Duration
                      </span>
                      <span className="text-zinc-900 dark:text-foreground/90 font-extrabold">{p.duration}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-950 dark:text-muted-foreground/60 flex items-center gap-1.5 uppercase">
                        <Award className="h-3 w-3 text-[var(--ember)]" /> Materials
                      </span>
                      <span className="text-zinc-900 dark:text-foreground/90 font-extrabold max-w-[170px] truncate">{p.materials}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-zinc-950 dark:text-muted-foreground/60 flex items-center gap-1.5 uppercase">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Warranty
                      </span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">{p.warranty.split(" ")[0]} Protection</span>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Verification assurance card footer (matches image 6 bottom) */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 mt-10 text-center bg-zinc-50/50 dark:bg-black/15 border-black/5 dark:border-white/5 relative">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
          <div className="text-left">
            <h3 className="font-serif text-lg sm:text-xl font-medium text-zinc-950 dark:text-white">
              Interested in a similar GAF Elite build?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-800 dark:text-foreground/75 font-semibold mt-1">
              Every New Jersey house has unique grading and ventilation lines. We tailor every layout to fit GAF wind-tolerance standards.
            </p>
          </div>
          <a
            href="#contact"
            className="rounded-full py-3 px-7 font-display text-xs font-black uppercase tracking-wider text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.4)] theme-transition shrink-0"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%), linear-gradient(180deg, var(--btn-gradient-from), var(--btn-gradient-to))",
              boxShadow: "var(--btn-glow-shadow)",
            }}
          >
            Get Custom Quote
          </a>
        </div>
      </div>
    </div>
  );
}
