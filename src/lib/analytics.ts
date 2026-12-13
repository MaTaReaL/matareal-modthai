import fs from "fs/promises";
import path from "path";
import { MODS } from "@/data/mods";
import type {
  AnalyticsDailyPoint,
  AnalyticsDashboardData,
  AnalyticsKeyCount,
  AnalyticsModSummary,
  AnalyticsSessionLog,
} from "@/data/types";
import { getAllDownloadCounts, getSiteStats } from "@/lib/store";

/* ==================== REDIS PIPELINE HELPER ==================== */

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

async function upstashPipeline(commands: (string | number)[][]): Promise<unknown[] | null> {
  const cfg = getRedisConfig();
  if (!cfg || commands.length === 0) return null;

  const delays = [250, 600, 1200];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const res = await fetch(`${cfg.url}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(commands),
        cache: "no-store",
      });
      if ((res.status === 429 || res.status >= 500) && attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
        continue;
      }
      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        console.error("[Upstash Pipeline] HTTP", res.status, errBody.slice(0, 200));
        return null;
      }
      const data = (await res.json()) as { result?: unknown; error?: string }[];
      if (Array.isArray(data)) {
        const firstErr = data.find((d) => d?.error)?.error;
        if (firstErr) {
          console.error("[Upstash Pipeline] cmd error:", firstErr.slice(0, 200));
        }
        return data.map((d) => d?.result ?? null);
      }
      return null;
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        console.error("[Upstash Pipeline] exception:", err instanceof Error ? err.message : String(err));
      }
    }
  }
  return null;
}

/* ==================== BANGKOK TIME & PARSERS ==================== */

const THAI_MONTHS = [
  "ม.ค.",
  "ก.พ.",
  "มี.ค.",
  "เม.ย.",
  "พ.ค.",
  "มิ.ย.",
  "ก.ค.",
  "ส.ค.",
  "ก.ย.",
  "ต.ค.",
  "พ.ย.",
  "ธ.ค.",
];

const THAI_WEEKDAYS = ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."];

export function getBangkokParts(date = new Date()): {
  dateKey: string;
  label: string;
  hour: number;
  weekday: number;
  timeLabel: string;
} {
  // Shift UTC by +7 hours for Asia/Bangkok (Thailand has no DST)
  const bkk = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const y = bkk.getUTCFullYear();
  const m = bkk.getUTCMonth(); // 0..11
  const d = bkk.getUTCDate();
  const hh = bkk.getUTCHours();
  const mm = bkk.getUTCMinutes();
  const weekday = bkk.getUTCDay();

  const mmStr = String(m + 1).padStart(2, "0");
  const ddStr = String(d).padStart(2, "0");
  const hhStr = String(hh).padStart(2, "0");
  const minStr = String(mm).padStart(2, "0");

  return {
    dateKey: `${y}-${mmStr}-${ddStr}`,
    label: `${d} ${THAI_MONTHS[m]}`,
    hour: hh,
    weekday,
    timeLabel: `${d} ${THAI_MONTHS[m]} ${hhStr}:${minStr}`,
  };
}

function getLastNDatesBangkok(days: number): { dateKey: string; label: string }[] {
  const result: { dateKey: string; label: string }[] = [];
  const now = Date.now();
  for (let i = days - 1; i >= 0; i--) {
    const parts = getBangkokParts(new Date(now - i * 86_400_000));
    result.push({ dateKey: parts.dateKey, label: parts.label });
  }
  return result;
}

export function parseUserAgent(ua: string): {
  device: "Desktop" | "Mobile" | "Tablet";
  os: string;
  browser: string;
} {
  const s = ua || "";
  const isTablet = /iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i.test(s);
  const isMobile = !isTablet && /Mobile|iPhone|iPod|Android|BlackBerry|IEMobile|Opera Mini/i.test(s);
  const device: "Desktop" | "Mobile" | "Tablet" = isTablet
    ? "Tablet"
    : isMobile
      ? "Mobile"
      : "Desktop";

  let os = "Other";
  if (/Windows NT/i.test(s)) os = "Windows";
  else if (/Android/i.test(s)) os = "Android";
  else if (/iPhone|iPad|iPod/i.test(s)) os = "iOS";
  else if (/Mac OS X|Macintosh/i.test(s)) os = "macOS";
  else if (/Linux/i.test(s)) os = "Linux";

  let browser = "Other";
  if (/Edg\//i.test(s)) browser = "Edge";
  else if (/OPR\/|Opera/i.test(s)) browser = "Opera";
  else if (/Chrome\//i.test(s) && !/Edg\//i.test(s)) browser = "Chrome";
  else if (/Firefox\//i.test(s)) browser = "Firefox";
  else if (/Safari\//i.test(s) && !/Chrome\//i.test(s)) browser = "Safari";

  return { device, os, browser };
}

export function normalizeReferrer(rawRef?: string | null): string {
  if (!rawRef || typeof rawRef !== "string") return "เข้าตรง (Direct)";
  const trimmed = rawRef.trim();
  if (!trimmed) return "เข้าตรง (Direct)";
  try {
    const u = new URL(trimmed);
    const host = u.hostname.replace(/^www\./i, "").toLowerCase();
    if (!host || host.includes("matareal-modthai") || host === "localhost" || host === "127.0.0.1") {
      return "เข้าตรง (Direct)";
    }
    if (host.includes("google.")) return "Google Search";
    if (host.includes("nexusmods.com")) return "Nexus Mods";
    if (host.includes("youtube.com") || host === "youtu.be") return "YouTube";
    if (host.includes("facebook.com") || host === "fb.com" || host === "l.facebook.com" || host === "m.facebook.com") {
      return "Facebook";
    }
    if (host.includes("discord.com") || host.includes("discord.gg")) return "Discord";
    if (host.includes("tiktok.com")) return "TikTok";
    if (host.includes("reddit.com")) return "Reddit";
    if (host.includes("t.co") || host.includes("x.com") || host.includes("twitter.com")) return "X (Twitter)";
    if (host.includes("bing.com")) return "Bing Search";
    if (host.includes("github.com")) return "GitHub";
    return host.slice(0, 40);
  } catch {
    return "เข้าตรง (Direct)";
  }
}

export function normalizePath(rawPath?: string | null): string {
  if (!rawPath || typeof rawPath !== "string") return "/";
  const clean = rawPath.split("?")[0].split("#")[0].trim();
  if (!clean.startsWith("/")) return "/";
  return clean.slice(0, 120) || "/";
}

function getDurationBucket(sec: number): string {
  if (sec < 30) return "< 30 วินาที";
  if (sec < 120) return "30 วิ – 2 นาที";
  if (sec < 300) return "2 – 5 นาที";
  if (sec < 900) return "5 – 15 นาที";
  return "15 นาทีขึ้นไป";
}

const DURATION_BUCKET_ORDER = [
  "< 30 วินาที",
  "30 วิ – 2 นาที",
  "2 – 5 นาที",
  "5 – 15 นาที",
  "15 นาทีขึ้นไป",
];

function extractModSlug(pathname: string): string | null {
  const m = pathname.match(/^\/mods\/([a-zA-Z0-9_-]+)/);
  return m ? m[1] : null;
}

/* ==================== LOCAL JSON FALLBACK ==================== */

interface LocalAnalyticsStore {
  days: Record<
    string,
    {
      visits: number;
      uniqueTags: string[];
      pageviews: number;
      downloads: number;
      durationSec: number;
      durationSessions: number;
      newVisitors: number;
      returningVisitors: number;
      bounceSessions: number;
      mirrorPrimary: number;
      mirrorBackup: number;
    }
  >;
  hours: Record<string, number>;
  weekdays: Record<string, number>;
  modViews: Record<string, number>;
  modDurSec: Record<string, number>;
  modDurN: Record<string, number>;
  devices: Record<string, number>;
  oses: Record<string, number>;
  browsers: Record<string, number>;
  referrers: Record<string, number>;
  countries: Record<string, number>;
  pages: Record<string, number>;
  durationBuckets: Record<string, number>;
  adminTags: string[];
  sessions: AnalyticsSessionLog[];
}

const LOCAL_ANALYTICS_PATH = path.join(process.cwd(), ".local-analytics.json");

function emptyLocalAnalytics(): LocalAnalyticsStore {
  return {
    days: {},
    hours: {},
    weekdays: {},
    modViews: {},
    modDurSec: {},
    modDurN: {},
    devices: {},
    oses: {},
    browsers: {},
    referrers: {},
    countries: {},
    pages: {},
    durationBuckets: {},
    adminTags: [],
    sessions: [],
  };
}

async function readLocalAnalytics(): Promise<LocalAnalyticsStore> {
  try {
    const raw = await fs.readFile(LOCAL_ANALYTICS_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalAnalyticsStore>;
    return {
      ...emptyLocalAnalytics(),
      ...parsed,
    };
  } catch {
    return emptyLocalAnalytics();
  }
}

async function writeLocalAnalytics(data: LocalAnalyticsStore): Promise<void> {
  try {
    await fs.writeFile(LOCAL_ANALYTICS_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Read-only serverless FS fallback
  }
}

/* ==================== EVENT RECORDING ==================== */

export interface CollectEventInput {
  eventType: "pageview" | "heartbeat" | "leave";
  sessionId: string;
  visitorTag: string;
  isReturning: boolean;
  isOwnDevice?: boolean;
  pathname: string;
  referrer: string;
  deltaSec: number;
  userAgent: string;
  browserHint?: string;
  country: string;
}

export async function recordAnalyticsEvent(input: CollectEventInput): Promise<void> {
  const safePath = normalizePath(input.pathname);
  // Do not pollute visitor stats with admin dashboard visits
  if (safePath.startsWith("/admin")) return;

  const safeSessionId = input.sessionId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  if (!safeSessionId) return;

  const deltaSec = Math.min(300, Math.max(0, Math.round(input.deltaSec || 0)));
  const bkk = getBangkokParts();
  const parsedUa = parseUserAgent(input.userAgent);
  const device = parsedUa.device;
  const os = parsedUa.os;
  const browser =
    input.browserHint && ["Brave", "Vivaldi", "Arc", "Opera", "Edge", "Chrome", "Firefox", "Safari"].includes(input.browserHint)
      ? input.browserHint
      : parsedUa.browser;
  const ref = normalizeReferrer(input.referrer);
  const country = (input.country || "TH").toUpperCase().slice(0, 8);
  const modSlug = extractModSlug(safePath);
  const nowIso = new Date().toISOString();

  if (hasUpstash()) {
    const sessKey = `ana:sess:${safeSessionId}`;
    const pipe = await upstashPipeline([["GET", sessKey]]);
    const existingRaw = pipe?.[0];
    let session: AnalyticsSessionLog | null = null;
    if (typeof existingRaw === "string") {
      try {
        session = JSON.parse(existingRaw) as AnalyticsSessionLog;
      } catch {
        session = null;
      }
    }

    const isNewSession = !session;
    const prevBucket = session ? getDurationBucket(session.durationSec) : null;
    const prevWasBounce = session ? session.pageviews <= 1 && session.durationSec < 15 : false;

    if (!session) {
      session = {
        sessionId: safeSessionId,
        visitorTag: input.visitorTag,
        isReturning: input.isReturning,
        startedAtIso: nowIso,
        lastSeenIso: nowIso,
        startedAtLabel: bkk.timeLabel,
        durationSec: deltaSec,
        pageviews: input.eventType === "pageview" ? 1 : 0,
        entryPath: safePath,
        lastPath: safePath,
        modSlugsVisited: modSlug ? [modSlug] : [],
        downloadedSlugs: [],
        device,
        os,
        browser,
        referrer: ref,
        country,
      };
    } else {
      session.lastSeenIso = nowIso;
      session.durationSec = Math.min(14_400, session.durationSec + deltaSec);
      session.lastPath = safePath;
      if (input.eventType === "pageview") {
        session.pageviews += 1;
      }
      if (modSlug && !session.modSlugsVisited.includes(modSlug)) {
        session.modSlugsVisited = [...session.modSlugsVisited, modSlug].slice(0, 12);
      }
    }

    const nextBucket = getDurationBucket(session.durationSec);
    const nextIsBounce = session.pageviews <= 1 && session.durationSec < 15;
    const dayKey = `ana:day:${bkk.dateKey}`;
    const uvKey = `ana:day_uv:${bkk.dateKey}`;

    const cmds: (string | number)[][] = [
      ["SET", sessKey, JSON.stringify(session), "EX", 3600],
      ["SADD", uvKey, input.visitorTag],
      ["EXPIRE", uvKey, 86400 * 90],
      ["EXPIRE", dayKey, 86400 * 90],
    ];

    if (input.isOwnDevice) {
      cmds.push(["SADD", "ana:admin_tags", input.visitorTag]);
    }

    if (isNewSession) {
      cmds.push(
        ["HINCRBY", dayKey, "visits", 1],
        ["HINCRBY", dayKey, "durationSessions", 1],
        ["HINCRBY", dayKey, input.isReturning ? "returningVisitors" : "newVisitors", 1],
        ["HINCRBY", "ana:hours", String(bkk.hour), 1],
        ["HINCRBY", "ana:weekdays", String(bkk.weekday), 1],
        ["HINCRBY", "ana:devices", device, 1],
        ["HINCRBY", "ana:os", os, 1],
        ["HINCRBY", "ana:browsers", browser, 1],
        ["HINCRBY", "ana:referrers", ref, 1],
        ["HINCRBY", "ana:countries", country, 1],
        ["HINCRBY", "ana:dur_buckets", nextBucket, 1],
        ["LPUSH", "ana:recent_ids", safeSessionId],
        ["LTRIM", "ana:recent_ids", 0, 79]
      );
      if (nextIsBounce) {
        cmds.push(["HINCRBY", dayKey, "bounceSessions", 1]);
      }
    } else {
      if (prevBucket && prevBucket !== nextBucket) {
        cmds.push(
          ["HINCRBY", "ana:dur_buckets", prevBucket, -1],
          ["HINCRBY", "ana:dur_buckets", nextBucket, 1]
        );
      }
      if (prevWasBounce && !nextIsBounce) {
        cmds.push(["HINCRBY", dayKey, "bounceSessions", -1]);
      }
    }

    if (input.eventType === "pageview") {
      cmds.push(
        ["HINCRBY", dayKey, "pageviews", 1],
        ["HINCRBY", "ana:pages", safePath, 1]
      );
      if (modSlug) {
        cmds.push(["HINCRBY", "ana:mods:views", modSlug, 1]);
      }
    }

    if (deltaSec > 0) {
      cmds.push(["HINCRBY", dayKey, "durationSec", deltaSec]);
      if (modSlug) {
        cmds.push(
          ["HINCRBY", "ana:mods:dur", modSlug, deltaSec],
          ["HINCRBY", "ana:mods:dur_n", modSlug, 1]
        );
      }
    }

    // Also keep a persistent copy of the session summary in a hash so recent logs survive >1h
    cmds.push(["HSET", "ana:sess_archive", safeSessionId, JSON.stringify(session)]);

    await upstashPipeline(cmds);
    return;
  }

  // Local JSON fallback
  const db = await readLocalAnalytics();
  if (!db.days[bkk.dateKey]) {
    db.days[bkk.dateKey] = {
      visits: 0,
      uniqueTags: [],
      pageviews: 0,
      downloads: 0,
      durationSec: 0,
      durationSessions: 0,
      newVisitors: 0,
      returningVisitors: 0,
      bounceSessions: 0,
      mirrorPrimary: 0,
      mirrorBackup: 0,
    };
  }
  const day = db.days[bkk.dateKey];
  if (!day.uniqueTags.includes(input.visitorTag)) {
    day.uniqueTags.push(input.visitorTag);
  }

  const existingIdx = db.sessions.findIndex((s) => s.sessionId === safeSessionId);
  if (existingIdx === -1) {
    const newSess: AnalyticsSessionLog = {
      sessionId: safeSessionId,
      visitorTag: input.visitorTag,
      isReturning: input.isReturning,
      startedAtIso: nowIso,
      lastSeenIso: nowIso,
      startedAtLabel: bkk.timeLabel,
      durationSec: deltaSec,
      pageviews: input.eventType === "pageview" ? 1 : 0,
      entryPath: safePath,
      lastPath: safePath,
      modSlugsVisited: modSlug ? [modSlug] : [],
      downloadedSlugs: [],
      device,
      os,
      browser,
      referrer: ref,
      country,
    };
    db.sessions.unshift(newSess);
    db.sessions = db.sessions.slice(0, 80);

    day.visits += 1;
    day.durationSessions += 1;
    if (input.isReturning) day.returningVisitors += 1;
    else day.newVisitors += 1;
    if (newSess.pageviews <= 1 && newSess.durationSec < 15) day.bounceSessions += 1;

    db.hours[String(bkk.hour)] = (db.hours[String(bkk.hour)] || 0) + 1;
    db.weekdays[String(bkk.weekday)] = (db.weekdays[String(bkk.weekday)] || 0) + 1;
    db.devices[device] = (db.devices[device] || 0) + 1;
    db.oses[os] = (db.oses[os] || 0) + 1;
    db.browsers[browser] = (db.browsers[browser] || 0) + 1;
    db.referrers[ref] = (db.referrers[ref] || 0) + 1;
    db.countries[country] = (db.countries[country] || 0) + 1;
    const b = getDurationBucket(newSess.durationSec);
    db.durationBuckets[b] = (db.durationBuckets[b] || 0) + 1;
  } else {
    const sess = db.sessions[existingIdx];
    const prevBucket = getDurationBucket(sess.durationSec);
    const prevBounce = sess.pageviews <= 1 && sess.durationSec < 15;

    sess.lastSeenIso = nowIso;
    sess.durationSec = Math.min(14_400, sess.durationSec + deltaSec);
    sess.lastPath = safePath;
    if (input.eventType === "pageview") sess.pageviews += 1;
    if (modSlug && !sess.modSlugsVisited.includes(modSlug)) {
      sess.modSlugsVisited.push(modSlug);
    }

    const nextBucket = getDurationBucket(sess.durationSec);
    const nextBounce = sess.pageviews <= 1 && sess.durationSec < 15;
    if (prevBucket !== nextBucket) {
      db.durationBuckets[prevBucket] = Math.max(0, (db.durationBuckets[prevBucket] || 1) - 1);
      db.durationBuckets[nextBucket] = (db.durationBuckets[nextBucket] || 0) + 1;
    }
    if (prevBounce && !nextBounce) {
      day.bounceSessions = Math.max(0, day.bounceSessions - 1);
    }
  }

  if (input.eventType === "pageview") {
    day.pageviews += 1;
    db.pages[safePath] = (db.pages[safePath] || 0) + 1;
    if (modSlug) db.modViews[modSlug] = (db.modViews[modSlug] || 0) + 1;
  }

  if (deltaSec > 0) {
    day.durationSec += deltaSec;
    if (modSlug) {
      db.modDurSec[modSlug] = (db.modDurSec[modSlug] || 0) + deltaSec;
      db.modDurN[modSlug] = (db.modDurN[modSlug] || 0) + 1;
    }
  }

  await writeLocalAnalytics(db);
}

export async function recordAnalyticsDownload(
  slug: string,
  mirror: "primary" | "backup",
  sessionId?: string
): Promise<void> {
  const bkk = getBangkokParts();
  const safeSid = sessionId ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) : "";

  if (hasUpstash()) {
    const dayKey = `ana:day:${bkk.dateKey}`;
    const cmds: (string | number)[][] = [
      ["HINCRBY", dayKey, "downloads", 1],
      ["HINCRBY", dayKey, mirror === "backup" ? "mirrorBackup" : "mirrorPrimary", 1],
      ["EXPIRE", dayKey, 86400 * 90],
    ];

    if (safeSid) {
      const pipe = await upstashPipeline([["HGET", "ana:sess_archive", safeSid]]);
      const raw = pipe?.[0];
      if (typeof raw === "string") {
        try {
          const sess = JSON.parse(raw) as AnalyticsSessionLog;
          if (!sess.downloadedSlugs.includes(slug)) {
            sess.downloadedSlugs.push(slug);
            cmds.push(["HSET", "ana:sess_archive", safeSid, JSON.stringify(sess)]);
            cmds.push(["SET", `ana:sess:${safeSid}`, JSON.stringify(sess), "EX", 3600]);
          }
        } catch {
          // ignore
        }
      }
    }

    await upstashPipeline(cmds);
    return;
  }

  const db = await readLocalAnalytics();
  if (!db.days[bkk.dateKey]) {
    db.days[bkk.dateKey] = {
      visits: 0,
      uniqueTags: [],
      pageviews: 0,
      downloads: 0,
      durationSec: 0,
      durationSessions: 0,
      newVisitors: 0,
      returningVisitors: 0,
      bounceSessions: 0,
      mirrorPrimary: 0,
      mirrorBackup: 0,
    };
  }
  db.days[bkk.dateKey].downloads += 1;
  if (mirror === "backup") db.days[bkk.dateKey].mirrorBackup += 1;
  else db.days[bkk.dateKey].mirrorPrimary += 1;

  if (safeSid) {
    const sess = db.sessions.find((s) => s.sessionId === safeSid);
    if (sess && !sess.downloadedSlugs.includes(slug)) {
      sess.downloadedSlugs.push(slug);
    }
  }
  await writeLocalAnalytics(db);
}

/* ==================== DASHBOARD AGGREGATION ==================== */

function parseRedisHash(raw: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (Array.isArray(raw)) {
    for (let i = 0; i < raw.length; i += 2) {
      const k = String(raw[i]);
      const v = Number(raw[i + 1]) || 0;
      if (v > 0) out[k] = v;
    }
  } else if (raw && typeof raw === "object") {
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      const n = Number(v) || 0;
      if (n > 0) out[k] = n;
    }
  }
  return out;
}

function toRankedList(map: Record<string, number>, limit = 10): AnalyticsKeyCount[] {
  const entries = Object.entries(map).filter(([, c]) => c > 0);
  const total = entries.reduce((sum, [, c]) => sum + c, 0) || 1;
  return entries
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key, count]) => ({
      key,
      count,
      percent: Math.round((count / total) * 1000) / 10,
    }));
}

export async function getAnalyticsDashboardData(): Promise<AnalyticsDashboardData> {
  const slugs = MODS.map((m) => m.slug);
  const [siteStats, dlCounts] = await Promise.all([
    getSiteStats(slugs),
    getAllDownloadCounts(slugs),
  ]);

  const dates30 = getLastNDatesBangkok(30);

  let daily: AnalyticsDailyPoint[] = [];
  let hoursMap: Record<string, number> = {};
  let weekdaysMap: Record<string, number> = {};
  let modViewsMap: Record<string, number> = {};
  let modDurSecMap: Record<string, number> = {};
  let modDurNMap: Record<string, number> = {};
  let devicesMap: Record<string, number> = {};
  let osesMap: Record<string, number> = {};
  let browsersMap: Record<string, number> = {};
  let referrersMap: Record<string, number> = {};
  let countriesMap: Record<string, number> = {};
  let pagesMap: Record<string, number> = {};
  let durBucketsMap: Record<string, number> = {};
  let recentSessions: AnalyticsSessionLog[] = [];
  let adminTags: string[] = [];

  let totalDurSec = 0;
  let totalDurSess = 0;
  let totalNew = 0;
  let totalRet = 0;
  let totalBounce = 0;
  let mirrorPrimary = 0;
  let mirrorBackup = 0;

  if (hasUpstash()) {
    const cmds: (string | number)[][] = [];
    for (const d of dates30) {
      cmds.push(["HGETALL", `ana:day:${d.dateKey}`]);
      cmds.push(["SCARD", `ana:day_uv:${d.dateKey}`]);
    }
    const baseIdx = cmds.length;
    cmds.push(
      ["HGETALL", "ana:hours"],
      ["HGETALL", "ana:weekdays"],
      ["HGETALL", "ana:mods:views"],
      ["HGETALL", "ana:mods:dur"],
      ["HGETALL", "ana:mods:dur_n"],
      ["HGETALL", "ana:devices"],
      ["HGETALL", "ana:os"],
      ["HGETALL", "ana:browsers"],
      ["HGETALL", "ana:referrers"],
      ["HGETALL", "ana:countries"],
      ["HGETALL", "ana:pages"],
      ["HGETALL", "ana:dur_buckets"],
      ["LRANGE", "ana:recent_ids", 0, 59],
      ["SMEMBERS", "ana:admin_tags"]
    );

    const res = (await upstashPipeline(cmds)) || [];

    daily = dates30.map((d, i) => {
      const h = parseRedisHash(res[i * 2]);
      const uv = Number(res[i * 2 + 1]) || 0;
      const dSec = h.durationSec || 0;
      const dSess = h.durationSessions || 0;
      totalDurSec += dSec;
      totalDurSess += dSess;
      totalNew += h.newVisitors || 0;
      totalRet += h.returningVisitors || 0;
      totalBounce += h.bounceSessions || 0;
      mirrorPrimary += h.mirrorPrimary || 0;
      mirrorBackup += h.mirrorBackup || 0;

      return {
        date: d.dateKey,
        label: d.label,
        visits: h.visits || 0,
        uniqueVisitors: uv,
        pageviews: h.pageviews || 0,
        downloads: h.downloads || 0,
        avgDurationSec: dSess > 0 ? Math.round(dSec / dSess) : 0,
      };
    });

    hoursMap = parseRedisHash(res[baseIdx + 0]);
    weekdaysMap = parseRedisHash(res[baseIdx + 1]);
    modViewsMap = parseRedisHash(res[baseIdx + 2]);
    modDurSecMap = parseRedisHash(res[baseIdx + 3]);
    modDurNMap = parseRedisHash(res[baseIdx + 4]);
    devicesMap = parseRedisHash(res[baseIdx + 5]);
    osesMap = parseRedisHash(res[baseIdx + 6]);
    browsersMap = parseRedisHash(res[baseIdx + 7]);
    referrersMap = parseRedisHash(res[baseIdx + 8]);
    countriesMap = parseRedisHash(res[baseIdx + 9]);
    pagesMap = parseRedisHash(res[baseIdx + 10]);
    durBucketsMap = parseRedisHash(res[baseIdx + 11]);

    if (Array.isArray(res[baseIdx + 13])) {
      adminTags = (res[baseIdx + 13] as string[]).filter(Boolean);
    }

    const recentIds = Array.isArray(res[baseIdx + 12])
      ? (res[baseIdx + 12] as string[]).filter(Boolean)
      : [];
    if (recentIds.length > 0) {
      const pipe = await upstashPipeline([["HMGET", "ana:sess_archive", ...recentIds]]);
      const sessVals = pipe?.[0];
      if (Array.isArray(sessVals)) {
        recentSessions = sessVals
          .map((raw) => {
            if (typeof raw !== "string") return null;
            try {
              return JSON.parse(raw) as AnalyticsSessionLog;
            } catch {
              return null;
            }
          })
          .filter((s): s is AnalyticsSessionLog => s !== null);
      }
    }
  } else {
    const db = await readLocalAnalytics();
    daily = dates30.map((d) => {
      const h = db.days[d.dateKey];
      const dSec = h?.durationSec || 0;
      const dSess = h?.durationSessions || 0;
      totalDurSec += dSec;
      totalDurSess += dSess;
      totalNew += h?.newVisitors || 0;
      totalRet += h?.returningVisitors || 0;
      totalBounce += h?.bounceSessions || 0;
      mirrorPrimary += h?.mirrorPrimary || 0;
      mirrorBackup += h?.mirrorBackup || 0;

      return {
        date: d.dateKey,
        label: d.label,
        visits: h?.visits || 0,
        uniqueVisitors: h?.uniqueTags?.length || 0,
        pageviews: h?.pageviews || 0,
        downloads: h?.downloads || 0,
        avgDurationSec: dSess > 0 ? Math.round(dSec / dSess) : 0,
      };
    });

    hoursMap = db.hours;
    weekdaysMap = db.weekdays;
    modViewsMap = db.modViews;
    modDurSecMap = db.modDurSec;
    modDurNMap = db.modDurN;
    devicesMap = db.devices;
    osesMap = db.oses;
    browsersMap = db.browsers;
    referrersMap = db.referrers;
    countriesMap = db.countries;
    pagesMap = db.pages;
    durBucketsMap = db.durationBuckets;
    recentSessions = db.sessions.slice(0, 60);
    adminTags = Array.isArray(db.adminTags) ? db.adminTags : [];
  }

  const adminTagSet = new Set(adminTags);
  recentSessions = recentSessions.map((s) => ({
    ...s,
    isOwnDevice: Boolean(s.isOwnDevice || adminTagSet.has(s.visitorTag)),
  }));

  const hourly = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    label: `${String(hour).padStart(2, "0")}:00`,
    count: hoursMap[String(hour)] || 0,
  }));

  let peakHour = 20;
  let peakHourCount = 0;
  for (const h of hourly) {
    if (h.count > peakHourCount) {
      peakHour = h.hour;
      peakHourCount = h.count;
    }
  }

  const weekdays = Array.from({ length: 7 }, (_, day) => ({
    day,
    label: THAI_WEEKDAYS[day],
    count: weekdaysMap[String(day)] || 0,
  }));

  const topMods: AnalyticsModSummary[] = MODS.map((m) => {
    const views = modViewsMap[m.slug] || 0;
    const downloads = dlCounts[m.slug] || 0;
    const durN = modDurNMap[m.slug] || 0;
    const durSec = modDurSecMap[m.slug] || 0;
    const conversionRate =
      views > 0 ? Math.min(100, Math.round((downloads / views) * 1000) / 10) : 0;
    return {
      slug: m.slug,
      gameTitle: m.gameTitle,
      thaiTitle: m.thaiTitle,
      views,
      downloads,
      conversionRate,
      avgDurationSec: durN > 0 ? Math.round(durSec / durN) : 0,
    };
  }).sort((a, b) => b.views * 2 + b.downloads * 3 - (a.views * 2 + a.downloads * 3));

  const bucketTotal =
    DURATION_BUCKET_ORDER.reduce((sum, k) => sum + (durBucketsMap[k] || 0), 0) || 1;
  const durationBuckets: AnalyticsKeyCount[] = DURATION_BUCKET_ORDER.map((key) => {
    const count = durBucketsMap[key] || 0;
    return {
      key,
      count,
      percent: Math.round((count / bucketTotal) * 1000) / 10,
    };
  });

  const today = daily[daily.length - 1] || {
    visits: 0,
    uniqueVisitors: 0,
    pageviews: 0,
    downloads: 0,
  };
  const last7 = daily.slice(-7);
  const last7DaysVisits = last7.reduce((s, d) => s + d.visits, 0);
  const last7DaysDownloads = last7.reduce((s, d) => s + d.downloads, 0);
  const last30DaysVisits = daily.reduce((s, d) => s + d.visits, 0);
  const last30DaysDownloads = daily.reduce((s, d) => s + d.downloads, 0);

  const totalVisitorType = totalNew + totalRet;
  const newVisitorPercent =
    totalVisitorType > 0 ? Math.round((totalNew / totalVisitorType) * 1000) / 10 : 0;
  const returningVisitorPercent =
    totalVisitorType > 0 ? Math.round((totalRet / totalVisitorType) * 1000) / 10 : 0;

  return {
    generatedAtIso: new Date().toISOString(),
    storageMode: hasUpstash() ? "upstash-redis" : "local-json",
    summary: {
      onlineNow: siteStats.onlineNow,
      totalVisitsAllTime: siteStats.totalVisits,
      totalDownloadsAllTime: siteStats.totalDownloads,
      todayVisits: today.visits,
      todayUnique: today.uniqueVisitors,
      todayPageviews: today.pageviews,
      todayDownloads: today.downloads,
      last7DaysVisits,
      last7DaysDownloads,
      last30DaysVisits,
      last30DaysDownloads,
      avgSessionDurationSec: totalDurSess > 0 ? Math.round(totalDurSec / totalDurSess) : 0,
      bounceRatePercent:
        totalDurSess > 0 ? Math.round((totalBounce / totalDurSess) * 1000) / 10 : 0,
      newVisitorPercent,
      returningVisitorPercent,
      peakHour,
      peakHourCount,
      mirrorPrimaryCount: mirrorPrimary,
      mirrorBackupCount: mirrorBackup,
    },
    daily,
    hourly,
    weekdays,
    topMods,
    topPages: toRankedList(pagesMap, 12),
    devices: toRankedList(devicesMap, 5),
    oses: toRankedList(osesMap, 6),
    browsers: toRankedList(browsersMap, 6),
    referrers: toRankedList(referrersMap, 10),
    countries: toRankedList(countriesMap, 10),
    durationBuckets,
    recentSessions,
    adminTags,
  };
}

export async function setAdminDeviceTag(
  visitorTag: string,
  isOwn: boolean
): Promise<{ ok: boolean; adminTags: string[] }> {
  const cleanTag = visitorTag.trim().toUpperCase().slice(0, 24);
  if (!cleanTag) return { ok: false, adminTags: [] };

  if (hasUpstash()) {
    const res = await upstashPipeline([
      [isOwn ? "SADD" : "SREM", "ana:admin_tags", cleanTag],
      ["SMEMBERS", "ana:admin_tags"],
    ]);
    if (!res || !Array.isArray(res[1])) {
      return { ok: false, adminTags: [] };
    }
    return {
      ok: true,
      adminTags: (res[1] as string[]).filter(Boolean),
    };
  }

  const db = await readLocalAnalytics();
  const set = new Set(Array.isArray(db.adminTags) ? db.adminTags : []);
  if (isOwn) set.add(cleanTag);
  else set.delete(cleanTag);
  db.adminTags = Array.from(set);
  await writeLocalAnalytics(db);
  return { ok: true, adminTags: db.adminTags };
}
