import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  Phone,
  ArrowUpRight,
  MapPin,
  Wrench,
  ShieldCheck,
  Star,
  Sparkles,
  ChevronDown,
  Clock,
  Award,
  Layers,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Users,
  Check,
} from "lucide-react";
import { ThemeSlider } from "./components/ThemeSlider";
import { MagneticServiceButton } from "./components/MagneticServiceButton";
import { Stat } from "./components/Stat";
import { heroDay, heroNight, navItems, services, marqueeItems } from "./data";
import { Page } from "./types";
import { ServicesPage } from "./components/ServicesPage";
import { ProjectsPage } from "./components/ProjectsPage";
import { ProcessPage } from "./components/ProcessPage";
import { ReviewsPage } from "./components/ReviewsPage";
import { ContactPage } from "./components/ContactPage";
import { AnimatePresence, motion } from "motion/react";
import { ClientAvatar } from "./components/ClientAvatar";

const navIcons: Record<string, React.ComponentType<any>> = {
  Services: Layers,
  Projects: Award,
  Process: Clock,
  Reviews: MessageSquare,
  Contact: Phone,
};

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && localStorage.getItem("theme")) as "light" | "dark" | null;
    const initial = stored ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(initial);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  return { theme, toggle };
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [splendorHover, setSplendorHover] = useState(false);
  const splendorRef = React.useRef<HTMLSpanElement>(null);

  // Unified State-Based Routing
  const [activePage, setActivePage] = useState<Page>("home");
  const [selectedServiceId, setSelectedServiceId] = useState<string>("roofing");
  const [activeHomeReview, setActiveHomeReview] = useState(0);

  interface SparkleParticle {
    id: number;
    x: number;
    y: number;
    size: number;
    dx: number;
    dy: number;
    color: string;
  }

  const [headerSparkles, setHeaderSparkles] = useState<SparkleParticle[]>([]);
  const [heroSparkles, setHeroSparkles] = useState<SparkleParticle[]>([]);

  const lastHeaderSparkleTime = React.useRef(0);
  const lastHeroSparkleTime = React.useRef(0);

  const addSparkleToTarget = useCallback((
    x: number, 
    y: number, 
    setTarget: React.Dispatch<React.SetStateAction<SparkleParticle[]>>, 
    count = 1
  ) => {
    const colors = theme === "light"
      ? ["#10b981", "#34d399", "#6ee7b7", "#fbbf24", "#ffffff"]
      : ["#a78bfa", "#818cf8", "#c084fc", "#fbbf24", "#ffffff"];

    const newSparkles: SparkleParticle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 8 + Math.random() * 24; // smaller, subtle range
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 8; // slight upward float
      const size = 2 + Math.random() * 3; // tiny sparkles

      const id = Math.random() + Date.now();
      newSparkles.push({
        id,
        x,
        y,
        size,
        dx,
        dy,
        color: colors[Math.floor(Math.random() * colors.length)],
      });

      setTimeout(() => {
        setTarget((prev) => prev.filter((s) => s.id !== id));
      }, 750);
    }

    setTarget((prev) => [...prev, ...newSparkles]);
  }, [theme]);

  const handleHeaderMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const now = Date.now();
    if (now - lastHeaderSparkleTime.current > 120) {
      addSparkleToTarget(x, y, setHeaderSparkles, 1);
      lastHeaderSparkleTime.current = now;
    }
  }, [addSparkleToTarget]);

  const handleHeaderMouseEnter = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    addSparkleToTarget(x, y, setHeaderSparkles, 3); // subtle burst of 3 sparkles on hover
  }, [addSparkleToTarget]);

  const handleHeroMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const now = Date.now();
    if (now - lastHeroSparkleTime.current > 120) {
      addSparkleToTarget(x, y, setHeroSparkles, 1);
      lastHeroSparkleTime.current = now;
    }
  }, [addSparkleToTarget]);

  const handleHeroMouseEnter = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    addSparkleToTarget(x, y, setHeroSparkles, 3); // subtle burst of 3 sparkles on hover
  }, [addSparkleToTarget]);

  const handleHeaderTouchStart = useCallback((e: React.TouchEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    if (touch) {
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      addSparkleToTarget(x, y, setHeaderSparkles, 6); // elegant burst of 6 sparkles on touch/tap
    }
  }, [addSparkleToTarget]);

  const handleHeroTouchStart = useCallback((e: React.TouchEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    if (touch) {
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      addSparkleToTarget(x, y, setHeroSparkles, 6); // elegant burst of 6 sparkles on touch/tap
    }
  }, [addSparkleToTarget]);

  const handleSplendorMouseMove = useCallback((e: React.MouseEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  }, []);

  const handleSplendorMouseEnter = useCallback(() => {
    setSplendorHover(true);
  }, []);

  // Set up route state handling
  const handlePageChange = (page: Page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (docHeight > 0) {
            const pct = (window.scrollY / docHeight) * 100;
            setScrollProgress(pct);
          } else {
            setScrollProgress(0);
          }
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Initial calculate
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0) {
      setScrollProgress((window.scrollY / docHeight) * 100);
    }
    setScrollY(window.scrollY);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollFactor = Math.min(scrollY / 400, 1);
  const isScrolled = scrollY > 15;
  const isLandingPage = activePage === "home";
  const shouldApplyScrolledBg = isLandingPage ? isScrolled : true;

  return (
    <main className={`theme-transition relative min-h-screen w-screen overflow-x-hidden bg-background ${shouldApplyScrolledBg ? "is-scrolled-bg" : ""}`}>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 z-[100] transition-all duration-300 ease-out theme-transition"
        style={{
          width: `${scrollProgress}%`,
          background: `linear-gradient(90deg, var(--ember) 0%, var(--ember-glow) 100%)`,
          boxShadow: "0 1px 12px var(--ember-glow)",
        }}
      />

      {/* Theme-driven backdrop layer allowing image opacity reduction to gracefully blend with light or dark base */}
      <div className="fixed inset-0 bg-[var(--background)] z-[1] pointer-events-none theme-transition" />

      {/* Scroll-driven black and gold/blue gradient overlay (positioned above fixed images but below text cards) */}
      <div 
        className="fixed inset-0 z-[4] pointer-events-none transition-opacity duration-1000"
        style={{
          opacity: isLandingPage ? scrollFactor : 1,
          background: theme === "light" 
            ? "radial-gradient(circle at 15% 30%, rgba(217, 119, 6, 0.18) 0%, transparent 55%), radial-gradient(circle at 85% 70%, rgba(251, 191, 36, 0.15) 0%, transparent 55%), #050507"
            : "radial-gradient(circle at 15% 30%, rgba(30, 64, 175, 0.22) 0%, transparent 60%), radial-gradient(circle at 85% 70%, rgba(59, 130, 246, 0.18) 0%, transparent 60%), #010103",
        }}
      />

      {/* Hero day/night crossfade — still/static as requested, no parallax coordinate scale/transform */}
      <img
        src={heroDay}
        alt="Modern New Jersey home with premium roofing"
        className="hero-img fixed inset-0 h-full w-full object-cover pointer-events-none z-[2]"
        style={{
          opacity: isLandingPage ? "var(--hero-day-opacity)" : "0",
        }}
        referrerPolicy="no-referrer"
      />
      <img
        src={heroNight}
        alt=""
        aria-hidden
        className="hero-img fixed inset-0 h-full w-full object-cover pointer-events-none z-[2]"
        style={{
          opacity: isLandingPage ? "var(--hero-night-opacity)" : "0",
        }}
        referrerPolicy="no-referrer"
      />
      
      {/* SaaS subtle grid and premium responsive ambient light mesh overlay */}
      <div className="saas-grid fixed inset-0 z-[2] pointer-events-none opacity-[0.46] dark:opacity-[0.32]" />

      <div className="pointer-events-none fixed -left-[10%] -top-[10%] z-[2] h-[50%] w-[50%] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.06)_0%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.14)_0%,transparent_75%)]" />
      <div className="pointer-events-none fixed -right-[10%] -bottom-[10%] z-[2] h-[50%] w-[50%] rounded-full bg-[radial-gradient(circle,rgba(147,51,234,0.04)_0%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(147,51,234,0.08)_0%,transparent_75%)] animate-[float-slow_20s_infinite_alternate]" />

      {/* Single theme-driven sky tint — daytime in light, midnight in dark */}
      <div
        className="theme-transition pointer-events-none fixed inset-0 z-[2]"
        style={{ background: "var(--sky-tint)" }}
      />
      
      {/* Full-screen radial vignette for deep ambient contrast */}
      <div
        className="theme-transition pointer-events-none fixed inset-0 z-[3]"
        style={{
          background: "radial-gradient(circle at center, transparent 38%, var(--sky-vignette) 100%)",
          opacity: 0.94
        }}
      />

      {/* Elegant Vignette Blur Layer with slightly larger radius as requested */}
      <div
        className="theme-transition pointer-events-none fixed inset-0 z-[3]"
        style={{
          backdropFilter: "blur(14px)",
          WebkitMaskImage: "radial-gradient(circle at center, transparent 52%, black 95%)",
          maskImage: "radial-gradient(circle at center, transparent 52%, black 95%)"
        }}
      />
      
      {/* subtle bottom vignette only for text legibility */}
      <div
        className="theme-transition pointer-events-none fixed inset-x-0 bottom-0 h-1/2 z-[3]"
        style={{ background: "linear-gradient(to top, var(--sky-vignette), transparent)" }}
      />

      {/* === HEADER WITH INTERACTIVE GLOW EFFECT === */}
      <header className="absolute inset-x-0 top-0 z-30 px-4 pt-4 sm:px-8 sm:pt-6">
        <div className="group/header glass-panel relative mx-auto flex w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] items-center gap-3 rounded-full p-2 pl-4 sm:gap-4 sm:pl-5 transition-all duration-500 hover:shadow-[0_0_40px_rgba(251,146,60,0.18)] dark:hover:shadow-[0_0_50px_rgba(251,146,60,0.25)] hover:border-[var(--ember)]/40">
          {/* Interactive glow border and background lighting effect */}
          <div className="pointer-events-none absolute -inset-[2px] rounded-full bg-gradient-to-r from-transparent via-[var(--ember)]/20 to-transparent opacity-0 blur-md transition-opacity duration-700 group-hover/header:opacity-100" />
          
          <button
            onClick={() => handlePageChange("home")}
            className="relative z-10 flex items-center gap-3 cursor-pointer text-left focus:outline-none"
          >
            <div className="grid h-8.5 w-8.5 place-items-center rounded-full bg-foreground text-background transition-transform duration-500 hover:rotate-180">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="hidden font-display text-[15.5px] font-black tracking-wide text-black dark:text-white lg:block pr-3">
              Splendor
            </span>
          </button>

          <nav className="relative z-10 flex flex-1 items-center justify-center gap-1 sm:gap-4 md:gap-6 lg:gap-4 xl:gap-8 2xl:gap-10">
            {navItems.map((item) => {
              const Icon = navIcons[item] || Sparkles;
              const pageKey = item.toLowerCase() as Page;
              const isActive = activePage === pageKey;

              return (
                <button
                  key={item}
                  onClick={() => handlePageChange(pageKey)}
                  className={`group relative rounded-full p-2 sm:p-2.5 md:p-3 lg:px-6 lg:py-2.5 text-xs font-extrabold transition-all duration-300 md:text-sm flex items-center justify-center cursor-pointer ${
                    isActive ? "text-black dark:text-foreground" : "text-zinc-950/80 hover:text-black dark:text-foreground/65 dark:hover:text-foreground"
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Icon className="h-4 w-4 text-[var(--ember)]" />
                    <span className="hidden lg:inline">{item}</span>
                  </span>
                  <span className="absolute inset-0 scale-90 rounded-full bg-white/40 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 dark:bg-white/10" />
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 z-10 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--ember)]" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="relative z-10 ml-auto flex items-center gap-3.5 sm:gap-4 lg:gap-5">
            <ThemeSlider theme={theme} onToggle={toggle} />
            <button
              onMouseMove={handleHeaderMouseMove}
              onMouseEnter={handleHeaderMouseEnter}
              onTouchStart={handleHeaderTouchStart}
              onClick={() => handlePageChange("contact")}
              className="relative group rounded-full transition-all duration-300 hover:scale-105 hidden lg:block theme-transition cursor-pointer"
              style={{
                boxShadow: "var(--btn-glow-shadow)",
              }}
            >
              {/* Blooming back-glow */}
              <div className="pointer-events-none absolute -inset-[6px] rounded-full bg-gradient-to-r from-[var(--ember)] to-[var(--ember-glow)] opacity-30 dark:opacity-40 blur-md transition-opacity duration-500 group-hover:opacity-85 dark:group-hover:opacity-95" />

              {/* Smooth SVG Border Beam */}
              <svg 
                className="absolute inset-0 h-full w-full pointer-events-none rounded-full" 
                style={{ overflow: "visible" }}
                width="100%"
                height="100%"
              >
                <rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  rx="9999"
                  fill="none"
                  stroke="var(--ember)"
                  strokeWidth="1.5"
                  className="opacity-20 dark:opacity-25 transition-colors duration-300"
                  pathLength="100"
                />
                <rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  rx="9999"
                  fill="none"
                  stroke="url(#header-beam-grad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  pathLength="100"
                  className="animate-border-beam opacity-70 blur-[2px]"
                />
                <rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  rx="9999"
                  fill="none"
                  stroke="url(#header-beam-grad)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  pathLength="100"
                  className="animate-border-beam"
                />
                <defs>
                  <linearGradient id="header-beam-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--ember)" />
                    <stop offset="50%" stopColor="var(--ember-glow)" />
                    <stop offset="100%" stopColor="var(--ember)" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Button interior */}
              <div
                className="relative z-10 flex items-center gap-1.5 rounded-full px-5 py-2.5 font-display text-[11.5px] font-bold uppercase tracking-wider text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.45)] theme-transition"
                style={{
                  background: "linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%), linear-gradient(180deg, var(--btn-gradient-from), var(--btn-gradient-to))",
                }}
              >
                Free Estimate
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
              </div>

              {headerSparkles.map((sparkle) => (
                <svg
                  key={sparkle.id}
                  style={{
                    position: "absolute",
                    left: sparkle.x,
                    top: sparkle.y,
                    width: `${sparkle.size}px`,
                    height: `${sparkle.size}px`,
                    pointerEvents: "none",
                    transform: "translate(-50%, -50%)",
                    color: sparkle.color,
                    fill: sparkle.color,
                    "--dx": `${sparkle.dx}px`,
                    "--dy": `${sparkle.dy}px`,
                    zIndex: 40,
                  } as React.CSSProperties}
                  className="animate-sparkle text-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
                </svg>
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* Dynamic Page Router with high fidelity Framer transitions */}
      <div className="relative z-10 pt-28 sm:pt-32 lg:pt-36 pb-32">
        <AnimatePresence mode="wait">
          {activePage === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <section className="relative mx-auto flex min-h-[42vh] lg:min-h-[45vh] xl:min-h-[48vh] w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] flex-col justify-center pb-24 sm:pb-20 lg:pb-16 pt-10 px-5 sm:px-10 lg:px-16 xl:px-20 text-left">
                {/* === TOP-RIGHT FLOATING CONTACT CARDS === */}
                <div
                  className="absolute right-5 lg:right-16 xl:right-20 top-[40px] z-20 hidden w-[310px] flex-col gap-3 lg:flex"
                >
                  <button
                    onClick={() => handlePageChange("contact")}
                    className="glass-card-interactive flex items-center gap-3.5 rounded-2xl px-5 py-3.5 group/card text-left cursor-pointer"
                  >
                    <div className="pointer-events-none absolute inset-0 -translate-x-[150%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover/card:translate-x-[150%]" />
                    <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--storm-orange)]/15 border border-[var(--storm-orange)]/25">
                      <Phone className="h-4.5 w-4.5 text-[var(--storm-orange)] animate-pulse" />
                    </div>
                    <div className="relative z-10 flex-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-zinc-900/90 dark:text-muted-foreground/95">
                        24/7 Storm Line
                      </p>
                      <p className="font-display text-[15px] font-black tracking-tight text-black dark:text-foreground mt-0.5">
                        (201) 555-ROOF
                      </p>
                    </div>
                  </button>

                  <div className="glass-card-interactive flex items-center gap-3.5 rounded-2xl px-5 py-3.5 group/card">
                    <div className="pointer-events-none absolute inset-0 -translate-x-[150%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover/card:translate-x-[150%]" />
                    <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--ember)]/15 border border-[var(--ember)]/25">
                      <Clock className="h-4.5 w-4.5 text-[var(--ember)]" />
                    </div>
                    <div className="relative z-10 flex-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-[var(--ember)]">
                        Avg. Response
                      </p>
                      <p className="font-display text-[15px] font-black tracking-tight text-black dark:text-foreground mt-0.5">
                        Under 2 hours
                      </p>
                    </div>
                  </div>
                </div>

                {/* Left Content Column */}
                <div className="w-full max-w-3xl lg:max-w-[55%] xl:max-w-[60%] 2xl:max-w-[65%] flex flex-col gap-5 sm:gap-6 relative">
                  <div className="mb-1 sm:mb-2 inline-flex items-center gap-2">
                    <span className="glass-pill flex items-center gap-2 rounded-full px-4 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-[13px] text-zinc-950">
                      <Award className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[var(--ember)]" />
                      <span className="font-extrabold text-zinc-950 dark:text-foreground/90 tracking-wide">
                        New Jersey's #1 Rated Roofer
                      </span>
                    </span>
                  </div>

                  <h1
                    className="font-serif text-[clamp(2.2rem,6.2vw,4.8rem)] xl:text-[4.6rem] 2xl:text-[5.4rem] font-medium leading-[1.01] tracking-tight text-black dark:text-white"
                  >
                    Roofs built{" "}
                    <span
                      ref={splendorRef}
                      onMouseMove={handleSplendorMouseMove}
                      onMouseEnter={handleSplendorMouseEnter}
                      onMouseLeave={() => setSplendorHover(false)}
                      className="relative inline-block select-none cursor-default"
                    >
                      <span className="relative italic font-normal bg-clip-text text-transparent [background-image:linear-gradient(90deg,var(--ember-glow),var(--ember),var(--ember-glow))] [background-size:200%_auto] [animation:shimmer-text_4s_linear_infinite] inline-block pr-6">
                        with splendor
                      </span>

                      <span
                        className="absolute inset-0 italic font-normal bg-clip-text text-transparent pointer-events-none select-none pr-6 transition-opacity duration-300"
                        style={{
                          opacity: splendorHover ? 1 : 0,
                          backgroundImage: `radial-gradient(circle 90px at var(--mouse-x, 0px) var(--mouse-y, 0px), var(--splendor-highlight) 0%, transparent 100%)`,
                          backgroundClip: "text",
                          WebkitBackgroundClip: "text",
                        }}
                      >
                        with splendor
                      </span>
                    </span>{" "}
                    <span className="block font-serif font-light text-zinc-900 dark:text-white/95 mt-0.5 sm:mt-1.5">across New Jersey.</span>
                  </h1>

                  <p
                    className="mt-2 sm:mt-2.5 max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl text-sm sm:text-[15.5px] lg:text-[16.5px] xl:text-[17.5px] 2xl:text-[18.5px] leading-relaxed text-zinc-800 dark:text-white/90 font-medium"
                  >
                    Storm-proof installations, chimney craftsmanship, seamless gutters and siding — protecting the homes you love with the finish they deserve since 2008.
                  </p>

                  {/* Service Quick-Buttons */}
                  <div
                    className="mt-2.5 sm:mt-3 flex flex-wrap justify-start gap-1.5 sm:gap-2"
                  >
                    {services.map((s) => (
                      <MagneticServiceButton
                        key={s.label}
                        s={s}
                        onClick={() => {
                          setSelectedServiceId(s.id);
                          handlePageChange("services");
                        }}
                      />
                    ))}
                  </div>

                  {/* Primary & Secondary Hero CTAs */}
                  <div
                    className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-start items-stretch sm:items-center gap-3.5 sm:gap-4 w-full max-w-md sm:max-w-none"
                  >
                    <button
                      onMouseMove={handleHeroMouseMove}
                      onMouseEnter={handleHeroMouseEnter}
                      onTouchStart={handleHeroTouchStart}
                      onClick={() => handlePageChange("contact")}
                      className="relative group rounded-full transition-all duration-300 hover:scale-[1.03] theme-transition w-full sm:w-auto cursor-pointer"
                      style={{
                        boxShadow: "var(--btn-glow-shadow)",
                      }}
                    >
                      <div className="pointer-events-none absolute -inset-[8px] rounded-full bg-gradient-to-r from-[var(--ember)] to-[var(--ember-glow)] opacity-35 dark:opacity-45 blur-xl transition-opacity duration-500 group-hover:opacity-90 dark:group-hover:opacity-100" />

                      <svg 
                        className="absolute inset-0 h-full w-full pointer-events-none rounded-full" 
                        style={{ overflow: "visible" }}
                        width="100%"
                        height="100%"
                      >
                        <rect
                          x="0"
                          y="0"
                          width="100%"
                          height="100%"
                          rx="9999"
                          fill="none"
                          stroke="var(--ember)"
                          strokeWidth="2"
                          className="opacity-20 dark:opacity-25 transition-colors duration-300"
                          pathLength="100"
                        />
                        <rect
                          x="0"
                          y="0"
                          width="100%"
                          height="100%"
                          rx="9999"
                          fill="none"
                          stroke="url(#hero-beam-grad)"
                          strokeWidth="4"
                          strokeLinecap="round"
                          pathLength="100"
                          className="animate-border-beam opacity-75 blur-[2px]"
                        />
                        <rect
                          x="0"
                          y="0"
                          width="100%"
                          height="100%"
                          rx="9999"
                          fill="none"
                          stroke="url(#hero-beam-grad)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          pathLength="100"
                          className="animate-border-beam"
                        />
                      </svg>

                      <div
                        className="relative z-10 flex items-center justify-center gap-2.5 rounded-full px-8.5 py-4.5 sm:px-9 sm:py-4 font-display text-[14px] sm:text-xs font-extrabold uppercase tracking-widest text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.5)] theme-transition w-full overflow-hidden"
                        style={{
                          background: "linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%), linear-gradient(180deg, var(--btn-gradient-from), var(--btn-gradient-to))",
                        }}
                      >
                        <Phone className="h-4.5 w-4.5 transition-transform duration-300 group-hover:rotate-12" />
                        Get a Free Estimate
                        <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                      </div>

                      {heroSparkles.map((sparkle) => (
                        <svg
                          key={sparkle.id}
                          style={{
                            position: "absolute",
                            left: sparkle.x,
                            top: sparkle.y,
                            width: `${sparkle.size}px`,
                            height: `${sparkle.size}px`,
                            pointerEvents: "none",
                            transform: "translate(-50%, -50%)",
                            color: sparkle.color,
                            fill: sparkle.color,
                            "--dx": `${sparkle.dx}px`,
                            "--dy": `${sparkle.dy}px`,
                            zIndex: 40,
                          } as React.CSSProperties}
                          className="animate-sparkle text-current"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
                        </svg>
                      ))}
                    </button>
                    
                    <button
                      onClick={() => handlePageChange("projects")}
                      className="liquid-glass-bevel group relative flex items-center justify-center gap-2.5 rounded-full px-8.5 py-4.5 sm:px-9 sm:py-4 font-display text-[14px] sm:text-xs font-extrabold uppercase tracking-widest text-zinc-950 dark:text-white transition-all duration-300 hover:scale-[1.03] w-full sm:w-auto cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-10" />
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        View Our Work
                        <ArrowUpRight className="h-4 w-4 text-[var(--ember)] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </span>
                    </button>
                  </div>

                  {/* Mobile high-fidelity trust cards */}
                  <div 
                    className="mt-8 sm:mt-10 flex flex-col gap-3.5 w-full max-w-sm lg:hidden" 
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => handlePageChange("contact")}
                        className="glass-card-interactive flex flex-col justify-between gap-3 rounded-2xl p-4 text-left group/card cursor-pointer"
                      >
                        <div className="grid h-9 w-9 place-items-center rounded-full bg-[var(--storm-orange)]/15">
                          <Phone className="h-4 w-4 text-[var(--storm-orange)] animate-pulse" />
                        </div>
                        <div>
                          <p className="text-[9px] font-extrabold uppercase tracking-widest text-zinc-950/80 dark:text-muted-foreground/95">
                            24/7 Storm Line
                          </p>
                          <p className="font-display text-[12.5px] font-black tracking-tight text-black dark:text-foreground mt-0.5">
                            (201) 555-ROOF
                          </p>
                        </div>
                      </button>

                      <div className="glass-card-interactive flex flex-col justify-between gap-3 rounded-2xl p-4 text-left group/card">
                        <div className="grid h-9 w-9 place-items-center rounded-full bg-[var(--ember)]/15 border border-[var(--ember)]/25">
                          <Clock className="h-4 w-4 text-[var(--ember)]" />
                        </div>
                        <div>
                          <p className="text-[9px] font-extrabold uppercase tracking-widest text-[var(--ember)] font-bold">
                            Avg. Response
                          </p>
                          <p className="font-display text-[12.5px] font-black tracking-tight text-black dark:text-foreground mt-0.5">
                            Under 2 hours
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handlePageChange("reviews")}
                      className="glass-card-interactive flex items-center justify-between rounded-2xl px-5 py-4 text-left group/card cursor-pointer"
                    >
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-display text-2xl font-black text-black dark:text-white">
                            2,400+
                          </span>
                          <span className="font-display text-xs font-black text-[var(--ember)] uppercase tracking-wider">
                            homes roofed
                          </span>
                        </div>
                        <p className="text-[10px] font-bold text-zinc-900/80 dark:text-foreground/75 mt-0.5">
                          Bergen · Essex · Hudson · Passaic · since 2008
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 bg-[var(--ember)]/10 px-2.5 py-1 rounded-full border border-[var(--ember)]/20">
                        <Star className="h-3.5 w-3.5 text-[var(--ember)] fill-[var(--ember)]" />
                        <span className="font-display text-xs font-black text-black dark:text-white">5.0</span>
                      </div>
                    </button>
                  </div>

                  {/* Desktop/Tablet Trust/Benefits Cards */}
                  <div 
                    className="mt-5 hidden md:grid grid-cols-3 gap-3.5 w-full max-w-3xl xl:max-w-4xl 2xl:max-w-5xl"
                  >
                    <div className="glass-card-interactive flex items-center gap-4 rounded-xl px-4 py-3 group/bento">
                      <div className="pointer-events-none absolute inset-0 -translate-x-[150%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover/bento:translate-x-[150%]" />
                      <div className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--ember)]/10 border border-[var(--ember)]/20">
                        <ShieldCheck className="h-4.5 w-4.5 text-[var(--ember)]" />
                      </div>
                      <div className="relative z-10">
                        <p className="text-[9px] font-black uppercase tracking-wider text-[var(--ember)]">Warranty</p>
                        <p className="font-display text-xs font-extrabold text-black dark:text-white">36-Yr Protection</p>
                      </div>
                    </div>

                    <div className="glass-card-interactive flex items-center gap-4 rounded-xl px-4 py-3 group/bento">
                      <div className="pointer-events-none absolute inset-0 -translate-x-[150%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover/bento:translate-x-[150%]" />
                      <div className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-500/10 border border-emerald-500/20">
                        <Award className="h-4.5 w-4.5 text-emerald-500" />
                      </div>
                      <div className="relative z-10">
                        <p className="text-[9px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-500">Certified</p>
                        <p className="font-display text-xs font-extrabold text-black dark:text-white">GAF Master Elite®</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handlePageChange("reviews")}
                      className="glass-card-interactive flex items-center gap-4 rounded-xl px-4 py-3 group/bento text-left cursor-pointer"
                    >
                      <div className="pointer-events-none absolute inset-0 -translate-x-[150%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover/bento:translate-x-[150%]" />
                      <div className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--ember)]/10 border border-[var(--ember)]/20">
                        <Star className="h-4.5 w-4.5 text-[var(--ember)] fill-[var(--ember)]" />
                      </div>
                      <div className="relative z-10">
                        <p className="text-[9px] font-black uppercase tracking-wider text-[var(--ember)]">Rating</p>
                        <p className="font-display text-xs font-extrabold text-black dark:text-white">5.0 Star Google</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* === BOTTOM-RIGHT FLOATING STATS + PROJECT CARDS === */}
                <div
                  className="absolute bottom-14 right-5 lg:right-16 xl:right-20 z-20 hidden w-[310px] flex-col gap-3.5 lg:flex animate-float-slow"
                >
                  <button
                    onClick={() => handlePageChange("reviews")}
                    className="glass-card-interactive flex flex-col gap-1 rounded-2xl px-5 py-4 text-left group/card cursor-pointer"
                  >
                    <div className="pointer-events-none absolute inset-0 -translate-x-[150%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover/card:translate-x-[150%]" />
                    <div className="relative z-10 flex items-baseline gap-1.5">
                      <span className="font-display text-2xl font-black text-black dark:text-white">
                        2,400+
                      </span>
                      <span className="font-display text-xs font-bold text-[var(--ember)] uppercase tracking-wider">
                        homes roofed
                      </span>
                    </div>
                    <p className="relative z-10 text-[10px] font-bold text-zinc-900/80 dark:text-foreground/70">
                      Bergen · Essex · Hudson · Passaic · since 2008
                    </p>
                  </button>

                  <div className="glass-card-interactive rounded-2xl p-5 text-left group/card">
                    <div className="pointer-events-none absolute inset-0 -translate-x-[150%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover/card:translate-x-[150%]" />
                    <div className="relative z-10 flex items-start justify-between gap-3.5">
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--ember)]">
                          Featured Project
                        </p>
                        <h3 className="mt-1 font-display text-[15.5px] font-black text-black dark:text-white leading-tight">
                          Cedar Crest Estate
                        </h3>
                        <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-bold text-zinc-900/85 dark:text-foreground/75">
                          <MapPin className="h-3 w-3 text-[var(--ember)]" /> Montclair, NJ
                        </p>
                      </div>
                      <button
                        onClick={() => handlePageChange("projects")}
                        className="glass-pill group grid h-9 w-9 shrink-0 place-items-center rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 cursor-pointer"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5 text-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                    <div className="relative z-10 mt-3.5 grid grid-cols-3 gap-1.5 text-[9.5px] font-bold">
                      <Stat icon={Wrench} label="3 day build" />
                      <Stat icon={ShieldCheck} label="36 yr warranty" />
                      <Stat icon={Star} label="5.0 stars" />
                    </div>
                  </div>
                </div>
              </section>

              {/* SECTION 1: POLISHED SCROLL-ANIMATED BENTO STATS */}
              <section className="mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-16 text-left relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-10 text-center lg:text-left"
                >
                  <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-[var(--ember)] font-extrabold tracking-wider uppercase mb-3">
                    <Award className="h-3.5 w-3.5" />
                    By The Numbers
                  </span>
                  <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-medium tracking-tight text-zinc-950 dark:text-white leading-none">
                    Uncompromising standards. <span className="italic font-normal text-[var(--ember-glow)]">Proven protection.</span>
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-800 dark:text-foreground/80 font-medium">
                    Our performance is certified by national standards and proven over thousands of local New Jersey installations.
                  </p>
                </motion.div>

                {/* Staggered Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  
                  {/* Card 1 (Double width in desktop) */}
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="glass-card-interactive rounded-3xl p-6 md:col-span-2 flex flex-col justify-between min-h-[220px] group/bento hover:shadow-[0_0_35px_rgba(251,146,60,0.12)] border-black/5 dark:border-white/5 bg-white/50 dark:bg-zinc-900/10"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--ember)]/10 border border-[var(--ember)]/20 text-[var(--ember)] shrink-0">
                          <Users className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-[var(--ember)]">NJ Craftsmanship</p>
                          <h3 className="font-display text-4xl font-black text-black dark:text-white mt-1">2,400+</h3>
                        </div>
                      </div>
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                        100% Certified
                      </span>
                    </div>

                    <div className="mt-6">
                      <p className="text-sm text-zinc-900 dark:text-foreground/90 font-semibold leading-relaxed">
                        Splendor is proudly active across Bergen, Essex, Hudson, Passaic, Morris, and Union counties. We hand-nail shingles to exacting standards, completing entire installations with microscopic cleanliness.
                      </p>
                      
                      {/* Interactive county pills */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {["Bergen", "Essex", "Hudson", "Passaic", "Morris", "Union"].map((county) => (
                          <span
                            key={county}
                            className="text-[10.5px] font-bold px-3 py-1 rounded-full border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 text-zinc-800 dark:text-foreground/75 cursor-default transition-all duration-300 hover:scale-105 hover:border-[var(--ember)]/40 hover:text-black dark:hover:text-white"
                          >
                            {county} County
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Card 2: Rating with Interactive Sparkles */}
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    onMouseMove={handleHeroMouseMove}
                    onMouseEnter={handleHeroMouseEnter}
                    className="glass-card-interactive rounded-3xl p-6 flex flex-col justify-between min-h-[220px] group/star border-black/5 dark:border-white/5 bg-white/50 dark:bg-zinc-900/10"
                  >
                    <div>
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-400/10 border border-amber-400/20 text-amber-500">
                        <Star className="h-5 w-5 fill-amber-500 animate-pulse" />
                      </div>
                      <h3 className="font-display text-4xl font-black text-black dark:text-white mt-4">5.0 ★</h3>
                      <p className="text-[10px] font-black uppercase tracking-widest text-zinc-800/80 dark:text-foreground/45 mt-1">Google Customer Score</p>
                    </div>
                    
                    <p className="text-xs text-zinc-800 dark:text-foreground/85 font-medium mt-4">
                      Backed by 240+ verified client ratings across New Jersey. Move your cursor inside this card to generate elegant glowing light particles!
                    </p>
                  </motion.div>

                  {/* Card 3: 36-Year Warranty (Rotating Shield) */}
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="glass-card-interactive rounded-3xl p-6 flex flex-col justify-between min-h-[220px] group border-black/5 dark:border-white/5 bg-white/50 dark:bg-zinc-900/10"
                  >
                    <div>
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--ember)]/10 border border-[var(--ember)]/20 text-[var(--ember)] transition-transform duration-700 group-hover:rotate-[36deg]">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-4xl font-black text-black dark:text-white mt-4">36 Yr</h3>
                      <p className="text-[10px] font-black uppercase tracking-widest text-[var(--ember)] mt-1">Golden Pledge Protection</p>
                    </div>

                    <p className="text-xs text-zinc-800 dark:text-foreground/85 font-medium mt-4">
                      GAF Master Elite® backing allows us to issue non-prorated 50-year material coverage and 25-year workmanship guarantees. Total safety.
                    </p>
                  </motion.div>

                  {/* Card 4: Rapid Dispatch Ticking Clock */}
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="glass-card-interactive rounded-3xl p-6 flex flex-col justify-between min-h-[220px] group border-black/5 dark:border-white/5 bg-white/50 dark:bg-zinc-900/10"
                  >
                    <div>
                      <div className="relative h-12 w-12 rounded-2xl bg-[var(--storm-orange)]/10 border border-[var(--storm-orange)]/25 text-[var(--storm-orange)] flex items-center justify-center">
                        <Clock className="h-5 w-5" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-[1.5px] h-3.5 bg-[var(--storm-orange)] rounded-full origin-bottom -translate-y-1.5 animate-[spin_4s_linear_infinite]" />
                        </div>
                      </div>
                      <h3 className="font-display text-4xl font-black text-black dark:text-white mt-4">&lt; 2 Hrs</h3>
                      <p className="text-[10px] font-black uppercase tracking-widest text-[var(--storm-orange)] mt-1">Average Response Dispatch</p>
                    </div>

                    <p className="text-xs text-zinc-800 dark:text-foreground/85 font-medium mt-4">
                      For active leaks or catastrophic storm damage, we stabilize your property within two hours to prevent insulation damage.
                    </p>
                  </motion.div>

                  {/* Card 5: GAF Elite badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="glass-card-interactive rounded-3xl p-6 flex flex-col justify-between min-h-[220px] group border-black/5 dark:border-white/5 bg-white/50 dark:bg-zinc-900/10"
                  >
                    <div>
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                        <Award className="h-5 w-5 animate-bounce" />
                      </div>
                      <h3 className="font-display text-3xl font-black text-black dark:text-white mt-4">Top 2%</h3>
                      <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-500 mt-1">GAF Certified Nationwide</p>
                    </div>

                    <p className="text-xs text-zinc-800 dark:text-foreground/85 font-medium mt-4">
                      Splendor is fully factory-certified to install premium shingles with laboratory wind shielding up to 130 miles per hour.
                    </p>
                  </motion.div>

                </div>
              </section>

              {/* SECTION 2: ANIMATED REVIEWS SPOTLIGHT SPOT */}
              <section className="mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-16 text-left relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left block info */}
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-5"
                  >
                    <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-[var(--ember)] font-extrabold tracking-wider uppercase mb-3">
                      <MessageSquare className="h-3.5 w-3.5" />
                      Testimonials
                    </span>
                    <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-medium tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
                      Trusted by your <span className="italic font-normal text-[var(--ember-glow)]">neighbors.</span>
                    </h2>
                    <p className="mt-4 text-sm sm:text-base text-zinc-800 dark:text-foreground/80 font-medium leading-relaxed">
                      Discover verified feedback from real New Jersey families who selected Splendor's certified Master Elite® team to replace roofs, rebuild historic masonry, and install custom copper downspouts.
                    </p>

                    <div className="mt-8 flex gap-3">
                      <button
                        onClick={() => {
                          const list = services.map(s => s.label); // just safe placeholder, wait let's use actual count of 5 or 6 reviews
                          setActiveHomeReview((prev) => (prev > 0 ? prev - 1 : 4));
                        }}
                        className="glass-pill h-10 w-10 rounded-full flex items-center justify-center text-foreground hover:text-[var(--ember)] cursor-pointer"
                        aria-label="Previous review"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => {
                          setActiveHomeReview((prev) => (prev < 4 ? prev + 1 : 0));
                        }}
                        className="glass-pill h-10 w-10 rounded-full flex items-center justify-center text-foreground hover:text-[var(--ember)] cursor-pointer"
                        aria-label="Next review"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                      
                      <button
                        onClick={() => handlePageChange("reviews")}
                        className="glass-pill px-5 py-2 text-xs font-extrabold tracking-wider uppercase !text-white hover:!text-[var(--ember)] ml-2 cursor-pointer flex items-center gap-1.5"
                      >
                        See All Verified Reviews
                        <ArrowUpRight className="h-3.5 w-3.5 text-white" />
                      </button>
                    </div>

                    {/* Miniature Avatar Timeline tracker */}
                    <div className="mt-8 flex items-center gap-2">
                      {[0, 1, 2, 3, 4].map((index) => {
                        const name = ["John D.", "Mary S.", "David K.", "Sarah M.", "Robert H."][index];
                        return (
                          <button
                            key={index}
                            onClick={() => setActiveHomeReview(index)}
                            className={`relative rounded-full transition-all duration-300 ${
                              activeHomeReview === index
                                ? "scale-110 ring-2 ring-[var(--ember)] ring-offset-2 ring-offset-background"
                                : "opacity-60 hover:opacity-100 hover:scale-105"
                            }`}
                          >
                            <ClientAvatar name={name} size="xs" />
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>

                  {/* Right block card with high-fidelity transitions */}
                  <div className="lg:col-span-7 relative h-[250px] xs:h-[220px] sm:h-[210px] md:h-[190px] lg:h-[240px] w-full">
                    <AnimatePresence mode="wait">
                      {[
                        {
                          id: 0,
                          name: "John D.",
                          date: "May 14, 2026",
                          location: "Montclair, NJ",
                          rating: 5,
                          service: "Roof Replacement",
                          text: "Absolutely exceptional craftsmanship. The Splendor team stripped our complex slate roof and completed a certified lifetime system in under three days. Impeccable cleanup.",
                          avatar: "https://api.dicebear.com/7.x/initials/svg?seed=JohnD"
                        },
                        {
                          id: 1,
                          name: "Mary S.",
                          date: "April 28, 2026",
                          location: "Clifton, NJ",
                          rating: 5,
                          service: "Chimney Craft",
                          text: "They restored our aging Tudor chimney and added perfect copper flashing. The aesthetic matches the historic charm of our home perfectly. Highly recommended!",
                          avatar: "https://api.dicebear.com/7.x/initials/svg?seed=MaryS"
                        },
                        {
                          id: 2,
                          name: "David K.",
                          date: "March 11, 2026",
                          location: "Hoboken, NJ",
                          rating: 5,
                          service: "Gutters & Siding",
                          text: "Clean, seamless aluminum gutters and beautiful fiber-cement siding. Splendor increased our home's curb appeal tenfold and handled Bergen-level storms beautifully.",
                          avatar: "https://api.dicebear.com/7.x/initials/svg?seed=DavidK"
                        },
                        {
                          id: 3,
                          name: "Sarah M.",
                          date: "February 22, 2026",
                          location: "Ridgewood, NJ",
                          rating: 5,
                          service: "Slate Roofing",
                          text: "The factory certified installation gives us total comfort. Knowing we have GAF Master Elite backing and golden warranty coverage is worth every single dollar.",
                          avatar: "https://api.dicebear.com/7.x/initials/svg?seed=SarahM"
                        },
                        {
                          id: 4,
                          name: "Robert H.",
                          date: "January 15, 2026",
                          location: "Wayne, NJ",
                          rating: 5,
                          service: "Emergency Repair",
                          text: "During a severe Nor'easter we developed a serious chimney flash leak. Splendor had emergency crews at our home in Clifton under 90 minutes to secure the envelope. Life savers.",
                          avatar: "https://api.dicebear.com/7.x/initials/svg?seed=RobertH"
                        }
                      ].map((rev, index) => {
                        if (index !== activeHomeReview) return null;
                        return (
                          <motion.div
                            key={rev.id}
                            initial={{ opacity: 0, x: 25, scale: 0.98 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: -25, scale: 0.98 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-0 glass-panel rounded-3xl p-3.5 xs:p-5 sm:p-7 flex flex-col justify-between border-black/5 dark:border-white/5 bg-white/60 dark:bg-zinc-950/20 hover:shadow-[0_0_40px_rgba(251,146,60,0.15)] hover:border-[var(--ember)]/30 text-left"
                          >
                            <div className="flex items-start gap-4">
                              <ClientAvatar name={rev.name} />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="font-display text-sm xs:text-base font-black text-black dark:text-white truncate">
                                    {rev.name}
                                  </h4>
                                  <span className="text-[10px] font-bold text-zinc-900/60 dark:text-foreground/45 shrink-0">
                                    {rev.date}
                                  </span>
                                </div>
                                <p className="text-[11px] font-bold text-[var(--ember)] mt-0.5">
                                  {rev.location} · Verified Client
                                </p>
                              </div>
                            </div>

                            <div className="my-2.5 flex items-center gap-3">
                              <div className="flex gap-0.5">
                                {Array.from({ length: rev.rating }).map((_, i) => (
                                  <Star key={i} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                                ))}
                              </div>
                              <span className="text-[9.5px] font-black uppercase tracking-wider bg-[var(--ember)]/10 text-[var(--ember)] px-2.5 py-0.5 rounded-full border border-[var(--ember)]/15">
                                {rev.service}
                              </span>
                            </div>

                            <p className="text-[11px] xs:text-xs sm:text-sm md:text-base italic leading-relaxed text-zinc-900 dark:text-white/95 font-medium line-clamp-none">
                              "{rev.text}"
                            </p>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                </div>
              </section>

              {/* SECTION 3: THE SPLENDOR STANDARDS & CERTS (GENERAL INFORMATION) */}
              <section className="mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-16 text-left relative z-10">
                <div className="glass-panel rounded-3xl p-8 sm:p-10 lg:p-12 border-black/5 dark:border-white/5 bg-zinc-50/40 dark:bg-zinc-900/5 hover:shadow-[0_0_40px_rgba(251,146,60,0.12)]">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    
                    <div>
                      <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-[var(--ember)] font-extrabold tracking-wider uppercase mb-3">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Our Promise
                      </span>
                      <h2 className="font-serif text-[clamp(2rem,3.5vw,2.8rem)] font-medium tracking-tight text-zinc-950 dark:text-white leading-tight">
                        Our work isn’t just done — <span className="italic font-normal text-[var(--ember-glow)]">it is certified.</span>
                      </h2>
                      <p className="mt-4 text-sm sm:text-base text-zinc-800 dark:text-foreground/85 font-medium leading-relaxed">
                        To earn GAF's Master Elite® status, a roofer must be fully licensed, adequately insured, have a flawless community reputation, and show a commitment to continuous technical training. 
                        We carry the highest insurance levels in the state of New Jersey so that your property, and your peace of mind, are always safe.
                      </p>

                      <div className="mt-6 flex flex-col gap-3">
                        <div className="flex items-start gap-2.5">
                          <div className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shrink-0 mt-0.5">
                            <Check className="h-3.5 w-3.5" />
                          </div>
                          <p className="text-xs sm:text-sm text-zinc-950 dark:text-foreground/90 font-semibold">
                            Full 50-Year Non-Prorated Materials Warranty
                          </p>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <div className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shrink-0 mt-0.5">
                            <Check className="h-3.5 w-3.5" />
                          </div>
                          <p className="text-xs sm:text-sm text-zinc-950 dark:text-foreground/90 font-semibold">
                            25-Year Certified Workmanship Guarantee
                          </p>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <div className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shrink-0 mt-0.5">
                            <Check className="h-3.5 w-3.5" />
                          </div>
                          <p className="text-xs sm:text-sm text-zinc-950 dark:text-foreground/90 font-semibold">
                            FLIR Infrared Thermal Scan with Every Emergency Leak Repair
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="glass-pill p-5 rounded-2xl flex flex-col items-center text-center justify-center">
                        <span className="font-display text-2xl font-black text-[var(--ember)]">GAF</span>
                        <span className="text-[10px] font-black uppercase tracking-wider text-black dark:text-white mt-1">Master Elite®</span>
                        <span className="text-[9px] font-bold text-zinc-800/80 dark:text-foreground/45 mt-1 leading-tight">Contractor ID #ME29012</span>
                      </div>

                      <div className="glass-pill p-5 rounded-2xl flex flex-col items-center text-center justify-center">
                        <span className="font-display text-2xl font-black text-[var(--ember-glow)]">BBB</span>
                        <span className="text-[10px] font-black uppercase tracking-wider text-black dark:text-white mt-1">A+ Accredited</span>
                        <span className="text-[9px] font-bold text-zinc-800/80 dark:text-foreground/45 mt-1 leading-tight">15+ Years Unblemished</span>
                      </div>

                      <div className="glass-pill p-5 rounded-2xl flex flex-col items-center text-center justify-center">
                        <span className="font-display text-2xl font-black text-amber-500">OWENS</span>
                        <span className="text-[10px] font-black uppercase tracking-wider text-black dark:text-white mt-1">Preferred Installer</span>
                        <span className="text-[9px] font-bold text-zinc-800/80 dark:text-foreground/45 mt-1 leading-tight">Premium Shingle Lines</span>
                      </div>

                      <button
                        onClick={() => handlePageChange("contact")}
                        className="liquid-glass-bevel p-5 rounded-2xl flex flex-col items-center text-center justify-center group cursor-pointer"
                      >
                        <span className="font-display text-xs font-extrabold uppercase tracking-widest text-[var(--ember)] group-hover:text-black dark:group-hover:text-white transition-colors">Free Estimate</span>
                        <span className="text-[10px] font-black uppercase tracking-wider text-zinc-900/75 dark:text-foreground/75 mt-1 leading-tight flex items-center gap-1">
                          Book Now <ArrowUpRight className="h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                      </button>
                    </div>

                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {activePage === "services" && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <ServicesPage
                onNavigateToContact={(serviceTitle) => {
                  handlePageChange("contact");
                }}
                initialServiceId={selectedServiceId}
              />
            </motion.div>
          )}

          {activePage === "projects" && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectsPage />
            </motion.div>
          )}

          {activePage === "process" && (
            <motion.div
              key="process"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProcessPage />
            </motion.div>
          )}

          {activePage === "reviews" && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <ReviewsPage />
            </motion.div>
          )}

          {activePage === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <ContactPage />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* === FOOTER SECTION === */}
      <footer className="glass-panel relative z-10 w-full mt-24 border-x-0 border-b-0 rounded-none bg-white/70 dark:bg-zinc-950/40">
        
        {/* Scrolling Marquee inside Footer */}
        <div className="overflow-hidden border-y border-black dark:border-white/10">
          <div className="flex w-max animate-marquee whitespace-nowrap py-3.5">
            {/* First block */}
            <div className="flex shrink-0 items-center gap-16 px-8">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span
                  key={`first-${i}`}
                  className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-black dark:text-white/80"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ember)]" />
                  {item}
                </span>
              ))}
            </div>
            {/* Second block */}
            <div className="flex shrink-0 items-center gap-16 px-8">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span
                  key={`second-${i}`}
                  className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-black dark:text-white/80"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ember)]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Multi-column Info Section */}
        <div className="mx-auto max-w-[1440px] xl:max-w-[1536px] px-5 sm:px-10 lg:px-16 xl:px-20 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-left text-xs text-zinc-800 dark:text-foreground/70 font-semibold">
          
          {/* Brand & licensing */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="grid h-7 w-7 place-items-center rounded-full bg-zinc-950 dark:bg-white text-white dark:text-black">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <span className="font-display text-sm font-black text-black dark:text-white uppercase tracking-wider">
                SPLENDOR ROOFING
              </span>
            </div>
            <p className="leading-relaxed">
              GAF Master Elite® residential restoration and construction specialists. Protecting New Jersey homeowners with master craftsmanship and non-prorated guarantees.
            </p>
            <div className="mt-1 flex flex-col gap-1 text-[10.5px] font-black uppercase text-[var(--ember)]">
              <p>NJ License #13VH09280100</p>
              <p>GAF Master Elite Contractor #ME29012</p>
            </div>
          </div>

          {/* Quick navigation */}
          <div className="flex flex-col gap-3">
            <h4 className="font-display text-[11px] font-black uppercase tracking-wider text-black dark:text-white">
              Sitemap & Links
            </h4>
            <div className="grid grid-cols-2 gap-2 text-zinc-800/90 dark:text-foreground/75 font-bold">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handlePageChange(item.toLowerCase() as Page)}
                  className="text-left hover:text-[var(--ember)] transition-colors cursor-pointer"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => handlePageChange("home")}
                className="text-left hover:text-[var(--ember)] transition-colors cursor-pointer"
              >
                Home Base
              </button>
            </div>
          </div>

          {/* Contact Details & Dispatch */}
          <div className="flex flex-col gap-3">
            <h4 className="font-display text-[11px] font-black uppercase tracking-wider text-black dark:text-white">
              Dispatch & Offices
            </h4>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[var(--ember)]" />
                <span>290 Broad St, Montclair, NJ 07042</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[var(--ember)]" />
                <span>(201) 555-ROOF (7663)</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400 font-extrabold font-mono text-[11.5px]">24/7 Emergency Storm Dispatch</span>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright, legal notes, credits */}
        <div className="border-t border-black/10 dark:border-white/10 py-6 text-center text-[10px] text-zinc-800/70 dark:text-foreground/40 font-bold px-5">
          <p>© {new Date().getFullYear()} Splendor Restoration LLC. All Rights Reserved. GAF® and Timberline® are registered trademarks of GAF Materials Corporation.</p>
        </div>

      </footer>

      {/* Scroll indicator - only display on Home page */}
      {activePage === "home" && (
        <div className="absolute bottom-16 left-1/2 z-10 hidden -translate-x-1/2 animate-float-slow flex-col items-center gap-1 text-[10px] font-bold tracking-[0.25em] text-black/60 dark:text-white/60 md:flex">
          SCROLL
          <ChevronDown className="h-3 w-3" />
        </div>
      )}
    </main>
  );
}
