"use client";

import { useState } from "react";
import { Printer } from "lucide-react";
import { buildFallbackAccount, CARDBOARD, type Account } from "@/lib/accounts";
import {
  generateAEHandoff,
  generateColdCall,
  generateEmail,
  generateLinkedIn,
} from "@/lib/motion";
import { CopyButton } from "./CopyBlock";
import { StatusBadge, toneForStatus } from "./StatusBadge";
import { Card, CardTitle, Label } from "./ui";

const FALLBACK = buildFallbackAccount("example-ai-dev-tool");

function Section({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <Card className="print-surface">
      <div className="mb-3 flex items-center justify-between">
        <Label>{title}</Label>
        {action && <div className="no-print">{action}</div>}
      </div>
      {children}
    </Card>
  );
}

export function HandoffView() {
  const [account, setAccount] = useState<Account>(CARDBOARD);
  const isCardboard = account.slug === "cardboard";

  const email = generateEmail(account);
  const linkedin = generateLinkedIn(account);
  const coldCall = generateColdCall(account);
  const handoffText = generateAEHandoff(account);
  const coldCallText = coldCall
    .map((s) => `${s.label.toUpperCase()}\n\n${s.script}`)
    .join("\n\n---\n\n");

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <div className="no-print mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Label className="mb-1">Export</Label>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-50">
            AE Handoff
          </h1>
          <p className="mt-1 text-[13px] text-neutral-400">
            Clean, printable brief the AE inherits. No digging required.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-neutral-800 bg-neutral-950 p-1">
            {[CARDBOARD, FALLBACK].map((a) => (
              <button
                key={a.slug}
                onClick={() => setAccount(a)}
                className={`rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  account.slug === a.slug
                    ? "bg-neutral-800 text-neutral-50"
                    : "text-neutral-500 hover:text-neutral-200"
                }`}
              >
                {a.name}
              </button>
            ))}
          </div>
          <button
            onClick={() => window.print()}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-white px-3 text-[12px] font-medium text-black transition-colors hover:bg-neutral-200"
          >
            <Printer className="h-3.5 w-3.5" />
            Export Handoff
          </button>
          <CopyButton text={handoffText} label="Copy AE Handoff" />
        </div>
      </div>

      <div className="space-y-4">
        <Section title="Account Summary">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <CardTitle className="text-base">{account.name}</CardTitle>
            <span className="text-[12px] text-neutral-500">
              {account.website}
            </span>
            <StatusBadge tone={toneForStatus(account.status)}>
              {account.status}
            </StatusBadge>
          </div>
          <dl className="grid gap-2.5 sm:grid-cols-2">
            {[
              { label: "Category", value: account.category },
              { label: "Vercel context", value: account.vercelContext },
              { label: "Motion", value: account.motionSummary },
              { label: "Meeting goal", value: account.meetingGoal },
            ].map((row) => (
              <div key={row.label}>
                <dt className="text-[11px] text-neutral-500">{row.label}</dt>
                <dd className="text-[13px] text-neutral-200">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Founder Signal">
          <blockquote className="border-l-2 border-neutral-700 pl-3 text-[13px] leading-relaxed text-neutral-100">
            {account.founderSignal}
          </blockquote>
          <p className="mt-3 text-[12px] leading-relaxed text-neutral-500">
            Founder signal tells us why now.{" "}
            {isCardboard
              ? "Existing Vercel account context gives us permission to reach out. AI Gateway gives us the first wedge."
              : "Validate account context before positioning this as an expansion conversation."}
          </p>
        </Section>

        <div className="grid gap-4 md:grid-cols-2">
          <Section title="First Wedge">
            <CardTitle className="mb-2">{account.firstWedge.name}</CardTitle>
            <p className="text-[13px] leading-relaxed text-neutral-300">
              {account.firstWedge.useCase}
            </p>
          </Section>
          <Section title="Discovery Pain">
            <p className="text-[13px] leading-relaxed text-neutral-300">
              Pain to validate: {account.painToValidate}.
            </p>
            <p className="mt-2 text-[12px] italic text-neutral-500">
              &ldquo;I wanted to ask first instead of assuming the pain.&rdquo;
            </p>
          </Section>
        </div>

        <Section title="Contact Map">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-neutral-800 bg-black px-3 py-2.5">
              <Label className="mb-1">Buyer</Label>
              <p className="text-[13px] font-medium text-neutral-100">
                {account.buyer.name}
              </p>
              <p className="text-[12px] text-neutral-500">
                {account.buyer.title}
              </p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-black px-3 py-2.5">
              <Label className="mb-1">Technical route</Label>
              <p className="text-[13px] font-medium text-neutral-100">
                {account.technicalRoute.name}
              </p>
              <p className="text-[12px] text-neutral-500">
                {account.technicalRoute.title}
              </p>
            </div>
          </div>
        </Section>

        <Section
          title="Outreach Sent"
          action={
            <div className="flex gap-2">
              <CopyButton
                text={`Subject: ${email.subject}\n\n${email.body}`}
                label="Copy email"
              />
              <CopyButton text={linkedin} label="Copy LinkedIn" />
            </div>
          }
        >
          <div className="space-y-3">
            <div>
              <Label className="mb-1">Email</Label>
              <p className="text-[12px] text-neutral-400">
                Subject: {email.subject}
              </p>
              <pre className="mt-1.5 whitespace-pre-wrap rounded-lg border border-neutral-800 bg-black p-3 font-sans text-[12px] leading-relaxed text-neutral-300">
                {email.body}
              </pre>
            </div>
            <div>
              <Label className="mb-1">LinkedIn</Label>
              <pre className="whitespace-pre-wrap rounded-lg border border-neutral-800 bg-black p-3 font-sans text-[12px] leading-relaxed text-neutral-300">
                {linkedin}
              </pre>
            </div>
          </div>
        </Section>

        <Section
          title="Call Notes"
          action={<CopyButton text={coldCallText} label="Copy call script" />}
        >
          <ul className="space-y-1.5 text-[13px] leading-relaxed text-neutral-300">
            <li>
              Opening anchored on the founder signal, not a platform pitch.
            </li>
            <li>
              Discovery-first: ask what the team is focused on before
              positioning {account.firstWedge.name}.
            </li>
            <li>
              If pain shows up around {account.painToValidate}, propose a
              15-minute pressure-test.
            </li>
          </ul>
        </Section>

        <Section title="Recommended Next Step">
          <p className="text-[13px] leading-relaxed text-neutral-200">
            {isCardboard
              ? "15-minute discovery call with Saksham. If pain is real, book technical follow-up with Saksham, Ishan, and the Vercel Startups / AE team."
              : "15-minute discovery call with the founder. If pain is real, book technical follow-up with the founding team and the Vercel Startups / AE team."}
          </p>
        </Section>
      </div>
    </div>
  );
}
