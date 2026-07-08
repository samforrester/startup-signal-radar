"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpDown,
  ClipboardPaste,
  FileUp,
  Loader2,
  Sparkles,
  Upload,
} from "lucide-react";
import {
  enrichCompanies,
  parseCompanyList,
  SAMPLE_PASTE,
  type EnrichedAccount,
} from "@/lib/enrichment";
import { ProgressSteps } from "./ProgressSteps";
import { StatusBadge, toneForStatus } from "./StatusBadge";
import { Card, CardTitle, Label } from "./ui";

const ENRICH_STEPS = [
  "Parsing pasted accounts",
  "Cleaning company names",
  "Resolving website URLs",
  "Enriching funding and stage",
  "Scoring Vercel fit",
  "Ranking by priority",
];

type SortKey = "fundingRaisedM" | "series" | "fitScore" | "company";

const SERIES_ORDER: Record<string, number> = {
  "Pre-seed": 0,
  Seed: 1,
  "Series A": 2,
  "Series B": 3,
  "Series C": 4,
};

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "fitScore", label: "Vercel fit score" },
  { key: "fundingRaisedM", label: "Funding raised" },
  { key: "series", label: "Series / stage" },
  { key: "company", label: "Company" },
];

export function ImportWorkbench() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [raw, setRaw] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [enriching, setEnriching] = useState(false);
  const [animDone, setAnimDone] = useState(false);
  const [results, setResults] = useState<EnrichedAccount[] | null>(null);
  const [enrichSource, setEnrichSource] = useState<"ai" | "mock" | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("fitScore");
  const [sortDesc, setSortDesc] = useState(true);

  const parsedCount = parseCompanyList(raw).length;

  function handleFile(file: File) {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setRaw(String(reader.result ?? ""));
    };
    reader.readAsText(file);
  }

  async function handleEnrich() {
    if (parsedCount === 0 || enriching) return;
    setResults(null);
    setEnrichSource(null);
    setAnimDone(false);
    setEnriching(true);

    try {
      // Send the raw paste: the server extracts real company names with AI
      // (LinkedIn UI noise gets dropped), then enriches them.
      const res = await fetch("/api/import/enrich", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ raw }),
      });
      if (!res.ok) throw new Error(`enrich returned ${res.status}`);
      const data = (await res.json()) as {
        accounts: EnrichedAccount[];
        meta: { source: "ai" | "mock" };
      };
      setResults(data.accounts);
      setEnrichSource(data.meta.source);
    } catch (error) {
      console.error("server enrichment failed, using local mock", error);
      setResults(enrichCompanies(parseCompanyList(raw)));
      setEnrichSource("mock");
    }
  }

  // Hide the progress card only when both the animation and the API are done.
  useEffect(() => {
    if (animDone && results) setEnriching(false);
  }, [animDone, results]);

  function setSort(key: SortKey) {
    if (key === sortKey) {
      setSortDesc((d) => !d);
    } else {
      setSortKey(key);
      setSortDesc(key !== "company");
    }
  }

  const sorted = results
    ? [...results].sort((a, b) => {
        let cmp = 0;
        if (sortKey === "company") cmp = a.company.localeCompare(b.company);
        else if (sortKey === "series")
          cmp = (SERIES_ORDER[a.series] ?? 0) - (SERIES_ORDER[b.series] ?? 0);
        else cmp = a[sortKey] - b[sortKey];
        return sortDesc ? -cmp : cmp;
      })
    : null;

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Label className="mb-1">Sourcing</Label>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-50">
            Bulk Import
          </h1>
          <p className="mt-1 text-[13px] text-neutral-400">
            Import messy account lists, enrich them, prioritize the best
            startups, then turn the strongest accounts into Vercel motions.
          </p>
        </div>
        <StatusBadge tone="warning">
          AI Gateway enrichment with mock fallback
        </StatusBadge>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ClipboardPaste className="h-3.5 w-3.5 text-neutral-500" />
                <Label>Paste account list</Label>
              </div>
              <button
                onClick={() => setRaw(SAMPLE_PASTE)}
                className="text-[11px] font-medium text-neutral-400 underline-offset-2 hover:text-neutral-100 hover:underline"
              >
                Load sample list
              </button>
            </div>
            <textarea
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              rows={9}
              placeholder={
                "Paste from Salesforce, Sales Navigator, or a CSV export.\nOne company per line. Extra columns are fine, they get cleaned."
              }
              className="w-full resize-y rounded-md border border-neutral-800 bg-black px-3 py-2.5 font-mono text-[12px] leading-relaxed text-neutral-100 placeholder:text-neutral-600 outline-none transition-colors focus:border-neutral-600"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept=".csv,.tsv,.txt"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                  }}
                />
                <button
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-950 px-3 text-[12px] font-medium text-neutral-100 transition-colors hover:border-neutral-700 hover:bg-neutral-900"
                >
                  <FileUp className="h-3.5 w-3.5 text-neutral-500" />
                  Upload CSV
                </button>
                {fileName && (
                  <span className="text-[11px] text-neutral-500">
                    {fileName}
                  </span>
                )}
                <span className="text-[11px] text-neutral-600">
                  ~{parsedCount} candidate row{parsedCount === 1 ? "" : "s"}{" "}
                  detected
                </span>
              </div>
              <button
                onClick={handleEnrich}
                disabled={parsedCount === 0 || enriching}
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-white px-4 text-[13px] font-medium text-black transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Enrich Accounts
              </button>
            </div>
          </Card>

          {enriching && (
            <Card>
              <Label className="mb-1">Enriching</Label>
              <CardTitle className="mb-4">
                Enriching {parsedCount} accounts
              </CardTitle>
              <ProgressSteps
                steps={ENRICH_STEPS}
                durationMs={1800}
                onComplete={() => setAnimDone(true)}
              />
              {animDone && !results && (
                <p className="mt-4 flex items-center gap-2 border-t border-neutral-800 pt-3 text-[12px] text-neutral-500">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Waiting on AI Gateway enrichment…
                </p>
              )}
            </Card>
          )}

          {sorted && (
            <div className="rounded-xl border border-neutral-800 bg-neutral-950">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 px-5 py-3">
                <div className="flex items-center gap-2">
                  <Label>Prioritized Accounts</Label>
                  <span className="text-[11px] text-neutral-600">
                    {sorted.length} enriched
                  </span>
                  {enrichSource && (
                    <StatusBadge
                      tone={enrichSource === "ai" ? "success" : "warning"}
                    >
                      {enrichSource === "ai"
                        ? "AI-enriched via AI Gateway"
                        : "Deterministic mock"}
                    </StatusBadge>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-neutral-600">Sort by</span>
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => setSort(opt.key)}
                      className={`inline-flex h-6 items-center gap-1 rounded-md border px-2 text-[11px] font-medium transition-colors ${
                        sortKey === opt.key
                          ? "border-neutral-600 bg-neutral-800 text-neutral-50"
                          : "border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-neutral-100"
                      }`}
                    >
                      {opt.label}
                      {sortKey === opt.key && (
                        <ArrowUpDown className="h-2.5 w-2.5" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-neutral-800 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                      <th className="px-5 py-2.5 font-semibold">#</th>
                      <th className="px-3 py-2.5 font-semibold">Company</th>
                      <th className="px-3 py-2.5 font-semibold">Website</th>
                      <th className="px-3 py-2.5 font-semibold">Funding</th>
                      <th className="px-3 py-2.5 font-semibold">Series</th>
                      <th className="px-3 py-2.5 font-semibold">Category</th>
                      <th className="px-3 py-2.5 font-semibold">
                        Likely buyer
                      </th>
                      <th className="px-3 py-2.5 font-semibold">Wedge</th>
                      <th className="px-3 py-2.5 font-semibold">Score</th>
                      <th className="px-5 py-2.5 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sorted.map((row, i) => (
                      <tr
                        key={row.id}
                        onClick={() => router.push(`/account/${row.slug}`)}
                        className="cursor-pointer border-b border-neutral-800/70 transition-colors last:border-b-0 hover:bg-neutral-900/50"
                      >
                        <td className="px-5 py-3 font-mono text-[11px] text-neutral-600">
                          {String(i + 1).padStart(2, "0")}
                        </td>
                        <td className="px-3 py-3 text-[13px] font-medium text-neutral-50">
                          {row.company}
                        </td>
                        <td className="px-3 py-3 text-[12px] text-neutral-500">
                          {row.website}
                        </td>
                        <td className="px-3 py-3 font-mono text-[12px] text-neutral-200">
                          ${row.fundingRaisedM.toFixed(1)}M
                        </td>
                        <td className="px-3 py-3 text-[12px] text-neutral-300">
                          {row.series}
                        </td>
                        <td className="px-3 py-3 text-[12px] text-neutral-400">
                          {row.category}
                        </td>
                        <td className="px-3 py-3 text-[12px] text-neutral-400">
                          {row.likelyBuyer}
                        </td>
                        <td className="px-3 py-3 text-[12px] text-neutral-300">
                          {row.wedge}
                        </td>
                        <td className="px-3 py-3 font-mono text-[12px] text-neutral-100">
                          {row.fitScore}
                        </td>
                        <td className="px-5 py-3">
                          <StatusBadge tone={toneForStatus(row.status)}>
                            {row.status}
                          </StatusBadge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="border-t border-neutral-800 px-5 py-2.5">
                <p className="text-[11px] text-neutral-600">
                  Click any account to open its workspace and generate a full
                  GTM motion.{" "}
                  {enrichSource === "ai"
                    ? "Enriched through AI Gateway — values are best-guess estimates for prioritization."
                    : "Enrichment values are deterministic mocks — connect AI Gateway for real enrichment."}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <div className="mb-2 flex items-center gap-2">
              <Upload className="h-3.5 w-3.5 text-neutral-500" />
              <Label>Supported formats</Label>
            </div>
            <ul className="space-y-1.5 text-[12px] leading-relaxed text-neutral-400">
              <li>Salesforce account export (CSV)</li>
              <li>Sales Navigator lead list (paste)</li>
              <li>Plain list, one company per line</li>
              <li>Tab, comma, or semicolon separated columns</li>
            </ul>
          </Card>

          <Card>
            <Label className="mb-2">Sample Salesforce / Sales Nav format</Label>
            <pre className="overflow-x-auto rounded-lg border border-neutral-800 bg-black p-3 font-mono text-[10px] leading-relaxed text-neutral-400">
              {SAMPLE_PASTE}
            </pre>
          </Card>

          <Card>
            <Label className="mb-2">Enrichment pipeline</Label>
            <ol className="space-y-2 text-[12px] leading-relaxed text-neutral-400">
              <li>1. Parse and clean company names</li>
              <li>2. Resolve or mock website URLs</li>
              <li>3. Enrich funding, stage, industry</li>
              <li>4. Score likely Vercel fit</li>
              <li>5. Rank accounts by priority</li>
            </ol>
            <p className="mt-3 border-t border-neutral-800 pt-3 text-[11px] text-neutral-500">
              MVP uses deterministic mocked enrichment. Swap in real data
              providers behind the same interface when ready.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
