import { HelpCircle } from "lucide-react";
import { Card, CardTitle, Label } from "./ui";

export function DiscoveryQuestions({ questions }: { questions: string[] }) {
  return (
    <Card>
      <div className="mb-2 flex items-center gap-2">
        <HelpCircle className="h-3.5 w-3.5 text-neutral-500" />
        <Label>Discovery</Label>
      </div>
      <CardTitle className="mb-4">Discovery Questions</CardTitle>
      <ol className="space-y-2.5">
        {questions.map((q, i) => (
          <li key={q} className="flex gap-3">
            <span className="mt-px shrink-0 font-mono text-[11px] text-neutral-600">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-[13px] leading-relaxed text-neutral-200">
              {q}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-4 border-t border-neutral-800 pt-3 text-[12px] italic text-neutral-500">
        &ldquo;I wanted to ask first instead of assuming the pain.&rdquo;
      </p>
    </Card>
  );
}
