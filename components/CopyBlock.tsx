"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({
  text,
  label = "Copy",
}: {
  text: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard may be unavailable outside secure contexts; still show feedback.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  }

  return (
    <button
      onClick={copy}
      className="inline-flex h-7 items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-900 px-2.5 text-[11px] font-medium text-neutral-300 transition-colors hover:border-neutral-700 hover:text-neutral-100"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-emerald-500" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" />
          {label}
        </>
      )}
    </button>
  );
}

export function CopyBlock({
  title,
  text,
  meta,
}: {
  title: string;
  text: string;
  meta?: string;
}) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-950">
      <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-2.5">
        <div className="flex items-baseline gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            {title}
          </span>
          {meta && <span className="text-[11px] text-neutral-500">{meta}</span>}
        </div>
        <CopyButton text={text} />
      </div>
      <pre className="whitespace-pre-wrap p-4 font-sans text-[13px] leading-relaxed text-neutral-200">
        {text}
      </pre>
    </div>
  );
}
