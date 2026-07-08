import { neon } from "@neondatabase/serverless";
import type { Account } from "./accounts";
import type { Motion } from "./motion";

/** One JSON document per account slug: the account plus its generated motion. */
export interface MotionDoc {
  account: Account;
  motion: Motion;
}

type Sql = ReturnType<typeof neon>;

let _sql: Sql | null = null;
let _schemaReady = false;

function getSql(): Sql | null {
  if (!process.env.DATABASE_URL) return null;
  if (!_sql) _sql = neon(process.env.DATABASE_URL);
  return _sql;
}

async function ensureSchema(sql: Sql): Promise<void> {
  if (_schemaReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS motions (
      slug TEXT PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
  _schemaReady = true;
}

export async function saveMotionDoc(
  slug: string,
  doc: MotionDoc,
): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;
  try {
    await ensureSchema(sql);
    await sql`
      INSERT INTO motions (slug, data, updated_at)
      VALUES (${slug}, ${JSON.stringify(doc)}::jsonb, now())
      ON CONFLICT (slug)
      DO UPDATE SET data = EXCLUDED.data, updated_at = now()
    `;
    console.log("[db] motion saved", { slug });
    return true;
  } catch (error) {
    console.error("[db] save failed", { slug, error });
    return false;
  }
}

export async function getMotionDoc(slug: string): Promise<MotionDoc | null> {
  const sql = getSql();
  if (!sql) return null;
  try {
    await ensureSchema(sql);
    const rows = (await sql`
      SELECT data FROM motions WHERE slug = ${slug}
    `) as { data: MotionDoc }[];
    return rows[0]?.data ?? null;
  } catch (error) {
    console.error("[db] read failed", { slug, error });
    return null;
  }
}

export interface RecentMotionRow {
  slug: string;
  name: string;
  signal: string;
  firstWedge: string;
  status: string;
  updatedAt: string;
}

export async function listRecentMotions(limit = 10): Promise<RecentMotionRow[]> {
  const sql = getSql();
  if (!sql) return [];
  try {
    await ensureSchema(sql);
    const rows = (await sql`
      SELECT slug, data, updated_at FROM motions
      ORDER BY updated_at DESC LIMIT ${limit}
    `) as { slug: string; data: MotionDoc; updated_at: string }[];
    return rows.map((r) => ({
      slug: r.slug,
      name: r.data.account.name,
      signal: r.data.account.founderSignal.slice(0, 60),
      firstWedge: r.data.account.firstWedge.name,
      status: r.data.account.status,
      updatedAt: r.updated_at,
    }));
  } catch (error) {
    console.error("[db] list failed", { error });
    return [];
  }
}
