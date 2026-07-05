import React from "react";
import { Sun, Moon } from "lucide-react";

interface ThemeSliderProps {
  theme: "light" | "dark";
  onToggle: () => void;
}

export const ThemeSlider = React.memo(function ThemeSlider({ theme, onToggle }: ThemeSliderProps) {
  const isDark = theme === "dark";
  return (
    <button
      onClick={onToggle}
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle light or dark theme"
      className="liquid-toggle group relative h-9 w-[72px] rounded-full select-none cursor-pointer overflow-visible transition-all duration-300 hover:scale-105 active:scale-95"
    >
      <span
        className="liquid-knob absolute h-7 w-7 rounded-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-0"
        style={{
          left: isDark ? "39px" : "3px",
          top: "3px",
        }}
      />
      <Sun
        className={`pointer-events-none absolute left-2.5 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 transition-all duration-500 ${
          isDark ? "text-white/20" : "text-amber-600 drop-shadow-[0_0_8px_rgba(255,180,80,0.8)]"
        }`}
      />
      <Moon
        className={`pointer-events-none absolute right-2.5 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 transition-all duration-500 ${
          isDark ? "text-indigo-200 drop-shadow-[0_0_8px_rgba(140,160,255,0.9)]" : "text-foreground/20"
        }`}
      />
    </button>
  );
});
