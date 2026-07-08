import { Card, CardTitle, Label } from "./ui";

export function MotionTimeline({ steps }: { steps: string[] }) {
  return (
    <Card>
      <Label className="mb-1">Timeline</Label>
      <CardTitle className="mb-4">Account Motion Timeline</CardTitle>
      <ol className="relative space-y-0">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={step} className="relative flex gap-3 pb-4 last:pb-0">
              {!last && (
                <span className="absolute left-[5px] top-4 h-full w-px bg-neutral-800" />
              )}
              <span
                className={`relative mt-1 h-[11px] w-[11px] shrink-0 rounded-full border ${
                  last
                    ? "border-emerald-700 bg-emerald-950"
                    : "border-neutral-600 bg-neutral-900"
                }`}
              />
              <div>
                <p className="text-[13px] text-neutral-200">{step}</p>
                <p className="text-[11px] text-neutral-600">
                  Step {i + 1} of {steps.length}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
