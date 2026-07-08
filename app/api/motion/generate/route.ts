import { NextResponse } from "next/server";
import { checkBotId } from "botid/server";
import { start } from "workflow/api";
import { CARDBOARD, buildFallbackAccount, slugFromUrl } from "@/lib/accounts";
import { generateAIMotion } from "@/lib/ai";
import { storeBrief } from "@/lib/artifacts";
import { getCapabilities } from "@/lib/capabilities";
import { saveMotionDoc, type MotionDoc } from "@/lib/db";
import { generateMotion } from "@/lib/motion";
import { techCheck } from "@/lib/techcheck";
import { researchAccountWorkflow } from "@/workflows/research";

// Runs on Vercel Functions with Fluid Compute; generation can take a while.
export const maxDuration = 300;

interface GenerateBody {
  companyUrl?: string;
  founderSignal?: string;
  notes?: string;
}

export async function POST(request: Request) {
  const verification = await checkBotId();
  if (verification.isBot) {
    console.warn("[api:generate] blocked bot request");
    return NextResponse.json({ error: "Access denied" }, { status: 403 });
  }

  const body = (await request.json()) as GenerateBody;
  const companyUrl = body.companyUrl?.trim();
  const founderSignal = body.founderSignal?.trim() ?? "";
  if (!companyUrl) {
    return NextResponse.json({ error: "companyUrl is required" }, { status: 400 });
  }

  const capabilities = getCapabilities();
  const slug = companyUrl.toLowerCase().includes("cardboard")
    ? "cardboard"
    : slugFromUrl(companyUrl) || "custom";

  console.log("[api:generate] request", { slug, capabilities });

  // Cardboard is the seeded demo fixture — always deterministic.
  if (slug === "cardboard") {
    const doc: MotionDoc = {
      account: { ...CARDBOARD, source: "seed" },
      motion: generateMotion(CARDBOARD),
    };
    const persisted = await saveMotionDoc(slug, doc);
    return NextResponse.json({
      doc,
      meta: { source: "seed", engine: "fixture", persisted },
    });
  }

  const input = { companyUrl, founderSignal, notes: body.notes };

  if (capabilities.ai) {
    // Preferred path: durable Workflow (tech check → AI Gateway → Blob → Neon).
    try {
      const run = await start(researchAccountWorkflow, [input]);
      console.log("[api:generate] workflow started", { runId: run.runId });
      const doc = await run.returnValue;
      return NextResponse.json({
        doc,
        meta: {
          source: "ai",
          engine: "workflow",
          runId: run.runId,
          persisted: capabilities.db,
        },
      });
    } catch (error) {
      console.error("[api:generate] workflow failed, trying direct generation", {
        error: error instanceof Error ? error.message : error,
      });
    }

    // Fallback: same pipeline inline in the function, without durability.
    try {
      const check = await techCheck(companyUrl);
      const doc = await generateAIMotion({ ...input, techCheck: check });
      const briefUrl = await storeBrief(doc.account.slug, doc.motion.handoff);
      if (briefUrl) doc.account.briefUrl = briefUrl;
      const persisted = await saveMotionDoc(doc.account.slug, doc);
      return NextResponse.json({
        doc,
        meta: { source: "ai", engine: "function", persisted },
      });
    } catch (error) {
      console.error("[api:generate] AI generation failed, using mock", {
        error: error instanceof Error ? error.message : error,
      });
    }
  }

  // Final fallback: deterministic mock so the app works with zero configuration.
  const account = buildFallbackAccount(slug);
  account.founderSignal = founderSignal || account.founderSignal;
  account.source = "mock";
  const doc: MotionDoc = { account, motion: generateMotion(account) };
  const persisted = await saveMotionDoc(slug, doc);
  return NextResponse.json({
    doc,
    meta: { source: "mock", engine: "mock", persisted },
  });
}
