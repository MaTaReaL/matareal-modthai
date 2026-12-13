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

/* ==================== REDIS SINGLE-KEY HELPER ==================== */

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

const ANALYTICS_REDIS_KEY = "site:analytics_v2";
let LAST_REDIS_ERROR: string | null = null;

export function getLastAnalyticsRedisError(): string | null {
  return LAST_REDIS_ERROR;
}

async function redisSingleCmd<T = unknown>(
  command: (string | number)[]
): Promise<{ ok: boolean; result: T | null; error?: string }> {
  const cfg = getRedisConfig();
  if (!cfg) return { ok: false, result: null };

  try {
    const res = await fetch(cfg.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(command),
      cache: "no-store",
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => `HTTP ${res.status}`);
      LAST_REDIS_ERROR = errText.slice(0, 220);
      console.error("[Analytics Redis]", command[0], "HTTP", res.status, LAST_REDIS_ERROR);
      return { ok: false, result: null, error: LAST_REDIS_ERROR };
    }
    const data = (await res.json()) as { result?: T; error?: string };
    if (data.error) {
      LAST_REDIS_ERROR = data.error.slice(0, 220);
      console.error("[Analytics Redis] cmd error:", LAST_REDIS_ERROR);
      return { ok: false, result: null, error: LAST_REDIS_ERROR };
    }
    LAST_REDIS_ERROR = null;
    return { ok: true, result: data.result ?? null };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    LAST_REDIS_ERROR = msg.slice(0, 220);
    return { ok: false, result: null, error: LAST_REDIS_ERROR };
  }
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
  const bkk = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const y = bkk.getUTCFullYear();
  const m = bkk.getUTCMonth();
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
  const isMobile =
    !isTablet && /Mobile|iPhone|iPod|Android|BlackBerry|IEMobile|Opera Mini/i.test(s);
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
    if (
      !host ||
      host.includes("matareal-modthai") ||
      host === "localhost" ||
      host === "127.0.0.1"
    ) {
      return "เข้าตรง (Direct)";
    }
    if (host.includes("google.")) return "Google Search";
    if (host.includes("nexusmods.com")) return "Nexus Mods";
    if (host.includes("youtube.com") || host === "youtu.be") return "YouTube";
    if (
      host.includes("facebook.com") ||
      host === "fb.com" ||
      host === "l.facebook.com" ||
      host === "m.facebook.com"
    ) {
      return "Facebook";
    }
    if (host.includes("discord.com") || host.includes("discord.gg")) return "Discord";
    if (host.includes("tiktok.com")) return "TikTok";
    if (host.includes("reddit.com")) return "Reddit";
    if (host.includes("t.co") || host.includes("x.com") || host.includes("twitter.com"))
      return "X (Twitter)";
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

/* ==================== COMPACT SINGLE-BLOB STORE (1 CMD READ / 2 CMDS WRITE!) ==================== */

interface CompactAnalyticsStore {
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

function emptyAnalyticsStore(): CompactAnalyticsStore {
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

function pruneAnalyticsStore(db: CompactAnalyticsStore): CompactAnalyticsStore {
  // Keep only last 35 days so JSON payload stays tiny (< 35 KB)
  const validDates = new Set(getLastNDatesBangkok(35).map((d) => d.dateKey));
  const nextDays: CompactAnalyticsStore["days"] = {};
  for (const [k, v] of Object.entries(db.days)) {
    if (validDates.has(k)) {
      nextDays[k] = {
        ...v,
        uniqueTags: Array.isArray(v.uniqueTags) ? v.uniqueTags.slice(-400) : [],
      };
    }
  }
  db.days = nextDays;
  db.sessions = Array.isArray(db.sessions) ? db.sessions.slice(0, 60) : [];
  db.adminTags = Array.isArray(db.adminTags) ? db.adminTags.slice(0, 30) : [];
  return db;
}

async function readAnalyticsBlob(): Promise<{ ok: boolean; db: CompactAnalyticsStore }> {
  if (hasUpstash()) {
    const res = await redisSingleCmd<string>(["GET", ANALYTICS_REDIS_KEY]);
    if (!res.ok) return { ok: false, db: emptyAnalyticsStore() };
    if (!res.result) return { ok: true, db: emptyAnalyticsStore() };
    try {
      const parsed = JSON.parse(res.result) as Partial<CompactAnalyticsStore>;
      return { ok: true, db: { ...emptyAnalyticsStore(), ...parsed } };
    } catch {
      return { ok: true, db: emptyAnalyticsStore() };
    }
  }

  try {
    const raw = await fs.readFile(LOCAL_ANALYTICS_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<CompactAnalyticsStore>;
    return { ok: true, db: { ...emptyAnalyticsStore(), ...parsed } };
  } catch {
    return { ok: true, db: emptyAnalyticsStore() };
  }
}

async function writeAnalyticsBlob(db: CompactAnalyticsStore): Promise<boolean> {
  const pruned = pruneAnalyticsStore(db);
  if (hasUpstash()) {
    const res = await redisSingleCmd<string>([
      "SET",
      ANALYTICS_REDIS_KEY,
      JSON.stringify(pruned),
    ]);
    return res.ok;
  }

  try {
    await fs.writeFile(LOCAL_ANALYTICS_PATH, JSON.stringify(pruned, null, 2), "utf-8");
    return true;
  } catch {
    return false;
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
  if (safePath.startsWith("/admin")) return;

  const safeSessionId = input.sessionId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  if (!safeSessionId) return;

  const deltaSec = Math.min(600, Math.max(0, Math.round(input.deltaSec || 0)));
  const bkk = getBangkokParts();
  const parsedUa = parseUserAgent(input.userAgent);
  const device = parsedUa.device;
  const os = parsedUa.os;
  const browser =
    input.browserHint &&
    ["Brave", "Vivaldi", "Arc", "Opera", "Edge", "Chrome", "Firefox", "Safari"].includes(
      input.browserHint
    )
      ? input.browserHint
      : parsedUa.browser;
  const ref = normalizeReferrer(input.referrer);
  const country = (input.country || "TH").toUpperCase().slice(0, 8);
  const modSlug = extractModSlug(safePath);
  const nowIso = new Date().toISOString();

  const { ok, db } = await readAnalyticsBlob();
  if (!ok) return;

  if (input.isOwnDevice && !db.adminTags.includes(input.visitorTag)) {
    db.adminTags.push(input.visitorTag);
  }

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
      isOwnDevice: Boolean(input.isOwnDevice || db.adminTags.includes(input.visitorTag)),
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
    if (input.browserHint) sess.browser = browser;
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

  await writeAnalyticsBlob(db);
}

export async function recordAnalyticsDownload(
  slug: string,
  mirror: "primary" | "backup",
  sessionId?: string
): Promise<void> {
  const bkk = getBangkokParts();
  const safeSid = sessionId ? sessionId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) : "";

  const { ok, db } = await readAnalyticsBlob();
  if (!ok) return;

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

  await writeAnalyticsBlob(db);
}

/* ==================== DASHBOARD AGGREGATION ==================== */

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
  const [siteStats, dlCounts, blob] = await Promise.all([
    getSiteStats(slugs),
    getAllDownloadCounts(slugs),
    readAnalyticsBlob(),
  ]);

  const db = blob.db;
  const dates30 = getLastNDatesBangkok(30);

  let totalDurSec = 0;
  let totalDurSess = 0;
  let totalNew = 0;
  let totalRet = 0;
  let totalBounce = 0;
  let mirrorPrimary = 0;
  let mirrorBackup = 0;

  const daily: AnalyticsDailyPoint[] = dates30.map((d) => {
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

  const adminTags = Array.isArray(db.adminTags) ? db.adminTags : [];
  const adminTagSet = new Set(adminTags);
  const recentSessions = (db.sessions || []).slice(0, 60).map((s) => ({
    ...s,
    isOwnDevice: Boolean(s.isOwnDevice || adminTagSet.has(s.visitorTag)),
  }));

  const hourly = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    label: `${String(hour).padStart(2, "0")}:00`,
    count: db.hours[String(hour)] || 0,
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
    count: db.weekdays[String(day)] || 0,
  }));

  const topMods: AnalyticsModSummary[] = MODS.map((m) => {
    const views = db.modViews[m.slug] || 0;
    const downloads = dlCounts[m.slug] || 0;
    const durN = db.modDurN[m.slug] || 0;
    const durSec = db.modDurSec[m.slug] || 0;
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
    DURATION_BUCKET_ORDER.reduce((sum, k) => sum + (db.durationBuckets[k] || 0), 0) || 1;
  const durationBuckets: AnalyticsKeyCount[] = DURATION_BUCKET_ORDER.map((key) => {
    const count = db.durationBuckets[key] || 0;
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
    redisError: !blob.ok ? LAST_REDIS_ERROR || "ไม่สามารถเชื่อมต่อฐานข้อมูล Redis ได้" : undefined,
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
    topPages: toRankedList(db.pages, 12),
    devices: toRankedList(db.devices, 5),
    oses: toRankedList(db.oses, 6),
    browsers: toRankedList(db.browsers, 6),
    referrers: toRankedList(db.referrers, 10),
    countries: toRankedList(db.countries, 10),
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

  const { ok, db } = await readAnalyticsBlob();
  if (!ok) return { ok: false, adminTags: [] };

  const set = new Set(Array.isArray(db.adminTags) ? db.adminTags : []);
  if (isOwn) set.add(cleanTag);
  else set.delete(cleanTag);
  db.adminTags = Array.from(set);

  const saved = await writeAnalyticsBlob(db);
  return { ok: saved, adminTags: db.adminTags };
}
