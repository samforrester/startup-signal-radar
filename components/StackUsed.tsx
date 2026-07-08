import { STACK_USED, type StackStatus } from "@/lib/stack";
import { Card, Label } from "./ui";

const DOT: Record<StackStatus, string> = {
  "Live in prototype": "bg-emerald-500",
  Mocked: "bg-amber-500",
  "Ready for integration": "bg-neutral-500",
};

export function StackUsed() {
  return (
    <Card>
      <Label className="mb-3">Vercel Stack Used</Label>
      <ul className="space-y-2">
        {STACK_USED.map((item) => (
          <li key={item.name} className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-[12px] text-neutral-200">
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${DOT[item.status]}`} />
              {item.name}
            </span>
            <span className="shrink-0 text-[10px] text-neutral-600">
              {item.status}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-1 border-t border-neutral-800 pt-3">
        {(
          [
            "Live in prototype",
            "Mocked",
            "Ready for integration",
          ] as StackStatus[]
        ).map((s) => (
          <div key={s} className="flex items-center gap-2 text-[10px] text-neutral-500">
            <span className={`h-1.5 w-1.5 rounded-full ${DOT[s]}`} />
            {s}
          </div>
        ))}
      </div>
    </Card>
  );
}
