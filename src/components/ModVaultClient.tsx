"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownWideNarrow,
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Check,
  ChevronDown,
  Download,
  ExternalLink,
  Grid2x2,
  Heart,
  LayoutGrid,
  Layers,
  List,
  RefreshCw,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Tag,
  ThumbsUp,
  Wrench,
  X,
} from "lucide-react";
import type { FilterablePlatform, ModCategory, ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import { getModUpdateInfo, type ResolvedModUpdate } from "@/lib/updates";
import { SITE_CONFIG } from "@/data/site";
import { TiltShowcaseCard } from "./motion2027";
import TiltedCard from "./reactbits/TiltedCard";
import FollowButton from "./FollowButton";
import StarBorder from "./reactbits/StarBorder";
import BorderGlow from "./reactbits/BorderGlow";
import GradientText from "./reactbits/GradientText";
import ShinyText from "./reactbits/ShinyText";
import GooeyNav from "./reactbits/GooeyNav";
import RubberSegment from "./reactbits/RubberSegment";
import NeonLogo from "./reactbits/NeonLogo";
import { useLiteMode } from "@/lib/useLiteMode";
import { NexusConfirmLink } from "./NexusConfirmLink";
import {
  MetacriticLogo,
  NexusModsLogo,
  OpenCriticLogo,
  StoreLogo,
} from "./BrandIcons";

export interface VaultInitialParams {
  view?: string;
  type?: string;
  series?: string;
  platform?: string;
  sale?: string;
  updated?: string;
  q?: string;
}

interface ModVaultClientProps {
  mods: ModEntry[];
  downloadCounts: Record<string, number>;
  likeCounts?: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  initialParams?: VaultInitialParams;
}

type ViewMode = "grid3" | "grid4" | "list" | "series";
type TimeWindow = "all" | "7d" | "30d" | "90d";
type SortMode = "latest" | "popular" | "price-asc" | "price-desc" | "rating" | "name";
type PlatformFilter = "all" | FilterablePlatform;
type ModTypeFilter = "all" | ModCategory;

function getEffectivePriceThb(mod: ModEntry, st: LiveSteamData | null | undefined): number {
  if (st?.price) return st.price.isFree ? 0 : st.price.finalPriceThb;
  if (typeof mod.estimatedPriceThb === "number") return mod.estimatedPriceThb;
  return Number.POSITIVE_INFINITY;
}

function getPopularityScore(
  mod: ModEntry,
  downloadCounts: Record<string, number>,
  st: LiveSteamData | null | undefined
): number {
  const webDl = downloadCounts[mod.slug] || 0;
  const nexusDl = mod.nexusDownloads || 0;
  const steamRev = st?.steamReview?.reviewCount || 0;
  return webDl * 3 + nexusDl + Math.round(Math.log10(steamRev + 1) * 8);
}

function getBestRatingScore(mod: ModEntry, st: LiveSteamData | null | undefined): number {
  const mc = st?.metacritic?.score ?? mod.critics?.metacriticScore ?? 0;
  const oc = st?.openCritic?.score ?? mod.critics?.openCriticScore ?? 0;
  const sr = st?.steamReview?.percentPositive ?? 0;
  if (mc > 0 && oc > 0) return Math.round((mc + oc) / 2);
  if (mc > 0) return mc;
  if (oc > 0) return oc;
  return sr;
}

function getPcPlatforms(mod: ModEntry): FilterablePlatform[] {
  const set = new Set<FilterablePlatform>();
  for (const s of mod.stores) {
    if (s.platform === "steam" || s.platform === "xbox" || s.platform === "epic") {
      set.add(s.platform);
    }
  }
  return Array.from(set);
}

const PC_PLATFORM_FILTERS: { id: PlatformFilter; label: string }[] = [
  { id: "all", label: "ทุกแพลตฟอร์ม PC" },
  { id: "steam", label: "Steam" },
  { id: "xbox", label: "Xbox / Game Pass" },
  { id: "epic", label: "Epic Games" },
];

const SORT_OPTIONS: { id: SortMode; label: string }[] = [
  { id: "latest", label: "ล่าสุด" },
  { id: "popular", label: "ยอดนิยม" },
  { id: "price-asc", label: "ราคา: น้อย → มาก" },
  { id: "price-desc", label: "ราคา: มาก → น้อย" },
  { id: "rating", label: "คะแนนรีวิว" },
  { id: "name", label: "ชื่อ A–Z" },
];

/**
 * Visual-first Steam-style flipped card back face:
 * Shows smoothly crossfading real Thai in-game screenshots + compact review/genre pills + Follow.
 * Zero bloated text paragraphs.
 */
function VisualFlippedBack({
  mod,
  steam,
  active,
}: {
  mod: ModEntry;
  steam: LiveSteamData | null | undefined;
  active: boolean;
}) {
  const shots = useMemo(() => {
    const nonCover = mod.media.gallery.filter((g) => g.src !== mod.media.cover);
    const pool = nonCover.length >= 2 ? nonCover : mod.media.gallery;
    return pool.length > 0 ? pool.slice(0, 4).map((g) => g.src) : [mod.media.cover];
  }, [mod.media.cover, mod.media.gallery]);

  const [shotIdx, setShotIdx] = useState(0);
  const wheelLockRef = useRef(0);

  // Listen to 100%-locked card wheel events dispatched by ModVaultClient's capture-phase listener
  useEffect(() => {
    if (shots.length <= 1) return;
    const onCardWheel = (e: Event) => {
      const detail = (e as CustomEvent<{ slug: string; dir: number }>).detail;
      if (!detail || detail.slug !== mod.slug) return;
      const now = performance.now();
      if (now - wheelLockRef.current < 135) return;
      wheelLockRef.current = now;
      setShotIdx((prev) => (prev + detail.dir + shots.length) % shots.length);
    };
    window.addEventListener("matareal-vault-card-wheel", onCardWheel);
    return () => window.removeEventListener("matareal-vault-card-wheel", onCardWheel);
  }, [mod.slug, shots.length]);

  useEffect(() => {
    if (!active || shots.length <= 1) {
      setShotIdx(0);
      return;
    }
    const timer = window.setInterval(() => {
      if (performance.now() - wheelLockRef.current < 2400) return;
      setShotIdx((prev) => (prev + 1) % shots.length);
    }, 1900);
    return () => window.clearInterval(timer);
  }, [active, shots.length]);

  return (
    <div
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: "rotateY(180deg)",
      }}
      className="absolute inset-0 rounded-2xl overflow-hidden bg-[#060913] ring-2 ring-[#69beff]/75 shadow-[0_24px_60px_-14px_rgba(105,190,255,0.48)]"
    >
      {/* Full-aspect smoothly crossfading real Thai in-game screenshots (zero edge crop) */}
      {shots.map((src, idx) => (
        <Image
          key={src}
          src={src}
          alt={mod.thaiTitle}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px"
          className={`object-contain bg-[#04060c] transition-opacity duration-500 ease-out ${
            idx === shotIdx ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Subtle top & bottom gradient scrims so artwork stays star of the show */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050814]/95 via-[#050814]/65 to-transparent"
      />

      {/* Top Compact Steam-Style Telemetry Chips */}
      <div className="absolute top-2.5 inset-x-2.5 z-10 flex items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-1.5">
          <span
            className={`px-2.5 py-0.5 rounded-full backdrop-blur-md text-[10.5px] font-extrabold tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_14px_-2px_rgba(56,189,248,0.55)] ${
              mod.modType === "thaifix"
                ? "bg-gradient-to-r from-amber-300/95 to-orange-400/95 border border-amber-100/70 text-[#1c1002]"
                : "bg-gradient-to-r from-[#0ea5e9]/92 via-[#2563eb]/90 to-[#7c3aed]/90 border border-sky-200/55 text-white"
            }`}
          >
            {mod.modType === "thaifix" ? `ThaiFix · ${mod.specs.version}` : mod.specs.version}
          </span>
          {steam?.steamReview && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#070b17]/78 backdrop-blur-md border border-emerald-400/40 text-[10px] font-bold text-emerald-300 tabular-nums">
              <ThumbsUp className="w-2.5 h-2.5" />
              {steam.steamReview.percentPositive}%
            </span>
          )}
        </div>

        {shots.length > 1 && (
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md">
            {shots.map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === shotIdx ? "w-3.5 bg-[#69beff]" : "w-1 bg-white/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom Compact Genre + Follow Bar (Zero paragraph bloat) */}
      <div className="absolute bottom-2.5 inset-x-2.5 z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 min-w-0 overflow-hidden">
          {mod.genres.slice(0, 2).map((g) => (
            <span
              key={g}
              className="px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-medium text-white/90 truncate"
            >
              {g}
            </span>
          ))}
        </div>
        <div data-stop-flip className="shrink-0">
          <FollowButton kind="mod" targetId={mod.slug} compact />
        </div>
      </div>
    </div>
  );
}

export function ModVaultClient({
  mods,
  downloadCounts,
  likeCounts = {},
  steamMap,
  initialParams,
}: ModVaultClientProps) {
  const router = useRouter();
  const { isFullDesktop } = useLiteMode();
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [flippedSlug, setFlippedSlug] = useState<string | null>(null);

  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const v = initialParams?.view;
    if (v === "grid4" || v === "list" || v === "series") return v;
    return "grid3";
  });
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("all");
  const [sortMode, setSortMode] = useState<SortMode>("latest");
  const [selectedSeries, setSelectedSeries] = useState<string>(initialParams?.series || "all");
  const [selectedModType, setSelectedModType] = useState<ModTypeFilter>(() => {
    const t = initialParams?.type;
    return t === "thaimod" || t === "thaifix" ? t : "all";
  });
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformFilter>(() => {
    const p = initialParams?.platform;
    return p === "steam" || p === "xbox" || p === "epic" ? p : "all";
  });
  const [onlyOnSale, setOnlyOnSale] = useState(initialParams?.sale === "1" || initialParams?.sale === "true");
  const [onlyUpdated, setOnlyUpdated] = useState(initialParams?.updated === "1" || initialParams?.updated === "true");
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState<number | null>(null);
  const [activePriceThumb, setActivePriceThumb] = useState<"min" | "max">("max");
  const [searchQuery, setSearchQuery] = useState(initialParams?.q || "");
  const [genreSearch, setGenreSearch] = useState("");
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const sortMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 100% capture-phase wheel lock whenever mouse cursor hovers ANY pixel of a mod card in /mods
  useEffect(() => {
    const onGlobalWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      const cardEl = target?.closest?.("[data-vault-card]") as HTMLElement | null;
      if (!cardEl) return;
      const slug = cardEl.getAttribute("data-vault-card");
      if (!slug) return;

      // Immediately lock 100% of scroll events to the hovered card — zero page scroll leak!
      e.preventDefault();
      e.stopPropagation();

      setFlippedSlug((prev) => (prev === slug ? prev : slug));
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 1) return;

      window.dispatchEvent(
        new CustomEvent("matareal-vault-card-wheel", {
          detail: { slug, dir: delta > 0 ? 1 : -1 },
        })
      );
    };

    window.addEventListener("wheel", onGlobalWheel, { passive: false, capture: true });
    return () => window.removeEventListener("wheel", onGlobalWheel, { capture: true });
  }, []);

  useEffect(() => {
    if (!sortMenuOpen) return;
    const onDown = (e: PointerEvent) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(e.target as Node)) {
        setSortMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSortMenuOpen(false);
    };
    document.addEventListener("pointerdown", onDown, true);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("keydown", onKey);
    };
  }, [sortMenuOpen]);

  useEffect(() => {
    if (!filterSheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilterSheetOpen(false);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [filterSheetOpen]);

  // Listen to Quick Filter commands from <MorphingDock />
  useEffect(() => {
    const onDockFilter = (e: Event) => {
      const detail = (e as CustomEvent<Record<string, string | boolean>>).detail;
      if (!detail) return;
      if (detail.reset) {
        setSelectedModType("all");
        setSelectedSeries("all");
        setSelectedGenre("all");
        setSelectedPlatform("all");
        setOnlyOnSale(false);
        setOnlyUpdated(false);
        setPriceMin(0);
        setPriceMax(null);
        setSearchQuery("");
        setSortMode("latest");
        setViewMode("grid3");
        return;
      }
      if (detail.onlyOnSale) setOnlyOnSale(true);
      if (detail.modType === "thaifix" || detail.modType === "thaimod") {
        setSelectedModType(detail.modType);
      }
      if (
        detail.platform === "steam" ||
        detail.platform === "xbox" ||
        detail.platform === "epic"
      ) {
        setSelectedPlatform(detail.platform);
      }
      if (detail.viewMode === "series") setViewMode("series");
    };
    window.addEventListener("matareal-vault-filter", onDockFilter);
    return () => window.removeEventListener("matareal-vault-filter", onDockFilter);
  }, []);

  const seriesOptions = useMemo(() => {
    const map = new Map<
      string,
      { id: string; name: string; thaiName?: string; count: number; cover: string }
    >();
    for (const m of mods) {
      if (!m.series) continue;
      const existing = map.get(m.series.id);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(m.series.id, {
          id: m.series.id,
          name: m.series.name,
          thaiName: m.series.thaiName,
          count: 1,
          cover: m.media.cover,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [mods]);

  const genreOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const m of mods) {
      for (const g of m.genres) counts.set(g, (counts.get(g) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "th"));
  }, [mods]);

  const modTypeCounts = useMemo(() => {
    let thaimod = 0;
    let thaifix = 0;
    for (const m of mods) {
      if ((m.modType || "thaimod") === "thaifix") thaifix += 1;
      else thaimod += 1;
    }
    return { thaimod, thaifix };
  }, [mods]);

  const platformCounts = useMemo(() => {
    const counts: Record<FilterablePlatform, number> = { steam: 0, xbox: 0, epic: 0 };
    for (const m of mods) {
      for (const p of getPcPlatforms(m)) counts[p] += 1;
    }
    return counts;
  }, [mods]);

  const updateInfoMap = useMemo(() => {
    const map: Record<string, ResolvedModUpdate | null> = {};
    for (const m of mods) map[m.slug] = getModUpdateInfo(m);
    return map;
  }, [mods]);

  const onSaleCount = useMemo(
    () => mods.filter((m) => (steamMap[m.slug]?.price?.discountPercent || 0) > 0).length,
    [mods, steamMap]
  );

  const updatedModCount = useMemo(
    () => mods.filter((m) => Boolean(updateInfoMap[m.slug])).length,
    [mods, updateInfoMap]
  );

  const priceMaxBound = useMemo(() => {
    let maxVal = 0;
    for (const m of mods) {
      const p = getEffectivePriceThb(m, steamMap[m.slug]);
      if (Number.isFinite(p) && p > maxVal) maxVal = p;
    }
    return Math.max(100, Math.ceil(maxVal));
  }, [mods, steamMap]);

  const freeGameCount = useMemo(
    () => mods.filter((m) => getEffectivePriceThb(m, steamMap[m.slug]) === 0).length,
    [mods, steamMap]
  );

  const effectivePriceMax =
    priceMax === null ? priceMaxBound : Math.max(priceMin, Math.min(priceMax, priceMaxBound));
  const isPriceFiltered = priceMin > 0 || effectivePriceMax < priceMaxBound;

  const filteredMods = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = mods.filter((m) => {
      if (selectedModType !== "all" && (m.modType || "thaimod") !== selectedModType) return false;
      if (selectedSeries !== "all") {
        if (selectedSeries === "standalone") {
          if (m.series) return false;
        } else if (m.series?.id !== selectedSeries) {
          return false;
        }
      }
      if (selectedGenre !== "all" && !m.genres.includes(selectedGenre)) return false;
      if (selectedPlatform !== "all" && !getPcPlatforms(m).includes(selectedPlatform)) return false;
      if (onlyOnSale && (steamMap[m.slug]?.price?.discountPercent || 0) <= 0) return false;
      if (onlyUpdated && !updateInfoMap[m.slug]) return false;
      if (timeWindow !== "all") {
        const refIso = updateInfoMap[m.slug]?.dateIso || m.releasedOrder || "";
        if (!refIso) return false;
        const daysLimit = timeWindow === "7d" ? 7 : timeWindow === "30d" ? 30 : 90;
        const diffDays = (Date.now() - new Date(`${refIso}T00:00:00Z`).getTime()) / 86_400_000;
        if (!Number.isFinite(diffDays) || diffDays > daysLimit) return false;
      }
      if (isPriceFiltered) {
        const p = getEffectivePriceThb(m, steamMap[m.slug]);
        if (!Number.isFinite(p)) return false;
        if (priceMin === effectivePriceMax) {
          if (priceMin === 0 ? p !== 0 : Math.round(p) !== priceMin && Math.abs(p - priceMin) >= 0.01) {
            return false;
          }
        } else if (p < priceMin || p > effectivePriceMax) {
          return false;
        }
      }
      if (q) {
        const hit =
          m.gameTitle.toLowerCase().includes(q) ||
          m.thaiTitle.toLowerCase().includes(q) ||
          m.shortDescription.toLowerCase().includes(q) ||
          m.genres.some((g) => g.toLowerCase().includes(q)) ||
          (m.series?.name.toLowerCase().includes(q) ?? false) ||
          (m.series?.thaiName?.toLowerCase().includes(q) ?? false) ||
          m.tags.some((t) => t.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });

    if (onlyUpdated && sortMode === "latest") {
      return [...list].sort((a, b) =>
        (updateInfoMap[b.slug]?.dateIso || "").localeCompare(updateInfoMap[a.slug]?.dateIso || "")
      );
    }
    if (selectedSeries !== "all" && selectedSeries !== "standalone" && sortMode === "latest") {
      return [...list].sort((a, b) => (a.series?.order ?? 999) - (b.series?.order ?? 999));
    }

    return [...list].sort((a, b) => {
      switch (sortMode) {
        case "popular":
          return (
            getPopularityScore(b, downloadCounts, steamMap[b.slug]) -
            getPopularityScore(a, downloadCounts, steamMap[a.slug])
          );
        case "price-asc": {
          const pa = getEffectivePriceThb(a, steamMap[a.slug]);
          const pb = getEffectivePriceThb(b, steamMap[b.slug]);
          return pa !== pb ? pa - pb : a.gameTitle.localeCompare(b.gameTitle);
        }
        case "price-desc": {
          const pa = Number.isFinite(getEffectivePriceThb(a, steamMap[a.slug]))
            ? getEffectivePriceThb(a, steamMap[a.slug])
            : -1;
          const pb = Number.isFinite(getEffectivePriceThb(b, steamMap[b.slug]))
            ? getEffectivePriceThb(b, steamMap[b.slug])
            : -1;
          return pb !== pa ? pb - pa : a.gameTitle.localeCompare(b.gameTitle);
        }
        case "rating": {
          const ra = getBestRatingScore(a, steamMap[a.slug]);
          const rb = getBestRatingScore(b, steamMap[b.slug]);
          if (ra !== rb) return rb - ra;
          return (
            (steamMap[b.slug]?.steamReview?.reviewCount || 0) -
            (steamMap[a.slug]?.steamReview?.reviewCount || 0)
          );
        }
        case "name":
          return a.gameTitle.localeCompare(b.gameTitle, undefined, { sensitivity: "base" });
        case "latest":
        default:
          return (b.releasedOrder || "").localeCompare(a.releasedOrder || "");
      }
    });
  }, [
    mods,
    searchQuery,
    selectedModType,
    selectedSeries,
    selectedGenre,
    selectedPlatform,
    onlyOnSale,
    onlyUpdated,
    timeWindow,
    updateInfoMap,
    isPriceFiltered,
    priceMin,
    effectivePriceMax,
    sortMode,
    downloadCounts,
    steamMap,
  ]);

  const groupedSections = useMemo(() => {
    const seriesMap = new Map<
      string,
      { id: string; title: string; subtitle?: string; items: ModEntry[] }
    >();
    const standalone: ModEntry[] = [];
    for (const m of filteredMods) {
      if (m.series) {
        const g = seriesMap.get(m.series.id);
        if (g) g.items.push(m);
        else {
          seriesMap.set(m.series.id, {
            id: m.series.id,
            title: m.series.name,
            subtitle: m.series.thaiName,
            items: [m],
          });
        }
      } else {
        standalone.push(m);
      }
    }
    const groups = Array.from(seriesMap.values())
      .map((g) => ({
        ...g,
        items:
          sortMode === "latest"
            ? [...g.items].sort((a, b) => (a.series?.order ?? 99) - (b.series?.order ?? 99))
            : g.items,
      }))
      .sort((a, b) => b.items.length - a.items.length || a.title.localeCompare(b.title));
    if (standalone.length > 0) {
      groups.push({
        id: "standalone",
        title: "เกมเดี่ยว (Standalone Games)",
        subtitle: "รวมม็อดภาษาไทยเกมเดี่ยวครบทุกแนว",
        items: standalone,
      });
    }
    return groups;
  }, [filteredMods, sortMode]);

  const activeFilterCount =
    (selectedModType !== "all" ? 1 : 0) +
    (selectedSeries !== "all" ? 1 : 0) +
    (selectedGenre !== "all" ? 1 : 0) +
    (selectedPlatform !== "all" ? 1 : 0) +
    (onlyOnSale ? 1 : 0) +
    (onlyUpdated ? 1 : 0) +
    (timeWindow !== "all" ? 1 : 0) +
    (isPriceFiltered ? 1 : 0);

  const hasActiveFilter =
    activeFilterCount > 0 || searchQuery.trim().length > 0 || sortMode !== "latest";

  const resetPriceFilter = () => {
    setPriceMin(0);
    setPriceMax(null);
  };

  const resetFilters = () => {
    setSelectedModType("all");
    setSelectedSeries("all");
    setSelectedGenre("all");
    setSelectedPlatform("all");
    setOnlyOnSale(false);
    setOnlyUpdated(false);
    setTimeWindow("all");
    resetPriceFilter();
    setSearchQuery("");
    setSortMode("latest");
  };

  const renderPosterCard = (mod: ModEntry, compact = false) => {
    const count = downloadCounts[mod.slug] || 0;
    const likes = likeCounts[mod.slug] || 0;
    const st = steamMap[mod.slug];
    const pcPlatforms = getPcPlatforms(mod);
    const mcScore = st?.metacritic?.score ?? mod.critics?.metacriticScore;
    const price = st?.price;
    const updateInfo = updateInfoMap[mod.slug];
    const isFlipped = flippedSlug === mod.slug;
    const shortEngine = mod.specs.engine.split("(")[0].trim();

    const handleCardClick = (e: React.MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-stop-flip]")) return;
      router.push(`/mods/${mod.slug}`);
    };

    return (
      <div
        key={mod.slug}
        data-vault-card={mod.slug}
        role="link"
        tabIndex={0}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setFlippedSlug(mod.slug);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") {
            setFlippedSlug((prev) => (prev === mod.slug ? null : prev));
          }
        }}
        onClick={handleCardClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            router.push(`/mods/${mod.slug}`);
          }
        }}
        aria-label={`เปิดหน้าม็อด ${mod.gameTitle}`}
        className="blur-focus-item group block space-y-3 cursor-pointer text-left focus-visible:outline-none"
      >
        <TiltedCard rotateAmplitude={10} scaleOnHover={1.03} glare={!isFlipped} className="w-full">
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative w-full aspect-video rounded-2xl"
          >
            {/* FRONT FACE: Clean 16:9 Cover */}
            <div
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(0deg)",
              }}
              className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden bg-[#0B0D16] ring-1 ring-white/[0.12] transition-all duration-300 group-hover:ring-2 group-hover:ring-white/88 group-hover:shadow-[0_22px_54px_-18px_rgba(0,112,209,0.52)]"
            >
              <Image
                src={mod.media.cover}
                alt={mod.thaiTitle}
                fill
                sizes={
                  compact
                    ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px"
                }
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
              />

              <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-2 pointer-events-none">
                <div className="flex items-center gap-1.5">
                  {mod.modType === "thaifix" && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-black shadow-md">
                      <Wrench className="w-2.5 h-2.5" />
                      ThaiFix
                    </span>
                  )}
                </div>
                {price && price.discountPercent > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-400 text-slate-950 shadow-md">
                    -{price.discountPercent}%
                  </span>
                )}
              </div>
            </div>

            {/* BACK FACE (Hover): Visual-First Crossfading Thai In-Game Screenshots + Compact Chips */}
            <VisualFlippedBack mod={mod} steam={st} active={isFlipped} />
          </motion.div>
        </TiltedCard>

        <div className="px-0.5 space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`font-display font-semibold text-[#F5F5F7] group-hover:text-white transition line-clamp-1 leading-snug ${
                compact ? "text-sm" : "text-[15px] sm:text-base"
              }`}
            >
              {mod.gameTitle}
            </h3>
            {updateInfo && (updateInfo.isActiveBadge || onlyUpdated) && (
              <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold text-[#69beff] mt-0.5">
                <RefreshCw className="w-2.5 h-2.5" />
                {updateInfo.version}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 text-xs text-[#a8abc0] tabular-nums">
            <div className="flex items-center gap-2 min-w-0 truncate">
              <span className="inline-flex items-center gap-1 shrink-0 opacity-85">
                {pcPlatforms.map((p) => (
                  <StoreLogo key={p} platform={p} className="w-3 h-3" />
                ))}
              </span>
              {price ? (
                <span
                  className={
                    price.isFree || price.discountPercent > 0
                      ? "text-emerald-300 font-medium"
                      : "text-[#a8abc0]"
                  }
                >
                  {price.finalFormatted}
                </span>
              ) : (
                <span>{mod.specs.version}</span>
              )}
              {typeof mcScore === "number" && (
                <span className="hidden sm:inline-flex items-center gap-1 text-white/80 font-medium">
                  <MetacriticLogo className="w-2.5 h-2.5" />
                  {mcScore}
                </span>
              )}
            </div>

            <div className="inline-flex items-center gap-2.5 shrink-0">
              {likes > 0 && (
                <span className="inline-flex items-center gap-1 text-rose-300/90">
                  <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
                  {likes.toLocaleString("en-US")}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-white/75">
                <Download className="w-3 h-3 text-[#69beff]" />
                {count.toLocaleString("en-US")}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderListItem = (mod: ModEntry) => {
    const count = downloadCounts[mod.slug] || 0;
    const st = steamMap[mod.slug];
    const pcPlatforms = getPcPlatforms(mod);
    const mcScore = st?.metacritic?.score ?? mod.critics?.metacriticScore;
    const ocScore = st?.openCritic?.score ?? mod.critics?.openCriticScore;
    const price = st?.price;
    const updateInfo = updateInfoMap[mod.slug];

    return (
      <Link
        key={mod.slug}
        href={`/mods/${mod.slug}`}
        className="group flex flex-col sm:flex-row sm:items-center gap-4 py-4 px-3 -mx-3 rounded-2xl border-b border-white/[0.06] hover:bg-white/[0.035] transition"
      >
        <div className="relative w-full sm:w-44 aspect-video rounded-xl overflow-hidden bg-[#0B0D12] shrink-0 ring-1 ring-white/[0.10] group-hover:ring-white/60 transition">
          <Image
            src={mod.media.cover}
            alt={mod.thaiTitle}
            fill
            sizes="(max-width: 640px) 100vw, 176px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {price && price.discountPercent > 0 && (
            <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-400 text-slate-950">
              -{price.discountPercent}%
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-base font-semibold text-[#F5F5F7] group-hover:text-white truncate">
              {mod.gameTitle}
            </h3>
            {mod.modType === "thaifix" && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-200 border border-amber-300/35">
                ThaiFix
              </span>
            )}
            {updateInfo && (updateInfo.isActiveBadge || onlyUpdated) && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#53B1FF]">
                <RefreshCw className="w-3 h-3" /> {updateInfo.version}
              </span>
            )}
          </div>
          <p className="text-xs text-[#A1A1AA] line-clamp-1">{mod.shortDescription}</p>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#6E6E77] pt-0.5">
            <span className="inline-flex items-center gap-1">
              {pcPlatforms.map((p) => (
                <StoreLogo key={p} platform={p} className="w-3 h-3" />
              ))}
            </span>
            <span>{mod.genres.slice(0, 3).join(" · ")}</span>
            {typeof mcScore === "number" && (
              <span className="inline-flex items-center gap-1 text-white/80 font-medium tabular-nums">
                <MetacriticLogo className="w-3 h-3" /> {mcScore}
              </span>
            )}
            {typeof ocScore === "number" && (
              <span className="inline-flex items-center gap-1 text-white/80 font-medium tabular-nums">
                <OpenCriticLogo className="w-3 h-3" /> {ocScore}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 tabular-nums">
          {price && (
            <span
              className={`text-sm font-semibold ${
                price.isFree || price.discountPercent > 0 ? "text-emerald-300" : "text-white"
              }`}
            >
              {price.finalFormatted}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 min-w-[72px] justify-end">
            <Download className="w-3.5 h-3.5 text-[#53B1FF]" />
            {count.toLocaleString("en-US")}
          </span>
          <ArrowUpRight className="w-4 h-4 text-[#6E6E77] group-hover:text-white transition hidden sm:block" />
        </div>
      </Link>
    );
  };

  return (
    <div className="w-full relative z-10 pt-28 sm:pt-32 pb-24">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-7">
        {/* Page Heading with MATAREAL NeonLogo + GradientText + ShinyText */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
          <div className="space-y-1.5">
            {isFullDesktop ? (
              <div className="w-[140px] h-[28px] -ml-1">
                <NeonLogo
                  text="MATAREAL"
                  fontFamily="Plus Jakarta Sans, Anuphan, sans-serif"
                  fontWeight={700}
                  scale={0.72}
                  baseColor="#d8e4ff"
                  colors={["#69beff", "#a78bfa", "#79eac1", "#ffffff"]}
                  heat={0.75}
                  radius={0.35}
                  idle="drift"
                  speed={0.65}
                  interactive
                  className="w-full h-full"
                />
              </div>
            ) : (
              <span className="inline-block font-display font-extrabold text-sm tracking-[0.14em] bg-clip-text text-transparent bg-gradient-to-r from-[#69beff] via-[#a78bfa] to-[#79eac1]">
                MATAREAL
              </span>
            )}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em]">
              <GradientText colors={["#ffffff", "#69beff", "#a78bfa", "#79eac1", "#ffffff"]}>
                คลังม็อดภาษาไทย
              </GradientText>
            </h1>
            <p className="text-sm tabular-nums">
              <ShinyText
                text={
                  filteredMods.length === mods.length
                    ? `แสดงครบทั้ง ${mods.length} เกม · แจกฟรีไม่มีขาย`
                    : `พบ ${filteredMods.length} จาก ${mods.length} เกม`
                }
                speed={4.6}
              />
            </p>
          </div>

          <StarBorder
            as={Link}
            href="/requests"
            color="#69beff"
            speed="5.2s"
            thickness={1.4}
            className="shrink-0 self-start sm:self-auto"
            innerClassName="bg-[#0b0e1c]/88 hover:bg-[#131830]/95 backdrop-blur-xl text-white gap-2 px-5 py-2.5 text-xs font-semibold transition-colors"
          >
            <span>ไม่เจอเกมที่หา? เสนอม็อดไทย</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#69beff]" />
          </StarBorder>
        </div>

        {/* Sleek Command Bar: GooeyNav Category Filter + RubberSegment Time Range */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* GooeyNav Quick Category Filter */}
            <GooeyNav
              ariaLabel="กรองหมวดหมู่ม็อด"
              activeId={
                onlyOnSale
                  ? "sale"
                  : onlyUpdated
                  ? "updated"
                  : selectedModType !== "all"
                  ? selectedModType
                  : "all"
              }
              onSelect={(id) => {
                if (id === "all") {
                  setSelectedModType("all");
                  setOnlyOnSale(false);
                  setOnlyUpdated(false);
                } else if (id === "thaimod" || id === "thaifix") {
                  setSelectedModType(id);
                  setOnlyOnSale(false);
                  setOnlyUpdated(false);
                } else if (id === "sale") {
                  setSelectedModType("all");
                  setOnlyUpdated(false);
                  setOnlyOnSale(true);
                } else if (id === "updated") {
                  setSelectedModType("all");
                  setOnlyOnSale(false);
                  setOnlyUpdated(true);
                }
              }}
              items={[
                { id: "all", label: "ทั้งหมด", badge: mods.length },
                { id: "thaimod", label: "แปลไทย", badge: modTypeCounts.thaimod },
                { id: "thaifix", label: "ThaiFix", badge: modTypeCounts.thaifix },
                ...(onSaleCount > 0 ? [{ id: "sale", label: "ลดราคา", badge: onSaleCount }] : []),
                ...(updatedModCount > 0 ? [{ id: "updated", label: "อัปเดต", badge: updatedModCount }] : []),
              ]}
            />

            {/* RubberSegment Time Window Filter */}
            <RubberSegment
              ariaLabel="กรองตามช่วงเวลา"
              value={timeWindow}
              onChange={setTimeWindow}
              options={[
                { value: "all" as const, label: "ทุกช่วงเวลา" },
                { value: "7d" as const, label: "7 วัน" },
                { value: "30d" as const, label: "30 วัน" },
                { value: "90d" as const, label: "90 วัน" },
              ]}
            />
          </div>

          {/* Right Controls: Inline Search, Sort, RubberSegment View Switcher, BorderGlow Filter Button */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 flex-1">
              <div className="relative flex-1 sm:flex-initial sm:w-56">
                <Search className="w-3.5 h-3.5 text-[#6E6E77] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="กรองชื่อเกม..."
                  className="w-full pl-9 pr-7 py-2 rounded-full text-xs bg-[#0B0D16] border border-white/[0.11] focus:border-[#69beff] text-white placeholder:text-[#70748a] outline-none transition"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="ล้างคำค้น"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E6E77] hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Animated VisionOS Glass Sort Dropdown */}
              <div ref={sortMenuRef} className="relative shrink-0">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSortMenuOpen((o) => !o)}
                  aria-haspopup="listbox"
                  aria-expanded={sortMenuOpen}
                  className={`inline-flex items-center gap-2 pl-3.5 pr-3 py-2 rounded-full text-xs font-semibold border backdrop-blur-xl transition-all cursor-pointer ${
                    sortMenuOpen
                      ? "bg-gradient-to-r from-[#0e7ce8]/25 to-[#6d3ef8]/25 border-[#69beff]/60 text-white shadow-[0_0_22px_-6px_rgba(105,190,255,0.6)]"
                      : "bg-[#0B0D16]/92 hover:bg-[#121728] border-white/[0.12] hover:border-white/25 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                  }`}
                >
                  <ArrowDownWideNarrow className="w-3.5 h-3.5 text-[#69beff]" />
                  <span>{SORT_OPTIONS.find((o) => o.id === sortMode)?.label || "ล่าสุด"}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-white/60 transition-transform duration-200 ${
                      sortMenuOpen ? "rotate-180 text-[#69beff]" : ""
                    }`}
                  />
                </motion.button>

                <AnimatePresence>
                  {sortMenuOpen && (
                    <motion.div
                      role="listbox"
                      aria-label="เรียงลำดับ"
                      initial={{ opacity: 0, y: 6, scale: 0.96, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: 4, scale: 0.96, filter: "blur(4px)" }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 mt-2 w-48 rounded-2xl bg-[#090d1b]/96 backdrop-blur-2xl border border-white/[0.15] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.95),0_0_30px_-12px_rgba(105,190,255,0.3)] p-1.5 z-50"
                    >
                      {SORT_OPTIONS.map((opt) => {
                        const active = sortMode === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="option"
                            aria-selected={active}
                            onClick={() => {
                              setSortMode(opt.id);
                              setSortMenuOpen(false);
                            }}
                            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                              active
                                ? "bg-gradient-to-r from-[#0070d1]/30 to-[#6d3ef8]/25 text-white border border-[#69beff]/35"
                                : "text-[#c4cae0] hover:bg-white/[0.07] hover:text-white border border-transparent"
                            }`}
                          >
                            <span>{opt.label}</span>
                            {active && <Check className="w-3.5 h-3.5 text-[#69beff]" />}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <RubberSegment
                ariaLabel="รูปแบบการแสดงผล"
                value={viewMode}
                onChange={setViewMode}
                options={[
                  { value: "grid3" as const, label: "ตาราง", icon: <LayoutGrid className="w-3.5 h-3.5" /> },
                  { value: "grid4" as const, label: "กระชับ", icon: <Grid2x2 className="w-3.5 h-3.5" /> },
                  { value: "list" as const, label: "รายการ", icon: <List className="w-3.5 h-3.5" /> },
                  { value: "series" as const, label: "ซีรีส์", icon: <Layers className="w-3.5 h-3.5" /> },
                ]}
              />

              <BorderGlow
                as="button"
                type="button"
                onClick={() => setFilterSheetOpen(true)}
                glowColor="#69beff"
                secondaryColor="#a78bfa"
                borderWidth={1.3}
                alwaysVisible={activeFilterCount > 0}
                className="cursor-pointer"
                innerClassName={`gap-2 px-4 py-2 text-xs font-semibold transition-colors ${
                  activeFilterCount > 0
                    ? "bg-[#0070D1] text-white"
                    : "bg-[#0B0D16] hover:bg-[#13182a] text-white"
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>ตัวกรอง</span>
                {activeFilterCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-white/25 text-[10px] font-mono tabular-nums">
                    {activeFilterCount}
                  </span>
                )}
              </BorderGlow>
            </div>
          </div>
        </div>

        {/* Active Filter Dismissible Chips */}
        {hasActiveFilter && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {selectedSeries !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedSeries("all")}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.08] text-white border border-white/15 cursor-pointer"
              >
                <span>
                  ซีรีส์:{" "}
                  {selectedSeries === "standalone"
                    ? "เกมเดี่ยว"
                    : seriesOptions.find((s) => s.id === selectedSeries)?.name || selectedSeries}
                </span>
                <X className="w-3 h-3" />
              </button>
            )}
            {selectedPlatform !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedPlatform("all")}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.08] text-white border border-white/15 cursor-pointer"
              >
                <span>{PC_PLATFORM_FILTERS.find((p) => p.id === selectedPlatform)?.label}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {selectedGenre !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedGenre("all")}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.08] text-white border border-white/15 cursor-pointer"
              >
                <span>{selectedGenre}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {isPriceFiltered && (
              <button
                type="button"
                onClick={resetPriceFilter}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.08] text-white border border-white/15 cursor-pointer tabular-nums"
              >
                <span>
                  ราคา: {priceMin === 0 ? "ฟรี" : `฿${priceMin}`}–฿{effectivePriceMax}
                </span>
                <X className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[#53B1FF] hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>ล้างทั้งหมด</span>
            </button>
          </div>
        )}

        {/* VAULT RESULTS */}
        {filteredMods.length === 0 ? (
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-14 text-center space-y-4">
            <p className="font-display text-lg font-semibold text-white">
              ไม่พบม็อดที่ตรงกับเงื่อนไขที่เลือก
            </p>
            <p className="text-sm text-[#A1A1AA]">
              ลองเปลี่ยนตัวกรอง แพลตฟอร์ม หรือกดล้างทั้งหมดเพื่อดูม็อดทั้ง {mods.length} เกม
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="ps-pill-cta px-6 py-2.5 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>แสดงม็อดทั้งหมด</span>
            </button>
          </div>
        ) : viewMode === "series" ? (
          <div className="space-y-12">
            {groupedSections.map((group) => (
              <div key={group.id} className="space-y-5">
                <div className="flex items-baseline justify-between gap-3 border-b border-white/[0.07] pb-3">
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-[#F5F5F7]">
                      {group.title}
                    </h2>
                    {group.subtitle && (
                      <p className="text-xs text-[#A1A1AA] mt-0.5">{group.subtitle}</p>
                    )}
                  </div>
                  <span className="text-xs font-mono text-[#6E6E77] tabular-nums">
                    {group.items.length} เกม
                  </span>
                </div>
                <div className="blur-focus-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8">
                  {group.items.map((mod) => renderPosterCard(mod, false))}
                </div>
              </div>
            ))}
          </div>
        ) : viewMode === "list" ? (
          <div className="border-t border-white/[0.06]">
            {filteredMods.map((mod) => renderListItem(mod))}
          </div>
        ) : (
          <div
            className={`blur-focus-grid ${
              viewMode === "grid4"
                ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7"
                : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-9"
            }`}
          >
            {filteredMods.map((mod) => renderPosterCard(mod, viewMode === "grid4"))}

            {!hasActiveFilter && (
              <NexusConfirmLink
                href={SITE_CONFIG.nexusProfileUrl}
                title={`โปรไฟล์ Nexus Mods (${SITE_CONFIG.nexusUsername})`}
                className="blur-focus-item group flex-col items-stretch justify-between text-left p-6 rounded-2xl border border-dashed border-white/[0.14] hover:border-[#53B1FF]/60 bg-white/[0.02] hover:bg-white/[0.04] transition min-h-[210px]"
              >
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5A64B]">
                    <NexusModsLogo className="w-4 h-4" />
                    Nexus Mods
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    ม็อดไทยและผลงานทั้งหมดของผม
                  </h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    ติดตามอัปเดตและม็อดอื่นๆ บนโปรไฟล์ {SITE_CONFIG.nexusUsername}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#53B1FF] group-hover:text-white transition">
                  เปิดโปรไฟล์ Nexus Mods <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </NexusConfirmLink>
            )}
          </div>
        )}
      </div>

      {/* 2027 SPATIAL BENTO GLASS ADVANCED FILTER MODAL */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {filterSheetOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setFilterSheetOpen(false)}
                className="fixed inset-0 z-[100] bg-black/78 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
              >
                <motion.aside
                  role="dialog"
                  aria-modal="true"
                  aria-label="ตัวกรองม็อดขั้นสูง"
                  initial={{ opacity: 0, scale: 0.94, y: 16, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.95, y: 12, filter: "blur(8px)" }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-3xl max-h-[88vh] rounded-[28px] bg-[#070b17]/95 backdrop-blur-3xl border border-white/[0.15] shadow-[0_38px_110px_-18px_rgba(0,0,0,0.96),0_0_52px_-16px_rgba(105,190,255,0.28)] flex flex-col overflow-hidden"
                >
                  {/* Luminous top edge */}
                  <div
                    aria-hidden="true"
                    className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#69beff]/85 to-transparent shrink-0"
                  />

                  {/* Sticky Modal Header */}
                  <div className="px-5 sm:px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3 bg-white/[0.015] shrink-0">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#0e7ce8]/25 to-[#6d3ef8]/25 border border-[#69beff]/40 flex items-center justify-center shrink-0">
                        <SlidersHorizontal className="w-4 h-4 text-[#7dd3fc]" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-base sm:text-lg font-bold">
                            <GradientText colors={["#ffffff", "#69beff", "#a78bfa", "#ffffff"]}>
                              ตัวกรองขั้นสูง
                            </GradientText>
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#69beff]/16 text-[#bae6fd] border border-[#69beff]/35 tabular-nums">
                            พบ {filteredMods.length} / {mods.length} เกม
                          </span>
                        </div>
                        <p className="text-[11px] text-[#94a3b8]">
                          เลือกเงื่อนไขที่ต้องการ ผลลัพธ์จะอัปเดตทันที
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {hasActiveFilter && (
                        <button
                          type="button"
                          onClick={() => {
                            resetFilters();
                            setGenreSearch("");
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-rose-200 bg-rose-500/12 hover:bg-rose-500/22 border border-rose-400/30 transition cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span className="hidden sm:inline">ล้างทั้งหมด</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setFilterSheetOpen(false)}
                        aria-label="ปิดตัวกรอง"
                        className="w-9 h-9 rounded-full bg-white/[0.07] hover:bg-white/[0.16] border border-white/[0.1] flex items-center justify-center text-white/80 hover:text-white transition cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Clean 2-Column Bento Body */}
                  <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
                    {/* Row 1: Mod Type + Quick Status | PC Platforms */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Bento Card 1: Mod Type & Special Highlights */}
                      <div className="rounded-2xl bg-white/[0.025] border border-white/[0.08] p-4 space-y-3.5">
                        <div className="flex items-center gap-2 text-xs font-bold text-white">
                          <Wrench className="w-3.5 h-3.5 text-[#69beff]" />
                          <span>ประเภท &amp; ไฮไลต์พิเศษ</span>
                        </div>

                        <RubberSegment
                          ariaLabel="เลือกประเภทม็อด"
                          size="sm"
                          value={selectedModType}
                          onChange={setSelectedModType}
                          options={[
                            { value: "all" as const, label: "ทั้งหมด", badge: mods.length },
                            { value: "thaimod" as const, label: "THAIMOD", badge: modTypeCounts.thaimod },
                            { value: "thaifix" as const, label: "THAIFIX", badge: modTypeCounts.thaifix },
                          ]}
                        />

                        <div className="grid grid-cols-2 gap-2 pt-0.5">
                          <button
                            type="button"
                            onClick={() => setOnlyOnSale((v) => !v)}
                            className={`rounded-xl px-3 py-2.5 border text-left transition flex items-center justify-between gap-2 cursor-pointer ${
                              onlyOnSale
                                ? "bg-emerald-500/20 border-emerald-400/65 text-emerald-100 shadow-[0_0_20px_-6px_rgba(16,185,129,0.55)]"
                                : "bg-white/[0.03] border-white/[0.09] text-[#cbd5e1] hover:border-emerald-400/35 hover:bg-emerald-500/[0.06]"
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                              <Tag className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span>ลดราคา</span>
                            </span>
                            <span className="font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded-md bg-black/30">
                              {onSaleCount}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setOnlyUpdated((v) => !v)}
                            className={`rounded-xl px-3 py-2.5 border text-left transition flex items-center justify-between gap-2 cursor-pointer ${
                              onlyUpdated
                                ? "bg-sky-500/22 border-sky-400/65 text-sky-100 shadow-[0_0_20px_-6px_rgba(56,189,248,0.55)]"
                                : "bg-white/[0.03] border-white/[0.09] text-[#cbd5e1] hover:border-sky-400/35 hover:bg-sky-500/[0.06]"
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                              <RefreshCw className="w-3.5 h-3.5 text-[#69beff] shrink-0" />
                              <span>อัปเดตใหม่</span>
                            </span>
                            <span className="font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded-md bg-black/30">
                              {updatedModCount}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Bento Card 2: PC Platforms (2x2 Visual Store Tiles) */}
                      <div className="rounded-2xl bg-white/[0.025] border border-white/[0.08] p-4 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-bold text-white">
                          <LayoutGrid className="w-3.5 h-3.5 text-[#a78bfa]" />
                          <span>แพลตฟอร์ม PC</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {PC_PLATFORM_FILTERS.map((pf) => {
                            const active = selectedPlatform === pf.id;
                            const count = pf.id === "all" ? mods.length : platformCounts[pf.id];
                            return (
                              <button
                                key={pf.id}
                                type="button"
                                onClick={() => setSelectedPlatform(pf.id)}
                                className={`rounded-xl px-3 py-2.5 border text-left transition flex items-center justify-between gap-2 cursor-pointer ${
                                  active
                                    ? "bg-gradient-to-r from-[#0e7ce8]/30 to-[#6d3ef8]/25 border-[#69beff]/70 text-white shadow-[0_0_22px_-8px_rgba(105,190,255,0.65)]"
                                    : "bg-white/[0.03] border-white/[0.09] text-[#cbd5e1] hover:border-white/25 hover:bg-white/[0.06]"
                                }`}
                              >
                                <span className="inline-flex items-center gap-2 min-w-0">
                                  {pf.id !== "all" ? (
                                    <StoreLogo platform={pf.id} className="w-4 h-4 shrink-0" />
                                  ) : (
                                    <Grid2x2 className="w-3.5 h-3.5 text-[#69beff] shrink-0" />
                                  )}
                                  <span className="text-xs font-semibold truncate">
                                    {pf.id === "all" ? "ทุกแพลตฟอร์ม" : pf.label}
                                  </span>
                                </span>
                                <span className="font-mono text-[10.5px] opacity-80 shrink-0">
                                  {count}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Row 2: Price Range Card */}
                    <div className="rounded-2xl bg-white/[0.025] border border-white/[0.08] p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                          <Banknote className="w-3.5 h-3.5 text-emerald-400" />
                          <span>ช่วงราคาเกม</span>
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#69beff]/12 border border-[#69beff]/30 font-mono text-[11px] font-bold text-[#bae6fd] tabular-nums">
                          {!isPriceFiltered
                            ? "ทุกราคา"
                            : priceMin === 0 && effectivePriceMax === 0
                              ? "เล่นฟรีเท่านั้น"
                              : `${priceMin === 0 ? "ฟรี" : `฿${priceMin}`} — ฿${effectivePriceMax}`}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {[
                          { label: "ทุกราคา", active: !isPriceFiltered, onClick: resetPriceFilter },
                          {
                            label: `เล่นฟรี (${freeGameCount})`,
                            active: priceMin === 0 && effectivePriceMax === 0,
                            onClick: () => {
                              setPriceMin(0);
                              setPriceMax(0);
                            },
                          },
                          ...[200, 500, 1000]
                            .filter((cap) => cap < priceMaxBound)
                            .map((cap) => ({
                              label: `ไม่เกิน ฿${cap}`,
                              active: priceMin === 0 && effectivePriceMax === cap,
                              onClick: () => {
                                setPriceMin(0);
                                setPriceMax(cap);
                              },
                            })),
                        ].map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={preset.onClick}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                              preset.active
                                ? "bg-white text-[#070b17] border-white shadow-sm"
                                : "bg-white/[0.04] border-white/[0.1] text-[#cbd5e1] hover:border-white/30 hover:text-white"
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>

                      <div className="pt-1 space-y-1.5">
                        <div className="relative h-9 px-1.5 flex items-center select-none rounded-full bg-white/[0.03] border border-white/[0.07]">
                          <div className="w-full h-2 rounded-full bg-white/10 relative overflow-hidden">
                            <div
                              className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-[#0e7ce8] via-[#69beff] to-[#a78bfa] shadow-[0_0_14px_rgba(105,190,255,0.65)]"
                              style={{
                                left: `${(priceMin / priceMaxBound) * 100}%`,
                                width: `${Math.max(0, ((effectivePriceMax - priceMin) / priceMaxBound) * 100)}%`,
                              }}
                            />
                          </div>
                          <input
                            type="range"
                            aria-label="ราคาต่ำสุด"
                            min={0}
                            max={priceMaxBound}
                            step={1}
                            value={priceMin}
                            onPointerDown={() => setActivePriceThumb("min")}
                            onChange={(e) => setPriceMin(Math.min(Number(e.target.value), effectivePriceMax))}
                            className={`price-range-input absolute inset-x-1.5 inset-y-0 w-[calc(100%-12px)] h-full ${activePriceThumb === "min" ? "z-30" : "z-20"}`}
                          />
                          <input
                            type="range"
                            aria-label="ราคาสูงสุด"
                            min={0}
                            max={priceMaxBound}
                            step={1}
                            value={effectivePriceMax}
                            onPointerDown={() => setActivePriceThumb("max")}
                            onChange={(e) => {
                              const val = Math.max(Number(e.target.value), priceMin);
                              setPriceMax(val >= priceMaxBound ? null : val);
                            }}
                            className={`price-range-input absolute inset-x-1.5 inset-y-0 w-[calc(100%-12px)] h-full ${activePriceThumb === "min" ? "z-20" : "z-30"}`}
                          />
                        </div>
                        <div className="flex items-center justify-between px-2 font-mono text-[10px] text-[#7e85a3] tabular-nums">
                          <span>ฟรี (฿0)</span>
                          <span>฿{Math.round(priceMaxBound * 0.25)}</span>
                          <span>฿{Math.round(priceMaxBound * 0.5)}</span>
                          <span>฿{priceMaxBound}</span>
                        </div>
                      </div>
                    </div>

                    {/* Row 3: Series Visual Thumbnail Cards */}
                    {seriesOptions.length > 0 && (
                      <div className="rounded-2xl bg-white/[0.025] border border-white/[0.08] p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                            <Layers className="w-3.5 h-3.5 text-[#69beff]" />
                            <span>ซีรีส์เกม</span>
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedSeries("all")}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                                selectedSeries === "all"
                                  ? "bg-white text-[#070b17] border-white"
                                  : "bg-white/[0.04] border-white/[0.1] text-[#cbd5e1] hover:text-white"
                              }`}
                            >
                              ทั้งหมด
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedSeries(selectedSeries === "standalone" ? "all" : "standalone")
                              }
                              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                                selectedSeries === "standalone"
                                  ? "bg-[#0e7ce8] text-white border-[#69beff]"
                                  : "bg-white/[0.04] border-white/[0.1] text-[#cbd5e1] hover:text-white"
                              }`}
                            >
                              เกมเดี่ยว ({mods.filter((m) => !m.series).length})
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {seriesOptions.map((s) => {
                            const active = selectedSeries === s.id;
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => setSelectedSeries(active ? "all" : s.id)}
                                className={`group rounded-xl p-2 border text-left flex items-center gap-2.5 transition cursor-pointer ${
                                  active
                                    ? "bg-[#0e7ce8]/22 border-[#69beff]/75 shadow-[0_0_20px_-8px_rgba(105,190,255,0.65)]"
                                    : "bg-white/[0.03] border-white/[0.08] hover:border-white/25 hover:bg-white/[0.06]"
                                }`}
                              >
                                <div className="relative w-12 aspect-video rounded-lg overflow-hidden bg-black ring-1 ring-white/15 shrink-0">
                                  <Image
                                    src={s.cover}
                                    alt={s.name}
                                    fill
                                    sizes="48px"
                                    className="object-cover"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="text-[11.5px] font-semibold text-white truncate">
                                    {s.name}
                                  </div>
                                  <div className="text-[10px] text-[#94a3b8] font-mono">
                                    {s.count} เกม
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Row 4: Scannable Genres with Quick Search */}
                    <div className="rounded-2xl bg-white/[0.025] border border-white/[0.08] p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                          <Tag className="w-3.5 h-3.5 text-[#a78bfa]" />
                          <span>แนวเกม</span>
                        </span>
                        <div className="relative w-44 sm:w-52">
                          <Search className="w-3 h-3 text-[#70748a] absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={genreSearch}
                            onChange={(e) => setGenreSearch(e.target.value)}
                            placeholder="ค้นหาแนวเกม..."
                            className="w-full pl-8 pr-3 py-1 rounded-full text-[11px] bg-[#060914] border border-white/[0.11] focus:border-[#69beff] text-white placeholder:text-[#64748b] outline-none transition"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedGenre("all")}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                            selectedGenre === "all"
                              ? "bg-white text-[#070b17] border-white"
                              : "bg-white/[0.04] border-white/[0.1] text-[#cbd5e1] hover:border-white/30 hover:text-white"
                          }`}
                        >
                          ทุกแนว
                        </button>
                        {genreOptions
                          .filter(
                            (g) =>
                              !genreSearch.trim() ||
                              g.name.toLowerCase().includes(genreSearch.trim().toLowerCase())
                          )
                          .map((g) => {
                            const active = selectedGenre === g.name;
                            return (
                              <button
                                key={g.name}
                                type="button"
                                onClick={() => setSelectedGenre(active ? "all" : g.name)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                                  active
                                    ? "bg-[#0e7ce8] border-[#69beff] text-white font-semibold shadow-[0_0_16px_-6px_rgba(105,190,255,0.7)]"
                                    : "bg-white/[0.03] border-white/[0.09] text-[#d4d8ec] hover:border-white/30 hover:text-white"
                                }`}
                              >
                                <span>{g.name}</span>
                                <span
                                  className={`font-mono text-[10px] ${
                                    active ? "text-white/85" : "text-[#7e85a3]"
                                  }`}
                                >
                                  {g.count}
                                </span>
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  </div>

                  {/* Sticky Action Footer */}
                  <div className="px-5 sm:px-6 py-4 border-t border-white/[0.08] bg-[#060914]/90 flex flex-wrap items-center justify-between gap-3 shrink-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#94a3b8] min-w-0">
                      {!hasActiveFilter ? (
                        <span>แสดงม็อดทั้งหมด {mods.length} เกม</span>
                      ) : (
                        <>
                          {selectedModType !== "all" && (
                            <button
                              type="button"
                              onClick={() => setSelectedModType("all")}
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.08] text-white hover:bg-rose-500/25 cursor-pointer"
                            >
                              {selectedModType.toUpperCase()} <X className="w-2.5 h-2.5" />
                            </button>
                          )}
                          {selectedPlatform !== "all" && (
                            <button
                              type="button"
                              onClick={() => setSelectedPlatform("all")}
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/18 text-sky-200 hover:bg-rose-500/25 cursor-pointer"
                            >
                              {selectedPlatform.toUpperCase()} <X className="w-2.5 h-2.5" />
                            </button>
                          )}
                          {selectedGenre !== "all" && (
                            <button
                              type="button"
                              onClick={() => setSelectedGenre("all")}
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-violet-500/20 text-violet-200 hover:bg-rose-500/25 cursor-pointer"
                            >
                              {selectedGenre} <X className="w-2.5 h-2.5" />
                            </button>
                          )}
                          {onlyOnSale && (
                            <button
                              type="button"
                              onClick={() => setOnlyOnSale(false)}
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 hover:bg-rose-500/25 cursor-pointer"
                            >
                              ลดราคา <X className="w-2.5 h-2.5" />
                            </button>
                          )}
                          {onlyUpdated && (
                            <button
                              type="button"
                              onClick={() => setOnlyUpdated(false)}
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-200 hover:bg-rose-500/25 cursor-pointer"
                            >
                              อัปเดตใหม่ <X className="w-2.5 h-2.5" />
                            </button>
                          )}
                        </>
                      )}
                    </div>

                    <BorderGlow
                      as="button"
                      type="button"
                      onClick={() => setFilterSheetOpen(false)}
                      glowColor="#69beff"
                      secondaryColor="#a78bfa"
                      borderWidth={1.5}
                      alwaysVisible
                      className="cursor-pointer shrink-0"
                      innerClassName="bg-gradient-to-r from-[#0e7ce8] via-[#2563eb] to-[#6d3ef8] hover:brightness-110 text-white px-6 py-2.5 text-xs sm:text-sm font-bold gap-2 transition-all"
                    >
                      <span>ดูผลลัพธ์ ({filteredMods.length} เกม)</span>
                      <ArrowRight className="w-4 h-4" />
                    </BorderGlow>
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
