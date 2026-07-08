/**
 * Runtime capability detection. Every Vercel integration degrades gracefully:
 * when its env vars are absent (e.g. local dev without `vercel env pull`),
 * the app falls back to deterministic mock data so it always runs.
 */
export interface Capabilities {
  ai: boolean;
  db: boolean;
  blob: boolean;
  edgeConfig: boolean;
  sandbox: boolean;
}

export function getCapabilities(): Capabilities {
  return {
    // AI Gateway auth: explicit key locally, OIDC token on Vercel deployments.
    ai: Boolean(process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN),
    db: Boolean(process.env.DATABASE_URL),
    blob: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    edgeConfig: Boolean(process.env.EDGE_CONFIG),
    sandbox: Boolean(
      process.env.VERCEL_OIDC_TOKEN ||
        (process.env.VERCEL_TOKEN &&
          process.env.VERCEL_TEAM_ID &&
          process.env.VERCEL_PROJECT_ID),
    ),
  };
}
