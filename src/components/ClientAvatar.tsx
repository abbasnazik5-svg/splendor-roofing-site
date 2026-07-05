import React from "react";

interface ClientAvatarProps {
  name: string;
  size?: "xs" | "sm" | "md" | "lg";
}

export function ClientAvatar({ name, size = "md" }: ClientAvatarProps) {
  const parts = name.trim().split(/\s+/);
  let initials = "";
  if (parts.length >= 2) {
    initials = (parts[0][0] + parts[1][0]).toUpperCase();
  } else if (parts.length === 1 && parts[0]) {
    const singleName = parts[0];
    const uppercaseLetters = singleName.replace(/[^A-Z]/g, "");
    if (uppercaseLetters.length >= 2) {
      initials = uppercaseLetters.substring(0, 2);
    } else {
      initials = singleName.substring(0, 2).toUpperCase();
    }
  }

  let sizeClasses = "h-11 w-11 text-[13px]";
  if (size === "xs") {
    sizeClasses = "h-10 w-10 text-[11px]";
  } else if (size === "sm") {
    sizeClasses = "h-9 w-9 text-xs";
  } else if (size === "lg") {
    sizeClasses = "h-14 w-14 text-base";
  }

  return (
    <div className={`relative ${sizeClasses} shrink-0 rounded-full flex items-center justify-center font-display font-black tracking-wider text-amber-400 select-none bg-gradient-to-br from-zinc-900 to-black border border-amber-500/30 shadow-[0_0_15px_rgba(251,191,36,0.15)]`}>
      {/* Floating ambient gold flare inside */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(251,191,36,0.1),transparent_60%)] animate-pulse" />
      
      {/* Outer subtle glowing ring */}
      <div className="absolute -inset-[1px] rounded-full border border-white/5 pointer-events-none" />
      
      <span className="relative z-10 bg-gradient-to-b from-amber-200 to-amber-500 bg-clip-text text-transparent">
        {initials}
      </span>
    </div>
  );
}
