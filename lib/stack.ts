export type StackStatus =
  | "Live in prototype"
  | "Mocked"
  | "Ready for integration";

export interface StackItem {
  name: string;
  role: string;
  status: StackStatus;
}

/**
 * All integrations are wired in code. Items marked "Live in prototype" run
 * with zero config on Vercel; the AI/data layers gracefully fall back to
 * deterministic mocks when their env vars are absent (e.g. bare local dev).
 */
export const STACK_USED: StackItem[] = [
  { name: "Next.js App Router", role: "Internal app framework", status: "Live in prototype" },
  { name: "Vercel Functions", role: "Generation + enrichment endpoints", status: "Live in prototype" },
  { name: "Fluid Compute", role: "AI/API-heavy workloads with extended duration", status: "Live in prototype" },
  { name: "AI Gateway", role: "Model routing, fallback, caching, usage and latency visibility", status: "Live in prototype" },
  { name: "Workflows", role: "Durable account research process", status: "Live in prototype" },
  { name: "Sandbox", role: "Safe technical checks of target sites", status: "Live in prototype" },
  { name: "Blob", role: "Exported AE brief storage", status: "Live in prototype" },
  { name: "Edge Config", role: "Scoring rules and feature flags", status: "Live in prototype" },
  { name: "BotID / WAF", role: "Protect expensive generation endpoints", status: "Live in prototype" },
  { name: "Web Analytics", role: "Product usage tracking", status: "Live in prototype" },
  { name: "Speed Insights", role: "Performance tracking", status: "Live in prototype" },
  { name: "Observability", role: "Runtime logs + production visibility", status: "Live in prototype" },
  { name: "Preview Deployments", role: "Review changes before production", status: "Live in prototype" },
];
