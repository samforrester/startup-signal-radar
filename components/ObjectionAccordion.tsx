"use client";

import { useState } from "react";
import { ChevronDown, ShieldQuestion } from "lucide-react";
import type { Objection } from "@/lib/motion";
import { Card, Label } from "./ui";

export function ObjectionAccordion({ objections }: { objections: Objection[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Card className="p-0">
      <div className="flex items-center gap-2 border-b border-neutral-800 px-5 py-3">
        <ShieldQuestion className="h-3.5 w-3.5 text-neutral-500" />
        <Label>Objection Handling</Label>
      </div>
      <div>
        {objections.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={item.objection}
              className="border-b border-neutral-800 last:border-b-0"
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition-colors hover:bg-neutral-900/60"
              >
                <span className="text-[13px] font-medium text-neutral-100">
                  &ldquo;{item.objection}&rdquo;
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-neutral-500 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4">
                  <p className="rounded-lg border border-neutral-800 bg-black px-3 py-2.5 text-[13px] leading-relaxed text-neutral-300">
                    {item.response}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
