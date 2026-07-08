import type { ColdCallSection } from "@/lib/motion";
import { Phone } from "lucide-react";
import { CopyButton } from "./CopyBlock";
import { Card, Label } from "./ui";

export function ColdCallScript({ sections }: { sections: ColdCallSection[] }) {
  const fullScript = sections
    .map((s) => `${s.label.toUpperCase()}\n\n${s.script}`)
    .join("\n\n---\n\n");

  return (
    <div className="space-y-4">
      <Card className="flex items-center justify-between py-3">
        <div className="flex items-center gap-2">
          <Phone className="h-3.5 w-3.5 text-neutral-500" />
          <Label>Cold Call Script</Label>
        </div>
        <CopyButton text={fullScript} label="Copy full script" />
      </Card>
      {sections.map((section) => (
        <div
          key={section.label}
          className="rounded-xl border border-neutral-800 bg-neutral-950"
        >
          <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
              {section.label}
            </span>
            <CopyButton text={section.script} />
          </div>
          <pre className="whitespace-pre-wrap p-4 font-sans text-[13px] leading-relaxed text-neutral-200">
            {section.script}
          </pre>
        </div>
      ))}
    </div>
  );
}
