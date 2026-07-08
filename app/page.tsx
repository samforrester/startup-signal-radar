import Link from "next/link";
import { Upload } from "lucide-react";
import { GenerateForm } from "@/components/GenerateForm";
import {
  RecentMotionsTable,
  type MotionRow,
} from "@/components/RecentMotionsTable";
import { Card, Label } from "@/components/ui";
import { listRecentMotions } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const recent = await listRecentMotions(8);
  const extraRows: MotionRow[] = recent.map((r) => ({
    slug: r.slug,
    name: r.name,
    signal: r.signal,
    firstWedge: r.firstWedge,
    status: r.status,
    owner: "Sam",
    updated: new Date(r.updatedAt).toLocaleDateString(),
  }));

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-8">
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
          Signal in. Vercel motion out.
        </p>
        <h1 className="text-xl font-semibold tracking-tight text-neutral-50">
          Startup Signal Radar
        </h1>
        <p className="mt-1 text-[13px] text-neutral-400">
          Turn startup signals into Vercel account motions.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-6">
          <GenerateForm />
          <RecentMotionsTable extraRows={extraRows} />
        </div>

        <div className="space-y-4">
          <Card>
            <Label className="mb-3">How this works</Label>
            <ol className="space-y-2.5 text-[12px] leading-relaxed text-neutral-400">
              <li>1. Paste a company URL and a founder signal.</li>
              <li>2. The radar maps the signal to a Vercel account thesis.</li>
              <li>3. One focused wedge gets selected, not the whole platform.</li>
              <li>4. Outreach, cold call, and AE handoff get drafted.</li>
            </ol>
            <p className="mt-4 border-t border-neutral-800 pt-3 text-[12px] italic text-neutral-500">
              &ldquo;The point is not to pitch the whole platform. The point is
              to find the first wedge.&rdquo;
            </p>
          </Card>

          <Card>
            <Label className="mb-2">Sourcing</Label>
            <p className="mb-3 text-[12px] leading-relaxed text-neutral-400">
              Have a messy account list from Salesforce or Sales Navigator?
              Import it in bulk, enrich, and prioritize.
            </p>
            <Link
              href="/import"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-950 px-3 text-[12px] font-medium text-neutral-100 transition-colors hover:border-neutral-700 hover:bg-neutral-900"
            >
              <Upload className="h-3.5 w-3.5 text-neutral-500" />
              Bulk Import Accounts
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
