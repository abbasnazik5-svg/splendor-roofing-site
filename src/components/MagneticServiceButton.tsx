import React, { useState, useEffect } from "react";
import { LucideIcon } from "lucide-react";

interface ServiceItem {
  icon: LucideIcon;
  label: string;
  id?: string;
}

interface MagneticServiceButtonProps {
  s: ServiceItem;
  onClick?: () => void;
}

export const MagneticServiceButton = React.memo(function MagneticServiceButton({ s, onClick }: MagneticServiceButtonProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [supportsHover, setSupportsHover] = useState(false);

  useEffect(() => {
    // Determine if the device supports hover / precise pointers
    if (typeof window !== "undefined") {
      setSupportsHover(window.matchMedia("(pointer: fine)").matches);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!supportsHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.35; // 35% magnetic pull strength
    const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    if (!supportsHover) return;
    setCoords({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    if (!supportsHover) return;
    setIsHovered(true);
  };

  return (
    <button
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="glass-pill group flex items-center gap-1.5 sm:gap-2.5 rounded-full px-3 py-1.5 sm:px-5 sm:py-2.5 text-[10.5px] sm:text-[13px] font-bold relative transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_16px_rgba(0,0,0,0.12)]"
      style={{
        transform: isHovered ? `translate3d(${coords.x * 0.35}px, ${coords.y * 0.35}px, 0)` : "none",
      }}
    >
      <s.icon
        className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[var(--ember)] transition-transform duration-200"
        style={{
          transform: isHovered
            ? `translate3d(${coords.x * 0.75}px, ${coords.y * 0.75}px, 0) rotate(${coords.x * -0.4}deg)`
            : "none",
        }}
      />
      <span
        className="text-zinc-950 dark:text-foreground/90 font-extrabold transition-transform duration-200"
        style={{
          transform: isHovered
            ? `translate3d(${coords.x * 0.45}px, ${coords.y * 0.45}px, 0)`
            : "none",
        }}
      >
        {s.label}
      </span>
    </button>
  );
});
