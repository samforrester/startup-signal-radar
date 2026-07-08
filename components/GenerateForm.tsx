"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { slugFromUrl } from "@/lib/accounts";
import { ProgressSteps } from "./ProgressSteps";
import { Card, Label } from "./ui";

const inputClass =
  "w-full rounded-md border border-neutral-800 bg-black px-3 py-2 text-[13px] text-neutral-100 placeholder:text-neutral-600 outline-none transition-colors focus:border-neutral-600";

export function GenerateForm() {
  const router = useRouter();
  const [url, setUrl] = useState("usecardboard.com");
  const [signal, setSignal] = useState(
    "Founder posted that Cardboard hit its 2-week revenue goal 4 hours after launch and that the \u201cmarket is trying to pull the product out of us.\u201d",
  );
  const [notes, setNotes] = useState("");
  const [generating, setGenerating] = useState(false);

  function handleGenerate() {
    if (!url.trim()) return;
    setGenerating(true);
  }

  function handleComplete() {
    const target = url.toLowerCase().includes("cardboard")
      ? "cardboard"
      : slugFromUrl(url) || "custom";
    router.push(`/account/${target}`);
  }

  if (generating) {
    return (
      <Card>
        <Label className="mb-1">Generating</Label>
        <h3 className="mb-4 text-sm font-semibold text-neutral-50">
          Building GTM motion for {url.replace(/^https?:\/\//, "")}
        </h3>
        <ProgressSteps durationMs={1800} onComplete={handleComplete} />
      </Card>
    );
  }

  return (
    <Card>
      <Label className="mb-1">New Motion</Label>
      <h3 className="mb-4 text-sm font-semibold text-neutral-50">
        Generate a Vercel account motion
      </h3>
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Company URL
          </label>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="usecardboard.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Founder / account signal
          </label>
          <textarea
            value={signal}
            onChange={(e) => setSignal(e.target.value)}
            rows={3}
            className={`${inputClass} resize-none leading-relaxed`}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Optional notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            placeholder="Anything else the motion should account for"
            className={`${inputClass} resize-none leading-relaxed`}
          />
        </div>
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={handleGenerate}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-white px-4 text-[13px] font-medium text-black transition-colors hover:bg-neutral-200"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Generate GTM Motion
          </button>
          <Link
            href="/account/cardboard"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-950 px-4 text-[13px] font-medium text-neutral-100 transition-colors hover:border-neutral-700 hover:bg-neutral-900"
          >
            Open Cardboard Demo
            <ArrowRight className="h-3.5 w-3.5 text-neutral-500" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
