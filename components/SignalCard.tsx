import type { AccountSignal } from "@/lib/accounts";
import { Radio } from "lucide-react";
import { Card, CardTitle, Label } from "./ui";

export function SignalCard({ signal }: { signal: AccountSignal }) {
  return (
    <Card>
      <div className="mb-2 flex items-center gap-2">
        <Radio className="h-3.5 w-3.5 text-neutral-500" />
        <Label>Signal</Label>
      </div>
      <CardTitle className="mb-3">{signal.label}</CardTitle>
      {signal.quote && (
        <blockquote className="mb-3 border-l-2 border-neutral-700 pl-3 text-[13px] italic text-neutral-100">
          &ldquo;{signal.quote}&rdquo;
        </blockquote>
      )}
      <p className="text-[13px] leading-relaxed text-neutral-400">
        {signal.text}
      </p>
      {signal.interpretation && (
        <div className="mt-3 rounded-lg border border-neutral-800 bg-black px-3 py-2.5">
          <Label className="mb-1">Interpretation</Label>
          <p className="text-[12px] leading-relaxed text-neutral-300">
            {signal.interpretation}
          </p>
        </div>
      )}
    </Card>
  );
}
