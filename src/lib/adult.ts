import type { ModEntry } from "@/data/types";

const ADULT_PATTERN = /(18\+|nsfw|สำหรับผู้ใหญ่)/i;

/**
 * Determines whether a mod contains 18+ / NSFW gallery screenshots.
 * Only triggers when a mod is explicitly flagged via `isAdult: true` or tagged 18+ / NSFW.
 * Cover image stays uncensored; only gallery screenshots & unverified download prompt are gated.
 */
export function isAdultMod(mod: Pick<ModEntry, "slug" | "isAdult" | "tags" | "genres">): boolean {
  if (mod.isAdult) return true;
  if (mod.tags?.some((t) => ADULT_PATTERN.test(t))) return true;
  if (mod.genres?.some((g) => ADULT_PATTERN.test(g))) return true;
  return false;
}
