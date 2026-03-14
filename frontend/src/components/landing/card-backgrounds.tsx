import React from "react";
import { cn } from "@/lib/utils";

// Reusable static configuration to ensure hardware acceleration directly applied
const gpuAcceleration = {
  transform: "translateZ(0)",
  backfaceVisibility: "hidden" as const,
  WebkitBackfaceVisibility: "hidden" as const,
};

export function MeteorBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={gpuAcceleration}
    >
      <div className="absolute top-0 right-1/4 h-[300px] w-[300px] -translate-y-1/2 translate-x-1/2 rounded-full bg-indigo-500/20 blur-[80px]" />
      <div className="absolute bottom-0 left-1/4 h-[200px] w-[200px] -translate-x-1/2 translate-y-1/4 rounded-full bg-fuchsia-500/20 blur-[60px]" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
    </div>
  );
}

export function GridBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={gpuAcceleration}
    >
      <div
        className="absolute inset-0 opacity-20 dark:opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(circle at center, black, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black, transparent 80%)",
        }}
      />
    </div>
  );
}

export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={gpuAcceleration}
    >
      <div className="absolute -inset-[50%] opacity-30">
        <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cyan-500/30 to-blue-500/30 blur-[60px]" />
        <div className="absolute top-1/2 left-1/4 h-[300px] w-[300px] -translate-x-1/2 -translate-y-[20%] rounded-full bg-gradient-to-br from-violet-500/30 to-purple-500/30 blur-[80px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay" />
      </div>
    </div>
  );
}

export function DotPatternBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={gpuAcceleration}
    >
        <div
            className="absolute inset-0"
            style={{
                backgroundImage: "radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
                maskImage: "radial-gradient(circle at bottom right, black, transparent 70%)",
                WebkitMaskImage: "radial-gradient(ellipse at bottom right, black, transparent 70%)",
            }}
        />
        <div className="absolute bottom-0 right-0 h-[250px] w-[250px] translate-x-1/4 translate-y-1/4 rounded-full bg-emerald-500/10 blur-[50px]" />
    </div>
  );
}

export function SpotlightBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={gpuAcceleration}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/5" />
      <div className="absolute top-0 right-0 h-[200px] w-[200px] translate-x-1/4 -translate-y-1/4 rounded-full bg-amber-500/15 blur-[60px]" />
    </div>
  );
}

export function WaveBackground({ className }: { className?: string }) {
  return (
      <div
          className={cn("absolute inset-0 overflow-hidden", className)}
          style={gpuAcceleration}
      >
          <div className="absolute top-0 right-1/4 h-[300px] w-[600px] -translate-y-1/2 translate-x-1/4 rotate-12 rounded-[100%] bg-gradient-to-b from-rose-500/20 to-transparent blur-[50px]" />
          <div className="absolute bottom-0 left-0 h-[250px] w-[500px] translate-y-1/3 -translate-x-1/4 -rotate-12 rounded-[100%] bg-gradient-to-t from-orange-500/15 to-transparent blur-[40px]" />
      </div>
  );
}
