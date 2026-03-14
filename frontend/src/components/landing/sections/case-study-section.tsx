import { FileText, Globe, Palette } from "lucide-react";

import { cn } from "@/lib/utils";

import { Section } from "../section";
import {
  AuroraBackground,
  MeteorBackground,
  SpotlightBackground,
} from "../card-backgrounds";

export function CaseStudySection({ className }: { className?: string }) {
  const features = [
    {
      icon: Globe,
      title: "Deep Research",
      description:
        "Analyze markets, gather data from multiple sources, and generate comprehensive reports — automatically.",
      gradient: "from-blue-500/10 via-cyan-500/5 to-transparent",
      iconColor: "text-blue-400",
      borderColor: "border-blue-500/20 hover:border-blue-500/40",
      background: <AuroraBackground />,
    },
    {
      icon: FileText,
      title: "Code & Build",
      description:
        "Create webpages, analyze datasets, build prototypes, and execute code in a secure sandbox environment.",
      gradient: "from-purple-500/10 via-violet-500/5 to-transparent",
      iconColor: "text-purple-400",
      borderColor: "border-purple-500/20 hover:border-purple-500/40",
      background: <MeteorBackground />,
    },
    {
      icon: Palette,
      title: "Creative Content",
      description:
        "Generate presentations, images, documents, and other artifacts tailored to your needs.",
      gradient: "from-amber-500/10 via-orange-500/5 to-transparent",
      iconColor: "text-amber-400",
      borderColor: "border-amber-500/20 hover:border-amber-500/40",
      background: <SpotlightBackground />,
    },
  ];
  return (
    <Section
      className={className}
      title="What AEL Cowork Can Do"
      subtitle="Powerful AI capabilities for your team"
    >
      <div className="container-md mt-12 grid grid-cols-1 gap-6 px-6 md:grid-cols-3 lg:px-20">
        {features.map((feature) => (
          <div
            key={feature.title}
            className={cn(
              "group relative overflow-hidden rounded-2xl border bg-zinc-900/50 p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1",
              feature.borderColor,
            )}
          >
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-br opacity-50 transition-opacity duration-300 group-hover:opacity-100",
                feature.gradient,
              )}
            />
            <div className="absolute inset-0 z-0 opacity-50 pointer-events-none transition-opacity duration-300 group-hover:opacity-100">
                {feature.background}
            </div>
            <div className="relative z-10 flex flex-col gap-4">
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl bg-white/5",
                  feature.iconColor,
                )}
              >
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
