"use client";

import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import Galaxy from "@/components/ui/galaxy";
import { WordRotate } from "@/components/ui/word-rotate";
import { cn } from "@/lib/utils";

export function Hero({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex size-full flex-col items-center justify-center",
        className,
      )}
    >
      <div className="absolute inset-0 z-0 bg-black/40">
        <Galaxy
          mouseRepulsion={false}
          starSpeed={0.2}
          density={0.4}
          glowIntensity={0.25}
          twinkleIntensity={0.2}
          speed={0.3}
        />
      </div>
      {/* Subtle radial glow behind the content */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div
          className="h-[60vh] w-[60vh] rounded-full opacity-15 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(132,0,255,0.3) 0%, rgba(132,0,255,0) 70%)",
          }}
        />
      </div>
      <div className="container-md relative z-10 mx-auto flex h-screen flex-col items-center justify-center">
        <h1 className="flex flex-col items-center gap-1 text-center text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          <WordRotate
            words={[
              "Deep Research",
              "Analyze Markets",
              "Write Reports",
              "Summarize Documents",
              "Collect Data",
              "Generate Webpages",
              "Vibe Coding",
              "Generate Slides",
              "Generate Images",
              "Do Anything",
              "Learn Anything",
            ]}
          />
          <span className="text-white/90">with AEL Cowork</span>
        </h1>
        <p className="mt-8 max-w-2xl text-center text-lg leading-relaxed text-zinc-400 md:text-xl">
          Your AI-powered workspace that researches, analyzes, and creates — so
          your team can focus on what matters.
        </p>
        <Link href="/workspace" className="mt-10">
          <Button
            size="lg"
            className="group rounded-full px-8 py-6 text-base font-medium transition-all hover:scale-105"
          >
            Get Started
            <ChevronRightIcon className="ml-1 size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
