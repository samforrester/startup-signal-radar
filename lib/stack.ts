export type StackStatus =
  | "Live in prototype"
  | "Mocked"
  | "Ready for integration";

export interface StackItem {
  name: string;
  role: string;
  status: StackStatus;
}

export const STACK_USED: StackItem[] = [
  { name: "Next.js App Router", role: "Internal app framework", status: "Live in prototype" },
  { name: "Vercel Functions", role: "Generation endpoints", status: "Mocked" },
  { name: "Fluid Compute", role: "AI/API-heavy workloads", status: "Ready for integration" },
  { name: "AI Gateway", role: "Model routing, fallback, caching, usage and latency visibility", status: "Ready for integration" },
  { name: "Workflows", role: "Durable account research process", status: "Mocked" },
  { name: "Sandbox", role: "Safe technical checks", status: "Ready for integration" },
  { name: "Blob", role: "Screenshots and generated brief storage", status: "Ready for integration" },
  { name: "Edge Config", role: "Scoring rules and feature flags", status: "Mocked" },
  { name: "BotID / WAF", role: "Protect public routes and expensive generation endpoints", status: "Ready for integration" },
  { name: "Web Analytics", role: "Product usage tracking", status: "Ready for integration" },
  { name: "Speed Insights", role: "Performance tracking", status: "Ready for integration" },
  { name: "Observability", role: "Production visibility", status: "Ready for integration" },
  { name: "Preview Deployments", role: "Review changes before production", status: "Live in prototype" },
];
