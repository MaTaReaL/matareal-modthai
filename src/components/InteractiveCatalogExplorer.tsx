"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Compass,
  Download,
  ExternalLink,
  Flame,
  Sparkles,
  Tag,
  ThumbsUp,
} from "lucide-react";
import type { FilterablePlatform, ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import type { ResolvedModUpdate } from "@/lib/updates";
import { PLANNED_MODS, type PlannedModEntry } from "@/data/plannedMods";
import { SteamLogo, StoreLogo } from "./BrandIcons";
import { TrollDodgeButton } from "./TrollDodgeButton";

interface InteractiveCatalogExplorerProps {
  mods: ModEntry[];
  downloadCounts: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  updateInfoMap: Record<string, ResolvedModUpdate | null>;
}

type ExplorerTabId = "latest" | "popular" | "planned" | "deals";

const TABS: {
  id: ExplorerTabId;
  label: string;
  shortLabel: string;
  icon: typeof Sparkles;
  viewAllHref: string;
}[] = [
  { id: "latest", label: "มาใหม่ล่าสุด", shortLabel: "มาใหม่", icon: Sparkles, viewAllHref: "/mods" },
  { id: "popular", label: "ดาวน์โหลดยอดนิยม", shortLabel: "ยอดนิยม", icon: Flame, viewAllHref: "/mods" },
  { id: "planned", label: "แผนจะทำในอนาคต", shortLabel: "แผนอนาคต", icon: Compass, viewAllHref: "/requests" },
  { id: "deals", label: "ลดราคา & เล่นฟรี", shortLabel: "ลดราคา/ฟรี", icon: Tag, viewAllHref: "/mods?sale=1" },
];

function getPcPlatforms(mod: ModEntry): FilterablePlatform[] {
  const out = new Set<FilterablePlatform>();
  for (const s of mod.stores) {
    if (s.platform === "steam" || s.platform === "xbox" || s.platform === "epic") {
      out.add(s.platform);
    }
  }
  return Array.from(out);
}

function getPreviewScreenshots(mod: ModEntry) {
  const nonCover = mod.media.gallery.filter((img) => img.src !== mod.media.cover);
  const pool = nonCover.length >= 2 ? nonCover : mod.media.gallery;
  if (pool.length === 0) {
    return [{ src: mod.media.cover, alt: mod.thaiTitle, caption: mod.thaiTitle, tag: "Cover" }];
  }
  return pool.slice(0, 3);
}

/**
 * Steam-Inspired Tabbed Split Catalog (Zero redundant section header — starts directly with 4 tabs!)
 * Tabs: มาใหม่ล่าสุด | ดาวน์โหลดยอดนิยม | แผนจะทำในอนาคต | ลดราคา & เล่นฟรี
 * Right panel: Stacked vertical real Thai in-game screenshots (visual-first!)
 */
export function InteractiveCatalogExplorer({
  mods,
  downloadCounts,
  steamMap,
  updateInfoMap,
}: InteractiveCatalogExplorerProps) {
  const [activeTab, setActiveTab] = useState<ExplorerTabId>("latest");

  const modListsByTab = useMemo(() => {
    const latest = [...mods]
      .sort((a, b) => (b.releasedOrder || "").localeCompare(a.releasedOrder || ""))
      .slice(0, 10);

    const popular = [...mods]
      .sort(
        (a, b) =>
          (downloadCounts[b.slug] || 0) +
          (b.nexusDownloads || 0) -
          ((downloadCounts[a.slug] || 0) + (a.nexusDownloads || 0))
      )
      .slice(0, 10);

    const onSale = mods
      .filter((m) => (steamMap[m.slug]?.price?.discountPercent || 0) > 0)
      .sort(
        (a, b) =>
          (steamMap[b.slug]?.price?.discountPercent || 0) -
          (steamMap[a.slug]?.price?.discountPercent || 0)
      );
    const freeGames = mods
      .filter(
        (m) =>
          (steamMap[m.slug]?.price?.discountPercent || 0) === 0 &&
          (steamMap[m.slug]?.price?.isFree || m.estimatedPriceThb === 0)
      )
      .sort((a, b) => (downloadCounts[b.slug] || 0) - (downloadCounts[a.slug] || 0));
    const deals = [...onSale, ...freeGames].slice(0, 10);

    return {
      latest,
      popular,
      deals: deals.length > 0 ? deals : popular,
    };
  }, [mods, downloadCounts, steamMap]);

  const currentModList = activeTab === "planned" ? [] : modListsByTab[activeTab];
  const [selectedSlug, setSelectedSlug] = useState<string>(modListsByTab.latest[0]?.slug || "");
  const [selectedPlannedId, setSelectedPlannedId] = useState<string>(PLANNED_MODS[0]?.id || "");

  useEffect(() => {
    if (activeTab === "planned") {
      if (!PLANNED_MODS.some((p) => p.id === selectedPlannedId)) {
        setSelectedPlannedId(PLANNED_MODS[0]?.id || "");
      }
      return;
    }
    if (!currentModList.some((m) => m.slug === selectedSlug)) {
      setSelectedSlug(currentModList[0]?.slug || "");
    }
  }, [activeTab, currentModList, selectedSlug, selectedPlannedId]);

  const activeMod: ModEntry | null = useMemo(
    () =>
      activeTab === "planned"
        ? null
        : currentModList.find((m) => m.slug === selectedSlug) || currentModList[0] || null,
    [activeTab, currentModList, selectedSlug]
  );

  const activePlanned: PlannedModEntry | null = useMemo(
    () =>
      activeTab === "planned"
        ? PLANNED_MODS.find((p) => p.id === selectedPlannedId) || PLANNED_MODS[0] || null
        : null,
    [activeTab, selectedPlannedId]
  );

  const activeSteam = activeMod ? steamMap[activeMod.slug] : null;
  const activeDownloads = activeMod ? downloadCounts[activeMod.slug] || 0 : 0;
  const activeShots = useMemo(
    () => (activeMod ? getPreviewScreenshots(activeMod) : []),
    [activeMod]
  );
  const currentTabMeta = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <section
      id="quick-explorer"
      aria-label="รายการม็อดแยกตามหมวดหมู่"
      className="relative w-full py-12 sm:py-18 lg:py-20 overflow-x-clip scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.11] to-transparent"
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Direct Steam-Style Horizontal Tab Bar (NO redundant title heading!) */}
        <div
          role="tablist"
          aria-label="หมวดหมู่รายการม็อด"
          className="flex items-center gap-1.5 sm:gap-2 mb-4 overflow-x-auto no-scrollbar pb-1"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                role="tab"
                whileTap={{ scale: 0.96 }}
                aria-selected={isActive}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === "planned") {
                    setSelectedPlannedId(PLANNED_MODS[0]?.id || "");
                  } else {
                    const first = modListsByTab[tab.id][0];
                    if (first) setSelectedSlug(first.slug);
                  }
                }}
                className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-[14px] font-semibold whitespace-nowrap inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0 ${
                  isActive ? "text-white" : "text-[#9da3be] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="explorer-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#0ea5e9]/80 via-[#2563eb]/78 to-[#7c3aed]/75 border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_28px_-8px_rgba(56,189,248,0.7)]"
                  />
                )}
                <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                <span className="relative z-10 sm:hidden">{tab.shortLabel}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Unified Obsidian-Glass Split Panel */}
        <div className="relative rounded-[28px] border border-white/[0.12] bg-[#080b15]/84 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_32px_90px_-28px_rgba(0,0,0,0.94)] overflow-hidden">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#69beff]/60 to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* LEFT 7 COLS: Dense Interactive Rows (flush bottom alignment, zero dead gap) */}
            <div className="lg:col-span-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/[0.08]">
              <div className="divide-y divide-white/[0.06] flex-1">
              {activeTab === "planned"
                ? PLANNED_MODS.slice(0, 10).map((item) => {
                    const isSelected = item.id === activePlanned?.id;
                    return (
                      <a
                        key={item.id}
                        href={item.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setSelectedPlannedId(item.id)}
                        onFocus={() => setSelectedPlannedId(item.id)}
                        className={`group relative flex items-center gap-3 sm:gap-4 px-3.5 sm:px-5 py-3 sm:py-3.5 transition-all duration-200 ${
                          isSelected
                            ? "bg-gradient-to-r from-[#0070d1]/22 via-[#6d3ef8]/12 to-transparent"
                            : "hover:bg-white/[0.04]"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="explorer-active-bar"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            className="hidden lg:block absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-gradient-to-b from-[#fda4af] via-[#fde68a] to-[#69beff] shadow-[0_0_14px_#fde68a]"
                          />
                        )}

                        <div
                          className={`relative w-[106px] sm:w-[138px] aspect-[16/9] rounded-[12px] overflow-hidden shrink-0 bg-black/50 transition-all duration-300 ${
                            isSelected
                              ? "ring-1 ring-amber-200/70 shadow-[0_10px_28px_-10px_rgba(251,191,36,0.4)]"
                              : "ring-1 ring-white/12 group-hover:ring-white/30"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.coverImage}
                            alt={item.gameTitle}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-2 min-w-0">
                            <h3 className="font-display font-semibold text-sm sm:text-[15px] text-white truncate">
                              {item.gameTitle}
                            </h3>
                            {item.featured && (
                              <span className="px-1.5 py-0.5 rounded-md bg-gradient-to-r from-rose-500/80 to-amber-400/80 text-[9.5px] font-bold text-white shrink-0">
                                เป้าหมายหลัก
                              </span>
                            )}
                          </div>
                          <p className="text-[11.5px] text-[#9ca3be] truncate">{item.note}</p>
                          <div className="flex items-center gap-2 text-[11px] text-[#757b96]">
                            <span>{item.genres.slice(0, 3).join(", ")}</span>
                            {item.releaseLabel && (
                              <>
                                <span>·</span>
                                <span>{item.releaseLabel}</span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <span className="px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-[10.5px] font-semibold text-amber-200 whitespace-nowrap">
                            {item.statusLabel}
                          </span>
                          <span className="text-[10px] text-white/45 inline-flex items-center gap-1">
                            {item.storeName} <ExternalLink className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      </a>
                    );
                  })
                : currentModList.map((mod) => {
                    const st = steamMap[mod.slug];
                    const upd = updateInfoMap[mod.slug];
                    const dl = downloadCounts[mod.slug] || 0;
                    const platforms = getPcPlatforms(mod);
                    const price = st?.price;
                    const discount = price?.discountPercent || 0;
                    const isSelected = mod.slug === activeMod?.slug;
                    const isThaiFix = mod.modType === "thaifix";

                    return (
                      <Link
                        key={mod.slug}
                        href={`/mods/${mod.slug}`}
                        onMouseEnter={() => {
                          if (selectedSlug !== mod.slug) setSelectedSlug(mod.slug);
                        }}
                        onFocus={() => {
                          if (selectedSlug !== mod.slug) setSelectedSlug(mod.slug);
                        }}
                        className={`group relative flex items-center gap-3 sm:gap-4 px-3.5 sm:px-5 py-3 sm:py-3.5 transition-all duration-200 ${
                          isSelected
                            ? "bg-gradient-to-r from-[#0070d1]/22 via-[#3b82f6]/12 to-transparent"
                            : "hover:bg-white/[0.04]"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="explorer-active-bar"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            className="hidden lg:block absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-gradient-to-b from-[#69beff] to-[#a78bfa] shadow-[0_0_14px_#69beff]"
                          />
                        )}

                        <div
                          className={`relative w-[106px] sm:w-[138px] aspect-[16/9] rounded-[12px] overflow-hidden shrink-0 bg-black/50 transition-all duration-300 ${
                            isSelected
                              ? "ring-1 ring-[#69beff]/70 shadow-[0_10px_28px_-10px_rgba(105,190,255,0.5)]"
                              : "ring-1 ring-white/12 group-hover:ring-white/30"
                          }`}
                        >
                          <Image
                            src={mod.media.cover}
                            alt={mod.thaiTitle}
                            fill
                            sizes="(max-width: 640px) 106px, 138px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {upd?.isActiveBadge && (
                            <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded-md bg-gradient-to-r from-sky-400 to-blue-600 text-[9px] font-bold text-white leading-none shadow">
                              {upd.version}
                            </span>
                          )}
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-2 min-w-0">
                            <h3
                              className={`font-display font-semibold text-sm sm:text-[15px] truncate transition-colors ${
                                isSelected ? "text-white" : "text-[#e5e7f2] group-hover:text-white"
                              }`}
                            >
                              {mod.gameTitle}
                            </h3>
                            {isThaiFix && (
                              <span className="px-1.5 py-0.5 rounded-md bg-violet-400/20 border border-violet-300/35 text-[9.5px] font-semibold text-violet-200 shrink-0">
                                ThaiFix
                              </span>
                            )}
                          </div>

                          <p className="text-[11.5px] text-[#989eb8] truncate">
                            {mod.genres.slice(0, 3).join(", ")}
                          </p>

                          <div className="flex items-center gap-2.5 text-[11px] text-[#757b96]">
                            {platforms.length > 0 && (
                              <span className="inline-flex items-center gap-1.5">
                                {platforms.map((p) => (
                                  <StoreLogo key={p} platform={p} className="w-3 h-3 opacity-85" />
                                ))}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 truncate">
                              <Clock className="w-3 h-3 shrink-0 opacity-70" />
                              <span className="truncate">{mod.specs.releasedAt}</span>
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col items-end justify-center gap-1 shrink-0 text-right">
                          {price ? (
                            discount > 0 ? (
                              <div className="inline-flex items-center gap-1.5">
                                <span className="px-1.5 py-0.5 rounded-md bg-gradient-to-r from-emerald-400/25 to-teal-400/25 border border-emerald-300/40 text-emerald-300 font-mono font-bold text-[11px] tabular-nums leading-none">
                                  -{discount}%
                                </span>
                                <div className="flex flex-col items-end leading-tight">
                                  <span className="text-[10px] text-white/40 line-through font-mono tabular-nums">
                                    {price.initialFormatted}
                                  </span>
                                  <span className="text-xs sm:text-[13px] font-semibold text-white font-mono tabular-nums">
                                    {price.finalFormatted}
                                  </span>
                                </div>
                              </div>
                            ) : price.isFree ? (
                              <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#0070d1]/25 to-cyan-500/20 border border-[#69beff]/35 text-[11px] font-semibold text-[#bae6fd]">
                                เล่นฟรี
                              </span>
                            ) : (
                              <span className="text-xs sm:text-[13px] font-semibold text-white/90 font-mono tabular-nums">
                                {price.finalFormatted}
                              </span>
                            )
                          ) : (
                            <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[10.5px] font-medium text-[#b5bad4]">
                              ม็อดฟรี
                            </span>
                          )}

                          {dl > 0 && (
                            <span className="inline-flex items-center gap-1 text-[10.5px] font-mono tabular-nums text-[#8187a3]">
                              <Download className="w-2.5 h-2.5 text-[#69beff]/80" />
                              {dl.toLocaleString("en-US")}
                            </span>
                          )}
                        </div>
                      </Link>
                    );
                  })}

              </div>

              <div className="px-4 sm:px-5 py-3.5 bg-white/[0.025] border-t border-white/[0.08] flex items-center justify-between gap-3 mt-auto">
                <span className="text-[11px] text-[#7f87a6]">
                  {activeTab === "planned"
                    ? `${PLANNED_MODS.length} เกมในรายการแผนพัฒนา`
                    : `แสดง ${currentModList.length} จาก ${mods.length} ม็อดทั้งหมด`}
                </span>
                <Link
                  href={currentTabMeta.viewAllHref}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#69beff] hover:text-white transition"
                >
                  <span>{activeTab === "planned" ? "เสนอเกมเพิ่ม" : "ดูทั้งหมด"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* RIGHT 5 COLS: Steam-Style Vertical Stacked Multi-Screenshot Preview Panel */}
            <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-5 xl:p-6 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0070d1]/16 blur-3xl"
              />

              {activeTab === "planned" && activePlanned ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePlanned.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-10 flex flex-col h-full justify-between gap-4"
                  >
                    <div className="space-y-3.5">
                      <div className="space-y-1.5">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/18 border border-amber-300/40 text-[11px] font-semibold text-amber-200">
                          {activePlanned.statusLabel} · ไม่การันตี
                        </span>
                        <h3 className="font-display text-xl font-semibold text-white">
                          {activePlanned.gameTitle}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {activePlanned.genres.map((g) => (
                          <span
                            key={g}
                            className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-[11px] text-[#cfd4ea]"
                          >
                            {g}
                          </span>
                        ))}
                      </div>

                      <div className="relative w-full aspect-[16/9] rounded-[16px] overflow-hidden border border-white/15 bg-black shadow-2xl">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={activePlanned.coverImage}
                          alt={activePlanned.gameTitle}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="rounded-2xl bg-white/[0.045] border border-white/[0.1] p-4 space-y-1">
                        <p className="text-[11px] font-semibold text-amber-200/90">หมายเหตุจากผู้พัฒนา</p>
                        <p className="text-sm text-white leading-relaxed">
                          &ldquo;{activePlanned.note}&rdquo;
                        </p>
                      </div>
                    </div>

                    <a
                      href={activePlanned.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-white-cta w-full h-11 px-5 inline-flex items-center justify-center gap-2 text-[13.5px] font-semibold"
                    >
                      {activePlanned.storeName === "Steam" && <SteamLogo className="w-4 h-4" />}
                      <span>ดูหน้าเกมบน {activePlanned.storeName}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </motion.div>
                </AnimatePresence>
              ) : activeMod ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMod.slug}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex flex-col h-full justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="space-y-1.5">
                        <h3 className="font-display text-xl font-semibold text-white tracking-[-0.02em] leading-snug">
                          {activeMod.gameTitle}
                        </h3>
                        <p className="text-xs text-[#aeb5d1] line-clamp-2 leading-relaxed">
                          {activeMod.shortDescription}
                        </p>
                      </div>

                      {/* Compact Review + Downloads Bar */}
                      <div className="rounded-xl bg-white/[0.04] border border-white/[0.09] px-3 py-2 flex items-center justify-between gap-3 text-xs">
                        {activeSteam?.steamReview ? (
                          <span className="inline-flex items-center gap-1.5 text-[#7dd3fc] font-semibold truncate">
                            <ThumbsUp className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{activeSteam.steamReview.label}</span>
                            <span className="text-white/55 font-mono tabular-nums">
                              ({activeSteam.steamReview.percentPositive}%)
                            </span>
                          </span>
                        ) : (
                          <span className="text-[#9ca2be] truncate">
                            {activeMod.specs.translatedLines.split(/[+(]/)[0].trim()}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 font-mono font-semibold text-white tabular-nums shrink-0">
                          <Download className="w-3.5 h-3.5 text-[#69beff]" />
                          {activeDownloads.toLocaleString("en-US")}
                        </span>
                      </div>

                      {/* Genre Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {activeMod.genres.slice(0, 4).map((g) => (
                          <span
                            key={g}
                            className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-[11px] font-medium text-[#cfd4ea]"
                          >
                            {g}
                          </span>
                        ))}
                      </div>

                      {/* Full-Aspect Vertical Stack of 3 Crisp In-Game Screenshots (Zero Cropping!) */}
                      <div className="space-y-2.5 pt-0.5">
                        {activeShots.map((shot) => (
                          <Link
                            key={shot.src}
                            href={`/mods/${activeMod.slug}`}
                            className="group relative block w-full aspect-[16/9] rounded-[14px] overflow-hidden border border-white/14 hover:border-[#69beff]/60 bg-[#04060c] shadow-[0_14px_34px_-14px_rgba(0,0,0,0.85)] transition"
                          >
                            <Image
                              src={shot.src}
                              alt={shot.alt}
                              fill
                              sizes="440px"
                              className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <TrollDodgeButton chance={0.25} className="w-full">
                      <Link
                        href={`/mods/${activeMod.slug}`}
                        className="pill-white-cta w-full h-10 px-5 inline-flex items-center justify-center gap-2 text-[13px] font-semibold"
                      >
                        <span>ดูม็อด</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </TrollDodgeButton>
                  </motion.div>
                </AnimatePresence>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
