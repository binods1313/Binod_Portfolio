"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { VENTURES, AGENTS } from "@/lib/data";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const dur = 1400;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <span>
      {n}
      {suffix}
    </span>
  );
}

export function FounderOS() {
  const stats = [
    { label: "Ventures Online", value: 8, suffix: "" },
    { label: "Agents Active", value: AGENTS.length, suffix: "" },
    { label: "Tasks Coordinated", value: 47, suffix: "" },
    { label: "Projects In Progress", value: 6, suffix: "" },
  ];
  return (
    <section id="os" className="relative section-pad">
      <div className="container-1400">
        <div className="section-head">
          <div className="eyebrow">Founder OS</div>
          <h2 className="display-2 mt-4">
            Mission <span className="text-gradient">Control</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8 text-center"
            >
              <div className="text-4xl font-black text-[color:var(--primary)]">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 body uppercase tracking-[0.16em]">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="glass rounded-3xl overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-[color:var(--border)]">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-display caption">founder-os — agents</span>
          </div>
          <div className="grid md:grid-cols-2 gap-2 p-5">
            {AGENTS.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 rounded-2xl px-5 py-4 hover:bg-[color:var(--card)]/60 transition"
              >
                <span className="w-2.5 h-2.5 rounded-full heartbeat shrink-0" style={{ background: a.color }} />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">{a.name}</div>
                  <div className="caption truncate">{a.role}</div>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[color:var(--primary)]">{a.status}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="projects" className="relative section-pad">
      <div className="container-1400">
        <div className="section-head">
          <div className="eyebrow">Portfolio</div>
          <h2 className="display-2 mt-4">
            Live <span className="text-gradient">Ventures</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
          {VENTURES.map((v, i) => (
            <motion.button
              key={v.id}
              initial={{ opacity: 0, rotateY: 18 }}
              whileInView={{ opacity: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08 }}
              whileHover={{ scale: 1.03, rotateY: 3, z: 20 }}
              onClick={() => setOpen(open === v.id ? null : v.id)}
              className="glass rounded-3xl p-8 text-left cursor-pointer [transform-style:preserve-3d] flex flex-col h-full"
              style={{ borderTop: `3px solid ${v.color || "#28d17e"}` }}
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black text-[color:var(--bg)]"
                  style={{ background: `linear-gradient(135deg, ${v.color || "#28d17e"}, var(--accent))` }}>
                  {v.name.charAt(0)}
                </div>
                <span className="caption uppercase tracking-widest px-3 py-1 rounded-full border border-[color:var(--border-strong)]">
                  {v.status}
                </span>
              </div>
              <h3 className="heading mt-6">{v.name}</h3>
              <p className="body mt-3 flex-1">{v.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {v.techStack.slice(0, 4).map((t) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-[color:var(--card)] text-[color:var(--text)]/60">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex gap-6">
                {v.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="caption uppercase">{m.label}</div>
                    <div className="font-bold text-[color:var(--primary)] mt-0.5">{m.value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-[color:var(--border)] caption">
                Agent: <span className="text-[color:var(--text)]">{v.agent}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-lg"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ y: 40, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 40, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-3xl max-w-lg w-full p-8 max-h-[85vh] overflow-y-auto"
            >
              {(() => {
                const v = VENTURES.find((x) => x.id === open);
                if (!v) return null;
                return (
                  <>
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-black">{v.name}</h3>
                      <button className="text-2xl text-[color:var(--text)]/50 hover:text-[color:var(--text)]" onClick={() => setOpen(null)}>
                        ×
                      </button>
                    </div>
                    <div className="mt-1 text-sm text-[color:var(--secondary)]">Agent: {v.agent} · Status: {v.status}</div>
                    <p className="mt-4 text-[color:var(--text)]/70 leading-relaxed">{v.description}</p>
                    <div className="mt-6">
                      <div className="text-xs uppercase tracking-widest text-[color:var(--text)]/40 mb-2">Tech Stack</div>
                      <div className="flex flex-wrap gap-2">
                        {v.techStack.map((t) => (
                          <span key={t} className="text-xs px-3 py-1 rounded-full bg-[color:var(--card)]">{t}</span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {v.metrics.map((m) => (
                        <div key={m.label} className="rounded-2xl bg-[color:var(--card)] p-4 text-center">
                          <div className="text-2xl font-black text-[color:var(--primary)]">{m.value}</div>
                          <div className="text-[11px] uppercase text-[color:var(--text)]/50 mt-1">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
