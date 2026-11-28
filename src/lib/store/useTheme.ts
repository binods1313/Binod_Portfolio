"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeColors = {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  card: string;
  glow: string;
};

export type ThemeAnim = {
  speed: number;
  particleDensity: number;
  glowIntensity: number;
  motionAmount: number;
  scrollEffects: boolean;
};

export type ThemeState = {
  preset: string;
  colors: ThemeColors;
  layout: string;
  anim: ThemeAnim;
  setColor: (key: keyof ThemeColors, value: string) => void;
  applyPreset: (id: string) => void;
  setLayout: (id: string) => void;
  setAnim: (patch: Partial<ThemeAnim>) => void;
  init: () => void;
};

export const THEME_PRESETS: Record<string, { name: string } & ThemeColors> = {
  neonGreen: {
    name: "Neon Green",
    primary: "#28d17e",
    secondary: "#f5f7fa",
    accent: "#5eb1ff",
    background: "#05070d",
    text: "#eef2ff",
    card: "#0c1118",
    glow: "#28d17e",
  },
  cyberBlue: {
    name: "Cyber Blue",
    primary: "#4a9eff",
    secondary: "#f5f7fa",
    accent: "#00e5ff",
    background: "#05070d",
    text: "#eef2ff",
    card: "#0b1120",
    glow: "#4a9eff",
  },
  royalPurple: {
    name: "Royal Purple",
    primary: "#a15cff",
    secondary: "#f5f7fa",
    accent: "#ff5cd0",
    background: "#0a0712",
    text: "#f4efff",
    card: "#120b1e",
    glow: "#a15cff",
  },
  orangeEnergy: {
    name: "Orange Energy",
    primary: "#ff8a3d",
    secondary: "#f5f7fa",
    accent: "#ffd45c",
    background: "#0e0805",
    text: "#fff4ec",
    card: "#170c07",
    glow: "#ff8a3d",
  },
  crimsonRed: {
    name: "Crimson Red",
    primary: "#ff3b4e",
    secondary: "#f5f7fa",
    accent: "#ffb3bd",
    background: "#0e0507",
    text: "#fff0f2",
    card: "#170a0d",
    glow: "#ff3b4e",
  },
  midnightGold: {
    name: "Midnight Gold",
    primary: "#e8b84b",
    secondary: "#f5f7fa",
    accent: "#ffe9a8",
    background: "#0c0a06",
    text: "#fffaf0",
    card: "#141007",
    glow: "#e8b84b",
  },
};

export const LAYOUTS = [
  { id: "dashboard", name: "Founder Dashboard" },
  { id: "timeline", name: "Futuristic Timeline" },
  { id: "command", name: "AI Command Center" },
  { id: "ecosystem", name: "Venture Ecosystem" },
  { id: "minimal", name: "Minimal Premium" },
];

export const DEFAULT_THEME = {
  preset: "cyberBlue",
  colors: { ...THEME_PRESETS.cyberBlue },
  layout: "dashboard",
  anim: {
    speed: 1,
    particleDensity: 50,
    glowIntensity: 1,
    motionAmount: 1,
    scrollEffects: true,
  },
};

const applyVars = (colors: ThemeColors, anim: ThemeAnim) => {
  if (typeof document === "undefined") return;
  const r = document.documentElement.style;
  r.setProperty("--primary", colors.primary);
  r.setProperty("--secondary", colors.secondary);
  r.setProperty("--accent", colors.accent);
  r.setProperty("--bg", colors.background);
  r.setProperty("--text", colors.text);
  r.setProperty("--card", colors.card);
  r.setProperty("--glow", colors.glow);
  r.setProperty("--anim-speed", String(anim.speed));
  r.setProperty("--glow-intensity", String(anim.glowIntensity));
  r.setProperty("--motion-amount", String(anim.motionAmount));
};

export const useTheme = create<ThemeState>()(
  persist(
    (set, get) => ({
      ...DEFAULT_THEME,
      setColor(key, value) {
        const colors = { ...get().colors, [key]: value };
        applyVars(colors, get().anim);
        set({ colors, preset: "custom" });
      },
      applyPreset(id) {
        const p = THEME_PRESETS[id];
        if (!p) return;
        applyVars({ ...p }, get().anim);
        set({ preset: id, colors: { ...p } });
      },
      setLayout(id) {
        set({ layout: id });
      },
      setAnim(patch) {
        const anim = { ...get().anim, ...patch };
        applyVars(get().colors, anim);
        set({ anim });
      },
      init() {
        applyVars(get().colors, get().anim);
      },
    }),
    { name: "binod-portfolio-theme" }
  )
);
