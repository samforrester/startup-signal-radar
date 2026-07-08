import { NextResponse } from "next/server";
import { checkBotId } from "botid/server";
import { generateText, Output } from "ai";
import { z } from "zod";
import { getCapabilities } from "@/lib/capabilities";
import {
  enrichCompany,
  slugify,
  type EnrichedAccount,
} from "@/lib/enrichment";
import { getScoringRules } from "@/lib/rules";

export const maxDuration = 120;

const MODEL = process.env.RADAR_MODEL || "anthropic/claude-haiku-4.5";
const MAX_AI_BATCH = 40;

const enrichmentSchema = z.object({
  accounts: z.array(
    z.object({
      company: z.string(),
      website: z.string().describe("Most likely primary domain, no protocol"),
      fundingRaisedM: z
        .number()
        .describe("Best-guess total funding raised in millions USD"),
      series: z.enum(["Pre-seed", "Seed", "Series A", "Series B", "Series C"]),
      category: z.string().describe("Short industry/category label"),
      likelyBuyer: z.string().describe("Likely buyer title"),
      wedge: z
        .string()
        .describe(
          "Best first Vercel wedge: AI Gateway, Next.js / Observability, BotID/WAF, Workflows, or Fluid Compute",
        ),
      fitScore: z.number().min(40).max(99).describe("Likely Vercel fit score"),
    }),
  ),
});

export async function POST(request: Request) {
  const verification = await checkBotId();
  if (verification.isBot) {
    console.warn("[api:enrich] blocked bot request");
    return NextResponse.json({ error: "Access denied" }, { status: 403 });
  }

  const body = (await request.json()) as { companies?: string[] };
  const companies = (body.companies ?? []).filter(Boolean).slice(0, 200);
  if (companies.length === 0) {
    return NextResponse.json({ error: "companies is required" }, { status: 400 });
  }

  const capabilities = getCapabilities();
  const { rules, source: rulesSource } = await getScoringRules();
  console.log("[api:enrich] request", {
    count: companies.length,
    rulesSource,
    ai: capabilities.ai,
  });

  let accounts: EnrichedAccount[] | null = null;
  let source: "ai" | "mock" = "mock";

  if (
    capabilities.ai &&
    rules.aiEnrichmentEnabled &&
    companies.length <= MAX_AI_BATCH
  ) {
    try {
      const { output } = await generateText({
        model: MODEL,
        output: Output.object({ schema: enrichmentSchema }),
        system:
          "You enrich startup account lists for a Vercel Startups BDR. Use best-guess public knowledge; estimates are fine. This is demo prioritization data, not financial reporting.",
        prompt: `Enrich these companies for GTM prioritization:\n${companies.join("\n")}`,
      });
      accounts = output.accounts.map((a) => ({
        ...a,
        id: slugify(a.company),
        slug: slugify(a.company),
        status: "Enriched" as const,
      }));
      source = "ai";
    } catch (error) {
      console.error("[api:enrich] AI enrichment failed, using mock", {
        error: error instanceof Error ? error.message : error,
      });
    }
  }

  if (!accounts) {
    accounts = companies.map(enrichCompany);
  }

  // Apply Edge Config scoring rules, then rank by priority.
  const ranked = accounts
    .map((a) => ({
      ...a,
      fitScore: Math.min(99, Math.round(a.fitScore * rules.fitWeight)),
    }))
    .sort((a, b) => b.fitScore - a.fitScore);

  return NextResponse.json({
    accounts: ranked,
    meta: { source, rulesSource, priorityThreshold: rules.priorityThreshold },
  });
}
