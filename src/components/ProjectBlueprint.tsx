import React from "react";
import { motion } from "motion/react";
import { Shield, Hammer, Flame, CloudRain, AlertTriangle, CheckCircle2, Cpu } from "lucide-react";

interface ProjectBlueprintProps {
  projectId: string;
  isAfterActive: boolean;
}

export function ProjectBlueprint({ projectId, isAfterActive }: ProjectBlueprintProps) {
  // Let's render custom beautiful interactive SVGs for each project!
  switch (projectId) {
    case "proj1": // Cedar Crest Estate Restoration - Roofing
      return (
        <div className="relative w-full h-full bg-zinc-950 flex flex-col justify-between p-4 font-mono text-[10px] text-zinc-400 select-none overflow-hidden">
          {/* Blueprint Grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(251,146,60,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,0.04)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          
          {/* Status HUD Header */}
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2 z-10">
            <div className="flex items-center gap-1.5">
              <Cpu className="h-3 w-3 text-[var(--ember)] animate-pulse" />
              <span className="font-bold tracking-wider uppercase text-zinc-300">CAD SCHEMATIC: ROOF-01</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[9px] text-emerald-400 font-extrabold uppercase">ONLINE</span>
            </div>
          </div>

          {/* SVG Vector Drawing */}
          <div className="relative flex-1 flex items-center justify-center py-2 z-10">
            <svg viewBox="0 0 400 200" className="w-full max-h-[140px] drop-shadow-lg">
              {/* Common base: rafters */}
              <path d="M 50,160 L 200,40 L 350,160 Z" fill="none" stroke="#27272a" strokeWidth="2" strokeDasharray="3,3" />
              <line x1="200" y1="40" x2="200" y2="160" stroke="#27272a" strokeWidth="1" strokeDasharray="4,4" />
              
              {!isAfterActive ? (
                // BEFORE: Weathered, leaking roof
                <>
                  {/* Damaged deck areas */}
                  <path d="M 100,120 L 150,80 L 180,104 Z" fill="rgba(239, 68, 68, 0.1)" stroke="#ef4444" strokeWidth="1" strokeDasharray="2,2" />
                  <path d="M 220,56 L 270,96 L 240,120 Z" fill="rgba(239, 68, 68, 0.1)" stroke="#ef4444" strokeWidth="1" strokeDasharray="2,2" />
                  
                  {/* Warning hotspots */}
                  <g className="animate-pulse">
                    <circle cx="130" cy="100" r="6" fill="rgba(239, 68, 68, 0.4)" />
                    <circle cx="130" cy="100" r="2" fill="#ef4444" />
                    <circle cx="240" cy="80" r="6" fill="rgba(239, 68, 68, 0.4)" />
                    <circle cx="240" cy="80" r="2" fill="#ef4444" />
                  </g>

                  {/* Wind / Rain lines */}
                  <path d="M 30,20 L 60,60 M 310,20 L 340,60" stroke="rgba(239, 68, 68, 0.3)" strokeWidth="1.5" strokeLinecap="round" className="animate-pulse" />
                  
                  {/* Labels */}
                  <text x="65" y="110" fill="#ef4444" className="font-mono text-[9px] font-black">ROT-WOOD DECK</text>
                  <text x="255" y="75" fill="#ef4444" className="font-mono text-[9px] font-black">ACTIVE LEAK VALLEY</text>
                  <text x="110" y="30" fill="#f59e0b" className="font-mono text-[8px] uppercase tracking-widest">WEATHERED ASPHALT (30 YR)</text>
                </>
              ) : (
                // AFTER: Certified Master Elite GAF install
                <>
                  {/* Solid triple-layered certified roof plane */}
                  <path d="M 50,160 L 200,40 L 350,160 Z" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="2.5" />
                  
                  {/* GAF Shingles pattern details */}
                  <path d="M 60,152 L 200,40 M 80,136 L 200,40 M 100,120 L 200,40 M 120,104 L 200,40" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
                  <path d="M 340,152 L 200,40 M 320,136 L 200,40 M 300,120 L 200,40 M 280,104 L 200,40" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
                  
                  {/* Golden Pledge Flashing Joint */}
                  <circle cx="200" cy="40" r="4" fill="#fbbf24" className="animate-ping" />
                  <circle cx="200" cy="40" r="2.5" fill="#fbbf24" />

                  {/* Certified Seal */}
                  <g transform="translate(175, 110)" className="opacity-90">
                    <rect x="0" y="0" width="50" height="22" rx="4" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1" />
                    <text x="25" y="14" fill="#10b981" className="font-mono text-[7px] font-black text-center" textAnchor="middle">GAF CERT</text>
                  </g>

                  {/* Labels */}
                  <text x="65" y="110" fill="#10b981" className="font-mono text-[9px] font-black">WEATHERWATCH BARRIER</text>
                  <text x="235" y="110" fill="#fbbf24" className="font-mono text-[9px] font-black">TIMBERLINE HDZ®</text>
                  <text x="130" y="30" fill="#10b981" className="font-mono text-[8px] uppercase tracking-widest">GOLDEN PLEDGE 50-YR SYSTEM</text>
                </>
              )}
            </svg>
          </div>

          {/* Diagnostic Stats Footer */}
          <div className="flex justify-between items-center border-t border-zinc-800 pt-2 text-[8.5px]">
            <span>SYSTEM LAYER COUNT: {isAfterActive ? "5 COATS" : "SINGLE OVERLAY"}</span>
            <span className={isAfterActive ? "text-emerald-400 font-extrabold" : "text-red-400 font-extrabold"}>
              {isAfterActive ? "GAF WARRANTY: ACTIVE" : "DEFECT DETECTED: 100% RISK"}
            </span>
          </div>
        </div>
      );

    case "proj2": // Victorian Chimney Rebuild & Cap - Chimney
      return (
        <div className="relative w-full h-full bg-zinc-950 flex flex-col justify-between p-4 font-mono text-[10px] text-zinc-400 select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(244,63,94,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(244,63,94,0.04)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2 z-10">
            <div className="flex items-center gap-1.5">
              <Cpu className="h-3 w-3 text-red-500 animate-pulse" />
              <span className="font-bold tracking-wider uppercase text-zinc-300">MASONRY SCAN: M-04</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
              <span className="text-[9px] text-amber-400 font-extrabold uppercase">MONITORING</span>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center py-2 z-10">
            <svg viewBox="0 0 400 200" className="w-full max-h-[140px] drop-shadow-lg">
              {/* Roof Line */}
              <line x1="50" y1="160" x2="350" y2="160" stroke="#3f3f46" strokeWidth="2" />
              
              {!isAfterActive ? (
                // BEFORE: Crumbling historic chimney
                <>
                  {/* Cracked Chimney Stack */}
                  <rect x="160" y="40" width="80" height="120" fill="rgba(239, 68, 68, 0.08)" stroke="#ef4444" strokeWidth="1.5" />
                  
                  {/* Crumbling bricks & cracks */}
                  <path d="M 160,80 L 190,90 M 240,60 L 210,70 M 175,120 L 225,130" stroke="#ef4444" strokeWidth="1" strokeDasharray="1,2" />
                  <path d="M 195,45 L 192,65 L 205,75 L 202,95" fill="none" stroke="#f59e0b" strokeWidth="1.5" />

                  {/* Moisture indicators */}
                  <g className="animate-pulse">
                    <circle cx="202" cy="95" r="4" fill="rgba(239, 68, 68, 0.4)" />
                    <circle cx="170" cy="55" r="5" fill="rgba(239, 68, 68, 0.3)" />
                  </g>

                  {/* Labels */}
                  <text x="75" y="70" fill="#ef4444" className="font-mono text-[9px] font-black">CRITICAL MORTAR LOSS</text>
                  <text x="250" y="85" fill="#f59e0b" className="font-mono text-[9px] font-black">MOISTURE INTRUSION</text>
                </>
              ) : (
                // AFTER: Fully rebuilt and flashed
                <>
                  {/* Rebuilt stack */}
                  <rect x="160" y="40" width="80" height="120" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="2" />
                  
                  {/* Pristine mortar grid lines */}
                  <line x1="160" y1="64" x2="240" y2="64" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
                  <line x1="160" y1="88" x2="240" y2="88" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
                  <line x1="160" y1="112" x2="240" y2="112" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
                  <line x1="160" y1="136" x2="240" y2="136" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
                  
                  {/* Reinforced Concrete Crown */}
                  <rect x="150" y="24" width="100" height="16" rx="2" fill="rgba(251, 191, 36, 0.15)" stroke="#fbbf24" strokeWidth="1.5" />
                  
                  {/* Flashing at the base */}
                  <path d="M 145,160 L 160,140 L 160,160 Z" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1" />
                  <path d="M 255,160 L 240,140 L 240,160 Z" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1" />

                  {/* Labels */}
                  <text x="60" y="60" fill="#fbbf24" className="font-mono text-[9px] font-black">CONCRETE CROWN SEAL</text>
                  <text x="250" y="145" fill="#10b981" className="font-mono text-[9px] font-black">COPPER FLASHING</text>
                  <text x="250" y="60" fill="#10b981" className="font-mono text-[9px] font-black">GLEN-GERY BRICK</text>
                </>
              )}
            </svg>
          </div>

          <div className="flex justify-between items-center border-t border-zinc-800 pt-2 text-[8.5px]">
            <span>STRUCTURAL BRICK GRADE: A+ RATING</span>
            <span className={isAfterActive ? "text-emerald-400 font-extrabold" : "text-amber-500 font-extrabold"}>
              {isAfterActive ? "MASONRY GUARANTEE: 25 YR SECURED" : "COLLAPSE PROBABILITY: HIGH"}
            </span>
          </div>
        </div>
      );

    case "proj3": // Oversized Seamless Gutter Drainage - Gutters
      return (
        <div className="relative w-full h-full bg-zinc-950 flex flex-col justify-between p-4 font-mono text-[10px] text-zinc-400 select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.04)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2 z-10">
            <div className="flex items-center gap-1.5">
              <Cpu className="h-3 w-3 text-blue-500 animate-pulse" />
              <span className="font-bold tracking-wider uppercase text-zinc-300">FLOW SCAN: HY-02</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              <span className="text-[9px] text-blue-400 font-extrabold uppercase">HYDRO-ACTIVE</span>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center py-2 z-10">
            <svg viewBox="0 0 400 200" className="w-full max-h-[140px] drop-shadow-lg">
              {/* Roof Edge profile */}
              <path d="M 50,40 L 150,110 L 350,110" stroke="#3f3f46" strokeWidth="3" fill="none" />
              
              {!isAfterActive ? (
                // BEFORE: Sagging, leaf-blocked gutters
                <>
                  {/* Sagging gutter */}
                  <path d="M 148,110 L 155,145 L 175,135" fill="none" stroke="#ef4444" strokeWidth="2.5" />
                  
                  {/* Leaves blockage inside gutter */}
                  <ellipse cx="158" cy="120" rx="6" ry="12" fill="#ef4444" className="animate-pulse" />
                  
                  {/* Overflowing rain cascading down */}
                  <path d="M 148,112 C 130,120 120,150 120,180" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3,3" />
                  <path d="M 152,112 C 165,130 180,160 185,185" fill="none" stroke="#ef4444" strokeWidth="1.5" />

                  {/* Warning labels */}
                  <text x="50" y="150" fill="#ef4444" className="font-mono text-[9px] font-black">OVERFLOW OUTFLOW</text>
                  <text x="195" y="145" fill="#f59e0b" className="font-mono text-[9px] font-black">FOUNDATION WEAR</text>
                </>
              ) : (
                // AFTER: 6-inch premium copper downspouts with guards
                <>
                  {/* Oversized clean copper profile */}
                  <rect x="145" y="110" width="22" height="25" rx="3" fill="rgba(251, 191, 36, 0.15)" stroke="#fbbf24" strokeWidth="2" />
                  
                  {/* Micro-mesh filter guard line */}
                  <line x1="142" y1="110" x2="170" y2="110" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="2,1" />
                  
                  {/* Downspout leading underground */}
                  <path d="M 162,135 L 162,185" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
                  <path d="M 162,185 L 240,185" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="2,2" />

                  {/* Safe flow indicator arrows */}
                  <circle cx="162" cy="155" r="3" fill="#3b82f6" className="animate-ping" />

                  {/* Labels */}
                  <text x="45" y="130" fill="#fbbf24" className="font-mono text-[9px] font-black">SPLENDOR MICRO-MESH</text>
                  <text x="180" y="165" fill="#10b981" className="font-mono text-[9px] font-black">POP-UP SUBDRAIN OUTLET</text>
                </>
              )}
            </svg>
          </div>

          <div className="flex justify-between items-center border-t border-zinc-800 pt-2 text-[8.5px]">
            <span>CAPACITY VOLUME: {isAfterActive ? "6-INCH OVERSIZED" : "5-INCH STANDARD"}</span>
            <span className={isAfterActive ? "text-emerald-400 font-extrabold" : "text-red-400 font-extrabold"}>
              {isAfterActive ? "CLOG-FREE WARRANTY: LIFETIME" : "FOUNDATION FLOOD RISK: EXTREME"}
            </span>
          </div>
        </div>
      );

    case "proj4": // Modern HardiePlank Siding Upgrade - Siding
      return (
        <div className="relative w-full h-full bg-zinc-950 flex flex-col justify-between p-4 font-mono text-[10px] text-zinc-400 select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.04)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2 z-10">
            <div className="flex items-center gap-1.5">
              <Cpu className="h-3 w-3 text-purple-500 animate-pulse" />
              <span className="font-bold tracking-wider uppercase text-zinc-300">THERMAL SCAN: S-02</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
              <span className="text-[9px] text-purple-400 font-extrabold uppercase">CALIBRATING</span>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center py-2 z-10">
            <svg viewBox="0 0 400 200" className="w-full max-h-[140px] drop-shadow-lg">
              {/* Siding layers cross-section */}
              <line x1="100" y1="20" x2="100" y2="180" stroke="#3f3f46" strokeWidth="4" />
              
              {!isAfterActive ? (
                // BEFORE: Damaged cedar panels with draft leaks
                <>
                  {/* Weathered panels */}
                  <path d="M 100,40 L 140,50 L 140,80 L 100,75 Z" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5" />
                  <path d="M 100,100 L 140,110 L 135,140 L 100,130 Z" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5" />

                  {/* Wind leaking into wall */}
                  <path d="M 180,60 L 115,70" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3,2" className="animate-pulse" />
                  
                  {/* Labels */}
                  <text x="150" y="50" fill="#ef4444" className="font-mono text-[9px] font-black">DRAFT HEAT LOSS</text>
                  <text x="150" y="115" fill="#f59e0b" className="font-mono text-[9px] font-black">WOOD ROT/COMBUSTIBLE</text>
                </>
              ) : (
                // AFTER: High performance fiber cement lap siding + insulation barrier
                <>
                  {/* EPS Foam Insulation Wrap Layer */}
                  <rect x="104" y="24" width="20" height="152" fill="rgba(59, 130, 246, 0.1)" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2,2" />
                  
                  {/* James Hardie Siding layers */}
                  <path d="M 124,35 L 160,45 L 158,75 L 124,70 Z" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="2" />
                  <path d="M 124,70 L 160,80 L 158,110 L 124,105 Z" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="2" />
                  <path d="M 124,105 L 160,115 L 158,145 L 124,140 Z" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="2" />

                  {/* Locked seal indicators */}
                  <circle cx="124" cy="70" r="3" fill="#10b981" />
                  <circle cx="124" cy="105" r="3" fill="#10b981" />

                  {/* Labels */}
                  <text x="170" y="65" fill="#10b981" className="font-mono text-[9px] font-black">HARDIE® FIBER CEMENT</text>
                  <text x="170" y="125" fill="#3b82f6" className="font-mono text-[9px] font-black">EPS THERMAL FOAM WRAP</text>
                </>
              )}
            </svg>
          </div>

          <div className="flex justify-between items-center border-t border-zinc-800 pt-2 text-[8.5px]">
            <span>INSULATION R-VALUE: {isAfterActive ? "R-12 OUTSTANDING" : "R-2 POOR"}</span>
            <span className={isAfterActive ? "text-emerald-400 font-extrabold" : "text-red-400 font-extrabold"}>
              {isAfterActive ? "FIRE RATING: NON-COMBUSTIBLE" : "CLADDING COATING: WEATHERED"}
            </span>
          </div>
        </div>
      );

    case "proj5": // High-Pitch Slate-Shingle Roof Repair - Repairs
      return (
        <div className="relative w-full h-full bg-zinc-950 flex flex-col justify-between p-4 font-mono text-[10px] text-zinc-400 select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.04)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2 z-10">
            <div className="flex items-center gap-1.5">
              <Cpu className="h-3 w-3 text-amber-500 animate-pulse" />
              <span className="font-bold tracking-wider uppercase text-zinc-300">DIAGNOSTIC SCAN: RP-11</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
              <span className="text-[9px] text-amber-400 font-extrabold uppercase">FLIR SCAN ACTIVE</span>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center py-2 z-10">
            <svg viewBox="0 0 400 200" className="w-full max-h-[140px] drop-shadow-lg">
              {/* Steep pitch profile */}
              <path d="M 50,170 L 200,30 L 350,170" fill="none" stroke="#27272a" strokeWidth="2.5" />
              
              {!isAfterActive ? (
                // BEFORE: Cracked slate near high valleys
                <>
                  {/* Broken slate tiles symbol */}
                  <line x1="180" y1="55" x2="220" y2="55" stroke="#ef4444" strokeWidth="2.5" />
                  <path d="M 180,55 L 175,75 L 210,78 Z" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1.5" />

                  {/* Glowing Leak joint area */}
                  <g className="animate-pulse">
                    <circle cx="200" cy="50" r="8" fill="rgba(239, 68, 68, 0.45)" />
                    <circle cx="200" cy="50" r="3" fill="#ef4444" />
                  </g>

                  {/* Water flow lines down valley */}
                  <path d="M 200,50 L 200,120" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3,3" />

                  {/* Labels */}
                  <text x="60" y="65" fill="#ef4444" className="font-mono text-[9px] font-black">CRACKED VERMONT SLATE</text>
                  <text x="215" y="45" fill="#f59e0b" className="font-mono text-[9px] font-black">VALLEY LEAK CORROSION</text>
                </>
              ) : (
                // AFTER: Solder jointed copper and deck armor GAF sealant
                <>
                  {/* Clean steep roof line */}
                  <path d="M 50,170 L 200,30 L 350,170" fill="none" stroke="#10b981" strokeWidth="2.5" />
                  
                  {/* Reinforced copper valley plate */}
                  <path d="M 180,48 L 220,48" fill="none" stroke="#fbbf24" strokeWidth="4" />
                  <circle cx="200" cy="48" r="4.5" fill="#fbbf24" className="animate-ping" />

                  {/* Solid GAF Deck Armor insulation seal */}
                  <path d="M 150,105 L 200,48 L 250,105" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3,1" />

                  {/* Labels */}
                  <text x="60" y="65" fill="#fbbf24" className="font-mono text-[9px] font-black">COPPER VALLEY SEAL</text>
                  <text x="215" y="45" fill="#10b981" className="font-mono text-[9px] font-black">GAF DECK ARMOR®</text>
                </>
              )}
            </svg>
          </div>

          <div className="flex justify-between items-center border-t border-zinc-800 pt-2 text-[8.5px]">
            <span>ROOF PITCH SLOPE: 12/12 EXTREME PITCH</span>
            <span className={isAfterActive ? "text-emerald-400 font-extrabold" : "text-amber-500 font-extrabold"}>
              {isAfterActive ? "REPAIR PROTECTION: 15-YR WARRANTY SECURE" : "WATER PENETRATION RATE: CRITICAL"}
            </span>
          </div>
        </div>
      );

    case "proj6": // Lakefront Standing Seam Project - Metal roofing
      return (
        <div className="relative w-full h-full bg-zinc-950 flex flex-col justify-between p-4 font-mono text-[10px] text-zinc-400 select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.04)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2 z-10">
            <div className="flex items-center gap-1.5">
              <Cpu className="h-3 w-3 text-emerald-500 animate-pulse" />
              <span className="font-bold tracking-wider uppercase text-zinc-300">SEAM SCAN: ST-01</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[9px] text-emerald-400 font-extrabold uppercase">CALCULATING</span>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center py-2 z-10">
            <svg viewBox="0 0 400 200" className="w-full max-h-[140px] drop-shadow-lg">
              {/* Modern standing seam roof profiles */}
              <path d="M 50,150 L 150,50 L 350,150" fill="none" stroke="#27272a" strokeWidth="2" />
              
              {!isAfterActive ? (
                // BEFORE: Rusting corrugated sheets
                <>
                  {/* Rust red spots */}
                  <path d="M 80,120 L 100,100 M 320,120 L 300,100" stroke="#ef4444" strokeWidth="3" strokeDasharray="1,1" />
                  
                  {/* Warning overlay */}
                  <g className="animate-pulse">
                    <circle cx="90" cy="110" r="5" fill="rgba(239, 68, 68, 0.4)" />
                    <circle cx="310" cy="110" r="5" fill="rgba(239, 68, 68, 0.4)" />
                  </g>

                  {/* Labels */}
                  <text x="60" y="80" fill="#ef4444" className="font-mono text-[9px] font-black">CORROSIVE OXIDATION</text>
                  <text x="210" y="80" fill="#f59e0b" className="font-mono text-[9px] font-black">FASTENER UPLIFT RISK</text>
                </>
              ) : (
                // AFTER: Double lock mechanical standing seams + matte black
                <>
                  {/* Perfectly straight seams in green */}
                  <path d="M 50,150 L 150,50 L 350,150" fill="none" stroke="#10b981" strokeWidth="3" />
                  
                  {/* Seam folds */}
                  <line x1="80" y1="120" x2="150" y2="50" stroke="#10b981" strokeWidth="1.5" />
                  <line x1="110" y1="90" x2="150" y2="50" stroke="#10b981" strokeWidth="1.5" />
                  <line x1="320" y1="120" x2="150" y2="50" stroke="#10b981" strokeWidth="1.5" />
                  <line x1="290" y1="90" x2="150" y2="50" stroke="#10b981" strokeWidth="1.5" />

                  {/* Snow guard brackets in gold */}
                  <circle cx="95" cy="105" r="3.5" fill="#fbbf24" />
                  <circle cx="305" cy="105" r="3.5" fill="#fbbf24" />

                  {/* Labels */}
                  <text x="60" y="70" fill="#10b981" className="font-mono text-[9px] font-black">MATTE 24-GA STEEL SEAM</text>
                  <text x="210" y="70" fill="#fbbf24" className="font-mono text-[9px] font-black">INTEGRATED SNOW GUARDS</text>
                </>
              )}
            </svg>
          </div>

          <div className="flex justify-between items-center border-t border-zinc-800 pt-2 text-[8.5px]">
            <span>STEEL GAUGE: 24-GA MECHANICAL DOUBLE LOCK</span>
            <span className={isAfterActive ? "text-emerald-400 font-extrabold" : "text-amber-500 font-extrabold"}>
              {isAfterActive ? "WIND LIFT WARRANTY: 130 MPH CERTIFIED" : "RUST PENETRATION: SEVERE DESTRUCT"}
            </span>
          </div>
        </div>
      );

    default:
      return null;
  }
}
