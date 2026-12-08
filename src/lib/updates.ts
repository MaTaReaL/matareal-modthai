import type { ModEntry, ModUpdateNotice } from "@/data/types";

export interface ResolvedModUpdate extends ModUpdateNotice {
  /** Unique identifier for read/unread notification tracking */
  id: string;
  /** Short Thai date without year, e.g. "8 ธ.ค." */
  shortDateLabel: string;
  /** Whether the full-width update ribbon should highlight on the card */
  isActiveBadge: boolean;
}

export interface ModUpdateFeedItem {
  slug: string;
  gameTitle: string;
  thaiTitle: string;
  cover: string;
  update: ResolvedModUpdate;
}

const THAI_MONTH_MAP: Record<string, number> = {
  "ม.ค.": 1,
  "ก.พ.": 2,
  "มี.ค.": 3,
  "เม.ย.": 4,
  "พ.ค.": 5,
  "มิ.ย.": 6,
  "ก.ค.": 7,
  "ส.ค.": 8,
  "ก.ย.": 9,
  "ต.ค.": 10,
  "พ.ย.": 11,
  "ธ.ค.": 12,
};

const DEFAULT_HIGHLIGHT_DAYS = 21;

export function parseThaiDateToIso(label?: string): string | null {
  if (!label) return null;
  const trimmed = label.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;

  const match = trimmed.match(/^(\d{1,2})\s+([^\s]+)\s+(\d{4})$/);
  if (!match) return null;

  const day = Number(match[1]);
  const month = THAI_MONTH_MAP[match[2]];
  let year = Number(match[3]);
  if (!month || !day || !year) return null;
  if (year > 2400) year -= 543; // Buddhist Era safeguard

  const mm = String(month).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

function toShortDateLabel(dateLabel: string): string {
  return dateLabel.replace(/\s+\d{4}$/, "").trim();
}

function isInitialReleaseVersion(version: string): boolean {
  const normalized = version.trim().toLowerCase().replace(/^v/, "");
  return normalized === "1.0" || normalized === "1.0.0" || normalized === "1";
}

function deriveFallbackSummary(mod: ModEntry): string {
  const primary = mod.files.find((f) => !f.optional) ?? mod.files[0];
  if (primary?.label) {
    const paren = primary.label.match(/\(([^)]+)\)/);
    if (paren?.[1] && paren[1].length >= 6 && !/^\d+$/.test(paren[1])) {
      const cleaned = paren[1].replace(/^v[\d.]+\s*[—–-]\s*/i, "").trim();
      if (cleaned) return cleaned;
    }
  }
  if (primary?.installNote) {
    const verMatch = primary.installNote.match(/^v[\d.]+:\s*([^—–\n]+)/i);
    if (verMatch?.[1]) return verMatch[1].trim();
  }
  return `อัปเดตม็อดภาษาไทยเป็นเวอร์ชัน ${mod.specs.version}`;
}

function computeIsActiveBadge(dateIso: string, highlightDays?: number, now = new Date()): boolean {
  const daysLimit = highlightDays ?? DEFAULT_HIGHLIGHT_DAYS;
  if (daysLimit === 0) return true;

  const parsed = Date.parse(`${dateIso}T00:00:00+07:00`);
  if (!Number.isFinite(parsed)) return true;

  const diffDays = (now.getTime() - parsed) / (1000 * 60 * 60 * 24);
  return diffDays <= daysLimit;
}

/**
 * Resolves update notification metadata for a mod.
 * Uses explicit `mod.latestUpdate` when provided, and automatically falls back
 * to detecting updated mods whose version > v1.0 or updatedAt !== releasedAt.
 */
export function getModUpdateInfo(mod: ModEntry, now = new Date()): ResolvedModUpdate | null {
  if (mod.latestUpdate) {
    const u = mod.latestUpdate;
    const dateIso = parseThaiDateToIso(u.dateIso) || parseThaiDateToIso(u.dateLabel) || mod.releasedOrder || "2026-01-01";
    return {
      ...u,
      dateIso,
      id: `${mod.slug}:${u.version}:${dateIso}`,
      shortDateLabel: toShortDateLabel(u.dateLabel),
      isActiveBadge: computeIsActiveBadge(dateIso, u.highlightDays, now),
    };
  }

  const versionChanged = !isInitialReleaseVersion(mod.specs.version);
  if (!versionChanged) return null;

  const dateLabel = mod.specs.updatedAt || mod.specs.releasedAt || "";
  const dateIso =
    parseThaiDateToIso(dateLabel) || mod.releasedOrder || "2026-01-01";

  return {
    version: mod.specs.version,
    dateIso,
    dateLabel,
    summary: deriveFallbackSummary(mod),
    id: `${mod.slug}:${mod.specs.version}:${dateIso}`,
    shortDateLabel: toShortDateLabel(dateLabel),
    isActiveBadge: computeIsActiveBadge(dateIso, DEFAULT_HIGHLIGHT_DAYS, now),
  };
}

/**
 * Returns all updated mods sorted from newest update date to oldest.
 */
export function getUpdatedModFeed(mods: ModEntry[], now = new Date()): ModUpdateFeedItem[] {
  const list: ModUpdateFeedItem[] = [];
  for (const mod of mods) {
    const update = getModUpdateInfo(mod, now);
    if (!update) continue;
    list.push({
      slug: mod.slug,
      gameTitle: mod.gameTitle,
      thaiTitle: mod.thaiTitle,
      cover: mod.media.cover,
      update,
    });
  }
  return list.sort((a, b) => b.update.dateIso.localeCompare(a.update.dateIso));
}
