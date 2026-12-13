import { neon } from "@neondatabase/serverless";
import { DEFAULT_MUSIC_SETTINGS } from "@/lib/music";
import {
  INITIAL_SEED_DOWNLOADS,
  INITIAL_SEED_REQUESTS,
  INITIAL_SEED_VISITS,
} from "@/lib/seedData";

function getDatabaseUrl(): string | null {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.NEON_DATABASE_URL ||
    "";
  return url.trim() || null;
}

export function hasNeonDb(): boolean {
  return Boolean(getDatabaseUrl());
}

function getSql() {
  const url = getDatabaseUrl();
  if (!url) throw new Error("DATABASE_URL is not configured");
  return neon(url);
}

let INIT_PROMISE: Promise<void> | null = null;

async function ensureInitialized(): Promise<void> {
  if (!hasNeonDb()) return;
  if (INIT_PROMISE) return INIT_PROMISE;

  INIT_PROMISE = (async () => {
    const sql = getSql();
    await sql`
      CREATE TABLE IF NOT EXISTS app_kv (
        k TEXT PRIMARY KEY,
        v TEXT NOT NULL,
        expires_at BIGINT
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS app_online (
        sid TEXT PRIMARY KEY,
        last_seen BIGINT NOT NULL
      )
    `;

    // One-time migration seed (idempotent: ON CONFLICT DO NOTHING)
    const seededRows = await sql`SELECT v FROM app_kv WHERE k = 'meta:seeded_v1' LIMIT 1`;
    if (seededRows.length === 0) {
      await sql`
        INSERT INTO app_kv (k, v, expires_at)
        VALUES ('site:visits', ${String(INITIAL_SEED_VISITS)}, NULL)
        ON CONFLICT (k) DO NOTHING
      `;

      const dlKeys: string[] = [];
      const dlVals: string[] = [];
      for (const [slug, count] of Object.entries(INITIAL_SEED_DOWNLOADS)) {
        if (count > 0) {
          dlKeys.push(`dl:${slug}`);
          dlVals.push(String(count));
        }
      }
      if (dlKeys.length > 0) {
        await sql`
          INSERT INTO app_kv (k, v, expires_at)
          SELECT * FROM UNNEST(${dlKeys}::text[], ${dlVals}::text[], ARRAY_FILL(NULL::bigint, ARRAY[${dlKeys.length}]))
          ON CONFLICT (k) DO NOTHING
        `;
      }

      await sql`
        INSERT INTO app_kv (k, v, expires_at)
        VALUES ('site:mod_requests', ${JSON.stringify(INITIAL_SEED_REQUESTS)}, NULL)
        ON CONFLICT (k) DO NOTHING
      `;

      await sql`
        INSERT INTO app_kv (k, v, expires_at)
        VALUES ('site:music_playlist', ${JSON.stringify(DEFAULT_MUSIC_SETTINGS)}, NULL)
        ON CONFLICT (k) DO NOTHING
      `;

      await sql`
        INSERT INTO app_kv (k, v, expires_at)
        VALUES ('meta:seeded_v1', ${new Date().toISOString()}, NULL)
        ON CONFLICT (k) DO NOTHING
      `;
    }
  })().catch((err) => {
    INIT_PROMISE = null;
    console.error("[NeonDB] init error:", err instanceof Error ? err.message : String(err));
    throw err;
  });

  return INIT_PROMISE;
}

export async function neonGet(key: string): Promise<string | null> {
  await ensureInitialized();
  const sql = getSql();
  const nowSec = Math.floor(Date.now() / 1000);
  const rows = await sql`
    SELECT v FROM app_kv
    WHERE k = ${key} AND (expires_at IS NULL OR expires_at > ${nowSec})
    LIMIT 1
  `;
  return rows.length > 0 ? String(rows[0].v) : null;
}

export async function neonMGet(keys: string[]): Promise<Record<string, string | null>> {
  const out: Record<string, string | null> = {};
  if (keys.length === 0) return out;
  await ensureInitialized();
  const sql = getSql();
  const nowSec = Math.floor(Date.now() / 1000);
  const rows = await sql`
    SELECT k, v FROM app_kv
    WHERE k = ANY(${keys}::text[]) AND (expires_at IS NULL OR expires_at > ${nowSec})
  `;
  const map = new Map<string, string>();
  for (const row of rows) {
    map.set(String(row.k), String(row.v));
  }
  for (const k of keys) {
    out[k] = map.has(k) ? map.get(k)! : null;
  }
  return out;
}

export async function neonSet(key: string, value: string, ttlSec?: number): Promise<boolean> {
  await ensureInitialized();
  const sql = getSql();
  const exp = ttlSec ? Math.floor(Date.now() / 1000) + ttlSec : null;
  await sql`
    INSERT INTO app_kv (k, v, expires_at)
    VALUES (${key}, ${value}, ${exp})
    ON CONFLICT (k) DO UPDATE
    SET v = EXCLUDED.v, expires_at = EXCLUDED.expires_at
  `;
  return true;
}

export async function neonSetNx(key: string, value: string, ttlSec: number): Promise<boolean> {
  await ensureInitialized();
  const sql = getSql();
  const nowSec = Math.floor(Date.now() / 1000);
  const exp = nowSec + ttlSec;
  // Clean expired key first so NX succeeds after TTL elapses
  await sql`DELETE FROM app_kv WHERE k = ${key} AND expires_at IS NOT NULL AND expires_at <= ${nowSec}`;
  const inserted = await sql`
    INSERT INTO app_kv (k, v, expires_at)
    VALUES (${key}, ${value}, ${exp})
    ON CONFLICT (k) DO NOTHING
    RETURNING k
  `;
  return inserted.length > 0;
}

export async function neonIncr(key: string, ttlSec?: number): Promise<number> {
  await ensureInitialized();
  const sql = getSql();
  const nowSec = Math.floor(Date.now() / 1000);
  const exp = ttlSec ? nowSec + ttlSec : null;
  if (ttlSec) {
    await sql`DELETE FROM app_kv WHERE k = ${key} AND expires_at IS NOT NULL AND expires_at <= ${nowSec}`;
  }
  const rows = await sql`
    INSERT INTO app_kv (k, v, expires_at)
    VALUES (${key}, '1', ${exp})
    ON CONFLICT (k) DO UPDATE
    SET v = ((COALESCE(NULLIF(app_kv.v, ''), '0'))::bigint + 1)::text,
        expires_at = COALESCE(app_kv.expires_at, EXCLUDED.expires_at)
    RETURNING v
  `;
  return Number(rows[0]?.v) || 1;
}

export async function neonDel(key: string): Promise<void> {
  await ensureInitialized();
  const sql = getSql();
  await sql`DELETE FROM app_kv WHERE k = ${key}`;
}

export async function neonTouchOnline(sid: string, nowSec: number, ttlSec = 180): Promise<number> {
  await ensureInitialized();
  const sql = getSql();
  const cutoff = nowSec - ttlSec;
  await sql`
    INSERT INTO app_online (sid, last_seen)
    VALUES (${sid}, ${nowSec})
    ON CONFLICT (sid) DO UPDATE SET last_seen = EXCLUDED.last_seen
  `;
  await sql`DELETE FROM app_online WHERE last_seen < ${cutoff}`;
  const rows = await sql`SELECT COUNT(*)::int AS cnt FROM app_online WHERE last_seen >= ${cutoff}`;
  return Math.max(1, Number(rows[0]?.cnt) || 1);
}

export async function neonCountOnline(nowSec: number, ttlSec = 180): Promise<number> {
  await ensureInitialized();
  const sql = getSql();
  const cutoff = nowSec - ttlSec;
  const rows = await sql`SELECT COUNT(*)::int AS cnt FROM app_online WHERE last_seen >= ${cutoff}`;
  return Math.max(1, Number(rows[0]?.cnt) || 1);
}
