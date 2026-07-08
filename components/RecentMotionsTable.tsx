import Link from "next/link";
import { EXAMPLE_ACCOUNTS } from "@/lib/accounts";
import { StatusBadge, toneForStatus } from "./StatusBadge";
import { Label } from "./ui";

export interface MotionRow {
  slug: string;
  name: string;
  signal: string;
  firstWedge: string;
  status: string;
  owner: string;
  updated: string;
}

export function RecentMotionsTable({
  extraRows = [],
}: {
  extraRows?: MotionRow[];
}) {
  const exampleRows: MotionRow[] = EXAMPLE_ACCOUNTS.map((a) => ({
    slug: a.slug,
    name: a.name,
    signal: a.signal,
    firstWedge: a.firstWedge,
    status: a.status,
    owner: a.owner,
    updated: a.updated,
  }));
  const seen = new Set(extraRows.map((r) => r.slug));
  const rows = [...extraRows, ...exampleRows.filter((r) => !seen.has(r.slug))];

  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-950">
      <div className="border-b border-neutral-800 px-5 py-3">
        <Label>Recent Motions</Label>
      </div>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-neutral-800 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            <th className="px-5 py-2.5 font-semibold">Account</th>
            <th className="px-3 py-2.5 font-semibold">Signal</th>
            <th className="px-3 py-2.5 font-semibold">First wedge</th>
            <th className="px-3 py-2.5 font-semibold">Status</th>
            <th className="px-3 py-2.5 font-semibold">Owner</th>
            <th className="px-5 py-2.5 font-semibold">Updated</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.slug}
              className="border-b border-neutral-800/70 transition-colors last:border-b-0 hover:bg-neutral-900/50"
            >
              <td className="px-5 py-3">
                <Link
                  href={`/account/${row.slug}`}
                  className="text-[13px] font-medium text-neutral-50 hover:underline"
                >
                  {row.name}
                </Link>
              </td>
              <td className="px-3 py-3 text-[12px] text-neutral-400">
                {row.signal}
              </td>
              <td className="px-3 py-3 text-[12px] text-neutral-300">
                {row.firstWedge}
              </td>
              <td className="px-3 py-3">
                <StatusBadge tone={toneForStatus(row.status)}>
                  {row.status}
                </StatusBadge>
              </td>
              <td className="px-3 py-3 text-[12px] text-neutral-400">
                {row.owner}
              </td>
              <td className="px-5 py-3 text-[12px] text-neutral-500">
                {row.updated}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
