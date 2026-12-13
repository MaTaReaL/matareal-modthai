import fs from "fs/promises";
import path from "path";
import { revalidateTag, unstable_cache } from "next/cache";
import type {
  BugReportItem,
  ModRequestItem,
  ModRequestStatus,
  MusicPlaylistSettings,
  SiteThemeSettings,
} from "@/data/types";
import { DEFAULT_MUSIC_SETTINGS, sanitizeMusicSettings } from "@/lib/music";
import { DEFAULT_THEME_SETTINGS, sanitizeThemeSettings } from "@/lib/theme";

interface LocalStoreSchema {
  downloads: Record<string, number>;
  bugs: Record<string, BugReportItem[]>;
  requests: ModRequestItem[];
  visits: number;
  theme?: SiteThemeSettings;
  music?: MusicPlaylistSettings;
}

export interface SiteStats {
  onlineNow: number;
  totalVisits: number;
  totalDownloads: number;
  totalMods: number;
}

const LOCAL_STORE_PATH = path.join(process.cwd(), ".local-data.json");
const RATE_LIMIT_MAP = new Map<string, number>();
const LOGIN_FAIL_MAP = new Map<string, { count: number; resetAt: number }>();
const LOCAL_ONLINE_MAP = new Map<string, number>();

// Short-lived server cache + last-known-good fallback so Upstash 429s NEVER flicker counts to 0
let CACHED_SITE_STATS: { data: SiteStats; expiresAt: number } | null = null;
let CACHED_DL_COUNTS: { data: Record<string, number>; expiresAt: number } | null = null;
let CACHED_THEME_SETTINGS: { data: SiteThemeSettings; expiresAt: number } | null = null;
let CACHED_MUSIC_SETTINGS: { data: MusicPlaylistSettings; expiresAt: number } | null = null;

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

function hasUpstash(): boolean {
  return Boolean(getRedisConfig());
}

async function upstashCmd<T = unknown>(
  command: (string | number)[],
  opts?: { insideCache?: boolean }
): Promise<T | null> {
  const cfg = getRedisConfig();
  if (!cfg) return null;

  const delays = [250, 600, 1200];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const fetchInit: RequestInit = {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(command),
      };
      if (!opts?.insideCache) {
        fetchInit.cache = "no-store";
      }

      const res = await fetch(cfg.url, fetchInit);

      if ((res.status === 429 || res.status >= 500) && attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
        continue;
      }
      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        console.error("[Upstash] cmd failed:", command[0], "HTTP", res.status, errBody.slice(0, 200));
        return null;
      }
      const json = (await res.json()) as { result?: T; error?: string };
      if (json.error) {
        console.error("[Upstash] cmd error:", command[0], json.error.slice(0, 200));
        return null;
      }
      return json.result ?? null;
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        console.error("[Upstash] fetch exception:", command[0], err instanceof Error ? err.message : String(err));
      }
    }
  }
  return null;
}

async function readLocalStore(): Promise<LocalStoreSchema> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalStoreSchema>;
    return {
      downloads: parsed.downloads || {},
      bugs: parsed.bugs || {},
      requests: parsed.requests || [],
      visits: parsed.visits || 0,
      theme: parsed.theme ? sanitizeThemeSettings(parsed.theme) : undefined,
      music: parsed.music ? sanitizeMusicSettings(parsed.music) : undefined,
    };
  } catch {
    return { downloads: {}, bugs: {}, requests: [], visits: 0 };
  }
}

async function writeLocalStore(data: LocalStoreSchema): Promise<void> {
  try {
    await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Serverless read-only FS fallback when Redis is not configured
  }
}

/* ==================== ADMIN BRUTE-FORCE GUARD ==================== */

export async function checkAdminLoginAllowed(clientIp: string): Promise<boolean> {
  const key = `admin_fail:${clientIp}`;
  if (hasUpstash()) {
    const count = Number(await upstashCmd<string | number>(["GET", key])) || 0;
    return count < 5;
  }
  const entry = LOGIN_FAIL_MAP.get(key);
  if (!entry || entry.resetAt < Date.now()) return true;
  return entry.count < 5;
}

export async function recordAdminLoginFailure(clientIp: string): Promise<void> {
  const key = `admin_fail:${clientIp}`;
  if (hasUpstash()) {
    const c = Number(await upstashCmd<number>(["INCR", key])) || 1;
    if (c === 1) await upstashCmd(["EXPIRE", key, 900]); // 15-minute lockout window
    return;
  }
  const now = Date.now();
  const entry = LOGIN_FAIL_MAP.get(key);
  if (!entry || entry.resetAt < now) {
    LOGIN_FAIL_MAP.set(key, { count: 1, resetAt: now + 900_000 });
  } else {
    entry.count += 1;
  }
}

export async function clearAdminLoginFailures(clientIp: string): Promise<void> {
  const key = `admin_fail:${clientIp}`;
  if (hasUpstash()) {
    await upstashCmd(["DEL", key]);
    return;
  }
  LOGIN_FAIL_MAP.delete(key);
}

/* ==================== DOWNLOADS & PRESENCE ==================== */

export async function getDownloadCount(slug: string): Promise<number> {
  if (hasUpstash()) {
    const val = await upstashCmd<string | number>(["GET", `dl:${slug}`]);
    return Number(val) || 0;
  }
  const store = await readLocalStore();
  return store.downloads[slug] || 0;
}

/** Shared cross-instance cached fetch of visits + all mod download counts (1 Redis call per 60s!) */
const getCachedVisitsAndDownloads = unstable_cache(
  async (slugsKey: string): Promise<{ totalVisits: number; downloads: Record<string, number> }> => {
    const slugs = slugsKey ? slugsKey.split(",") : [];
    const dlKeys = slugs.map((s) => `dl:${s}`);
    const mgetVals = await upstashCmd<(string | number | null)[]>(
      ["MGET", "site:visits", ...dlKeys],
      { insideCache: true }
    );
    if (!Array.isArray(mgetVals) || mgetVals.length === 0) {
      throw new Error("Transient Upstash MGET failure");
    }
    const totalVisits = Number(mgetVals[0]) || 0;
    const downloads: Record<string, number> = {};
    slugs.forEach((s, idx) => {
      downloads[s] = Number(mgetVals[idx + 1]) || 0;
    });
    return { totalVisits, downloads };
  },
  ["site-visits-and-downloads"],
  { revalidate: 15, tags: ["site-stats"] }
);

export async function getHomePageStats(slugs: string[]): Promise<{
  counts: Record<string, number>;
  stats: SiteStats;
}> {
  const counts: Record<string, number> = {};
  if (hasUpstash()) {
    try {
      const cached = await getCachedVisitsAndDownloads(slugs.join(","));
      let totalDownloads = 0;
      slugs.forEach((s) => {
        const n = cached.downloads[s] || 0;
        counts[s] = n;
        totalDownloads += n;
      });
      const stats: SiteStats = {
        onlineNow: CACHED_SITE_STATS?.data.onlineNow || 1,
        totalVisits: cached.totalVisits,
        totalDownloads,
        totalMods: slugs.length,
      };
      CACHED_DL_COUNTS = { data: { ...counts }, expiresAt: Date.now() + 60_000 };
      CACHED_SITE_STATS = { data: stats, expiresAt: Date.now() + 60_000 };
      return { counts, stats };
    } catch {
      // Fallback to last-known-good in-memory cache if Upstash is throttling
      if (CACHED_DL_COUNTS && CACHED_SITE_STATS) {
        slugs.forEach((s) => {
          counts[s] = CACHED_DL_COUNTS!.data[s] || 0;
        });
        return { counts, stats: CACHED_SITE_STATS.data };
      }
      slugs.forEach((s) => {
        counts[s] = 0;
      });
      return {
        counts,
        stats: { onlineNow: 1, totalVisits: 0, totalDownloads: 0, totalMods: slugs.length },
      };
    }
  }

  const localCounts = await getAllDownloadCounts(slugs);
  const localStats = await getSiteStats(slugs);
  return { counts: localCounts, stats: localStats };
}

export async function getAllDownloadCounts(slugs: string[]): Promise<Record<string, number>> {
  const result: Record<string, number> = {};
  if (slugs.length === 0) return result;

  if (hasUpstash()) {
    try {
      const cached = await getCachedVisitsAndDownloads(slugs.join(","));
      slugs.forEach((s) => {
        result[s] = cached.downloads[s] || 0;
      });
      CACHED_DL_COUNTS = { data: { ...result }, expiresAt: Date.now() + 60_000 };
      return result;
    } catch {
      if (CACHED_DL_COUNTS) {
        slugs.forEach((s) => {
          result[s] = CACHED_DL_COUNTS!.data[s] || 0;
        });
        return result;
      }
      slugs.forEach((s) => {
        result[s] = 0;
      });
      return result;
    }
  }

  const store = await readLocalStore();
  slugs.forEach((s) => {
    result[s] = store.downloads[s] || 0;
  });
  return result;
}

export async function getSiteStats(slugs: string[]): Promise<SiteStats> {
  const now = Date.now();
  const nowSec = Math.floor(now / 1000);

  if (hasUpstash()) {
    let totalVisits = CACHED_SITE_STATS?.data.totalVisits || 0;
    let totalDownloads = CACHED_SITE_STATS?.data.totalDownloads || 0;

    try {
      const cached = await getCachedVisitsAndDownloads(slugs.join(","));
      totalVisits = cached.totalVisits;
      totalDownloads = Object.values(cached.downloads).reduce((a, b) => a + b, 0);
    } catch {
      // keep last-known-good
    }

    const onlineRaw = await upstashCmd<number>(["ZCARD", "site:online"]);
    const stats: SiteStats = {
      onlineNow: Math.max(1, Number(onlineRaw) || CACHED_SITE_STATS?.data.onlineNow || 1),
      totalVisits,
      totalDownloads,
      totalMods: slugs.length,
    };

    if (stats.totalVisits > 0 || stats.totalDownloads > 0) {
      CACHED_SITE_STATS = { data: stats, expiresAt: now + 60_000 };
    }
    return stats;
  }

  const counts = await getAllDownloadCounts(slugs);
  const totalDownloads = Object.values(counts).reduce((a, b) => a + b, 0);
  for (const [sid, ts] of LOCAL_ONLINE_MAP.entries()) {
    if (nowSec - ts > 120) LOCAL_ONLINE_MAP.delete(sid);
  }
  const store = await readLocalStore();
  return {
    onlineNow: Math.max(1, LOCAL_ONLINE_MAP.size),
    totalVisits: store.visits,
    totalDownloads,
    totalMods: slugs.length,
  };
}

export async function recordPresence(
  sessionId: string,
  clientIp: string,
  allSlugs: string[]
): Promise<SiteStats> {
  const nowSec = Math.floor(Date.now() / 1000);
  const safeSid = sessionId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) || clientIp;

  if (hasUpstash()) {
    await Promise.all([
      upstashCmd(["ZADD", "site:online", nowSec, safeSid]),
      upstashCmd(["ZREMRANGEBYSCORE", "site:online", 0, nowSec - 120]),
    ]);

    const visitLock = await upstashCmd<string | null>([
      "SET",
      `visit_rl:${clientIp}`,
      "1",
      "EX",
      1800,
      "NX",
    ]);
    if (visitLock === "OK") {
      await upstashCmd(["INCR", "site:visits"]);
      CACHED_SITE_STATS = null;
      try {
        revalidateTag("site-stats");
      } catch {
        // ignore
      }
    }

    return getSiteStats(allSlugs);
  }

  LOCAL_ONLINE_MAP.set(safeSid, nowSec);
  const lastVisit = RATE_LIMIT_MAP.get(`visit_rl:${clientIp}`) || 0;
  if (Date.now() - lastVisit > 1_800_000) {
    RATE_LIMIT_MAP.set(`visit_rl:${clientIp}`, Date.now());
    const store = await readLocalStore();
    store.visits = (store.visits || 0) + 1;
    await writeLocalStore(store);
  }
  return getSiteStats(allSlugs);
}

export async function recordDownload(
  slug: string,
  clientIp: string,
  scope = "default"
): Promise<{ count: number; counted: boolean }> {
  const safeScope = scope.replace(/[^a-zA-Z0-9:_-]/g, "").slice(0, 64) || "default";
  const debounceKey = `dl_rl:${slug}:${safeScope}:${clientIp}`;

  if (hasUpstash()) {
    const lock = await upstashCmd<string | null>(["SET", debounceKey, "1", "EX", 30, "NX"]);
    if (lock === "OK") {
      const nextCount = await upstashCmd<number>(["INCR", `dl:${slug}`]);
      CACHED_DL_COUNTS = null;
      CACHED_SITE_STATS = null;
      try {
        revalidateTag("site-stats");
      } catch {
        // ignore outside request lifecycle
      }
      return { count: Number(nextCount) || 1, counted: true };
    }
    const existing = await getDownloadCount(slug);
    return { count: existing, counted: false };
  }

  const now = Date.now();
  const lastHit = RATE_LIMIT_MAP.get(debounceKey) || 0;
  const store = await readLocalStore();
  const current = store.downloads[slug] || 0;

  if (now - lastHit < 30_000) {
    return { count: current, counted: false };
  }

  RATE_LIMIT_MAP.set(debounceKey, now);
  store.downloads[slug] = current + 1;
  await writeLocalStore(store);
  return { count: store.downloads[slug], counted: true };
}

/* ==================== BUG REPORTS ==================== */

export async function getBugReports(slug: string): Promise<BugReportItem[]> {
  if (hasUpstash()) {
    const rawList = await upstashCmd<string[]>(["LRANGE", `bugs:${slug}`, 0, 99]);
    if (!Array.isArray(rawList)) return [];
    return rawList
      .map((item) => {
        try {
          return JSON.parse(item) as BugReportItem;
        } catch {
          return null;
        }
      })
      .filter((x): x is BugReportItem => x !== null);
  }

  const store = await readLocalStore();
  return store.bugs[slug] || [];
}

async function saveBugReportsList(slug: string, list: BugReportItem[]): Promise<void> {
  if (hasUpstash()) {
    await upstashCmd(["DEL", `bugs:${slug}`]);
    if (list.length > 0) {
      await upstashCmd(["RPUSH", `bugs:${slug}`, ...list.map((b) => JSON.stringify(b))]);
    }
    return;
  }
  const store = await readLocalStore();
  store.bugs[slug] = list;
  await writeLocalStore(store);
}

export async function addBugReport(
  slug: string,
  report: BugReportItem,
  clientIp: string
): Promise<{ ok: boolean; error?: string }> {
  const rlKey = `bug_rl:${clientIp}`;

  if (hasUpstash()) {
    const lock = await upstashCmd<string | null>(["SET", rlKey, "1", "EX", 30, "NX"]);
    if (lock !== "OK") {
      return { ok: false, error: "ส่งรายงานถี่เกินไป กรุณารอ 30 วินาทีแล้วลองใหม่ครับ" };
    }
    await upstashCmd(["LPUSH", `bugs:${slug}`, JSON.stringify(report)]);
    await upstashCmd(["LTRIM", `bugs:${slug}`, 0, 99]);
    return { ok: true };
  }

  const now = Date.now();
  const lastHit = RATE_LIMIT_MAP.get(rlKey) || 0;
  if (now - lastHit < 10_000) {
    return { ok: false, error: "ส่งรายงานถี่เกินไป กรุณารอสักครู่ครับ" };
  }
  RATE_LIMIT_MAP.set(rlKey, now);

  const store = await readLocalStore();
  const list = store.bugs[slug] || [];
  list.unshift(report);
  store.bugs[slug] = list.slice(0, 100);
  await writeLocalStore(store);
  return { ok: true };
}

export async function updateBugStatus(
  slug: string,
  bugId: string,
  status: BugReportItem["status"]
): Promise<BugReportItem | null> {
  const list = await getBugReports(slug);
  const idx = list.findIndex((b) => b.id === bugId);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], status };
  await saveBugReportsList(slug, list);
  return list[idx];
}

export async function deleteBugReport(slug: string, bugId: string): Promise<boolean> {
  const list = await getBugReports(slug);
  const filtered = list.filter((b) => b.id !== bugId);
  if (filtered.length === list.length) return false;
  await saveBugReportsList(slug, filtered);
  return true;
}

/* ==================== MOD REQUEST BOARD ==================== */

export async function getModRequests(): Promise<ModRequestItem[]> {
  if (hasUpstash()) {
    const raw = await upstashCmd<string>(["GET", "site:mod_requests"]);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ModRequestItem[]) : [];
    } catch {
      return [];
    }
  }
  const store = await readLocalStore();
  return store.requests || [];
}

async function saveModRequests(list: ModRequestItem[]): Promise<void> {
  if (hasUpstash()) {
    await upstashCmd(["SET", "site:mod_requests", JSON.stringify(list.slice(0, 200))]);
    return;
  }
  const store = await readLocalStore();
  store.requests = list.slice(0, 200);
  await writeLocalStore(store);
}

export async function addModRequest(
  item: ModRequestItem,
  clientIp: string
): Promise<{ ok: boolean; error?: string; existing?: ModRequestItem }> {
  const rlKey = `req_rl:${clientIp}`;
  if (hasUpstash()) {
    const lock = await upstashCmd<string | null>(["SET", rlKey, "1", "EX", 45, "NX"]);
    if (lock !== "OK") {
      return { ok: false, error: "เสนอเกมถี่เกินไป กรุณารอ 45 วินาทีแล้วลองใหม่ครับ" };
    }
  } else {
    const last = RATE_LIMIT_MAP.get(rlKey) || 0;
    if (Date.now() - last < 8_000) {
      return { ok: false, error: "เสนอเกมถี่เกินไป กรุณารอสักครู่ครับ" };
    }
    RATE_LIMIT_MAP.set(rlKey, Date.now());
  }

  const list = await getModRequests();
  // Prevent duplicate Steam AppID or exact same game name
  const dup = list.find(
    (r) =>
      (item.steamAppId && r.steamAppId === item.steamAppId) ||
      r.gameName.trim().toLowerCase() === item.gameName.trim().toLowerCase()
  );
  if (dup) {
    return {
      ok: false,
      existing: dup,
      error: `เกม "${dup.gameName}" มีผู้เสนอไว้แล้ว สามารถกดโหวตสนับสนุนรายการเดิมได้เลยครับ`,
    };
  }

  list.unshift(item);
  await saveModRequests(list);
  return { ok: true };
}

export async function recordRequestSubmitter(
  submitterTag: string,
  netTag: string
): Promise<{ usrCount: number; netCount: number }> {
  const usrKey = `req_sub:usr:${submitterTag}`;
  const netKey = `req_sub:net:${netTag}`;

  if (hasUpstash()) {
    const [usrRaw, netRaw] = await Promise.all([
      upstashCmd<number>(["INCR", usrKey]),
      upstashCmd<number>(["INCR", netKey]),
    ]);
    const usrCount = Number(usrRaw) || 1;
    const netCount = Number(netRaw) || 1;
    if (usrCount === 1) await upstashCmd(["EXPIRE", usrKey, 86400 * 365]);
    if (netCount === 1) await upstashCmd(["EXPIRE", netKey, 86400 * 365]);
    return { usrCount, netCount };
  }

  const usrCount = (RATE_LIMIT_MAP.get(usrKey) || 0) + 1;
  const netCount = (RATE_LIMIT_MAP.get(netKey) || 0) + 1;
  RATE_LIMIT_MAP.set(usrKey, usrCount);
  RATE_LIMIT_MAP.set(netKey, netCount);
  return { usrCount, netCount };
}

export async function getVotedRequestIds(
  requestIds: string[],
  visitorId?: string,
  clientIp?: string
): Promise<string[]> {
  if (requestIds.length === 0) return [];
  const safeVid = visitorId?.trim();
  const safeIp = clientIp?.trim();

  if (hasUpstash()) {
    const keys: string[] = [];
    const keyOwners: string[] = [];
    for (const id of requestIds) {
      if (safeVid) {
        keys.push(`req_vote:vid:${id}:${safeVid}`);
        keyOwners.push(id);
      }
      if (safeIp) {
        keys.push(`req_vote:${id}:${safeIp}`);
        keyOwners.push(id);
      }
    }
    if (keys.length === 0) return [];
    const values = await upstashCmd<(string | null)[]>(["MGET", ...keys]);
    if (!Array.isArray(values)) return [];
    const voted = new Set<string>();
    values.forEach((val, idx) => {
      if (val) voted.add(keyOwners[idx]);
    });
    return Array.from(voted);
  }

  const voted: string[] = [];
  for (const id of requestIds) {
    if (
      (safeVid && RATE_LIMIT_MAP.has(`req_vote:vid:${id}:${safeVid}`)) ||
      (safeIp && RATE_LIMIT_MAP.has(`req_vote:${id}:${safeIp}`))
    ) {
      voted.push(id);
    }
  }
  return voted;
}

export async function voteModRequest(
  requestId: string,
  clientIp: string,
  visitorId?: string
): Promise<{ ok: boolean; item?: ModRequestItem; error?: string; alreadyVoted?: boolean }> {
  const ipKey = `req_vote:${requestId}:${clientIp}`;
  const vidKey = visitorId ? `req_vote:vid:${requestId}:${visitorId}` : null;

  if (hasUpstash()) {
    const checkKeys = vidKey ? [vidKey, ipKey] : [ipKey];
    const existing = await upstashCmd<(string | null)[]>(["MGET", ...checkKeys]);
    if (Array.isArray(existing) && existing.some(Boolean)) {
      return { ok: false, alreadyVoted: true, error: "คุณโหวตเกมนี้ไปแล้วครับ" };
    }
  } else {
    if ((vidKey && RATE_LIMIT_MAP.has(vidKey)) || RATE_LIMIT_MAP.has(ipKey)) {
      return { ok: false, alreadyVoted: true, error: "คุณโหวตเกมนี้ไปแล้วครับ" };
    }
  }

  const list = await getModRequests();
  const idx = list.findIndex((r) => r.id === requestId);
  if (idx === -1) return { ok: false, error: "ไม่พบรายการที่เลือก" };

  list[idx] = { ...list[idx], votes: (list[idx].votes ?? 0) + 1 };
  await saveModRequests(list);

  if (hasUpstash()) {
    const writes: Promise<unknown>[] = [
      upstashCmd(["SET", ipKey, "1", "EX", 86400 * 30]),
    ];
    if (vidKey) {
      writes.push(upstashCmd(["SET", vidKey, "1", "EX", 86400 * 365]));
    }
    await Promise.all(writes);
  } else {
    RATE_LIMIT_MAP.set(ipKey, Date.now());
    if (vidKey) RATE_LIMIT_MAP.set(vidKey, Date.now());
  }

  return { ok: true, item: list[idx] };
}

export async function updateModRequestAdmin(
  requestId: string,
  patch: {
    status: ModRequestStatus;
    adminReason?: string;
    modSlug?: string;
    externalModUrl?: string;
  }
): Promise<ModRequestItem | null> {
  const list = await getModRequests();
  const idx = list.findIndex((r) => r.id === requestId);
  if (idx === -1) return null;

  list[idx] = {
    ...list[idx],
    status: patch.status,
    adminReason:
      patch.adminReason !== undefined
        ? patch.adminReason.trim().slice(0, 300)
        : list[idx].adminReason,
    modSlug:
      patch.modSlug !== undefined
        ? patch.modSlug.trim().slice(0, 120)
        : list[idx].modSlug,
    externalModUrl:
      patch.externalModUrl !== undefined
        ? patch.externalModUrl.trim().slice(0, 400)
        : list[idx].externalModUrl,
  };
  await saveModRequests(list);
  return list[idx];
}

export async function deleteModRequestAdmin(requestId: string): Promise<boolean> {
  const list = await getModRequests();
  const filtered = list.filter((r) => r.id !== requestId);
  if (filtered.length === list.length) return false;
  await saveModRequests(filtered);
  return true;
}

/* ==================== SEASONAL THEME SETTINGS ==================== */

const getCachedThemeSettings = unstable_cache(
  async (): Promise<SiteThemeSettings> => {
    const raw = await upstashCmd<string>(["GET", "site:theme_settings"], { insideCache: true });
    if (!raw) return DEFAULT_THEME_SETTINGS;
    try {
      return sanitizeThemeSettings(JSON.parse(raw) as Partial<SiteThemeSettings>);
    } catch {
      return DEFAULT_THEME_SETTINGS;
    }
  },
  ["site-theme-settings"],
  { revalidate: 60, tags: ["site-theme"] }
);

export async function getSiteThemeSettings(): Promise<SiteThemeSettings> {
  if (hasUpstash()) {
    try {
      const data = await getCachedThemeSettings();
      CACHED_THEME_SETTINGS = { data, expiresAt: Date.now() + 60_000 };
      return data;
    } catch {
      return CACHED_THEME_SETTINGS?.data || DEFAULT_THEME_SETTINGS;
    }
  }
  const store = await readLocalStore();
  return store.theme ? sanitizeThemeSettings(store.theme) : DEFAULT_THEME_SETTINGS;
}

export async function setSiteThemeSettings(
  patch: Partial<SiteThemeSettings>
): Promise<SiteThemeSettings> {
  const current = await getSiteThemeSettings();
  const next = sanitizeThemeSettings({
    ...current,
    ...patch,
    updatedAt: new Date().toISOString(),
  });

  if (hasUpstash()) {
    await upstashCmd(["SET", "site:theme_settings", JSON.stringify(next)]);
    CACHED_THEME_SETTINGS = { data: next, expiresAt: Date.now() + 60_000 };
    try {
      revalidateTag("site-theme");
    } catch {
      // ignore
    }
    return next;
  }

  const store = await readLocalStore();
  store.theme = next;
  await writeLocalStore(store);
  return next;
}

/* ==================== BACKGROUND MUSIC PLAYLIST ==================== */

const getCachedMusicSettings = unstable_cache(
  async (): Promise<MusicPlaylistSettings> => {
    const raw = await upstashCmd<string>(["GET", "site:music_playlist"], { insideCache: true });
    if (!raw) return DEFAULT_MUSIC_SETTINGS;
    try {
      return sanitizeMusicSettings(JSON.parse(raw) as Partial<MusicPlaylistSettings>);
    } catch {
      return DEFAULT_MUSIC_SETTINGS;
    }
  },
  ["site-music-settings"],
  { revalidate: 60, tags: ["site-music"] }
);

export async function getMusicPlaylistSettingsFresh(): Promise<MusicPlaylistSettings> {
  if (hasUpstash()) {
    const raw = await upstashCmd<string>(["GET", "site:music_playlist"]);
    if (raw) {
      try {
        const clean = sanitizeMusicSettings(JSON.parse(raw) as Partial<MusicPlaylistSettings>);
        CACHED_MUSIC_SETTINGS = { data: clean, expiresAt: Date.now() + 60_000 };
        return clean;
      } catch {
        // fall through
      }
    }
    return CACHED_MUSIC_SETTINGS?.data || DEFAULT_MUSIC_SETTINGS;
  }
  const store = await readLocalStore();
  return store.music ? sanitizeMusicSettings(store.music) : DEFAULT_MUSIC_SETTINGS;
}

export async function getMusicPlaylistSettings(): Promise<MusicPlaylistSettings> {
  if (hasUpstash()) {
    try {
      const data = await getCachedMusicSettings();
      CACHED_MUSIC_SETTINGS = { data, expiresAt: Date.now() + 60_000 };
      return data;
    } catch {
      return CACHED_MUSIC_SETTINGS?.data || DEFAULT_MUSIC_SETTINGS;
    }
  }
  const store = await readLocalStore();
  return store.music ? sanitizeMusicSettings(store.music) : DEFAULT_MUSIC_SETTINGS;
}

export async function setMusicPlaylistSettings(
  patch: Partial<MusicPlaylistSettings>
): Promise<MusicPlaylistSettings> {
  const current = await getMusicPlaylistSettingsFresh();
  const next = sanitizeMusicSettings({
    ...current,
    ...patch,
    updatedAt: new Date().toISOString(),
  });

  if (hasUpstash()) {
    const res = await upstashCmd<string>(["SET", "site:music_playlist", JSON.stringify(next)]);
    if (res !== "OK") {
      throw new Error("Upstash Redis SET failed");
    }
    CACHED_MUSIC_SETTINGS = { data: next, expiresAt: Date.now() + 60_000 };
    try {
      revalidateTag("site-music");
    } catch {
      // ignore
    }
    return next;
  }

  const store = await readLocalStore();
  store.music = next;
  await writeLocalStore(store);
  return next;
}
