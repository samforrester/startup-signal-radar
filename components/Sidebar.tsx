"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Radar,
  Building2,
  Radio,
  Crosshair,
  Mail,
  Phone,
  ArrowRightLeft,
  Layers,
  Upload,
} from "lucide-react";
import { Label } from "./ui";

const ACCOUNTS = [
  { name: "Cardboard", href: "/account/cardboard" },
  { name: "Example AI Dev Tool", href: "/account/example-ai-dev-tool" },
  { name: "Example Consumer AI App", href: "/account/example-consumer-ai-app" },
];

const WORKFLOW = [
  { name: "Signal", href: "/account/cardboard?tab=signals", icon: Radio },
  { name: "Wedge", href: "/account/cardboard?tab=fit", icon: Crosshair },
  { name: "Outreach", href: "/account/cardboard?tab=outreach", icon: Mail },
  { name: "Cold Call", href: "/account/cardboard?tab=coldcall", icon: Phone },
  { name: "AE Handoff", href: "/handoff", icon: ArrowRightLeft },
  { name: "Stack", href: "/stack", icon: Layers },
];

const STATUSES = [
  { name: "Draft", dot: "bg-amber-500" },
  { name: "Validated", dot: "bg-neutral-300" },
  { name: "Ready for AE", dot: "bg-emerald-500" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="no-print fixed inset-y-0 left-0 z-30 flex w-56 flex-col border-r border-neutral-800 bg-neutral-950">
      <Link
        href="/"
        className="flex h-14 shrink-0 items-center gap-2.5 border-b border-neutral-800 px-4"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-neutral-700 bg-black">
          <Radar className="h-4 w-4 text-neutral-100" />
        </span>
        <span className="text-[13px] font-semibold tracking-tight text-neutral-50">
          Signal Radar
        </span>
      </Link>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <Label className="px-2 pb-2">Accounts</Label>
        <ul className="mb-5 space-y-0.5">
          {ACCOUNTS.map((a) => {
            const active = pathname === a.href;
            return (
              <li key={a.href}>
                <Link
                  href={a.href}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] transition-colors ${
                    active
                      ? "bg-neutral-800/70 text-neutral-50"
                      : "text-neutral-400 hover:bg-neutral-900 hover:text-neutral-100"
                  }`}
                >
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
                  <span className="truncate">{a.name}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/import"
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] transition-colors ${
                pathname === "/import"
                  ? "bg-neutral-800/70 text-neutral-50"
                  : "text-neutral-400 hover:bg-neutral-900 hover:text-neutral-100"
              }`}
            >
              <Upload className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
              <span className="truncate">Bulk Import</span>
            </Link>
          </li>
        </ul>

        <Label className="px-2 pb-2">Workflow</Label>
        <ul className="mb-5 space-y-0.5">
          {WORKFLOW.map((w) => {
            const active =
              pathname === w.href.split("?")[0] && !w.href.includes("?");
            const Icon = w.icon;
            return (
              <li key={w.name}>
                <Link
                  href={w.href}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] transition-colors ${
                    active
                      ? "bg-neutral-800/70 text-neutral-50"
                      : "text-neutral-400 hover:bg-neutral-900 hover:text-neutral-100"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
                  {w.name}
                </Link>
              </li>
            );
          })}
        </ul>

        <Label className="px-2 pb-2">Status</Label>
        <ul className="space-y-0.5">
          {STATUSES.map((s) => (
            <li
              key={s.name}
              className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-neutral-400"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
              {s.name}
            </li>
          ))}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-neutral-800 px-4 py-3">
        <p className="text-[11px] text-neutral-500">
          Built for Vercel Startups GTM
        </p>
      </div>
    </aside>
  );
}
