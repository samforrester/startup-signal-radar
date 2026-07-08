import type { Wedge } from "@/lib/accounts";
import { Crosshair } from "lucide-react";
import { Card, CardTitle, Label } from "./ui";

export function WedgeCard({
  wedge,
  primary = false,
}: {
  wedge: Wedge;
  primary?: boolean;
}) {
  if (primary) {
    return (
      <Card className="border-neutral-700">
        <div className="mb-2 flex items-center gap-2">
          <Crosshair className="h-3.5 w-3.5 text-neutral-400" />
          <Label>First Wedge</Label>
        </div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <CardTitle className="text-base">
            First wedge: {wedge.name}
          </CardTitle>
          {wedge.score !== undefined && (
            <span className="shrink-0 rounded-md border border-neutral-800 bg-black px-2 py-1 font-mono text-[12px] text-neutral-100">
              {wedge.name} score: {wedge.score}/100
            </span>
          )}
        </div>
        <p className="text-[13px] leading-relaxed text-neutral-300">
          {wedge.useCase}
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <CardTitle className="mb-2">{wedge.name}</CardTitle>
      <Label className="mb-1">Use case</Label>
      <p className="text-[13px] leading-relaxed text-neutral-400">
        {wedge.useCase}
      </p>
    </Card>
  );
}
