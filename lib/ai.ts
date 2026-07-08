import { generateText, Output } from "ai";
import { z } from "zod";
import {
  buildFallbackAccount,
  slugFromUrl,
  type Account,
} from "./accounts";
import { generateObjections, type Motion } from "./motion";
import type { TechCheckResult } from "./techcheck";

/** Routed through AI Gateway: routing, fallback, caching, cost + latency visibility. */
const MODEL = process.env.RADAR_MODEL || "anthropic/claude-haiku-4.5";

const motionSchema = z.object({
  companyName: z.string().describe("Clean company display name"),
  category: z
    .string()
    .describe("Short product category, e.g. 'Browser-native agentic video editor'"),
  buyerTitle: z.string().describe("Likely buyer title, e.g. 'CEO + Cofounder'"),
  motionSummary: z
    .string()
    .describe("One sentence describing the account motion stage"),
  whyThisCompany: z.object({
    copy: z.string().describe("2-3 sentence thesis for why Vercel has leverage here"),
    bullets: z.array(z.string()).min(3).max(6),
  }),
  whyNowCopy: z
    .string()
    .describe("2-3 sentences on why the signal creates timing right now"),
  signalQuotes: z
    .array(z.string())
    .max(3)
    .describe("Short verbatim-style quotes pulled from the founder signal"),
  signals: z
    .array(
      z.object({
        label: z.string(),
        text: z.string(),
        interpretation: z.string(),
      }),
    )
    .min(2)
    .max(4),
  painToValidate: z
    .string()
    .describe("Comma-separated list of pains to validate in discovery"),
  discoveryQuestions: z.array(z.string()).min(6).max(8),
  emailSubject: z.string(),
  emailBody: z
    .string()
    .describe("Short discovery-first email signed 'Sam'. Never assume pain."),
  linkedin: z.string().describe("2-3 sentence LinkedIn message"),
  followUp: z.string().describe("Short follow-up email signed 'Sam'"),
  coldCallOpening: z
    .string()
    .describe("Cold call opening from 'Sam from Vercel', ending by asking for 60 seconds"),
  coldCallIfYes: z.string().describe("Discovery questions to ask if they say yes"),
  coldCallIfPain: z
    .string()
    .describe("Close asking for 15 minutes if pain shows up, without pitching the whole platform"),
  scores: z.object({
    overall: z.number().min(50).max(99),
    whyThisCompany: z.number().min(50).max(99),
    whyNow: z.number().min(50).max(99),
    vercelFit: z.number().min(50).max(99),
    wedgeClarity: z.number().min(50).max(99),
    handoffQuality: z.number().min(50).max(99),
  }),
});

export interface GenerateInput {
  companyUrl: string;
  founderSignal: string;
  notes?: string;
  techCheck?: TechCheckResult | null;
}

const SYSTEM = `You are a GTM analyst for Vercel Startups building an account motion for a BDR named Sam.
Rules:
- Discovery-first. Never assume pain; the signal is a reason to ask a question, not proof of pain.
- Do not pitch the whole platform. AI Gateway is the first wedge unless the signal clearly points elsewhere.
- Tone: direct, operational, founder-respectful. No hype, no exclamation marks in outreach.
- Meeting goal is always a 15-minute discovery call.
- Include the idea "I wanted to ask first instead of assuming the pain" in spirit.`;

/**
 * Generate a full GTM motion through AI Gateway.
 * Throws if the model call fails; callers fall back to deterministic mocks.
 */
export async function generateAIMotion(input: GenerateInput): Promise<{
  account: Account;
  motion: Motion;
}> {
  const slug = slugFromUrl(input.companyUrl) || "custom";
  const vercelContext = input.techCheck?.onVercel
    ? "Already running on Vercel (verified via header check)"
    : "Vercel account status unconfirmed";

  console.log("[ai] generating motion", { slug, model: MODEL });
  const started = Date.now();

  const { output } = await generateText({
    model: MODEL,
    output: Output.object({ schema: motionSchema }),
    system: SYSTEM,
    prompt: `Build a Vercel account motion.

Company URL: ${input.companyUrl}
Founder / account signal: ${input.founderSignal}
${input.notes ? `BDR notes: ${input.notes}` : ""}
Infrastructure check: ${
      input.techCheck
        ? `site responded, on Vercel: ${input.techCheck.onVercel} (server header: ${input.techCheck.server ?? "unknown"})`
        : "not performed"
    }

The first wedge is AI Gateway: one layer for model routing, fallback, caching, cost monitoring, and latency visibility.`,
  });

  console.log("[ai] motion generated", { slug, ms: Date.now() - started });

  // Start from the fallback shape so every field the UI needs is present.
  const base = buildFallbackAccount(slug);
  const account: Account = {
    ...base,
    name: output.companyName,
    category: output.category,
    buyer: { name: "Founder", title: output.buyerTitle },
    founderSignal: input.founderSignal,
    vercelContext,
    alreadyOnVercel: Boolean(input.techCheck?.onVercel),
    motionSummary: output.motionSummary,
    status: "Validated",
    badges: [
      input.techCheck?.onVercel ? "Already running on Vercel" : "Signal captured",
      "Founder signal detected",
      "First wedge: AI Gateway",
      "Validated",
    ],
    painToValidate: output.painToValidate,
    signals: output.signals.map((s, i) => ({
      id: `ai-signal-${i}`,
      label: s.label,
      text: s.text,
      interpretation: s.interpretation,
    })),
    whyThisCompany: output.whyThisCompany,
    whyNow: { copy: output.whyNowCopy, quotes: output.signalQuotes },
    timeline: [
      "Founder signal found",
      input.techCheck?.onVercel
        ? "Existing Vercel account confirmed"
        : "Account context drafted",
      "AI Gateway wedge selected",
      "Discovery questions generated",
      "Email and cold call drafted",
      "AE handoff ready",
    ],
    discoveryQuestions: output.discoveryQuestions,
    scores: output.scores,
    source: "ai",
  };

  const motion: Motion = {
    account,
    email: { subject: output.emailSubject, body: output.emailBody },
    linkedin: output.linkedin,
    followUp: output.followUp,
    coldCall: [
      { label: "Opening", script: output.coldCallOpening },
      { label: "If yes", script: output.coldCallIfYes },
      {
        label: "If pain is around reliability, cost, latency, or failed generations",
        script: output.coldCallIfPain,
      },
    ],
    objections: generateObjections(account),
    handoff: buildHandoffText(account),
  };

  return { account, motion };
}

export function buildHandoffText(account: Account): string {
  return `AE HANDOFF \u2014 ${account.name.toUpperCase()}

Account: ${account.name}
Contact: ${account.buyer.name}, ${account.buyer.title}
Technical route: ${account.technicalRoute.name}, ${account.technicalRoute.title}
Existing context: ${account.vercelContext}
Signal: ${account.founderSignal}
First wedge: ${account.firstWedge.name}
Pain to validate: ${account.painToValidate}
Expansion paths: ${account.expansionPaths.join(", ")}
Next step: ${account.meetingGoal}, then technical follow-up if pain is real

Meeting Objective:
Validate whether ${account.painToValidate} are real priorities for ${account.name} right now.

Success Condition:
If pain is real, book technical follow-up with the founding team and the Vercel Startups / AE team.`;
}
