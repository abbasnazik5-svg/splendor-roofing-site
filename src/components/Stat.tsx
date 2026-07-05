import React from "react";
import { LucideIcon } from "lucide-react";

interface StatProps {
  icon: LucideIcon;
  label: string;
}

export const Stat = React.memo(function Stat({ icon: Icon, label }: StatProps) {
  return (
    <div className="glass-pill group flex flex-col items-center gap-0.5 rounded-xl px-1.5 py-1.5 text-center">
      <Icon className="h-3 w-3 text-[var(--ember)] transition-transform duration-300 group-hover:-rotate-12" />
      <span className="font-bold leading-tight text-black dark:text-foreground/85">{label}</span>
    </div>
  );
});
