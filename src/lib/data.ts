export type Agent = {
  id: string;
  name: string;
  role: string;
  mission: string;
  status: "active" | "idle" | "booted";
  capabilities: string[];
  projects: string[];
  color: string;
};

export type Venture = {
  id: string;
  name: string;
  agent: string;
  status: string;
  techStack: string[];
  description: string;
  screenshots: string[];
  repo: string;
  demo: string;
  metrics: { label: string; value: string }[];
  orbitRadius?: number;
  orbitSpeed?: number;
  color?: string;
};

export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  summary: string;
  tags: string[];
};

export const AGENTS: Agent[] = [
  { id: "hermes", name: "Hermes", role: "Core Orchestration Engine", mission: "Coordinates all ventures as the central AI command layer.", status: "active", capabilities: ["Agent orchestration", "Kanban ops board", "Multi-agent delegation", "Automation"], projects: ["All ventures"], color: "#4a9eff" },
  { id: "vector", name: "Vector Capital AI", role: "Quant Trading Bot", mission: "Windows-local MT5 analysis across a 12-asset watchlist.", status: "active", capabilities: ["MT5 analysis", "Signal generation", "Risk checks"], projects: ["Vector Capital"], color: "#f5c542" },
  { id: "hf", name: "My HedgeFund Lead", role: "Trading Engine", mission: "HedgeFund Stage-9 demo validation with human-in-the-loop approvals.", status: "active", capabilities: ["Strategy engine", "Telegram approvals", "Journal evidence"], projects: ["HedgeFund"], color: "#28b478" },
  { id: "sp", name: "Sampada Originals", role: "Store Launch & Revenue", mission: "Drive SampadaIO to a live, revenue-generating store.", status: "active", capabilities: ["Storefront", "Brand", "Revenue ops"], projects: ["Sampada IO"], color: "#e8b84b" },
  { id: "ig", name: "Instagram Studio Lead", role: "Content Studio", mission: "Plan, write, and publish IG content for approved accounts.", status: "active", capabilities: ["Campaign planning", "Captions", "Reels"], projects: ["Instagram Studio"], color: "#e33c3c" },
  { id: "isg", name: "Interstellar Games Manager", role: "Channel Ops", mission: "Plan videos across space & games for the Interstellar Games channel.", status: "active", capabilities: ["Content planning", "Scripts", "YouTube ops"], projects: ["Interstellar Games"], color: "#a15cff" },
  { id: "chm", name: "CropHealthMonitor", role: "Agricultural AI", mission: "Self-improving crop-health monitoring and analysis.", status: "active", capabilities: ["Monitoring", "AI analysis", "Reports"], projects: ["CropHealthMonitor"], color: "#28d17e" },
  { id: "mm", name: "MutationMechanic", role: "Engineering Lead", mission: "Continuously learning engineering teammate for builds.", status: "active", capabilities: ["Code", "Refactor", "Research"], projects: ["Engineering"], color: "#ff7a2f" },
];

export const VENTURES: Venture[] = [
  { id: "hermes", name: "Hermes", agent: "Hermes", status: "Active", techStack: ["Next.js", "React", "TypeScript", "Three.js"], description: "The central AI agent platform coordinating autonomous ventures.", screenshots: [], repo: "", demo: "", metrics: [{ label: "Core", value: "1" }, { label: "Agents", value: "8" }], color: "#4a9eff" },
  { id: "vector-capital", name: "Vector Capital AI", agent: "Vector Capital AI", status: "Active", techStack: ["Python", "MT5", "Pandas"], description: "Windows-local AI trading bot scanning 12 assets with risk-gated signals.", screenshots: [], repo: "", demo: "", metrics: [{ label: "Watchlist", value: "12" }, { label: "Mode", value: "Analysis" }], color: "#f5c542" },
  { id: "hedgefund", name: "My HedgeFund", agent: "my-hedgefund-lead", status: "Validation", techStack: ["Python", "SQLite", "Telegram API"], description: "Multi-stage trading engine with approval-first execution and full journal.", screenshots: [], repo: "", demo: "", metrics: [{ label: "Signals", value: "26" }, { label: "Stage", value: "9" }], color: "#28b478" },
  { id: "sampada", name: "Sampada Originals", agent: "Sampada Originals", status: "Launching", techStack: ["Next.js", "Tailwind", "Revenue tools"], description: "Store launch & revenue brand with a saffron/gold identity.", screenshots: [], repo: "", demo: "", metrics: [{ label: "Status", value: "Launch" }], color: "#e8b84b" },
  { id: "instagram", name: "Instagram Studio", agent: "instagram-studio-lead", status: "Active", techStack: ["Content Ops", "Reels"], description: "Approved-account content, campaigns, and captions.", screenshots: [], repo: "", demo: "", metrics: [{ label: "Accounts", value: "Multi" }], color: "#e33c3c" },
  { id: "interstellar", name: "Interstellar Games", agent: "Interstellar Games Manager", status: "Active", techStack: ["Video", "Scripts"], description: "Space & games YouTube channel planning and delivery.", screenshots: [], repo: "", demo: "", metrics: [{ label: "Channel", value: "Video" }], color: "#a15cff" },
  { id: "crophealth", name: "CropHealthMonitor", agent: "CropHealthMonitor", status: "Active", techStack: ["AI", "Monitoring"], description: "Agricultural AI monitoring with self-improving loops.", screenshots: [], repo: "", demo: "", metrics: [{ label: "Focus", value: "Agri AI" }], color: "#28d17e" },
  { id: "mutation", name: "MutationMechanic", agent: "MutationMechanic", status: "Active", techStack: ["Engineering", "AI"], description: "Self-improving engineering teammate for system builds.", screenshots: [], repo: "", demo: "", metrics: [{ label: "Mode", value: "Build" }], color: "#ff7a2f" },
];

export const SKILL_CATEGORIES: { name: string; skills: string[] }[] = [
  { name: "AI", skills: ["LLM Orchestration", "Prompt Engineering", "Diffusion Models", "RAG"] },
  { name: "Automation", skills: ["Agent Workflows", "Cron & Ops", "MCP Ecosystems", "Bot Teams"] },
  { name: "Trading Systems", skills: ["MT5 Integration", "Signal Engines", "Risk Gates", "Paper→Live"] },
  { name: "Frontend", skills: ["Next.js", "React 19", "Three.js", "Framer Motion"] },
  { name: "Backend", skills: ["Python", "FastAPI", "SQLite", "REST"] },
  { name: "Cloud", skills: ["Vercel", "VPS", "Deployment", "CI/CD"] },
  { name: "DevOps", skills: ["Git", "Processes", "Observability", "Windows Ops"] },
  { name: "MCP Ecosystems", skills: ["MCP Design", "Tool Wiring", "Gateway Ticks", "Client/Server"] },
  { name: "Prompt Engineering", skills: ["Precise Prompts", "Chained Reasoning", "Steering", "Evaluation"] },
  { name: "Agent Systems", skills: ["Multi-Agent", "Roles", "Handoffs", "Supervision"] },
];

export const EXPERIENCE: ExperienceItem[] = [
  { period: "2025 — Now", role: "Founder / Systems Architect", org: "Binod Stark", summary: "Building an AI venture ecosystem where autonomous agents run trading, content, and commerce ventures under one core.", tags: ["AI", "Agent Ops", "Strategy"] },
  { period: "Stage 9", role: "Engine Architect", org: "HedgeFund", summary: "Designed a human-in-the-loop trading engine with journaled evidence and Telegram approvals.", tags: ["Trading", "Python"] },
  { period: "Mobile-first", role: "Full-Stack Builder", org: "Various ventures", summary: "Shipped Next.js/React experiences, automation stacks, and delivery pipelines.", tags: ["Next.js", "React", "DevOps"] },
];
