"use client";

import MagicBento, { type BentoCardProps } from "@/components/ui/magic-bento";
import { cn } from "@/lib/utils";

import { Section } from "../section";
import {
  AuroraBackground,
  DotPatternBackground,
  GridBackground,
  MeteorBackground,
  SpotlightBackground,
  WaveBackground,
} from "../card-backgrounds";

const COLOR = "transparent";
const features: BentoCardProps[] = [
  {
    color: COLOR,
    label: "Context Engineering",
    title: "Long/Short-term Memory",
    description: "Now the agent can better understand you",
    background: <AuroraBackground />,
  },
  {
    color: COLOR,
    label: "Long Task Running",
    title: "Planning and Sub-tasking",
    description:
      "Plans ahead, reasons through complexity, then executes sequentially or in parallel",
    background: <MeteorBackground />,
  },
  {
    color: COLOR,
    label: "Extensible",
    title: "Skills and Tools",
    description:
      "Plug, play, or even swap built-in tools. Build the agent you want.",
    background: <GridBackground />,
  },

  {
    color: COLOR,
    label: "Persistent",
    title: "Sandbox with File System",
    description: "Read, write, run — like a real computer",
    background: <SpotlightBackground />,
  },
  {
    color: COLOR,
    label: "Flexible",
    title: "Multi-Model Support",
    description: "OpenAI, Anthropic, Gemini, DeepSeek, etc.",
    background: <WaveBackground />,
  },
  {
    color: COLOR,
    label: "Free",
    title: "Open Source",
    description: "MIT License, self-hosted, full control",
    background: <DotPatternBackground />,
  },
];

export function WhatsNewSection({ className }: { className?: string }) {
  return (
    <Section
      className={cn("", className)}
      title="Features"
      subtitle="A full-stack AI workspace with research, code generation, and creative tools built in"
    >
      <div className="flex w-full items-center justify-center">
        <MagicBento data={features} />
      </div>
    </Section>
  );
}
