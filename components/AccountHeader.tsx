import type { Account } from "@/lib/accounts";
import { headlineStats } from "@/lib/scoring";
import { Globe } from "lucide-react";
import { StatusBadge, toneForStatus } from "./StatusBadge";

export function AccountHeader({ account }: { account: Account }) {
  const stats = headlineStats(account);

  return (
    <div className="border-b border-neutral-800 bg-neutral-950/60 px-6 pb-0 pt-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-700 bg-black font-mono text-sm font-semibold text-neutral-100">
              {account.name.charAt(0)}
            </span>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-neutral-50">
                {account.name}
              </h1>
              <p className="flex items-center gap-1.5 text-[12px] text-neutral-500">
                <Globe className="h-3 w-3" />
                {account.website}
              </p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {account.badges.map((badge) => (
              <StatusBadge key={badge} tone={toneForStatus(badge)}>
                {badge}
              </StatusBadge>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="min-w-[92px] rounded-lg border border-neutral-800 bg-black px-3 py-2"
            >
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                {stat.label}
              </div>
              <div className="mt-0.5 font-mono text-lg font-semibold text-neutral-50">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
