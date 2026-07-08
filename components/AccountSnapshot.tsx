import type { Account } from "@/lib/accounts";
import { Card, CardTitle, Label } from "./ui";

export function AccountSnapshot({ account }: { account: Account }) {
  const rows = [
    { label: "Company", value: account.name },
    { label: "Website", value: account.website },
    { label: "Category", value: account.category },
    {
      label: "Buyer",
      value: `${account.buyer.name}, ${account.buyer.title}`,
    },
    {
      label: "Technical route",
      value: `${account.technicalRoute.name}, ${account.technicalRoute.title}`,
    },
    { label: "Vercel context", value: account.vercelContext },
    { label: "Motion", value: account.motionSummary },
  ];

  return (
    <Card>
      <Label className="mb-1">Snapshot</Label>
      <CardTitle className="mb-4">Account Snapshot</CardTitle>
      <dl className="space-y-2.5">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[120px_1fr] gap-3">
            <dt className="text-[12px] text-neutral-500">{row.label}</dt>
            <dd className="text-[13px] text-neutral-200">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
