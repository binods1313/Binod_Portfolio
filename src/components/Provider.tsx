"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AGENTS, VENTURES } from "@/lib/data";
import { LAYOUTS, useTheme, THEME_PRESETS } from "@/lib/store/useTheme";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Lenis smooth scroll (graceful fallback if unavailable)
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let raf = 0;
    (async () => {
      try {
        const mod = await import("lenis");
        lenis = new mod.default({ lerp: 0.1 });
        const loop = (time: number) => {
          lenis?.raf(time);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      } catch {}
    })();
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);
  return <>{children}</>;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const theme = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const items = [
    { label: "Go to Hero", action: () => scrollTo("hero") },
    { label: "Go to Founder OS", action: () => scrollTo("os") },
    { label: "Go to Projects", action: () => scrollTo("projects") },
    { label: "Go to Agent Network", action: () => scrollTo("agent-network") },
    { label: "Go to Skills", action: () => scrollTo("skills") },
    { label: "Go to Experience", action: () => scrollTo("experience") },
    { label: "Go to Contact", action: () => scrollTo("contact") },
    ...Object.entries(THEME_PRESETS).map(([id, p]) => ({
      label: `Theme: ${p.name}`,
      action: () => theme.applyPreset(id),
    })),
    ...LAYOUTS.map((l) => ({ label: `Layout: ${l.name}`, action: () => theme.setLayout(l.id) })),
    ...VENTURES.map((v) => ({ label: `Project: ${v.name}`, action: () => scrollTo("projects") })),
    ...AGENTS.map((a) => ({ label: `Agent: ${a.name}`, action: () => scrollTo("agent-network") })),
  ].filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md flex items-start justify-center pt-[18vh] px-6"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="glass rounded-3xl w-full max-w-xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[color:var(--primary)]/15">
              <span className="text-[color:var(--primary)]">⌘</span>
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search projects, agents, themes, sections…"
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-[color:var(--text)]/40"
              />
              <kbd className="text-[10px] px-2 py-1 rounded-md bg-[color:var(--card)]">ESC</kbd>
            </div>
            <div className="max-h-[45vh] overflow-y-auto p-2">
              {items.length === 0 && <div className="text-sm text-[color:var(--text)]/40 p-4">No matches.</div>}
              {items.map((item, i) => (
                <button
                  key={i}
                  onClick={() => { item.action(); setOpen(false); }}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-sm hover:bg-[color:var(--card)] transition flex items-center gap-2"
                >
                  <span className="text-[color:var(--secondary)]">›</span>
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
