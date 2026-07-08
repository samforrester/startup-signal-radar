import type { Account } from "@/lib/accounts";
import { generateAEHandoff } from "@/lib/motion";
import { ArrowRightLeft } from "lucide-react";
import { CopyButton } from "./CopyBlock";
import { Card, CardTitle, Label } from "./ui";

export function AEHandoff({
  account,
  handoffText: handoffOverride,
}: {
  account: Account;
  handoffText?: string;
}) {
  const handoffText = handoffOverride ?? generateAEHandoff(account);

  const rows = [
    { label: "Account", value: account.name },
    {
      label: "Contact",
      value: `${account.buyer.name}, ${account.buyer.title}`,
    },
    {
      label: "Technical route",
      value: `${account.technicalRoute.name}, ${account.technicalRoute.title}`,
    },
    { label: "Existing context", value: account.vercelContext },
    {
      label: "Founder signal",
      value:
        account.slug === "cardboard"
          ? "2-week revenue goal hit 4 hours after launch and market pulling product forward"
          : account.founderSignal,
    },
    { label: "First wedge", value: account.firstWedge.name },
    { label: "Pain to validate", value: account.painToValidate },
    { label: "Expansion paths", value: account.expansionPaths.join(", ") },
    {
      label: "Next step",
      value: "15-minute discovery call, then technical follow-up if pain is real",
    },
  ];

  return (
    <div className="space-y-4">
      <Card>
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="h-3.5 w-3.5 text-neutral-500" />
            <Label>AE Handoff</Label>
          </div>
          <CopyButton text={handoffText} label="Copy AE Handoff" />
        </div>
        <CardTitle className="mb-4 text-base">What the AE Inherits</CardTitle>
        <dl className="space-y-2.5">
          {rows.map((row) => (
            <div key={row.label} className="grid grid-cols-[140px_1fr] gap-3">
              <dt className="text-[12px] text-neutral-500">{row.label}</dt>
              <dd className="text-[13px] leading-relaxed text-neutral-200">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <Label className="mb-2">Meeting Objective</Label>
          <p className="text-[13px] leading-relaxed text-neutral-300">
            {account.slug === "cardboard"
              ? "Validate whether Director reliability, model fallback, cost visibility, latency monitoring, or failed-generation visibility is a real priority for Cardboard right now."
              : `Validate whether ${account.painToValidate} are real priorities for ${account.name} right now.`}
          </p>
        </Card>
        <Card>
          <Label className="mb-2">Success Condition</Label>
          <p className="text-[13px] leading-relaxed text-neutral-300">
            {account.slug === "cardboard"
              ? "If pain is real, book technical follow-up with Saksham, Ishan, and the Vercel Startups / AE team."
              : "If pain is real, book technical follow-up with the founding team and the Vercel Startups / AE team."}
          </p>
        </Card>
      </div>

      <Card className="border-neutral-700 bg-black">
        <p className="text-[13px] font-medium leading-relaxed text-neutral-100">
          Founder signal tells us why now. Existing Vercel account context gives
          us permission to reach out. AI Gateway gives us the first wedge.
        </p>
      </Card>
    </div>
  );
}
