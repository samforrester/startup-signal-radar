import { NextResponse } from "next/server";
import { checkBotId } from "botid/server";
import { generateText, Output } from "ai";
import { z } from "zod";
import { getCapabilities } from "@/lib/capabilities";
import {
  enrichCompany,
  parseCompanyList,
  slugify,
  type EnrichedAccount,
} from "@/lib/enrichment";
import { getScoringRules } from "@/lib/rules";

export const maxDuration = 120;

const MODEL = process.env.RADAR_MODEL || "anthropic/claude-haiku-4.5";
const MAX_COMPANIES = 200;
/** Companies per AI enrichment call; chunks run in parallel. */
const CHUNK_SIZE = 25;

const extractionSchema = z.object({
  companies: z
    .array(z.string())
    .describe("Real organization names found in the text, deduplicated"),
});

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

/**
 * Extract company names from a messy paste (LinkedIn Sales Navigator page
 * dumps, Salesforce exports, CSVs, plain lists) using the model, so UI chrome
 * like "Add X to selection" or "29M+ results" never becomes an account.
 */
async function extractCompaniesWithAI(raw: string): Promise<string[]> {
  const { output } = await generateText({
    model: MODEL,
    output: Output.object({ schema: extractionSchema }),
    system: `You extract company names from messy pasted text: LinkedIn / Sales Navigator search results, Salesforce exports, CSVs, or plain lists.
Return only real organization names, in order of appearance, deduplicated.
Never return UI text (e.g. "Save", "Add X to selection", "Show more", "CRM"), result counts, industry labels, employee counts, taglines, descriptions, buyer-intent labels, or sentence fragments.
If a line is "Add Acme Corp to selection", the company is "Acme Corp".`,
    prompt: raw.slice(0, 48_000),
  });

  const seen = new Set<string>();
  const companies: string[] = [];
  for (const rawName of output.companies) {
    const name = rawName.trim();
    const key = name.toLowerCase();
    if (!name || seen.has(key)) continue;
    seen.add(key);
    companies.push(name);
  }
  return companies.slice(0, MAX_COMPANIES);
}

async function enrichChunkWithAI(
  companies: string[],
): Promise<EnrichedAccount[]> {
  const { output } = await generateText({
    model: MODEL,
    output: Output.object({ schema: enrichmentSchema }),
    system:
      "You enrich startup account lists for a Vercel Startups BDR. Use best-guess public knowledge; estimates are fine. This is demo prioritization data, not financial reporting.",
    prompt: `Enrich these companies for GTM prioritization:\n${companies.join("\n")}`,
  });
  return output.accounts.map((a) => ({
    ...a,
    id: slugify(a.company),
    slug: slugify(a.company),
    status: "Enriched" as const,
  }));
}

export async function POST(request: Request) {
  const verification = await checkBotId();
  if (verification.isBot) {
    console.warn("[api:enrich] blocked bot request");
    return NextResponse.json({ error: "Access denied" }, { status: 403 });
  }

  const body = (await request.json()) as {
    raw?: string;
    companies?: string[];
  };

  const capabilities = getCapabilities();
  const { rules, source: rulesSource } = await getScoringRules();
  const aiEnabled = capabilities.ai && rules.aiEnrichmentEnabled;

  // Prefer AI extraction from the raw paste; fall back to the line parser.
  let companies = (body.companies ?? []).filter(Boolean);
  let extraction: "ai" | "parser" | "client" = companies.length
    ? "client"
    : "parser";
  if (companies.length === 0 && body.raw) {
    if (aiEnabled) {
      try {
        companies = await extractCompaniesWithAI(body.raw);
        extraction = "ai";
      } catch (error) {
        console.error("[api:enrich] AI extraction failed, using parser", {
          error: error instanceof Error ? error.message : error,
        });
      }
    }
    if (companies.length === 0) {
      companies = parseCompanyList(body.raw);
      extraction = "parser";
    }
  }
  companies = companies.slice(0, MAX_COMPANIES);
  if (companies.length === 0) {
    return NextResponse.json(
      { error: "raw or companies is required" },
      { status: 400 },
    );
  }

  console.log("[api:enrich] request", {
    count: companies.length,
    extraction,
    rulesSource,
    ai: aiEnabled,
  });

  let accounts: EnrichedAccount[] | null = null;
  let source: "ai" | "mock" = "mock";

  if (aiEnabled) {
    try {
      const chunks: string[][] = [];
      for (let i = 0; i < companies.length; i += CHUNK_SIZE) {
        chunks.push(companies.slice(i, i + CHUNK_SIZE));
      }
      const results = await Promise.all(chunks.map(enrichChunkWithAI));
      accounts = results.flat();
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
    meta: {
      source,
      extraction,
      rulesSource,
      priorityThreshold: rules.priorityThreshold,
    },
  });
}
