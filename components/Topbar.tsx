"use client";

import Link from "next/link";
import { Layers, ArrowRightLeft, Play } from "lucide-react";

export function Topbar() {
  return (
    <header className="no-print sticky top-0 z-20 flex h-14 items-center justify-between border-b border-neutral-800 bg-black/90 pl-6 pr-4 backdrop-blur">
      <div className="min-w-0">
        <h1 className="truncate text-[13px] font-semibold tracking-tight text-neutral-50">
          Startup Signal Radar
        </h1>
        <p className="truncate text-[11px] text-neutral-500">
          Internal GTM motion builder
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Link
          href="/account/cardboard"
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-white px-3 text-[12px] font-medium text-black transition-colors hover:bg-neutral-200"
        >
          <Play className="h-3.5 w-3.5" />
          Cardboard Demo
        </Link>
        <Link
          href="/stack"
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-950 px-3 text-[12px] font-medium text-neutral-100 transition-colors hover:border-neutral-700 hover:bg-neutral-900"
        >
          <Layers className="h-3.5 w-3.5 text-neutral-400" />
          Vercel Stack
        </Link>
        <Link
          href="/handoff"
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-950 px-3 text-[12px] font-medium text-neutral-100 transition-colors hover:border-neutral-700 hover:bg-neutral-900"
        >
          <ArrowRightLeft className="h-3.5 w-3.5 text-neutral-400" />
          Export AE Handoff
        </Link>
      </div>
    </header>
  );
}
