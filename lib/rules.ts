import { get } from "@vercel/edge-config";

/**
 * Scoring rules and feature flags live in Edge Config so GTM ops can tune
 * prioritization without a deploy. Falls back to defaults when Edge Config
 * is not connected.
 */
export interface ScoringRules {
  /** Multiplier applied to enrichment fit scores (tune wedge aggressiveness). */
  fitWeight: number;
  /** Minimum fit score for an imported account to rank as priority. */
  priorityThreshold: number;
  /** Boost applied when an account is verified as already running on Vercel. */
  onVercelBoost: number;
  /** Feature flag: allow AI enrichment on the bulk import path. */
  aiEnrichmentEnabled: boolean;
}

export const DEFAULT_RULES: ScoringRules = {
  fitWeight: 1,
  priorityThreshold: 80,
  onVercelBoost: 5,
  aiEnrichmentEnabled: true,
};

export async function getScoringRules(): Promise<{
  rules: ScoringRules;
  source: "edge-config" | "defaults";
}> {
  if (!process.env.EDGE_CONFIG) {
    return { rules: DEFAULT_RULES, source: "defaults" };
  }
  try {
    const remote = await get<Partial<ScoringRules>>("scoringRules");
    if (!remote) return { rules: DEFAULT_RULES, source: "defaults" };
    console.log("[edge-config] scoring rules loaded");
    return { rules: { ...DEFAULT_RULES, ...remote }, source: "edge-config" };
  } catch (error) {
    console.error("[edge-config] read failed, using defaults", { error });
    return { rules: DEFAULT_RULES, source: "defaults" };
  }
}
