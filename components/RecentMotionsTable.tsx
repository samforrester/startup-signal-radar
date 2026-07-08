import Link from "next/link";
import { EXAMPLE_ACCOUNTS } from "@/lib/accounts";
import { StatusBadge, toneForStatus } from "./StatusBadge";
import { Label } from "./ui";

export function RecentMotionsTable() {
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
          {EXAMPLE_ACCOUNTS.map((row) => (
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
