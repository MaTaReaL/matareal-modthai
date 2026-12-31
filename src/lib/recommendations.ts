import type { ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import type { ResolvedModUpdate } from "@/lib/updates";

const LS_HISTORY_KEY = "mt_user_mod_history_v1";
const MAX_STORED = 24;

export interface LocalModHistory {
  downloaded: string[];
  viewed: string[];
}

export function readLocalModHistory(): LocalModHistory {
  if (typeof window === "undefined") return { downloaded: [], viewed: [] };
  try {
    const raw = localStorage.getItem(LS_HISTORY_KEY);
    if (!raw) return { downloaded: [], viewed: [] };
    const parsed = JSON.parse(raw) as Partial<LocalModHistory>;
    return {
      downloaded: Array.isArray(parsed.downloaded)
        ? parsed.downloaded.filter((x): x is string => typeof x === "string").slice(0, MAX_STORED)
        : [],
      viewed: Array.isArray(parsed.viewed)
        ? parsed.viewed.filter((x): x is string => typeof x === "string").slice(0, MAX_STORED)
        : [],
    };
  } catch {
    return { downloaded: [], viewed: [] };
  }
}

export function recordLocalModView(slug: string): void {
  if (typeof window === "undefined" || !slug) return;
  try {
    const cur = readLocalModHistory();
    const nextViewed = [slug, ...cur.viewed.filter((s) => s !== slug)].slice(0, MAX_STORED);
    localStorage.setItem(
      LS_HISTORY_KEY,
      JSON.stringify({ downloaded: cur.downloaded, viewed: nextViewed })
    );
  } catch {
    // ignore storage errors
  }
}

export function recordLocalModDownload(slug: string): void {
  if (typeof window === "undefined" || !slug) return;
  try {
    const cur = readLocalModHistory();
    const nextDl = [slug, ...cur.downloaded.filter((s) => s !== slug)].slice(0, MAX_STORED);
    const nextViewed = [slug, ...cur.viewed.filter((s) => s !== slug)].slice(0, MAX_STORED);
    localStorage.setItem(
      LS_HISTORY_KEY,
      JSON.stringify({ downloaded: nextDl, viewed: nextViewed })
    );
  } catch {
    // ignore storage errors
  }
}

export interface RecommendedModItem {
  mod: ModEntry;
  score: number;
  reason: string;
  matchedFromTitle?: string;
  sharedGenres: string[];
}

export interface RecommendationSignals {
  downloadedSlugs: string[];
  followedSlugs: string[];
  viewedSlugs: string[];
}

function getEngineFamily(engine: string): string {
  const lower = engine.toLowerCase();
  if (lower.includes("unreal")) return "unreal";
  if (lower.includes("unity")) return "unity";
  if (lower.includes("godot")) return "godot";
  if (lower.includes("ren'py") || lower.includes("renpy")) return "renpy";
  return "other";
}

function computeBaseQualityScore(
  mod: ModEntry,
  downloadCounts: Record<string, number>,
  steamMap: Record<string, LiveSteamData | null>
): number {
  const st = steamMap[mod.slug];
  const dl = (downloadCounts[mod.slug] || 0) + (mod.nexusDownloads || 0);
  const pop = Math.log10(dl + 10) * 1.4;
  const reviewBonus = st?.steamReview ? (st.steamReview.percentPositive / 100) * 2.2 : 1.0;
  const saleBonus = (st?.price?.discountPercent || 0) > 0 ? 0.8 : 0;
  const featuredBonus = mod.featured ? 0.9 : 0;
  return pop + reviewBonus + saleBonus + featuredBonus;
}

/**
 * Steam-style content-based + collaborative popularity recommendation engine.
 * Combines downloaded, followed, and viewed mods (from both logged-in profile & guest localStorage)
 * to rank unseen mods with concrete Thai explanation labels.
 */
export function computeRecommendations(
  mods: ModEntry[],
  downloadCounts: Record<string, number>,
  steamMap: Record<string, LiveSteamData | null>,
  signals: RecommendationSignals
): {
  items: RecommendedModItem[];
  hasPersonalSignals: boolean;
  seedMods: ModEntry[];
  topGenres: string[];
} {
  const modBySlug = new Map(mods.map((m) => [m.slug, m]));
  const downloadedSet = new Set(signals.downloadedSlugs.filter((s) => modBySlug.has(s)));
  const followedSet = new Set(signals.followedSlugs.filter((s) => modBySlug.has(s)));
  const viewedSet = new Set(signals.viewedSlugs.filter((s) => modBySlug.has(s)));

  // Build ordered unique seed mods with recency decay
  const seedWeights = new Map<string, number>();
  const addSeeds = (list: string[], baseWeight: number) => {
    list.forEach((slug, idx) => {
      if (!modBySlug.has(slug)) return;
      const decay = Math.max(0.45, 1 - idx * 0.08);
      seedWeights.set(slug, Math.max(seedWeights.get(slug) || 0, baseWeight * decay));
    });
  };
  addSeeds(signals.downloadedSlugs, 3.4);
  addSeeds(signals.followedSlugs, 2.5);
  addSeeds(signals.viewedSlugs, 1.25);

  const seedMods = Array.from(seedWeights.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([slug]) => modBySlug.get(slug)!)
    .filter(Boolean);

  const hasPersonalSignals = seedMods.length > 0;

  // Build weighted affinity maps
  const genreWeights = new Map<string, number>();
  const tagWeights = new Map<string, number>();
  const seriesWeights = new Map<string, number>();
  const engineWeights = new Map<string, number>();

  for (const [slug, w] of seedWeights.entries()) {
    const m = modBySlug.get(slug);
    if (!m) continue;
    for (const g of m.genres) {
      genreWeights.set(g, (genreWeights.get(g) || 0) + w);
    }
    for (const t of m.tags) {
      const norm = t.trim().toLowerCase();
      if (norm && norm !== "แปลภาษาไทย 100%" && norm !== "steam") {
        tagWeights.set(norm, (tagWeights.get(norm) || 0) + w * 0.45);
      }
    }
    if (m.series?.id) {
      seriesWeights.set(m.series.id, (seriesWeights.get(m.series.id) || 0) + w * 2.8);
    }
    const eng = getEngineFamily(m.specs.engine);
    if (eng !== "other") {
      engineWeights.set(eng, (engineWeights.get(eng) || 0) + w * 0.25);
    }
  }

  const topGenres = Array.from(genreWeights.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([g]) => g)
    .slice(0, 5);

  const scored: RecommendedModItem[] = [];

  for (const candidate of mods) {
    // Skip mods already downloaded so recommendations always surface fresh games
    if (hasPersonalSignals && downloadedSet.has(candidate.slug)) continue;

    const baseScore = computeBaseQualityScore(candidate, downloadCounts, steamMap);

    if (!hasPersonalSignals) {
      const st = steamMap[candidate.slug];
      const reason =
        (st?.price?.discountPercent || 0) >= 30
          ? `ลดราคาแรง -${st!.price!.discountPercent}% บน Steam พร้อมม็อดไทย`
          : st?.steamReview && st.steamReview.percentPositive >= 90
            ? `รีวิว Steam ${st.steamReview.label} (${st.steamReview.percentPositive}%)`
            : `ยอดนิยมในคลัง · แนว${candidate.genres.slice(0, 2).join(" / ")}`;
      scored.push({
        mod: candidate,
        score: baseScore,
        reason,
        sharedGenres: candidate.genres.slice(0, 3),
      });
      continue;
    }

    let affinity = 0;
    for (const g of candidate.genres) {
      affinity += genreWeights.get(g) || 0;
    }
    for (const t of candidate.tags) {
      affinity += tagWeights.get(t.trim().toLowerCase()) || 0;
    }
    if (candidate.series?.id) {
      affinity += seriesWeights.get(candidate.series.id) || 0;
    }
    affinity += engineWeights.get(getEngineFamily(candidate.specs.engine)) || 0;

    // Slight penalty if already viewed (prioritize unseen discoveries first)
    const unseenBoost = viewedSet.has(candidate.slug) ? -0.9 : 1.1;

    // Find the single strongest matching seed mod for a crisp human-readable explanation
    let bestSeed: ModEntry | undefined;
    let bestOverlapScore = -1;
    let bestSharedGenres: string[] = [];

    for (const seed of seedMods) {
      if (seed.slug === candidate.slug) continue;
      const shared = candidate.genres.filter((g) => seed.genres.includes(g));
      const sameSeries = Boolean(seed.series?.id && seed.series.id === candidate.series?.id);
      const seedW = seedWeights.get(seed.slug) || 1;
      const overlapScore = (shared.length * 1.5 + (sameSeries ? 5 : 0)) * seedW;
      if (overlapScore > bestOverlapScore) {
        bestOverlapScore = overlapScore;
        bestSeed = seed;
        bestSharedGenres = shared;
      }
    }

    let reason: string;
    if (bestSeed && bestSeed.series?.id && bestSeed.series.id === candidate.series?.id) {
      reason = `ซีรีส์เดียวกับ ${bestSeed.gameTitle}`;
    } else if (bestSeed && bestSharedGenres.length > 0) {
      const verb = downloadedSet.has(bestSeed.slug)
        ? "เนื่องจากคุณโหลด"
        : followedSet.has(bestSeed.slug)
          ? "เนื่องจากคุณติดตาม"
          : "คล้ายกับเกมที่คุณดู";
      reason = `${verb} ${bestSeed.gameTitle}`;
    } else if (topGenres.length > 0) {
      reason = `คัดสรรตามความชอบแนว${topGenres[0]}ของคุณ`;
    } else {
      reason = `ยอดนิยมในคลัง · แนว${candidate.genres.slice(0, 2).join(" / ")}`;
    }

    scored.push({
      mod: candidate,
      score: affinity * 1.65 + baseScore * 0.75 + unseenBoost,
      reason,
      matchedFromTitle: bestSeed?.gameTitle,
      sharedGenres: bestSharedGenres.length > 0 ? bestSharedGenres : candidate.genres.slice(0, 3),
    });
  }

  scored.sort((a, b) => b.score - a.score);

  return {
    items: scored,
    hasPersonalSignals,
    seedMods,
    topGenres,
  };
}

export type DiscoveryBlock =
  | {
      id: string;
      kind: "single";
      title: string;
      subtitle: string;
      mod: ModEntry;
      reason: string;
    }
  | {
      id: string;
      kind: "pair";
      title: string;
      subtitle: string;
      tag: string;
      viewAllHref: string;
      mods: ModEntry[];
    }
  | {
      id: string;
      kind: "row4";
      title: string;
      subtitle: string;
      tag: string;
      viewAllHref: string;
      mods: ModEntry[];
    };

/**
 * Generates a deep Steam-inspired mixed discovery stream (single-game spotlights
 * interleaved with 2-up genre showcases and 4-up curated category shelves).
 */
export function buildDiscoveryFeedBlocks(
  mods: ModEntry[],
  downloadCounts: Record<string, number>,
  steamMap: Record<string, LiveSteamData | null>,
  updateInfoMap: Record<string, ResolvedModUpdate | null>,
  recommendations: RecommendedModItem[]
): DiscoveryBlock[] {
  const blocks: DiscoveryBlock[] = [];
  const usedSingleSlugs = new Set<string>();

  const popSort = (list: ModEntry[]) =>
    [...list].sort(
      (a, b) =>
        computeBaseQualityScore(b, downloadCounts, steamMap) -
        computeBaseQualityScore(a, downloadCounts, steamMap)
    );

  const pickSingle = (preferredIndex: number): RecommendedModItem | null => {
    for (let i = preferredIndex; i < recommendations.length; i++) {
      const rec = recommendations[i];
      if (!usedSingleSlugs.has(rec.mod.slug) && rec.mod.media.gallery.length >= 2) {
        usedSingleSlugs.add(rec.mod.slug);
        return rec;
      }
    }
    for (const rec of recommendations) {
      if (!usedSingleSlugs.has(rec.mod.slug)) {
        usedSingleSlugs.add(rec.mod.slug);
        return rec;
      }
    }
    return null;
  };

  const pushSingleBlock = (id: string, prefIdx: number) => {
    const rec = pickSingle(prefIdx);
    if (!rec) return;
    blocks.push({
      id,
      kind: "single",
      title: rec.mod.gameTitle,
      subtitle: rec.reason,
      mod: rec.mod,
      reason: rec.reason,
    });
  };

  const byGenre = (keywords: string[]) =>
    popSort(
      mods.filter((m) =>
        m.genres.some((g) => keywords.some((kw) => g.toLowerCase().includes(kw.toLowerCase())))
      )
    );

  const onSale = mods
    .filter((m) => (steamMap[m.slug]?.price?.discountPercent || 0) > 0)
    .sort(
      (a, b) =>
        (steamMap[b.slug]?.price?.discountPercent || 0) -
        (steamMap[a.slug]?.price?.discountPercent || 0)
    );

  const freeGames = popSort(
    mods.filter((m) => steamMap[m.slug]?.price?.isFree || m.estimatedPriceThb === 0)
  );

  const thaiFixMods = popSort(mods.filter((m) => m.modType === "thaifix"));

  const updatedMods = mods
    .filter((m) => Boolean(updateInfoMap[m.slug]))
    .sort((a, b) =>
      (updateInfoMap[b.slug]?.dateIso || "").localeCompare(updateInfoMap[a.slug]?.dateIso || "")
    );

  const horrorMods = byGenre(["สยองขวัญ", "จิตวิทยา"]);
  const adventureStoryMods = byGenre(["เนื้อเรื่อง", "ผจญภัย"]);
  const actionScifiMods = byGenre(["แอ็กชัน", "ไซไฟ"]);
  const mysteryPuzzleMods = byGenre(["ปริศนา", "สืบสวน"]);
  const simCasualMods = byGenre(["จำลอง", "แคชชวล", "ครอบครัว"]);
  const vnIndieMods = byGenre(["นิยายภาพ", "อินดี้"]);
  const topRatedMods = [...mods]
    .filter((m) => (steamMap[m.slug]?.steamReview?.percentPositive || 0) >= 85)
    .sort(
      (a, b) =>
        (steamMap[b.slug]?.steamReview?.percentPositive || 0) -
        (steamMap[a.slug]?.steamReview?.percentPositive || 0)
    );

  // Rhythmic alternation: Single Spotlight -> 2-Up Genre -> 4-Up Category -> Single Spotlight ...
  pushSingleBlock("single-1", 0);

  if (horrorMods.length >= 2) {
    blocks.push({
      id: "pair-horror",
      kind: "pair",
      tag: "GENRE SPOTLIGHT · สยองขวัญ & จิตวิทยา",
      title: "แนะนำแนวสยองขวัญและระทึกขวัญ",
      subtitle: "คัดเกมบรรยากาศหลอน กดดัน พร้อมแปลไทยเก็บอารมณ์ครบทุกโน้ตและบทสนทนา",
      viewAllHref: "/mods?q=สยองขวัญ",
      mods: horrorMods.slice(0, 2),
    });
  }

  if (onSale.length >= 4) {
    blocks.push({
      id: "row-deals",
      kind: "row4",
      tag: "STEAM DEALS · ราคาคุ้มสุดช่วงนี้",
      title: "เกมลดราคาแรงบน Steam ที่มีม็อดไทยแล้ว",
      subtitle: "ช้อปเกมแท้ตอนลดราคาแล้วลงม็อดภาษาไทยฟรีได้ทันที",
      viewAllHref: "/mods?sale=1",
      mods: onSale.slice(0, 4),
    });
  }

  pushSingleBlock("single-2", 2);

  if (adventureStoryMods.length >= 2) {
    blocks.push({
      id: "pair-story",
      kind: "pair",
      tag: "STORY & ADVENTURE · ดื่มด่ำเนื้อเรื่อง",
      title: "แนะนำแนวเนื้อเรื่องและผจญภัย",
      subtitle: "เกมเล่าเรื่องชั้นดี แปลไทยสำนวนธรรมชาติอ่านอินเหมือนดูซับหนัง",
      viewAllHref: "/mods?q=ผจญภัย",
      mods: adventureStoryMods.slice(0, 2),
    });
  }

  if (freeGames.length >= 3) {
    blocks.push({
      id: "row-free",
      kind: "row4",
      tag: "FREE TO PLAY · เล่นฟรี + ม็อดฟรี",
      title: "เกมเล่นฟรีบน Steam พร้อมม็อดภาษาไทย",
      subtitle: "โหลดตัวเกมฟรีและลงม็อดภาษาไทยฟรี 100% ได้เลยไม่ต้องเสียเงิน",
      viewAllHref: "/mods",
      mods: freeGames.slice(0, 4),
    });
  }

  pushSingleBlock("single-3", 4);

  if (actionScifiMods.length >= 2) {
    blocks.push({
      id: "pair-action",
      kind: "pair",
      tag: "ACTION & SCI-FI · มันส์เข้มข้น",
      title: "แนะนำแนวแอ็กชันและไซไฟ",
      subtitle: "ระบบเมนู ทักษะ อาวุธ และข้อมูลในเกมแปลไทยครบอ่านเข้าใจไวกลางไฟต์",
      viewAllHref: "/mods?q=แอ็กชัน",
      mods: actionScifiMods.slice(0, 2),
    });
  }

  if (topRatedMods.length >= 4) {
    blocks.push({
      id: "row-top-rated",
      kind: "row4",
      tag: "TOP RATED · รีวิว Steam ดีเยี่ยม",
      title: "เกมรีวิวแง่บวกสูงสุดบน Steam",
      subtitle: "การันตีความสนุกจากผู้เล่นทั่วโลก พร้อมม็อดไทยคุณภาพสูง",
      viewAllHref: "/mods",
      mods: topRatedMods.slice(0, 4),
    });
  }

  pushSingleBlock("single-4", 6);

  if (mysteryPuzzleMods.length >= 2) {
    blocks.push({
      id: "pair-mystery",
      kind: "pair",
      tag: "PUZZLE & MYSTERY · ไขปริศนา & สืบสวน",
      title: "แนะนำแนวปริศนาและสืบสวน",
      subtitle: "แปลเบาะแส จดหมาย และปริศนาครบถ้วนโดยคงรหัสต้นฉบับไม่เสียความท้าทาย",
      viewAllHref: "/mods?q=สืบสวน",
      mods: mysteryPuzzleMods.slice(0, 2),
    });
  }

  if (simCasualMods.length >= 4) {
    blocks.push({
      id: "row-sim",
      kind: "row4",
      tag: "SIMULATION & COZY · เล่นเพลินสบายตา",
      title: "เกมจำลองสถานการณ์และแคชชวล",
      subtitle: "เกมบริหาร สร้างเมือง และเกมผ่อนคลายพร้อมเมนูไทยอ่านง่าย",
      viewAllHref: "/mods?q=จำลอง",
      mods: simCasualMods.slice(0, 4),
    });
  }

  pushSingleBlock("single-5", 8);

  if (updatedMods.length >= 3) {
    blocks.push({
      id: "row-updated",
      kind: "row4",
      tag: "FRESH UPDATES · ปรับปรุงใหม่ล่าสุด",
      title: "ม็อดที่เพิ่งอัปเดตเวอร์ชันใหม่",
      subtitle: "แก้ไขสระ เกลาสำนวน และอัปเดตรองรับแพตช์ล่าสุดของตัวเกม",
      viewAllHref: "/mods?updated=1",
      mods: updatedMods.slice(0, 4),
    });
  }

  if (vnIndieMods.length >= 4) {
    blocks.push({
      id: "row-indie-vn",
      kind: "row4",
      tag: "INDIE & VISUAL NOVEL · คัดพิเศษ",
      title: "เกมอินดี้และนิยายภาพน่าลอง",
      subtitle: "คัดเกมอินดี้มีเอกลักษณ์ที่ทีม MaTaReaL ตั้งใจเกลาสำนวนให้พิเศษ",
      viewAllHref: "/mods?q=อินดี้",
      mods: vnIndieMods.slice(0, 4),
    });
  }

  pushSingleBlock("single-6", 10);

  if (thaiFixMods.length >= 2) {
    blocks.push({
      id: "pair-thaifix",
      kind: "pair",
      tag: "THAIFIX · แก้สระลอย & ฟอนต์เกมแท้",
      title: "ม็อด ThaiFix ปรับสระและฟอนต์ไทย",
      subtitle: "สำหรับเกมที่มีภาษาไทยในตัวแต่สระลอยหรือฟอนต์อ่านยาก ปรับให้คมชัดอ่านสบายตา",
      viewAllHref: "/mods?type=thaifix",
      mods: thaiFixMods.slice(0, 2),
    });
  }

  // Add extra single spotlights for deep scrolling
  pushSingleBlock("single-7", 12);
  pushSingleBlock("single-8", 14);

  return blocks;
}
