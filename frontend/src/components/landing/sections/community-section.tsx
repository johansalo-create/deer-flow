"use client";

import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { AuroraText } from "@/components/ui/aurora-text";
import { Button } from "@/components/ui/button";

import { Section } from "../section";

export function CommunitySection() {
  return (
    <Section
      title={
        <AuroraText colors={["#60A5FA", "#A5FA60", "#A560FA"]}>
          Ready to get started?
        </AuroraText>
      }
      subtitle="Start collaborating with AI in your workspace."
    >
      <div className="flex justify-center">
        <Button
          size="lg"
          asChild
          className="group rounded-full px-8 py-6 text-base font-medium transition-all hover:scale-105"
        >
          <Link href="/workspace">
            Go to Workspace
            <ArrowRightIcon className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
