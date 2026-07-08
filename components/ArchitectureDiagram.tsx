import { ArrowDown } from "lucide-react";

const FLOW = [
  { label: "Company URL + Founder Signal", detail: "Input from BDR" },
  { label: "Vercel Function", detail: "Generation endpoint on Fluid Compute" },
  { label: "Workflow", detail: "Durable multi-step research process" },
  { label: "AI Gateway", detail: "Model routing, fallback, caching, cost + latency visibility" },
  { label: "Generated GTM Motion", detail: "Thesis, wedge, outreach, call script, handoff" },
  { label: "Blob + Database", detail: "Artifacts, briefs, accounts, motions" },
  { label: "AE Handoff", detail: "Clean brief inherited by the AE" },
  { label: "Analytics + Observability", detail: "Usage, performance, and production visibility" },
];

export function ArchitectureDiagram() {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-6">
      <div className="mx-auto flex max-w-md flex-col items-stretch">
        {FLOW.map((node, i) => (
          <div key={node.label} className="flex flex-col items-center">
            <div className="w-full rounded-lg border border-neutral-700 bg-black px-4 py-3 text-center">
              <div className="text-[13px] font-medium text-neutral-50">
                {node.label}
              </div>
              <div className="mt-0.5 text-[11px] text-neutral-500">
                {node.detail}
              </div>
            </div>
            {i < FLOW.length - 1 && (
              <ArrowDown className="my-1.5 h-3.5 w-3.5 text-neutral-600" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
