import fs from "fs/promises";
import path from "path";
import type {
  AuditLogEntry,
  BoardCategory,
  BoardComment,
  BoardPost,
  BoardPostMedia,
  BugReportItem,
  DevChatAttachment,
  DevChatMessage,
  DevChatThread,
  ModRequestItem,
  ModRequestStatus,
  MusicPlaylistSettings,
  SiteThemeSettings,
  UserProfileData,
} from "@/data/types";
import { DEFAULT_MUSIC_SETTINGS, sanitizeMusicSettings, sanitizeTrack } from "@/lib/music";
import {
  hasNeonDb,
  neonCountOnline,
  neonDel,
  neonGet,
  neonIncr,
  neonMGet,
  neonSet,
  neonSetNx,
  neonTouchOnline,
} from "@/lib/neonKv";
import { DEFAULT_THEME_SETTINGS, sanitizeThemeSettings } from "@/lib/theme";
import { INITIAL_SEED_REQUESTS } from "@/lib/seedData";

interface LocalStoreSchema {
  downloads: Record<string, number>;
  likes?: Record<string, number>;
  likeVotes?: Record<string, boolean>;
  bugs: Record<string, BugReportItem[]>;
  requests: ModRequestItem[];
  visits: number;
  theme?: SiteThemeSettings;
  music?: MusicPlaylistSettings;
  userProfiles?: Record<string, UserProfileData>;
  siteRatings?: Record<string, number>;
  chatThreads?: DevChatThread[];
  boardPosts?: BoardPost[];
  auditLogs?: AuditLogEntry[];
}

export interface SiteStats {
  onlineNow: number;
  totalVisits: number;
  totalDownloads: number;
  totalLikes?: number;
  totalMods: number;
}

const LOCAL_STORE_PATH = path.join(process.cwd(), ".local-data.json");
const RATE_LIMIT_MAP = new Map<string, number>();
const LOGIN_FAIL_MAP = new Map<string, { count: number; resetAt: number }>();
const LOCAL_ONLINE_MAP = new Map<string, number>();

async function readLocalStore(): Promise<LocalStoreSchema> {
  try {
    const raw = (await fs.readFile(LOCAL_STORE_PATH, "utf-8")).replace(/^\uFEFF/, "");
    const parsed = JSON.parse(raw) as Partial<LocalStoreSchema>;
    return {
      downloads: parsed.downloads || {},
      likes: parsed.likes || {},
      likeVotes: parsed.likeVotes || {},
      bugs: parsed.bugs || {},
      requests: parsed.requests || [],
      visits: parsed.visits || 0,
      theme: parsed.theme ? sanitizeThemeSettings(parsed.theme) : undefined,
      music: parsed.music ? sanitizeMusicSettings(parsed.music) : undefined,
      userProfiles: parsed.userProfiles || {},
      siteRatings: parsed.siteRatings || {},
      chatThreads: Array.isArray(parsed.chatThreads) ? parsed.chatThreads : [],
      boardPosts: Array.isArray(parsed.boardPosts) ? parsed.boardPosts : [],
      auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : [],
    };
  } catch {
    return {
      downloads: {},
      likes: {},
      likeVotes: {},
      bugs: {},
      requests: [],
      visits: 0,
      userProfiles: {},
      siteRatings: {},
      chatThreads: [],
      boardPosts: [],
      auditLogs: [],
    };
  }
}

async function writeLocalStore(data: LocalStoreSchema): Promise<void> {
  try {
    await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Read-only FS fallback
  }
}

/* ==================== ADMIN BRUTE-FORCE GUARD ==================== */

export async function checkAdminLoginAllowed(clientIp: string): Promise<boolean> {
  const key = `admin_fail:${clientIp}`;
  if (hasNeonDb()) {
    const count = Number(await neonGet(key)) || 0;
    return count < 5;
  }
  const entry = LOGIN_FAIL_MAP.get(key);
  if (!entry || entry.resetAt < Date.now()) return true;
  return entry.count < 5;
}

export async function recordAdminLoginFailure(clientIp: string): Promise<void> {
  const key = `admin_fail:${clientIp}`;
  if (hasNeonDb()) {
    await neonIncr(key, 900);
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
  if (hasNeonDb()) {
    await neonDel(key);
    return;
  }
  LOGIN_FAIL_MAP.delete(key);
}

/* ==================== DOWNLOADS & PRESENCE ==================== */

export async function getDownloadCount(slug: string): Promise<number> {
  if (hasNeonDb()) {
    const val = await neonGet(`dl:${slug}`);
    return Number(val) || 0;
  }
  const store = await readLocalStore();
  return store.downloads[slug] || 0;
}

export async function getHomePageStats(slugs: string[]): Promise<{
  counts: Record<string, number>;
  stats: SiteStats;
}> {
  const counts: Record<string, number> = {};
  const nowSec = Math.floor(Date.now() / 1000);

  if (hasNeonDb()) {
    const keys = ["site:visits", ...slugs.map((s) => `dl:${s}`)];
    const [kvMap, onlineNow] = await Promise.all([
      neonMGet(keys),
      neonCountOnline(nowSec, 180),
    ]);
    let totalDownloads = 0;
    slugs.forEach((s) => {
      const n = Number(kvMap[`dl:${s}`]) || 0;
      counts[s] = n;
      totalDownloads += n;
    });
    return {
      counts,
      stats: {
        onlineNow,
        totalVisits: Number(kvMap["site:visits"]) || 0,
        totalDownloads,
        totalMods: slugs.length,
      },
    };
  }

  const localCounts = await getAllDownloadCounts(slugs);
  const localStats = await getSiteStats(slugs);
  return { counts: localCounts, stats: localStats };
}

export async function getAllDownloadCounts(slugs: string[]): Promise<Record<string, number>> {
  const result: Record<string, number> = {};
  if (slugs.length === 0) return result;

  if (hasNeonDb()) {
    const keys = slugs.map((s) => `dl:${s}`);
    const kvMap = await neonMGet(keys);
    slugs.forEach((s) => {
      result[s] = Number(kvMap[`dl:${s}`]) || 0;
    });
    return result;
  }

  const store = await readLocalStore();
  slugs.forEach((s) => {
    result[s] = store.downloads[s] || 0;
  });
  return result;
}

export async function getSiteStats(slugs: string[]): Promise<SiteStats> {
  const nowSec = Math.floor(Date.now() / 1000);

  if (hasNeonDb()) {
    const keys = ["site:visits", ...slugs.map((s) => `dl:${s}`)];
    const [kvMap, onlineNow] = await Promise.all([
      neonMGet(keys),
      neonCountOnline(nowSec, 180),
    ]);
    let totalDownloads = 0;
    slugs.forEach((s) => {
      totalDownloads += Number(kvMap[`dl:${s}`]) || 0;
    });
    return {
      onlineNow,
      totalVisits: Number(kvMap["site:visits"]) || 0,
      totalDownloads,
      totalMods: slugs.length,
    };
  }

  const counts = await getAllDownloadCounts(slugs);
  const totalDownloads = Object.values(counts).reduce((a, b) => a + b, 0);
  for (const [sid, ts] of LOCAL_ONLINE_MAP.entries()) {
    if (nowSec - ts > 180) LOCAL_ONLINE_MAP.delete(sid);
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

  if (hasNeonDb()) {
    const [onlineNow, isNewVisit] = await Promise.all([
      neonTouchOnline(safeSid, nowSec, 180),
      neonSetNx(`visit_rl:${clientIp}`, "1", 1800),
    ]);

    if (isNewVisit) {
      await neonIncr("site:visits");
    }

    const keys = ["site:visits", ...allSlugs.map((s) => `dl:${s}`)];
    const kvMap = await neonMGet(keys);
    let totalDownloads = 0;
    allSlugs.forEach((s) => {
      totalDownloads += Number(kvMap[`dl:${s}`]) || 0;
    });
    return {
      onlineNow,
      totalVisits: Number(kvMap["site:visits"]) || 0,
      totalDownloads,
      totalMods: allSlugs.length,
    };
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

  if (hasNeonDb()) {
    const acquired = await neonSetNx(debounceKey, "1", 30);
    if (acquired) {
      const nextCount = await neonIncr(`dl:${slug}`);
      return { count: nextCount, counted: true };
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

/* ==================== MOD LIKES (PULSE HEART) ==================== */

export async function getLikeCount(slug: string): Promise<number> {
  if (hasNeonDb()) {
    const val = await neonGet(`like:${slug}`);
    return Math.max(0, Number(val) || 0);
  }
  const store = await readLocalStore();
  return Math.max(0, store.likes?.[slug] || 0);
}

export async function getAllLikeCounts(slugs: string[]): Promise<Record<string, number>> {
  const result: Record<string, number> = {};
  if (slugs.length === 0) return result;

  if (hasNeonDb()) {
    const keys = slugs.map((s) => `like:${s}`);
    const kvMap = await neonMGet(keys);
    slugs.forEach((s) => {
      result[s] = Math.max(0, Number(kvMap[`like:${s}`]) || 0);
    });
    return result;
  }

  const store = await readLocalStore();
  slugs.forEach((s) => {
    result[s] = Math.max(0, store.likes?.[s] || 0);
  });
  return result;
}

export async function hasVisitorLikedMod(slug: string, visitorKey: string): Promise<boolean> {
  const safeKey = visitorKey.replace(/[^a-zA-Z0-9:_-]/g, "").slice(0, 64);
  if (!safeKey) return false;
  const voteKey = `like_v:${slug}:${safeKey}`;

  if (hasNeonDb()) {
    const v = await neonGet(voteKey);
    return Boolean(v);
  }
  const store = await readLocalStore();
  return Boolean(store.likeVotes?.[voteKey]);
}

export async function toggleModLike(
  slug: string,
  visitorKey: string
): Promise<{ likes: number; liked: boolean }> {
  const safeKey = visitorKey.replace(/[^a-zA-Z0-9:_-]/g, "").slice(0, 64) || "anon";
  const voteKey = `like_v:${slug}:${safeKey}`;

  if (hasNeonDb()) {
    const already = Boolean(await neonGet(voteKey));
    const current = await getLikeCount(slug);
    if (already) {
      const next = Math.max(0, current - 1);
      await Promise.all([neonDel(voteKey), neonSet(`like:${slug}`, String(next))]);
      return { likes: next, liked: false };
    } else {
      const next = current + 1;
      await Promise.all([
        neonSet(voteKey, "1", 86400 * 365),
        neonSet(`like:${slug}`, String(next)),
      ]);
      return { likes: next, liked: true };
    }
  }

  const store = await readLocalStore();
  store.likes = store.likes || {};
  store.likeVotes = store.likeVotes || {};
  const already = Boolean(store.likeVotes[voteKey]);
  const current = Math.max(0, store.likes[slug] || 0);

  if (already) {
    delete store.likeVotes[voteKey];
    store.likes[slug] = Math.max(0, current - 1);
    await writeLocalStore(store);
    return { likes: store.likes[slug], liked: false };
  } else {
    store.likeVotes[voteKey] = true;
    store.likes[slug] = current + 1;
    await writeLocalStore(store);
    return { likes: store.likes[slug], liked: true };
  }
}

/* ==================== BUG REPORTS ==================== */

export async function getBugReports(slug: string): Promise<BugReportItem[]> {
  if (hasNeonDb()) {
    const raw = await neonGet(`bugs:${slug}`);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as BugReportItem[]) : [];
    } catch {
      return [];
    }
  }

  const store = await readLocalStore();
  return store.bugs[slug] || [];
}

async function saveBugReportsList(slug: string, list: BugReportItem[]): Promise<void> {
  if (hasNeonDb()) {
    await neonSet(`bugs:${slug}`, JSON.stringify(list.slice(0, 100)));
    return;
  }
  const store = await readLocalStore();
  store.bugs[slug] = list.slice(0, 100);
  await writeLocalStore(store);
}

export async function addBugReport(
  slug: string,
  report: BugReportItem,
  clientIp: string
): Promise<{ ok: boolean; error?: string }> {
  const rlKey = `bug_rl:${clientIp}`;

  if (hasNeonDb()) {
    const acquired = await neonSetNx(rlKey, "1", 30);
    if (!acquired) {
      return { ok: false, error: "ส่งรายงานถี่เกินไป กรุณารอ 30 วินาทีแล้วลองใหม่ครับ" };
    }
    const list = await getBugReports(slug);
    list.unshift(report);
    await saveBugReportsList(slug, list);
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

export async function getBugReportById(
  slug: string,
  bugId: string
): Promise<BugReportItem | null> {
  const list = await getBugReports(slug);
  return list.find((b) => b.id === bugId) || null;
}

export async function updateBugReportMessage(
  slug: string,
  bugId: string,
  message: string
): Promise<BugReportItem | null> {
  const list = await getBugReports(slug);
  const idx = list.findIndex((b) => b.id === bugId);
  if (idx === -1) return null;
  list[idx] = {
    ...list[idx],
    message: message.trim().slice(0, 1200),
    editedAt: new Date().toISOString(),
  };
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
  if (hasNeonDb()) {
    const raw = await neonGet("site:mod_requests");
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ModRequestItem[]) : [];
    } catch {
      return [];
    }
  }
  const store = await readLocalStore();
  if (!store.requests || store.requests.length === 0) {
    return INITIAL_SEED_REQUESTS;
  }
  return store.requests;
}

async function saveModRequests(list: ModRequestItem[]): Promise<void> {
  if (hasNeonDb()) {
    await neonSet("site:mod_requests", JSON.stringify(list.slice(0, 200)));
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
  if (hasNeonDb()) {
    const acquired = await neonSetNx(rlKey, "1", 45);
    if (!acquired) {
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

  if (hasNeonDb()) {
    const [usrCount, netCount] = await Promise.all([
      neonIncr(usrKey, 86400 * 365),
      neonIncr(netKey, 86400 * 365),
    ]);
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

  if (hasNeonDb()) {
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
    const kvMap = await neonMGet(keys);
    const voted = new Set<string>();
    keys.forEach((k, idx) => {
      if (kvMap[k]) voted.add(keyOwners[idx]);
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

  if (hasNeonDb()) {
    const checkKeys = vidKey ? [vidKey, ipKey] : [ipKey];
    const existing = await neonMGet(checkKeys);
    if (checkKeys.some((k) => Boolean(existing[k]))) {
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

  if (hasNeonDb()) {
    const writes: Promise<unknown>[] = [neonSet(ipKey, "1", 86400 * 30)];
    if (vidKey) {
      writes.push(neonSet(vidKey, "1", 86400 * 365));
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

export async function getSiteThemeSettings(): Promise<SiteThemeSettings> {
  if (hasNeonDb()) {
    const raw = await neonGet("site:theme_settings");
    if (!raw) return DEFAULT_THEME_SETTINGS;
    try {
      return sanitizeThemeSettings(JSON.parse(raw) as Partial<SiteThemeSettings>);
    } catch {
      return DEFAULT_THEME_SETTINGS;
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

  if (hasNeonDb()) {
    await neonSet("site:theme_settings", JSON.stringify(next));
    return next;
  }

  const store = await readLocalStore();
  store.theme = next;
  await writeLocalStore(store);
  return next;
}

/* ==================== BACKGROUND MUSIC PLAYLIST ==================== */

export async function getMusicPlaylistSettingsFresh(): Promise<MusicPlaylistSettings> {
  if (hasNeonDb()) {
    const raw = await neonGet("site:music_playlist");
    if (!raw) return DEFAULT_MUSIC_SETTINGS;
    try {
      return sanitizeMusicSettings(JSON.parse(raw) as Partial<MusicPlaylistSettings>);
    } catch {
      return DEFAULT_MUSIC_SETTINGS;
    }
  }
  const store = await readLocalStore();
  return store.music ? sanitizeMusicSettings(store.music) : DEFAULT_MUSIC_SETTINGS;
}

export async function getMusicPlaylistSettings(): Promise<MusicPlaylistSettings> {
  return getMusicPlaylistSettingsFresh();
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

  if (hasNeonDb()) {
    await neonSet("site:music_playlist", JSON.stringify(next));
    return next;
  }

  const store = await readLocalStore();
  store.music = next;
  await writeLocalStore(store);
  return next;
}

/* ==================== OPTIONAL GOOGLE USER PROFILE & FOLLOWS ==================== */

export function createDefaultUserProfile(): UserProfileData {
  return {
    followedMods: [],
    followedCollections: [],
    downloadedMods: [],
    usedMods: [],
    browserNotifications: false,
    notifyOnModUpdate: true,
    notifyOnCollectionUpdate: true,
    notifyOnRequestStatus: true,
    notifyOnBugStatus: true,
    notifiedUpdateIds: [],
    knownSubmissionStatuses: {},
    cardAccent: "sapphire",
    ageVerified18: false,
    musicSource: "admin",
    userPlaylist: [],
    autoPlayMusic: true,
    showNameOnRequests: true,
    showNameOnBugs: true,
    updatedAt: new Date().toISOString(),
  };
}

const VALID_ACCENTS = new Set(["sapphire", "violet", "emerald", "crimson", "rose"]);

function sanitizeUserProfile(raw?: Partial<UserProfileData> | null): UserProfileData {
  const base = createDefaultUserProfile();
  if (!raw || typeof raw !== "object") return base;
  const cleanStrList = (arr: unknown, max: number) =>
    Array.isArray(arr)
      ? Array.from(
          new Set(
            arr
              .filter((x): x is string => typeof x === "string" && x.trim().length > 0)
              .map((x) => x.trim().slice(0, 80))
          )
        ).slice(0, max)
      : [];
  const cleanActivity = (arr: unknown, max: number) =>
    Array.isArray(arr)
      ? arr
          .filter(
            (x): x is { slug: string; at: string } =>
              Boolean(x) &&
              typeof (x as { slug?: unknown }).slug === "string" &&
              typeof (x as { at?: unknown }).at === "string"
          )
          .slice(0, max)
      : [];

  const cleanStatuses: Record<string, string> = {};
  if (raw.knownSubmissionStatuses && typeof raw.knownSubmissionStatuses === "object") {
    for (const [k, v] of Object.entries(raw.knownSubmissionStatuses).slice(0, 120)) {
      if (typeof k === "string" && typeof v === "string") {
        cleanStatuses[k.slice(0, 60)] = v.slice(0, 40);
      }
    }
  }

  const displayName =
    typeof raw.displayName === "string" && raw.displayName.trim().length > 0
      ? raw.displayName.trim().slice(0, 48)
      : undefined;

  const bio =
    typeof raw.bio === "string" && raw.bio.trim().length > 0
      ? raw.bio.trim().slice(0, 160)
      : undefined;

  const customAvatar =
    typeof raw.customAvatar === "string" &&
    raw.customAvatar.startsWith("data:image/") &&
    raw.customAvatar.length <= 220_000
      ? raw.customAvatar
      : undefined;

  const cardAccent =
    typeof raw.cardAccent === "string" && VALID_ACCENTS.has(raw.cardAccent)
      ? (raw.cardAccent as UserProfileData["cardAccent"])
      : "sapphire";

  const userPlaylist = Array.isArray(raw.userPlaylist)
    ? raw.userPlaylist
        .slice(0, 25)
        .map((t, i) => sanitizeTrack(t, i))
        .filter((t): t is NonNullable<typeof t> => Boolean(t))
    : [];

  return {
    followedMods: cleanStrList(raw.followedMods, 120),
    followedCollections: cleanStrList(raw.followedCollections, 30),
    downloadedMods: cleanActivity(raw.downloadedMods, 80),
    usedMods: cleanActivity(raw.usedMods, 80),
    browserNotifications: Boolean(raw.browserNotifications),
    notifyOnModUpdate: raw.notifyOnModUpdate !== false,
    notifyOnCollectionUpdate: raw.notifyOnCollectionUpdate !== false,
    notifyOnRequestStatus: raw.notifyOnRequestStatus !== false,
    notifyOnBugStatus: raw.notifyOnBugStatus !== false,
    notifiedUpdateIds: cleanStrList(raw.notifiedUpdateIds, 120),
    knownSubmissionStatuses: cleanStatuses,
    displayName,
    bio,
    customAvatar,
    cardAccent,
    ageVerified18: Boolean(raw.ageVerified18),
    musicSource: raw.musicSource === "user" ? "user" : "admin",
    userPlaylist,
    autoPlayMusic: raw.autoPlayMusic !== false,
    showNameOnRequests: raw.showNameOnRequests !== false,
    showNameOnBugs: raw.showNameOnBugs !== false,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : base.updatedAt,
  };
}

export async function getUserProfile(userId: string): Promise<UserProfileData> {
  const key = `user_profile:${userId}`;
  if (hasNeonDb()) {
    const raw = await neonGet(key);
    if (!raw) return createDefaultUserProfile();
    try {
      return sanitizeUserProfile(JSON.parse(raw) as Partial<UserProfileData>);
    } catch {
      return createDefaultUserProfile();
    }
  }
  const store = await readLocalStore();
  return sanitizeUserProfile(store.userProfiles?.[userId]);
}

export async function saveUserProfile(
  userId: string,
  profile: Partial<UserProfileData>
): Promise<UserProfileData> {
  const current = await getUserProfile(userId);
  const merged: Partial<UserProfileData> = {
    ...current,
    ...profile,
    updatedAt: new Date().toISOString(),
  };
  if (profile.displayName === "") merged.displayName = undefined;
  if (profile.bio === "") merged.bio = undefined;
  if (profile.customAvatar === "") merged.customAvatar = undefined;

  const next = sanitizeUserProfile(merged);

  if (hasNeonDb()) {
    await neonSet(`user_profile:${userId}`, JSON.stringify(next));
    return next;
  }
  const store = await readLocalStore();
  store.userProfiles = store.userProfiles || {};
  store.userProfiles[userId] = next;
  await writeLocalStore(store);
  return next;
}

export async function getUserSubmissions(
  userId: string,
  modSlugs: string[]
): Promise<{ requests: ModRequestItem[]; bugs: BugReportItem[] }> {
  const allRequests = await getModRequests();
  const requests = allRequests.filter((r) => r.requesterUserId === userId);

  const bugs: BugReportItem[] = [];
  if (hasNeonDb()) {
    const keys = modSlugs.map((s) => `bugs:${s}`);
    const map = await neonMGet(keys);
    for (const slug of modSlugs) {
      const raw = map[`bugs:${slug}`];
      if (!raw) continue;
      try {
        const list = JSON.parse(raw) as BugReportItem[];
        if (Array.isArray(list)) {
          for (const b of list) {
            if (b.reporterUserId === userId) bugs.push(b);
          }
        }
      } catch {
        // ignore malformed json
      }
    }
  } else {
    const store = await readLocalStore();
    for (const list of Object.values(store.bugs || {})) {
      if (!Array.isArray(list)) continue;
      for (const b of list) {
        if (b.reporterUserId === userId) bugs.push(b);
      }
    }
  }

  return { requests, bugs };
}

/* ==================== SITE RATING (PEEK RATING — LOGIN GATED) ==================== */

export async function getSiteRatingsMap(): Promise<Record<string, number>> {
  if (hasNeonDb()) {
    const raw = await neonGet("site:user_ratings");
    if (!raw) return {};
    try {
      const parsed = JSON.parse(raw) as Record<string, number>;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }
  const store = await readLocalStore();
  return store.siteRatings || {};
}

export async function getSiteRatingSummary(userId?: string | null) {
  const map = await getSiteRatingsMap();
  const vals = Object.values(map).filter((n) => typeof n === "number" && n >= 1 && n <= 5);
  const count = vals.length;
  const average = count > 0 ? Math.round((vals.reduce((a, b) => a + b, 0) / count) * 10) / 10 : 0;
  const userRating = userId && typeof map[userId] === "number" ? map[userId] : null;
  return { average, count, userRating };
}

export async function setSiteRating(userId: string, stars: number) {
  const clamped = Math.max(1, Math.min(5, Math.round(stars)));
  const map = await getSiteRatingsMap();
  map[userId] = clamped;
  if (hasNeonDb()) {
    await neonSet("site:user_ratings", JSON.stringify(map));
  } else {
    const store = await readLocalStore();
    store.siteRatings = map;
    await writeLocalStore(store);
  }
  return getSiteRatingSummary(userId);
}

/* ==================== DEVELOPER LIVE CHAT (SCALABLE 180-DAY RETENTION) ==================== */

const LEGACY_DEV_CHAT_KV_KEY = "site:dev_chat_threads";
const DEV_CHAT_INDEX_KEY = "chat_index:v1";
const CHAT_THREAD_TTL_SEC = 86400 * 180; // Keep chat history for 180 days (6 months) without server bloat
const CHAT_RETENTION_MS = CHAT_THREAD_TTL_SEC * 1000;
const MAX_CHAT_THREADS = 500;
const MAX_MESSAGES_PER_THREAD = 200;

interface ChatIndexEntry {
  id: string;
  updatedAt: string;
}

function chatThreadKey(threadId: string): string {
  const safe = threadId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
  return `chat_thread:${safe}`;
}

function isWithinRetention(iso: string): boolean {
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return true;
  return Date.now() - ts <= CHAT_RETENTION_MS;
}

/**
 * Reads compact index + migrates any legacy single-key threads transparently
 * so zero conversations are lost while keeping each user poll O(1) tiny (~2 KB).
 */
async function readChatIndexNeon(): Promise<ChatIndexEntry[]> {
  const raw = await neonGet(DEV_CHAT_INDEX_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return (parsed as ChatIndexEntry[]).filter(
          (e) => e && typeof e.id === "string" && isWithinRetention(e.updatedAt)
        );
      }
    } catch {
      // fall through
    }
  }

  // One-time transparent migration from legacy single JSON blob if present
  const legacyRaw = await neonGet(LEGACY_DEV_CHAT_KV_KEY);
  if (legacyRaw) {
    try {
      const legacy = JSON.parse(legacyRaw);
      if (Array.isArray(legacy) && legacy.length > 0) {
        const index: ChatIndexEntry[] = [];
        for (const t of legacy as DevChatThread[]) {
          if (!t?.id || !isWithinRetention(t.updatedAt)) continue;
          await neonSet(chatThreadKey(t.id), JSON.stringify(t), CHAT_THREAD_TTL_SEC);
          index.push({ id: t.id, updatedAt: t.updatedAt });
        }
        await neonSet(DEV_CHAT_INDEX_KEY, JSON.stringify(index.slice(0, MAX_CHAT_THREADS)));
        return index;
      }
    } catch {
      // ignore malformed legacy
    }
  }
  return [];
}

async function upsertChatIndexNeon(threadId: string, updatedAt: string): Promise<void> {
  const current = await readChatIndexNeon();
  const filtered = current.filter((e) => e.id !== threadId && isWithinRetention(e.updatedAt));
  filtered.unshift({ id: threadId, updatedAt });
  filtered.sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  await neonSet(DEV_CHAT_INDEX_KEY, JSON.stringify(filtered.slice(0, MAX_CHAT_THREADS)));
}

async function removeFromChatIndexNeon(threadId: string): Promise<void> {
  const current = await readChatIndexNeon();
  const next = current.filter((e) => e.id !== threadId);
  await neonSet(DEV_CHAT_INDEX_KEY, JSON.stringify(next));
}

async function readChatThreadsLocal(): Promise<DevChatThread[]> {
  const store = await readLocalStore();
  const list = Array.isArray(store.chatThreads) ? store.chatThreads : [];
  return list
    .filter((t) => t && isWithinRetention(t.updatedAt))
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

async function writeChatThreadsLocal(threads: DevChatThread[]): Promise<void> {
  const trimmed = threads
    .filter((t) => t && isWithinRetention(t.updatedAt))
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
    .slice(0, MAX_CHAT_THREADS);
  const store = await readLocalStore();
  store.chatThreads = trimmed;
  await writeLocalStore(store);
}

export async function getAllChatThreads(): Promise<DevChatThread[]> {
  if (hasNeonDb()) {
    const index = await readChatIndexNeon();
    if (index.length === 0) return [];
    const keys = index.slice(0, MAX_CHAT_THREADS).map((e) => chatThreadKey(e.id));
    const map = await neonMGet(keys);
    const threads: DevChatThread[] = [];
    for (const key of keys) {
      const raw = map[key];
      if (!raw) continue;
      try {
        const parsed = JSON.parse(raw) as DevChatThread;
        if (parsed?.id && isWithinRetention(parsed.updatedAt)) {
          threads.push(parsed);
        }
      } catch {
        // ignore corrupted item
      }
    }
    return threads.sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  }
  return readChatThreadsLocal();
}

export async function getChatThread(threadId: string): Promise<DevChatThread | null> {
  if (!threadId) return null;
  if (hasNeonDb()) {
    const raw = await neonGet(chatThreadKey(threadId));
    if (raw) {
      try {
        return JSON.parse(raw) as DevChatThread;
      } catch {
        return null;
      }
    }
    // Check legacy migration once if thread wasn't found yet
    await readChatIndexNeon();
    const migrated = await neonGet(chatThreadKey(threadId));
    if (!migrated) return null;
    try {
      return JSON.parse(migrated) as DevChatThread;
    } catch {
      return null;
    }
  }
  const list = await readChatThreadsLocal();
  return list.find((t) => t.id === threadId) || null;
}

export async function appendUserChatMessage(params: {
  threadId: string;
  isGuest: boolean;
  userId?: string;
  email?: string;
  displayName: string;
  avatar?: string;
  guestEmoji?: string;
  guestColor?: string;
  text: string;
  attachment?: DevChatAttachment;
  modSlug?: string;
}): Promise<DevChatThread> {
  const now = new Date().toISOString();
  const msg: DevChatMessage = {
    id: `msg_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    sender: "user",
    senderName: params.displayName,
    text: params.text.trim().slice(0, 1200),
    attachment: params.attachment,
    createdAt: now,
    modSlug: params.modSlug?.trim().slice(0, 80) || undefined,
  };

  if (hasNeonDb()) {
    const existing = await getChatThread(params.threadId);
    const thread: DevChatThread = existing
      ? {
          ...existing,
          isGuest: params.isGuest,
          userId: params.userId || existing.userId,
          email: params.email || existing.email,
          displayName: params.displayName,
          avatar: params.avatar !== undefined ? params.avatar : existing.avatar,
          guestEmoji: params.guestEmoji || existing.guestEmoji,
          guestColor: params.guestColor || existing.guestColor,
          messages: [...existing.messages, msg].slice(-MAX_MESSAGES_PER_THREAD),
          unreadByAdmin: (existing.unreadByAdmin || 0) + 1,
          unreadByUser: 0,
          updatedAt: now,
        }
      : {
          id: params.threadId,
          isGuest: params.isGuest,
          userId: params.userId,
          email: params.email,
          displayName: params.displayName,
          avatar: params.avatar,
          guestEmoji: params.guestEmoji,
          guestColor: params.guestColor,
          messages: [msg],
          unreadByAdmin: 1,
          unreadByUser: 0,
          createdAt: now,
          updatedAt: now,
        };

    await Promise.all([
      neonSet(chatThreadKey(thread.id), JSON.stringify(thread), CHAT_THREAD_TTL_SEC),
      upsertChatIndexNeon(thread.id, now),
    ]);
    return thread;
  }

  const list = await readChatThreadsLocal();
  let thread = list.find((t) => t.id === params.threadId);
  if (!thread) {
    thread = {
      id: params.threadId,
      isGuest: params.isGuest,
      userId: params.userId,
      email: params.email,
      displayName: params.displayName,
      avatar: params.avatar,
      guestEmoji: params.guestEmoji,
      guestColor: params.guestColor,
      messages: [msg],
      unreadByAdmin: 1,
      unreadByUser: 0,
      createdAt: now,
      updatedAt: now,
    };
    list.unshift(thread);
  } else {
    thread.isGuest = params.isGuest;
    if (params.userId) thread.userId = params.userId;
    if (params.email) thread.email = params.email;
    thread.displayName = params.displayName;
    if (params.avatar !== undefined) thread.avatar = params.avatar;
    if (params.guestEmoji) thread.guestEmoji = params.guestEmoji;
    if (params.guestColor) thread.guestColor = params.guestColor;
    thread.messages = [...thread.messages, msg].slice(-MAX_MESSAGES_PER_THREAD);
    thread.unreadByAdmin = (thread.unreadByAdmin || 0) + 1;
    thread.unreadByUser = 0;
    thread.updatedAt = now;
  }

  await writeChatThreadsLocal(list);
  return thread;
}

export async function appendAdminChatReply(
  threadId: string,
  text: string,
  attachment?: DevChatAttachment
): Promise<DevChatThread | null> {
  const now = new Date().toISOString();
  const msg: DevChatMessage = {
    id: `msg_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    sender: "admin",
    senderName: "MaTaReaL",
    text: text.trim().slice(0, 1200),
    attachment,
    createdAt: now,
  };

  if (hasNeonDb()) {
    const existing = await getChatThread(threadId);
    if (!existing) return null;
    const next: DevChatThread = {
      ...existing,
      messages: [...existing.messages, msg].slice(-MAX_MESSAGES_PER_THREAD),
      unreadByAdmin: 0,
      unreadByUser: (existing.unreadByUser || 0) + 1,
      updatedAt: now,
    };
    await Promise.all([
      neonSet(chatThreadKey(threadId), JSON.stringify(next), CHAT_THREAD_TTL_SEC),
      upsertChatIndexNeon(threadId, now),
    ]);
    return next;
  }

  const list = await readChatThreadsLocal();
  const thread = list.find((t) => t.id === threadId);
  if (!thread) return null;
  thread.messages = [...thread.messages, msg].slice(-MAX_MESSAGES_PER_THREAD);
  thread.unreadByAdmin = 0;
  thread.unreadByUser = (thread.unreadByUser || 0) + 1;
  thread.updatedAt = now;
  await writeChatThreadsLocal(list);
  return thread;
}

export async function markChatThreadRead(
  threadId: string,
  reader: "admin" | "user"
): Promise<DevChatThread | null> {
  if (hasNeonDb()) {
    const existing = await getChatThread(threadId);
    if (!existing) return null;
    if (reader === "admin" && !existing.unreadByAdmin) return existing;
    if (reader === "user" && !existing.unreadByUser) return existing;
    const next: DevChatThread = {
      ...existing,
      unreadByAdmin: reader === "admin" ? 0 : existing.unreadByAdmin,
      unreadByUser: reader === "user" ? 0 : existing.unreadByUser,
    };
    await neonSet(chatThreadKey(threadId), JSON.stringify(next), CHAT_THREAD_TTL_SEC);
    return next;
  }

  const list = await readChatThreadsLocal();
  const thread = list.find((t) => t.id === threadId);
  if (!thread) return null;
  if (reader === "admin") {
    if (!thread.unreadByAdmin) return thread;
    thread.unreadByAdmin = 0;
  } else {
    if (!thread.unreadByUser) return thread;
    thread.unreadByUser = 0;
  }
  await writeChatThreadsLocal(list);
  return thread;
}

export async function deleteChatThread(threadId: string): Promise<boolean> {
  if (hasNeonDb()) {
    await Promise.all([
      neonDel(chatThreadKey(threadId)),
      removeFromChatIndexNeon(threadId),
    ]);
    return true;
  }

  const list = await readChatThreadsLocal();
  const next = list.filter((t) => t.id !== threadId);
  if (next.length === list.length) return false;
  await writeChatThreadsLocal(next);
  return true;
}

/* ==================== COMMUNITY WEBBOARD (/board) ====================
 * Scalable long-term persistence:
 * - Each post stored under its own KV key `board_post:<id>` (180-day TTL, refreshed on interaction)
 * - Lightweight index `board_index:v1` tracks post IDs + timestamps (capped at 300 posts)
 * - Local JSON fallback mirrors the exact structure for offline/local testing
 */

const BOARD_INDEX_KEY = "board_index:v1";
const BOARD_POST_TTL_SEC = 180 * 24 * 60 * 60;
const MAX_BOARD_POSTS = 300;
const MAX_COMMENTS_PER_POST = 200;

interface BoardIndexEntry {
  id: string;
  createdAt: string;
  pinned?: boolean;
}

function boardPostKey(id: string): string {
  return `board_post:${id}`;
}

function sortBoardPosts(posts: BoardPost[]): BoardPost[] {
  return [...posts].sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
    return b.createdAt.localeCompare(a.createdAt);
  });
}

async function readBoardIndexNeon(): Promise<BoardIndexEntry[]> {
  try {
    const raw = await neonGet(BOARD_INDEX_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as BoardIndexEntry[];
    return Array.isArray(parsed) ? parsed.filter((e) => e && typeof e.id === "string") : [];
  } catch {
    return [];
  }
}

async function writeBoardIndexNeon(entries: BoardIndexEntry[]): Promise<void> {
  const sorted = [...entries]
    .sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return b.createdAt.localeCompare(a.createdAt);
    })
    .slice(0, MAX_BOARD_POSTS);
  await neonSet(BOARD_INDEX_KEY, JSON.stringify(sorted), BOARD_POST_TTL_SEC);
}

async function readBoardPostsLocal(): Promise<BoardPost[]> {
  const store = await readLocalStore();
  return sortBoardPosts(Array.isArray(store.boardPosts) ? store.boardPosts : []);
}

async function writeBoardPostsLocal(posts: BoardPost[]): Promise<void> {
  const store = await readLocalStore();
  store.boardPosts = sortBoardPosts(posts).slice(0, MAX_BOARD_POSTS);
  await writeLocalStore(store);
}

export async function getAllBoardPosts(): Promise<BoardPost[]> {
  if (hasNeonDb()) {
    const index = await readBoardIndexNeon();
    if (!index.length) return [];
    const rawValues = await neonMGet(index.map((e) => boardPostKey(e.id)));
    const posts: BoardPost[] = [];
    for (const entry of index) {
      const raw = rawValues[boardPostKey(entry.id)];
      if (!raw) continue;
      try {
        const post = JSON.parse(raw) as BoardPost;
        if (post && typeof post.id === "string") posts.push(post);
      } catch {
        // skip corrupted row
      }
    }
    return sortBoardPosts(posts);
  }
  return readBoardPostsLocal();
}

export async function getBoardPostById(postId: string): Promise<BoardPost | null> {
  if (hasNeonDb()) {
    try {
      const raw = await neonGet(boardPostKey(postId));
      return raw ? (JSON.parse(raw) as BoardPost) : null;
    } catch {
      return null;
    }
  }
  const posts = await readBoardPostsLocal();
  return posts.find((p) => p.id === postId) || null;
}

export async function createBoardPost(params: {
  category: BoardCategory;
  title?: string;
  text: string;
  media: BoardPostMedia[];
  authorName: string;
  authorAvatar?: string;
  authorUserId?: string;
  authorKey: string;
  authorIsGuest: boolean;
  authorGuestEmoji?: string;
  authorGuestColor?: string;
  isAdmin?: boolean;
}): Promise<BoardPost> {
  const now = new Date().toISOString();
  const post: BoardPost = {
    id: `post_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    category: params.category,
    title: params.title?.trim().slice(0, 120) || undefined,
    text: params.text.trim().slice(0, 3000),
    media: params.media.slice(0, 4),
    authorName: params.authorName.trim().slice(0, 60),
    authorAvatar: params.authorAvatar,
    authorUserId: params.authorUserId,
    authorKey: params.authorKey,
    authorIsGuest: params.authorIsGuest,
    authorGuestEmoji: params.authorGuestEmoji,
    authorGuestColor: params.authorGuestColor,
    isAdmin: params.isAdmin,
    likes: 0,
    likedBy: [],
    comments: [],
    pinned: false,
    createdAt: now,
  };

  if (hasNeonDb()) {
    const index = await readBoardIndexNeon();
    index.unshift({ id: post.id, createdAt: post.createdAt, pinned: false });
    await Promise.all([
      neonSet(boardPostKey(post.id), JSON.stringify(post), BOARD_POST_TTL_SEC),
      writeBoardIndexNeon(index),
    ]);
    return post;
  }

  const posts = await readBoardPostsLocal();
  posts.unshift(post);
  await writeBoardPostsLocal(posts);
  return post;
}

export async function addBoardComment(
  postId: string,
  params: {
    authorName: string;
    authorAvatar?: string;
    authorUserId?: string;
    authorKey: string;
    authorIsGuest: boolean;
    authorGuestEmoji?: string;
    authorGuestColor?: string;
    isAdmin?: boolean;
    text: string;
    image?: string;
    attachment?: DevChatAttachment;
  }
): Promise<BoardPost | null> {
  const comment: BoardComment = {
    id: `cmt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    authorName: params.authorName.trim().slice(0, 60),
    authorAvatar: params.authorAvatar,
    authorUserId: params.authorUserId,
    authorKey: params.authorKey,
    authorIsGuest: params.authorIsGuest,
    authorGuestEmoji: params.authorGuestEmoji,
    authorGuestColor: params.authorGuestColor,
    isAdmin: params.isAdmin,
    text: params.text.trim().slice(0, 1200),
    image: params.image,
    attachment: params.attachment,
    createdAt: new Date().toISOString(),
  };

  if (hasNeonDb()) {
    const existing = await getBoardPostById(postId);
    if (!existing) return null;
    const next: BoardPost = {
      ...existing,
      comments: [...(existing.comments || []), comment].slice(-MAX_COMMENTS_PER_POST),
    };
    await neonSet(boardPostKey(postId), JSON.stringify(next), BOARD_POST_TTL_SEC);
    return next;
  }

  const posts = await readBoardPostsLocal();
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;
  post.comments = [...(post.comments || []), comment].slice(-MAX_COMMENTS_PER_POST);
  await writeBoardPostsLocal(posts);
  return post;
}

export async function toggleBoardPostLike(
  postId: string,
  visitorKey: string
): Promise<{ likes: number; liked: boolean } | null> {
  if (hasNeonDb()) {
    const existing = await getBoardPostById(postId);
    if (!existing) return null;
    const set = new Set(existing.likedBy || []);
    let liked = false;
    if (set.has(visitorKey)) {
      set.delete(visitorKey);
      liked = false;
    } else {
      set.add(visitorKey);
      liked = true;
    }
    const next: BoardPost = {
      ...existing,
      likedBy: Array.from(set),
      likes: set.size,
    };
    await neonSet(boardPostKey(postId), JSON.stringify(next), BOARD_POST_TTL_SEC);
    return { likes: next.likes, liked };
  }

  const posts = await readBoardPostsLocal();
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;
  const set = new Set(post.likedBy || []);
  let liked = false;
  if (set.has(visitorKey)) {
    set.delete(visitorKey);
    liked = false;
  } else {
    set.add(visitorKey);
    liked = true;
  }
  post.likedBy = Array.from(set);
  post.likes = set.size;
  await writeBoardPostsLocal(posts);
  return { likes: post.likes, liked };
}

export async function togglePinBoardPost(postId: string): Promise<BoardPost | null> {
  if (hasNeonDb()) {
    const existing = await getBoardPostById(postId);
    if (!existing) return null;
    const next: BoardPost = { ...existing, pinned: !existing.pinned };
    const index = await readBoardIndexNeon();
    const updatedIndex = index.map((e) =>
      e.id === postId ? { ...e, pinned: Boolean(next.pinned) } : e
    );
    await Promise.all([
      neonSet(boardPostKey(postId), JSON.stringify(next), BOARD_POST_TTL_SEC),
      writeBoardIndexNeon(updatedIndex),
    ]);
    return next;
  }

  const posts = await readBoardPostsLocal();
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;
  post.pinned = !post.pinned;
  await writeBoardPostsLocal(posts);
  return post;
}

export async function deleteBoardPost(postId: string): Promise<boolean> {
  if (hasNeonDb()) {
    const index = await readBoardIndexNeon();
    await Promise.all([
      neonDel(boardPostKey(postId)),
      writeBoardIndexNeon(index.filter((e) => e.id !== postId)),
    ]);
    return true;
  }

  const posts = await readBoardPostsLocal();
  const next = posts.filter((p) => p.id !== postId);
  if (next.length === posts.length) return false;
  await writeBoardPostsLocal(next);
  return true;
}

export async function deleteBoardComment(
  postId: string,
  commentId: string
): Promise<BoardPost | null> {
  if (hasNeonDb()) {
    const existing = await getBoardPostById(postId);
    if (!existing) return null;
    const next: BoardPost = {
      ...existing,
      comments: (existing.comments || []).filter((c) => c.id !== commentId),
    };
    await neonSet(boardPostKey(postId), JSON.stringify(next), BOARD_POST_TTL_SEC);
    return next;
  }

  const posts = await readBoardPostsLocal();
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;
  post.comments = (post.comments || []).filter((c) => c.id !== commentId);
  await writeBoardPostsLocal(posts);
  return post;
}

export async function updateBoardPost(
  postId: string,
  patch: { title?: string; text?: string; category?: BoardCategory }
): Promise<BoardPost | null> {
  const editedAt = new Date().toISOString();
  if (hasNeonDb()) {
    const existing = await getBoardPostById(postId);
    if (!existing) return null;
    const next: BoardPost = {
      ...existing,
      title: patch.title !== undefined ? patch.title.trim().slice(0, 120) || undefined : existing.title,
      text: patch.text !== undefined ? patch.text.trim().slice(0, 3000) : existing.text,
      category: patch.category || existing.category,
      editedAt,
    };
    await neonSet(boardPostKey(postId), JSON.stringify(next), BOARD_POST_TTL_SEC);
    return next;
  }

  const posts = await readBoardPostsLocal();
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;
  if (patch.title !== undefined) post.title = patch.title.trim().slice(0, 120) || undefined;
  if (patch.text !== undefined) post.text = patch.text.trim().slice(0, 3000);
  if (patch.category) post.category = patch.category;
  post.editedAt = editedAt;
  await writeBoardPostsLocal(posts);
  return post;
}

export async function updateBoardComment(
  postId: string,
  commentId: string,
  text: string
): Promise<BoardPost | null> {
  const editedAt = new Date().toISOString();
  const cleanText = text.trim().slice(0, 1200);
  if (hasNeonDb()) {
    const existing = await getBoardPostById(postId);
    if (!existing) return null;
    const next: BoardPost = {
      ...existing,
      comments: (existing.comments || []).map((c) =>
        c.id === commentId ? { ...c, text: cleanText, editedAt } : c
      ),
    };
    await neonSet(boardPostKey(postId), JSON.stringify(next), BOARD_POST_TTL_SEC);
    return next;
  }

  const posts = await readBoardPostsLocal();
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;
  post.comments = (post.comments || []).map((c) =>
    c.id === commentId ? { ...c, text: cleanText, editedAt } : c
  );
  await writeBoardPostsLocal(posts);
  return post;
}

export async function getModRequestById(requestId: string): Promise<ModRequestItem | null> {
  const list = await getModRequests();
  return list.find((r) => r.id === requestId) || null;
}

export async function updateModRequestOwner(
  requestId: string,
  patch: { gameName?: string; note?: string }
): Promise<ModRequestItem | null> {
  const list = await getModRequests();
  const idx = list.findIndex((r) => r.id === requestId);
  if (idx === -1) return null;
  const current = list[idx];
  const nextGame =
    patch.gameName !== undefined && patch.gameName.trim().length >= 2
      ? patch.gameName.trim().slice(0, 140)
      : current.gameName;
  const nextNote =
    patch.note !== undefined ? patch.note.trim().slice(0, 400) || undefined : current.note;
  list[idx] = {
    ...current,
    gameName: nextGame,
    note: nextNote,
    editedAt: new Date().toISOString(),
  };
  await saveModRequests(list);
  return list[idx];
}

/* ==================== BACKEND ACTIVITY AUDIT LOG ==================== */

const AUDIT_LOGS_KEY = "site:audit_logs:v1";
const AUDIT_LOGS_TTL_SEC = 180 * 24 * 60 * 60;
const MAX_AUDIT_LOGS = 400;

export async function getAuditLogs(limit = 150): Promise<AuditLogEntry[]> {
  if (hasNeonDb()) {
    try {
      const raw = await neonGet(AUDIT_LOGS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as AuditLogEntry[];
      return Array.isArray(parsed) ? parsed.slice(0, limit) : [];
    } catch {
      return [];
    }
  }
  const store = await readLocalStore();
  return (store.auditLogs || []).slice(0, limit);
}

export async function appendAuditLog(
  entry: Omit<AuditLogEntry, "id" | "createdAt">
): Promise<AuditLogEntry> {
  const full: AuditLogEntry = {
    ...entry,
    id: `log_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    targetLabel: entry.targetLabel.trim().slice(0, 140),
    summary: entry.summary.trim().slice(0, 420),
  };

  try {
    if (hasNeonDb()) {
      const current = await getAuditLogs(MAX_AUDIT_LOGS);
      const next = [full, ...current].slice(0, MAX_AUDIT_LOGS);
      await neonSet(AUDIT_LOGS_KEY, JSON.stringify(next), AUDIT_LOGS_TTL_SEC);
      return full;
    }
    const store = await readLocalStore();
    store.auditLogs = [full, ...(store.auditLogs || [])].slice(0, MAX_AUDIT_LOGS);
    await writeLocalStore(store);
  } catch {
    // Audit logging must never block user action
  }
  return full;
}
