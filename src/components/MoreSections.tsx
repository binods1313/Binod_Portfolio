"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SKILL_CATEGORIES, EXPERIENCE } from "@/lib/data";
import { useTheme, THEME_PRESETS, LAYOUTS } from "@/lib/store/useTheme";

export function SkillsGalaxy() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section id="skills" className="relative section-pad">
      <div className="container-1400">
        <div className="section-head">
          <div className="eyebrow">Capabilities</div>
          <h2 className="display-2 mt-4">
            Skill <span className="text-gradient">Galaxy</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {SKILL_CATEGORIES.map((cat, i) => (
            <motion.button
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 5) * 0.06 }}
              whileHover={{ scale: 1.06, y: -6 }}
              onClick={() => setActive(active === cat.name ? null : cat.name)}
              className="glass rounded-3xl p-5 text-center cursor-pointer floaty"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <div className="text-2xl mb-2">✦</div>
              <div className="font-bold text-sm">{cat.name}</div>
              <div className="mt-2 text-[10px] text-[color:var(--text)]/40">{cat.skills.length} skills</div>
            </motion.button>
          ))}
        </div>
        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass mt-8 rounded-3xl p-6"
            >
              <div className="font-bold text-[color:var(--primary)] mb-3">{active}</div>
              <div className="flex flex-wrap gap-2">
                {SKILL_CATEGORIES.find((c) => c.name === active)?.skills.map((s) => (
                  <span key={s} className="px-4 py-1.5 rounded-full bg-[color:var(--card)] text-sm">{s}</span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export function Timeline() {
  return (
    <section id="experience" className="relative section-pad">
      <div className="container-1400">
        <div className="section-head">
          <div className="eyebrow">Path</div>
          <h2 className="display-2 mt-4">
            Experience <span className="text-gradient">Timeline</span>
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[color:var(--primary)]/25" />
          <div className="space-y-10">
            {EXPERIENCE.map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative md:w-1/2 ${i % 2 === 0 ? "md:pr-12" : "md:ml-auto md:pl-12"} pl-8 md:pl-0`}
              >
                <span className="absolute left-0 md:left-auto top-2 w-3.5 h-3.5 rounded-full bg-[color:var(--primary)] glow"
                  style={{ [i % 2 === 0 ? "right" : "right"]: undefined, ...(i % 2 === 0 ? {} : { left: "-6.5px" }) }} />
                <div className="glass rounded-2xl p-6">
                  <div className="font-display text-xs text-[color:var(--secondary)]">{e.period}</div>
                  <h3 className="mt-1 text-lg font-bold">{e.role}</h3>
                  <div className="text-sm text-[color:var(--text)]/50">{e.org}</div>
                  <p className="mt-3 text-sm text-[color:var(--text)]/65">{e.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {e.tags.map((t) => (
                      <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-[color:var(--card)]">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  return (
    <section id="contact" className="relative section-pad">
      <div className="container-1400 text-center">
        <div className="eyebrow">Contact</div>
        <h2 className="display-2 mt-4">
          Build <span className="text-gradient">Together</span>
        </h2>
        <p className="body mt-4 mx-auto max-w-xl">Let&apos;s put autonomous AI to work on your next venture.</p>
        <form
          className="mt-10 glass rounded-3xl p-8 text-left space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            if (!fd.get("email")) { setError("Email is required."); return; }
            setError("");
            setSent(true);
          }}
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input name="name" placeholder="Name" className="rounded-xl px-4 py-3 bg-[color:var(--card)] border border-[color:var(--primary)]/20 outline-none focus:border-[color:var(--primary)]" />
            <input name="email" type="email" placeholder="Email" className="rounded-xl px-4 py-3 bg-[color:var(--card)] border border-[color:var(--primary)]/20 outline-none focus:border-[color:var(--primary)]" />
          </div>
          <textarea name="message" rows={4} placeholder="Tell me about your project…" className="w-full rounded-xl px-4 py-3 bg-[color:var(--card)] border border-[color:var(--primary)]/20 outline-none focus:border-[color:var(--primary)] resize-none" />
          {error && <div className="text-sm text-[#ff5f57]">{error}</div>}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full rounded-xl px-6 py-3.5 font-bold text-[color:var(--text)] glow"
            style={{ background: "linear-gradient(120deg,var(--primary),var(--secondary))" }}
          >
            {sent ? "✓ Message Ready (demo)" : "Send Message"}
          </motion.button>
        </form>
      </div>
    </section>
  );
}

export function ThemeCustomizer() {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const labels: Record<string, string> = {
    primary: "Primary", secondary: "Secondary", accent: "Accent",
    background: "Background", text: "Text", card: "Card", glow: "Glow",
  };
  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-40 rounded-full px-5 py-3 text-sm font-bold text-[color:var(--text)] glow"
        style={{ background: "linear-gradient(120deg,var(--primary),var(--secondary))" }}
      >
        🎨 Theme
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-20 right-6 z-40 w-[300px] max-h-[70vh] overflow-y-auto glass rounded-3xl p-6"
          >
            <div className="font-bold mb-4">Global Theme</div>
            <div className="mb-4">
              <div className="text-xs text-[color:var(--text)]/50 uppercase mb-2">Presets</div>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(THEME_PRESETS).map(([id, p]) => (
                  <button
                    key={id}
                    onClick={() => theme.applyPreset(id)}
                    className="text-xs px-3 py-2 rounded-xl border border-[color:var(--primary)]/20 hover:border-[color:var(--primary)]"
                    style={{ background: theme.preset === id ? "color-mix(in srgb, var(--primary) 20%, transparent)" : "var(--card)" }}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <div className="text-xs text-[color:var(--text)]/50 uppercase mb-2">Colors</div>
              {Object.entries(labels).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between py-1.5">
                  <span className="text-xs">{label}</span>
                  <input
                    type="color"
                    value={theme.colors[key as keyof typeof theme.colors]}
                    onChange={(e) => theme.setColor(key as keyof typeof theme.colors, e.target.value)}
                    className="w-8 h-8 rounded-lg border-none cursor-pointer bg-transparent"
                  />
                </div>
              ))}
            </div>
            <div className="mb-4">
              <div className="text-xs text-[color:var(--text)]/50 uppercase mb-2">Layout</div>
              <div className="space-y-1.5">
                {LAYOUTS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => theme.setLayout(l.id)}
                    className="text-xs w-full text-left px-3 py-2 rounded-xl border border-[color:var(--primary)]/20"
                    style={{ background: theme.layout === l.id ? "color-mix(in srgb, var(--primary) 20%, transparent)" : "var(--card)" }}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs text-[color:var(--text)]/50 uppercase mb-2">Animation</div>
              {[
                ["speed", "Speed"], ["particleDensity", "Particles"], ["glowIntensity", "Glow"],
                ["motionAmount", "Motion"],
              ].map(([key, label]) => (
                <div key={key} className="flex items-center gap-3 py-1.5">
                  <span className="text-xs w-16">{label}</span>
                  <input
                    type="range"
                    min={0.2} max={2} step={0.1}
                    value={theme.anim[key as keyof typeof theme.anim] as number}
                    onChange={(e) => theme.setAnim({ [key]: parseFloat(e.target.value) })}
                    className="flex-1 accent-[color:var(--primary)]"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
