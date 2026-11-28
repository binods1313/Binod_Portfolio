"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { VENTURES } from "@/lib/data";
import { IdleMount } from "@/components/IdleMount";

// 3D scene is a separate chunk, mounted only after idle — three.js never
// blocks first paint or the main thread during load.
const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center overflow-hidden">
      <div className="ambient" />
      {/* Ecosystem — behind the content, supporting, not competing */}
      <div className="absolute inset-0 opacity-90">
        <IdleMount className="w-full h-full">
          <HeroScene hovered={hovered} onHover={setHovered} />
        </IdleMount>
      </div>

      <div className="relative z-10 w-full container-1400 py-24">
        <div className="max-w-3xl">
          <div className="eyebrow mb-6">Founder Operating System</div>
          <h1 className="display-1">
            <span className="text-[color:var(--text)]">BINOD </span>
            <span className="text-gradient">STARK</span>
          </h1>
          <div className="mt-6 space-y-1">
            <p className="body-lg">One Founder · Multiple Ventures</p>
            <p className="body-lg">Autonomous Execution</p>
          </div>

          <div className="mt-10 flex flex-wrap gap-4 hero-ctas">
            <a
              href="#agent-network"
              className="rounded-full px-8 py-3.5 font-semibold text-[color:var(--bg)] transition hover:scale-[1.03] glow"
              style={{ background: "linear-gradient(120deg, var(--primary), #1fa86a)" }}
            >
              Explore Ecosystem
            </a>
            <a
              href="#projects"
              className="rounded-full px-8 py-3.5 font-medium text-[color:var(--text)] border border-[color:var(--border-strong)] transition hover:border-[color:var(--primary)] hover:bg-[color:var(--card)]/60"
            >
              Projects
            </a>
          </div>

          <div className="mt-16 flex items-center gap-3 caption uppercase tracking-[0.22em]">
            <span className="inline-block w-2 h-2 rounded-full bg-[color:var(--primary)] heartbeat" />
            {VENTURES.length} ventures live — hover a node in the ecosystem
          </div>
        </div>
      </div>
    </section>
  );
}
