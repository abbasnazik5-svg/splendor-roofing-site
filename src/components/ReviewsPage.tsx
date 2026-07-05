import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { reviewsList } from "../data";
import { Star, MessageSquare, Award, Clock, Sparkles, User, Check, PenTool } from "lucide-react";
import { ReviewItem } from "../types";
import { ClientAvatar } from "./ClientAvatar";

export function ReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  
  // Form states
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState("Roofing Installation");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  // Load reviews from localStorage + defaults
  useEffect(() => {
    const stored = localStorage.getItem("splendor_reviews");
    if (stored) {
      try {
        setReviews(JSON.parse(stored));
      } catch (e) {
        setReviews(reviewsList);
      }
    } else {
      setReviews(reviewsList);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !text) return;

    const newReview: ReviewItem = {
      id: `custom-${Date.now()}`,
      name,
      location: location || "New Jersey",
      rating,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      text,
      service,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem("splendor_reviews", JSON.stringify(updatedReviews));

    // Clear form
    setName("");
    setLocation("");
    setService("Roofing Installation");
    setRating(5);
    setText("");
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-[1440px] xl:max-w-[1536px] 2xl:max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-20 py-12 text-left">
      
      {/* 1. Header & Trust Stats Section */}
      <div className="mb-12 text-center lg:text-left flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs text-[var(--ember)] font-extrabold tracking-wider uppercase mb-3">
            <MessageSquare className="h-3.5 w-3.5" />
            Client Testimonials
          </span>
          <h1 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] font-medium tracking-tight text-zinc-950 dark:text-white leading-none">
            What Clients Say. <span className="italic font-normal text-[var(--ember-glow)]">Verified Satisfaction.</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-800 dark:text-foreground/80 font-medium">
            Read transparent, direct reviews from Bergen, Essex, and Passaic County homeowners. Real reviews, real people, real craftsmanship.
          </p>
        </div>

        {/* Big visual score display (Velocity style card) */}
        <div className="glass-card-interactive rounded-3xl p-6 border-black/5 dark:border-white/5 bg-zinc-50/60 dark:bg-zinc-900/10 shrink-0 mx-auto lg:mx-0 flex items-center gap-5 min-w-[280px]">
          <div className="text-center">
            <p className="text-4xl sm:text-5xl font-display font-black text-zinc-950 dark:text-white">5.0</p>
            <div className="flex gap-0.5 mt-1.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <p className="text-[10px] font-black uppercase text-zinc-800/80 dark:text-foreground/45 mt-1.5">Google Rating</p>
          </div>
          <div className="h-12 w-[1px] bg-black/10 dark:bg-white/10" />
          <div>
            <p className="font-display text-[15px] font-black text-zinc-950 dark:text-white leading-tight">240+ Reviews</p>
            <p className="text-[11px] font-bold text-zinc-800/85 dark:text-foreground/60 mt-0.5">Bergen · Essex · Hudson</p>
            <p className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
              <Check className="h-3 w-3" /> 100% Recommended
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* 2. Left Side: Testimonials Feed (Masonry-like layout, scrollable/rich) */}
        <div className="lg:col-span-7 flex flex-col gap-4 max-h-[85vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-zinc-800">
          <AnimatePresence initial={false}>
            {reviews.map((rev) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel rounded-2xl p-5 border-black/5 dark:border-white/5 bg-white/70 dark:bg-zinc-950/20 relative group hover:shadow-[0_0_24px_rgba(251,146,60,0.08)] hover:border-[var(--ember)]/25 text-left"
              >
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <ClientAvatar name={rev.name} />
                  <div className="flex-1 w-full min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div>
                        <h4 className="font-display text-[15.5px] font-black tracking-tight text-zinc-950 dark:text-white">
                          {rev.name}
                        </h4>
                        <p className="text-[11px] font-bold text-zinc-800/80 dark:text-foreground/45 mt-0.5">
                          {rev.location} · Verified Client
                        </p>
                      </div>
                      <span className="text-[10px] font-bold text-zinc-800/60 dark:text-muted-foreground/60">{rev.date}</span>
                    </div>

                    {/* rating and service tag */}
                    <div className="flex flex-wrap items-center gap-2.5 mt-2 mb-3">
                      <div className="flex gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-[9.5px] font-black uppercase tracking-wider bg-[var(--ember)]/10 text-[var(--ember)] px-2.5 py-0.5 rounded-full border border-[var(--ember)]/15">
                        {rev.service}
                      </span>
                    </div>

                    <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-800 dark:text-foreground/80 font-medium">
                      "{rev.text}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* 3. Right Side: Premium Review Submission Form (Velocity / Vikka style design) */}
        <div className="lg:col-span-5">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 bg-white/80 dark:bg-zinc-950/40 relative">
            
            {/* Header */}
            <div className="mb-6 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--ember)]/10 border border-[var(--ember)]/20 text-[var(--ember)]">
                <PenTool className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-medium text-zinc-950 dark:text-white">
                  Share Your Experience
                </h3>
                <p className="text-xs text-zinc-800 dark:text-foreground/70 font-semibold mt-0.5">
                  Your feedback helps us maintain master elite standards.
                </p>
              </div>
            </div>

            {/* Success Prompt */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="mb-5 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl p-4 text-emerald-600 dark:text-emerald-400 text-xs sm:text-[12.5px] font-bold flex items-start gap-2.5"
                >
                  <Sparkles className="h-5 w-5 shrink-0 text-emerald-500 animate-pulse" />
                  <div>
                    <p className="font-black">Thank you for your feedback!</p>
                    <p className="mt-0.5 font-medium leading-relaxed">Your review has been successfully processed and added to our verified client feed.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              
              {/* Name */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-950 dark:text-muted-foreground/80 mb-1.5 pl-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. James Logan"
                  className="w-full rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-4 py-3 text-[13px] font-bold text-zinc-950 dark:text-white outline-none focus:border-[var(--ember)] focus:ring-1 focus:ring-[var(--ember)]"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-950 dark:text-muted-foreground/80 mb-1.5 pl-1">
                  Town / Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Montclair, NJ"
                  className="w-full rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-4 py-3 text-[13px] font-bold text-zinc-950 dark:text-white outline-none focus:border-[var(--ember)] focus:ring-1 focus:ring-[var(--ember)]"
                />
              </div>

              {/* Service Select */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-950 dark:text-muted-foreground/80 mb-1.5 pl-1">
                  Service Completed
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 px-4 py-3 text-[13px] font-bold text-zinc-950 dark:text-white outline-none focus:border-[var(--ember)] focus:ring-1 focus:ring-[var(--ember)] cursor-pointer"
                >
                  <option>Roofing Installation</option>
                  <option>Chimney Masonry</option>
                  <option>Seamless Gutter Setup</option>
                  <option>Vinyl/Hardie Siding</option>
                  <option>Emergency Repair Work</option>
                </select>
              </div>

              {/* Clickable Star Rating Selection (super visual!) */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-950 dark:text-muted-foreground/80 mb-2 pl-1">
                  Your Rating
                </label>
                <div className="flex gap-2 p-1.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl w-fit">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const isLit = star <= (hoveredStar ?? rating);
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoveredStar(star)}
                        onMouseLeave={() => setHoveredStar(null)}
                        className="p-1 transition-transform duration-100 hover:scale-125 cursor-pointer text-zinc-400 hover:text-amber-400"
                      >
                        <Star className={`h-6.5 w-6.5 transition-colors duration-150 ${isLit ? "text-amber-400 fill-amber-400" : "text-zinc-600"}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Review Text */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-950 dark:text-muted-foreground/80 mb-1.5 pl-1">
                  Your Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Explain how Splendor completed your build, cleaned up, or coordinated with your insurance team..."
                  className="w-full rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-4 py-3 text-[13px] font-bold text-zinc-950 dark:text-white outline-none focus:border-[var(--ember)] focus:ring-1 focus:ring-[var(--ember)] resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="mt-2 flex items-center justify-center gap-2 rounded-full py-4 px-5 font-display text-xs font-black uppercase tracking-wider text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.4)] theme-transition cursor-pointer w-full"
                style={{
                  background: "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%), linear-gradient(180deg, var(--btn-gradient-from), var(--btn-gradient-to))",
                  boxShadow: "var(--btn-glow-shadow)",
                }}
              >
                Submit Verified Review
                <Sparkles className="h-4 w-4 animate-bounce" />
              </button>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
