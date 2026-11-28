"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import { FounderOS, Projects } from "@/components/Sections";
import { SkillsGalaxy, Timeline, Contact, ThemeCustomizer } from "@/components/MoreSections";

// All sections from NewSections.tsx / AgentNetworkSection.tsx pull in three.js.
// They are lazy-loaded so three.js never blocks the initial bundle.
const AgentNetworkSection = dynamic(() => import("@/components/AgentNetworkSection"), {
  ssr: false,
  loading: () => <div className="glass rounded-3xl h-[420px] lg:h-[480px]" />,
});
const AgentShowcase = dynamic(() => import("@/components/NewSections").then((m) => m.AgentShowcase), {
  ssr: false,
  loading: () => <div className="glass rounded-3xl h-[280px]" />,
});
const EcosystemMap = dynamic(() => import("@/components/NewSections").then((m) => m.EcosystemMap), {
  ssr: false,
  loading: () => <div className="glass rounded-3xl h-[440px] md:h-[520px]" />,
});
const MotionShowcase = dynamic(() => import("@/components/NewSections").then((m) => m.MotionShowcase), {
  ssr: false,
  loading: () => <div className="glass rounded-3xl h-[420px] md:h-[480px]" />,
});

export default function HomeSections() {
  return (
    <main className="relative">
      <Hero />
      <AgentNetworkSection />
      <EcosystemMap />
      <FounderOS />
      <Projects />
      <AgentShowcase />
      <SkillsGalaxy />
      <Timeline />
      <MotionShowcase />
      <Contact />
      <ThemeCustomizer />
    </main>
  );
}
