import type { Metadata } from "next";
import {
  Boxes,
  Cpu,
  Database,
  Gauge,
  Shield,
  Sparkles,
} from "lucide-react";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { Card, CardTitle, Label } from "@/components/ui";

export const metadata: Metadata = {
  title: "Vercel Stack Architecture — Startup Signal Radar",
};

const SECTIONS = [
  {
    title: "Frontend",
    icon: Boxes,
    items: [
      "Next.js App Router",
      "Tailwind internal UI",
      "Preview Deployments",
    ],
  },
  {
    title: "Backend",
    icon: Cpu,
    items: [
      "Vercel Functions",
      "Fluid Compute",
      "Workflows",
      "Runtime Logs",
      "Observability",
    ],
  },
  {
    title: "AI",
    icon: Sparkles,
    items: [
      "AI Gateway",
      "Model routing",
      "Fallback",
      "Caching",
      "Cost visibility",
      "Latency visibility",
    ],
  },
  {
    title: "Data",
    icon: Database,
    items: [
      "Database for accounts, signals, generated motions, and handoffs",
      "Blob for screenshots, exported briefs, and artifacts",
      "Edge Config for scoring rules and feature flags",
    ],
  },
  {
    title: "Security",
    icon: Shield,
    items: [
      "BotID",
      "WAF",
      "Abuse protection for expensive generation routes",
    ],
  },
  {
    title: "Measurement",
    icon: Gauge,
    items: ["Web Analytics", "Speed Insights", "Observability"],
  },
];

export default function StackPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-8">
        <Label className="mb-1">Architecture</Label>
        <h1 className="text-xl font-semibold tracking-tight text-neutral-50">
          Vercel Stack Architecture
        </h1>
        <p className="mt-1 text-[13px] text-neutral-400">
          How Startup Signal Radar could be powered by Vercel infrastructure.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr]">
        <div>
          <Label className="mb-3">Generation Flow</Label>
          <ArchitectureDiagram />
        </div>

        <div>
          <Label className="mb-3">Platform Surface</Label>
          <div className="grid gap-4 md:grid-cols-2">
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <Card key={section.title}>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md border border-neutral-800 bg-black">
                      <Icon className="h-3.5 w-3.5 text-neutral-400" />
                    </span>
                    <CardTitle>{section.title}</CardTitle>
                  </div>
                  <ul className="space-y-1.5">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[12px] leading-relaxed text-neutral-300"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>

          <Card className="mt-4 border-neutral-700 bg-black">
            <p className="text-[13px] font-medium leading-relaxed text-neutral-100">
              This demo is designed to show how the Vercel platform can power a
              GTM workflow, not just host a website.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
