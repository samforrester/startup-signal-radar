"use client";

import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";

export const GENERATION_STEPS = [
  "Reading company context",
  "Checking Vercel account fit",
  "Mapping founder signal",
  "Selecting first wedge",
  "Drafting outreach",
  "Preparing AE handoff",
];

export function ProgressSteps({
  steps = GENERATION_STEPS,
  durationMs = 1800,
  onComplete,
}: {
  steps?: string[];
  durationMs?: number;
  onComplete?: () => void;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = durationMs / steps.length;
    const timers: ReturnType<typeof setTimeout>[] = [];
    steps.forEach((_, i) => {
      timers.push(setTimeout(() => setCurrent(i + 1), interval * (i + 1)));
    });
    if (onComplete) {
      timers.push(setTimeout(onComplete, durationMs + 150));
    }
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-2.5">
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={step} className="flex items-center gap-2.5">
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                done
                  ? "border-emerald-800 bg-emerald-950"
                  : active
                    ? "border-neutral-600"
                    : "border-neutral-800"
              }`}
            >
              {done ? (
                <Check className="h-2.5 w-2.5 text-emerald-500" />
              ) : active ? (
                <Loader2 className="h-2.5 w-2.5 animate-spin text-neutral-300" />
              ) : null}
            </span>
            <span
              className={`text-[13px] ${
                done
                  ? "text-neutral-300"
                  : active
                    ? "text-neutral-100"
                    : "text-neutral-600"
              }`}
            >
              {step}
            </span>
          </div>
        );
      })}
    </div>
  );
}
