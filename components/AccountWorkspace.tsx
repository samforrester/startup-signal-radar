"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ExternalLink, RefreshCw } from "lucide-react";
import type { Account } from "@/lib/accounts";
import type { MotionDoc } from "@/lib/db";
import { generateMotion, type Motion } from "@/lib/motion";
import { STACK_USED } from "@/lib/stack";
import { AccountHeader } from "./AccountHeader";
import { AccountSnapshot } from "./AccountSnapshot";
import { AEHandoff } from "./AEHandoff";
import { ColdCallScript } from "./ColdCallScript";
import { CopyBlock } from "./CopyBlock";
import { DiscoveryQuestions } from "./DiscoveryQuestions";
import { MotionTimeline } from "./MotionTimeline";
import { ObjectionAccordion } from "./ObjectionAccordion";
import { ProgressSteps } from "./ProgressSteps";
import { ScoreCard } from "./ScoreCard";
import { SignalCard } from "./SignalCard";
import { StackUsed } from "./StackUsed";
import { StatusBadge } from "./StatusBadge";
import { WedgeCard } from "./WedgeCard";
import { Card, CardTitle, Label } from "./ui";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "signals", label: "Signals" },
  { id: "fit", label: "Vercel Fit" },
  { id: "outreach", label: "Outreach" },
  { id: "coldcall", label: "Cold Call" },
  { id: "handoff", label: "AE Handoff" },
  { id: "stack", label: "Stack" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const OUTREACH_TABS = ["Email", "LinkedIn", "Follow-up"] as const;

export function AccountWorkspace({
  account: serverAccount,
  motion: serverMotion = null,
}: {
  account: Account;
  motion?: Motion | null;
}) {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as TabId) || "overview";
  const [tab, setTab] = useState<TabId>(
    TABS.some((t) => t.id === initialTab) ? initialTab : "overview",
  );
  const [outreachTab, setOutreachTab] =
    useState<(typeof OUTREACH_TABS)[number]>("Email");
  const [regenerating, setRegenerating] = useState(false);
  const [override, setOverride] = useState<MotionDoc | null>(null);

  // When the server had no persisted copy (e.g. no database connected), the
  // generate flow stashes the AI result in sessionStorage for this session.
  useEffect(() => {
    if (serverAccount.source === "seed" || serverAccount.source === "ai") return;
    try {
      const raw = sessionStorage.getItem(`radar:motion:${serverAccount.slug}`);
      if (raw) setOverride(JSON.parse(raw) as MotionDoc);
    } catch {
      // Ignore malformed session data.
    }
  }, [serverAccount.slug, serverAccount.source]);

  const account = override?.account ?? serverAccount;
  const motion: Motion =
    override?.motion ?? serverMotion ?? generateMotion(account);

  async function handleRegenerate() {
    if (regenerating) return;
    setRegenerating(true);
    try {
      const res = await fetch("/api/motion/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          companyUrl: account.website,
          founderSignal: account.founderSignal,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { doc: MotionDoc };
        if (data.doc.account.slug === account.slug) {
          setOverride(data.doc);
          try {
            sessionStorage.setItem(
              `radar:motion:${account.slug}`,
              JSON.stringify(data.doc),
            );
          } catch {
            // Best-effort cache only.
          }
        }
      }
    } catch (error) {
      console.error("regenerate failed", error);
    }
  }

  const generationSource =
    account.source === "ai"
      ? "AI Gateway"
      : account.source === "seed"
        ? "Seeded fixture"
        : "Deterministic mock";

  return (
    <div>
      <AccountHeader account={account} />

      <div className="sticky top-14 z-10 flex items-center justify-between border-b border-neutral-800 bg-black/90 px-6 backdrop-blur">
        <nav className="flex gap-0.5 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-[12px] font-medium transition-colors ${
                tab === t.id
                  ? "border-neutral-50 text-neutral-50"
                  : "border-transparent text-neutral-500 hover:text-neutral-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <button
          onClick={handleRegenerate}
          className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-950 px-2.5 text-[11px] font-medium text-neutral-300 transition-colors hover:border-neutral-700 hover:text-neutral-100"
        >
          <RefreshCw
            className={`h-3 w-3 ${regenerating ? "animate-spin" : ""}`}
          />
          Regenerate Motion
        </button>
      </div>

      {regenerating ? (
        <div className="mx-auto max-w-md px-6 py-16">
          <Card>
            <Label className="mb-1">Regenerating</Label>
            <CardTitle className="mb-4">
              Rebuilding GTM motion for {account.name}
            </CardTitle>
            <ProgressSteps
              durationMs={1800}
              onComplete={() => setRegenerating(false)}
            />
          </Card>
        </div>
      ) : (
        <div className="grid gap-6 px-6 py-6 xl:grid-cols-[1fr_300px]">
          <div className="min-w-0 space-y-4">
            {tab === "overview" && (
              <div className="space-y-4">
                <div className="grid gap-4 lg:grid-cols-2">
                  <AccountSnapshot account={account} />
                  <MotionTimeline steps={account.timeline} />
                </div>
                <Card>
                  <Label className="mb-1">Thesis</Label>
                  <CardTitle className="mb-3">Why This Company</CardTitle>
                  <p className="mb-4 text-[13px] leading-relaxed text-neutral-300">
                    {account.whyThisCompany.copy}
                  </p>
                  <ul className="space-y-1.5">
                    {account.whyThisCompany.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-[13px] text-neutral-200"
                      >
                        <span className="h-1 w-1 rounded-full bg-neutral-500" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </Card>
                <Card>
                  <Label className="mb-1">Timing</Label>
                  <CardTitle className="mb-3">Why Now</CardTitle>
                  <p className="mb-4 text-[13px] leading-relaxed text-neutral-300">
                    {account.whyNow.copy}
                  </p>
                  {account.whyNow.quotes.length > 0 && (
                    <div className="space-y-2">
                      {account.whyNow.quotes.map((q) => (
                        <blockquote
                          key={q}
                          className="border-l-2 border-neutral-700 pl-3 text-[13px] italic text-neutral-100"
                        >
                          &ldquo;{q}&rdquo;
                        </blockquote>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            )}

            {tab === "signals" && (
              <div className="grid gap-4 lg:grid-cols-2">
                {account.signals.map((signal) => (
                  <SignalCard key={signal.id} signal={signal} />
                ))}
              </div>
            )}

            {tab === "fit" && (
              <div className="space-y-4">
                <WedgeCard wedge={account.firstWedge} primary />
                <div className="grid gap-4 md:grid-cols-2">
                  {account.secondaryWedges.map((wedge) => (
                    <WedgeCard key={wedge.name} wedge={wedge} />
                  ))}
                </div>
                <Card className="border-neutral-700 bg-black">
                  <p className="text-[13px] font-medium leading-relaxed text-neutral-100">
                    &ldquo;The point is not to pitch the whole platform. The
                    point is to find the first wedge.&rdquo;
                  </p>
                </Card>
                <DiscoveryQuestions questions={account.discoveryQuestions} />
              </div>
            )}

            {tab === "outreach" && (
              <div className="space-y-4">
                <div className="flex gap-1 rounded-lg border border-neutral-800 bg-neutral-950 p-1">
                  {OUTREACH_TABS.map((t) => (
                    <button
                      key={t}
                      onClick={() => setOutreachTab(t)}
                      className={`flex-1 rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors ${
                        outreachTab === t
                          ? "bg-neutral-800 text-neutral-50"
                          : "text-neutral-500 hover:text-neutral-200"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                {outreachTab === "Email" && (
                  <CopyBlock
                    title="Email"
                    meta={`Subject: ${motion.email.subject}`}
                    text={`Subject: ${motion.email.subject}\n\n${motion.email.body}`}
                  />
                )}
                {outreachTab === "LinkedIn" && (
                  <CopyBlock title="LinkedIn message" text={motion.linkedin} />
                )}
                {outreachTab === "Follow-up" && (
                  <CopyBlock title="Follow-up" text={motion.followUp} />
                )}
                <Card>
                  <Label className="mb-2">Outreach principle</Label>
                  <p className="text-[12px] italic leading-relaxed text-neutral-400">
                    &ldquo;I wanted to ask first instead of assuming the
                    pain.&rdquo; Keep the motion discovery-first. The signal is
                    a reason to ask a question, not proof of pain.
                  </p>
                </Card>
              </div>
            )}

            {tab === "coldcall" && (
              <div className="space-y-4">
                <ColdCallScript sections={motion.coldCall} />
                <ObjectionAccordion objections={motion.objections} />
              </div>
            )}

            {tab === "handoff" && (
              <AEHandoff account={account} handoffText={motion.handoff} />
            )}

            {tab === "stack" && (
              <div className="space-y-4">
                <Card>
                  <Label className="mb-2">Architecture</Label>
                  <p className="text-[13px] leading-relaxed text-neutral-300">
                    This demo is designed to show how the Vercel platform can
                    power a GTM workflow, not just host a website.
                  </p>
                </Card>
                <div className="grid gap-3 md:grid-cols-2">
                  {STACK_USED.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-lg border border-neutral-800 bg-neutral-950 px-4 py-3"
                    >
                      <div className="text-[13px] font-medium text-neutral-100">
                        {item.name}
                      </div>
                      <div className="mt-0.5 text-[12px] text-neutral-500">
                        {item.role}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-4">
            <Card>
              <Label className="mb-2">Generation</Label>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] text-neutral-300">Source</span>
                <StatusBadge
                  tone={account.source === "ai" ? "success" : "neutral"}
                >
                  {generationSource}
                </StatusBadge>
              </div>
              {account.briefUrl && (
                <a
                  href={account.briefUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 flex items-center gap-1.5 text-[12px] text-neutral-400 underline-offset-2 hover:text-neutral-100 hover:underline"
                >
                  <ExternalLink className="h-3 w-3" />
                  AE brief stored in Blob
                </a>
              )}
            </Card>
            <ScoreCard account={account} />
            <StackUsed />
          </aside>
        </div>
      )}
    </div>
  );
}
