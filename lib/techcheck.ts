import { Sandbox } from "@vercel/sandbox";

export interface TechCheckResult {
  onVercel: boolean;
  server: string | null;
  method: "sandbox" | "function";
  ms: number;
}

function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function hasSandboxCredentials(): boolean {
  return Boolean(
    process.env.VERCEL_OIDC_TOKEN ||
      (process.env.VERCEL_TOKEN &&
        process.env.VERCEL_TEAM_ID &&
        process.env.VERCEL_PROJECT_ID),
  );
}

/**
 * Safe technical check: does the target site run on Vercel?
 * Runs `curl -sI` inside an ephemeral Vercel Sandbox microVM so the probe of an
 * untrusted external host is isolated from our runtime. Falls back to a plain
 * fetch from the Vercel Function when Sandbox credentials are unavailable.
 */
export async function techCheck(url: string): Promise<TechCheckResult | null> {
  const target = normalizeUrl(url);
  const started = Date.now();

  if (hasSandboxCredentials()) {
    try {
      const result = await sandboxHeaderCheck(target);
      return { ...result, method: "sandbox", ms: Date.now() - started };
    } catch (error) {
      console.error("[sandbox] tech check failed, falling back", { error });
    }
  }

  try {
    const res = await fetch(target, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(6000),
    });
    const headers = Object.fromEntries(
      [...res.headers.entries()].map(([k, v]) => [k.toLowerCase(), v]),
    );
    return {
      onVercel: Boolean(headers["x-vercel-id"] || headers["server"] === "Vercel" || /vercel/i.test(headers["server"] ?? "")),
      server: headers["server"] ?? null,
      method: "function",
      ms: Date.now() - started,
    };
  } catch (error) {
    console.error("[techcheck] fetch failed", { url: target, error });
    return null;
  }
}

async function sandboxHeaderCheck(
  target: string,
): Promise<{ onVercel: boolean; server: string | null }> {
  const credentials =
    process.env.VERCEL_TOKEN &&
    process.env.VERCEL_TEAM_ID &&
    process.env.VERCEL_PROJECT_ID
      ? {
          token: process.env.VERCEL_TOKEN,
          teamId: process.env.VERCEL_TEAM_ID,
          projectId: process.env.VERCEL_PROJECT_ID,
        }
      : {};

  const sandbox = await Sandbox.create({
    ...credentials,
    timeout: 60_000,
  });
  try {
    console.log("[sandbox] header check", { target });
    const cmd = await sandbox.runCommand("curl", [
      "-sIL",
      "--max-time",
      "8",
      target,
    ]);
    const headers = (await cmd.stdout()).toLowerCase();
    const serverMatch = headers.match(/^server:\s*(.+)$/m);
    return {
      onVercel: headers.includes("x-vercel-id") || /server:\s*vercel/.test(headers),
      server: serverMatch?.[1]?.trim() ?? null,
    };
  } finally {
    await sandbox.stop();
  }
}
