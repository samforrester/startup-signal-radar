import type { Account } from "@/lib/accounts";
import { scoreRows } from "@/lib/scoring";
import { Card, Label } from "./ui";

function Bar({ value }: { value: number }) {
  return (
    <div className="h-1 w-full overflow-hidden rounded-full bg-neutral-800">
      <div
        className="h-full rounded-full bg-neutral-200"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export function ScoreCard({ account }: { account: Account }) {
  const rows = scoreRows(account);
  return (
    <Card>
      <div className="mb-4 flex items-baseline justify-between">
        <Label>Motion Score</Label>
        <span className="font-mono text-lg font-semibold text-neutral-50">
          {account.scores.overall}
        </span>
      </div>
      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-[12px] text-neutral-400">{row.label}</span>
              <span className="font-mono text-[12px] text-neutral-200">
                {row.value}
              </span>
            </div>
            <Bar value={row.value} />
          </div>
        ))}
      </div>
    </Card>
  );
}
