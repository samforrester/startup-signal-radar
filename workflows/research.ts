import { generateAIMotion, type GenerateInput } from "@/lib/ai";
import { storeBrief } from "@/lib/artifacts";
import { saveMotionDoc, type MotionDoc } from "@/lib/db";
import { techCheck, type TechCheckResult } from "@/lib/techcheck";

async function runTechCheck(url: string): Promise<TechCheckResult | null> {
  "use step";
  console.log("[workflow:step] tech check", { url });
  return techCheck(url);
}

async function runGeneration(
  input: GenerateInput,
  check: TechCheckResult | null,
): Promise<MotionDoc> {
  "use step";
  console.log("[workflow:step] generate motion", { url: input.companyUrl });
  return generateAIMotion({ ...input, techCheck: check });
}

async function runStoreBrief(doc: MotionDoc): Promise<string | null> {
  "use step";
  console.log("[workflow:step] store brief", { slug: doc.account.slug });
  return storeBrief(doc.account.slug, doc.motion.handoff);
}

async function runPersist(doc: MotionDoc): Promise<boolean> {
  "use step";
  console.log("[workflow:step] persist motion", { slug: doc.account.slug });
  return saveMotionDoc(doc.account.slug, doc);
}

/**
 * Durable account research process. Each step is retried independently and
 * the run is crash-safe: if the deployment restarts mid-research, the
 * workflow resumes from the last completed step.
 */
export async function researchAccountWorkflow(
  input: GenerateInput,
): Promise<MotionDoc> {
  "use workflow";

  const check = await runTechCheck(input.companyUrl);
  const doc = await runGeneration(input, check);

  const briefUrl = await runStoreBrief(doc);
  if (briefUrl) {
    doc.account.briefUrl = briefUrl;
    doc.motion.account.briefUrl = briefUrl;
  }

  await runPersist(doc);
  console.log("[workflow] research complete", { slug: doc.account.slug });
  return doc;
}
