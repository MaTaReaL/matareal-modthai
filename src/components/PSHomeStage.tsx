"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Flame,
  Gamepad2,
  Layers,
  MessageSquarePlus,
  RefreshCw,
  Sparkles,
  Tag,
  Trophy,
  Wrench,
} from "lucide-react";
import type { FilterablePlatform, ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import type { SiteStats } from "@/lib/store";
import type { ResolvedModUpdate } from "@/lib/updates";
import {
  MetacriticLogo,
  OpenCriticLogo,
  StoreLogo,
} from "./BrandIcons";

export interface PSHeroSlide {
  mod: ModEntry;
  badgeLabel: string;
  badgeType: "sale" | "popular" | "latest" | "trending";
}

interface PSHomeStageProps {
  slides: PSHeroSlide[];
  activeIdx: number;
  setActiveIdx: (idx: number) => void;
  paused: boolean;
  setPaused: (v: boolean) => void;
  slideIntervalMs: number;
  downloadCounts: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  updateInfoMap: Record<string, ResolvedModUpdate | null>;
  stats: SiteStats;
  totalMods: number;
  onJumpToLibrary: () => void;
}

function getPcPlatforms(mod: ModEntry): FilterablePlatform[] {
  const out = new Set<FilterablePlatform>();
  for (const s of mod.stores) {
    if (s.platform === "steam" || s.platform === "xbox" || s.platform === "epic") {
      out.add(s.platform);
    }
  }
  return Array.from(out);
}

const BADGE_STYLE: Record<PSHeroSlide["badgeType"], { cls: string; icon: React.ReactNode }> = {
  sale: {
    cls: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
    icon: <Tag className="w-3.5 h-3.5 text-emerald-300" />,
  },
  popular: {
    cls: "bg-sky-500/18 text-sky-100 border-sky-400/38",
    icon: <Trophy className="w-3.5 h-3.5 text-sky-300" />,
  },
  trending: {
    cls: "bg-indigo-500/22 text-indigo-100 border-indigo-400/40",
    icon: <Flame className="w-3.5 h-3.5 text-indigo-300" />,
  },
  latest: {
    cls: "bg-blue-500/20 text-blue-100 border-sky-300/40",
    icon: <Sparkles className="w-3.5 h-3.5 text-sky-300" />,
  },
};

/**
 * 2027 Flagship Hero Stage — PlayStation 5 Home Hub × Apple Spatial Glass.
 * Displays real crisp HD cover artwork with optical obsidian vignettes, spring-driven
 * transitions, live telemetry, and an interactive horizontal PS5 XMB game dock.
 */
export function PSHomeStage({
  slides,
  activeIdx,
  setActiveIdx,
  paused,
  setPaused,
  slideIntervalMs,
  downloadCounts,
  steamMap,
  updateInfoMap,
  stats,
  totalMods,
  onJumpToLibrary,
}: PSHomeStageProps) {
  const safeIdx = Math.min(activeIdx, Math.max(0, slides.length - 1));
  const current = slides[safeIdx];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (slides.length <= 1) return;
      if (e.key === "ArrowRight") {
        setActiveIdx((safeIdx + 1) % slides.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIdx((safeIdx - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [safeIdx, slides.length, setActiveIdx]);

  if (!current) return null;

  const mod = current.mod;
  const st = steamMap[mod.slug];
  const dlCount = downloadCounts[mod.slug] || 0;
  const updateInfo = updateInfoMap[mod.slug];
  const pcPlatforms = getPcPlatforms(mod);
  const mcScore = st?.metacritic?.score ?? mod.critics?.metacriticScore;
  const ocScore = st?.openCritic?.score ?? mod.critics?.openCriticScore;
  const price = st?.price;
  const badge = BADGE_STYLE[current.badgeType];

  const stepSlide = (dir: number) => {
    setActiveIdx((safeIdx + dir + slides.length) % slides.length);
  };

  return (
    <section
      aria-label="ไฮไลต์ม็อดภาษาไทย 2027"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative w-full overflow-hidden border-b border-white/[0.07] bg-[#05070D]"
    >
      {/* Full-bleed crisp HD game art cross-fade with gentle optical drift */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={mod.slug}
            initial={{ opacity: 0, scale: 1.045 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full"
          >
            <Image
              src={mod.media.cover}
              alt={mod.thaiTitle}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center sm:object-[62%_24%]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Optical Midnight Obsidian vignettes for effortless readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(5,7,13,0.96) 0%, rgba(5,7,13,0.84) 36%, rgba(5,7,13,0.42) 70%, rgba(5,7,13,0.52) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,7,13,0.56) 0%, rgba(5,7,13,0.08) 38%, rgba(5,7,13,0.82) 78%, #05070D 100%)",
          }}
        />
        {/* Calm Cobalt-Ice top horizon bloom */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 42% at 75% 18%, rgba(56, 189, 248, 0.14) 0%, transparent 65%)",
          }}
        />
      </div>

      {/* Stage Foreground */}
      <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-6 sm:pb-8 flex flex-col justify-between min-h-[580px] sm:min-h-[620px] lg:min-h-[700px] gap-8 sm:gap-10">
        {/* Top Row: Live Telemetry Status Strip (compact Apple Spatial Glass) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap items-center gap-2 sm:gap-3 px-3.5 py-1.5 rounded-full bg-[#0A0F1C]/72 border border-white/[0.11] backdrop-blur-xl text-[11px] sm:text-xs text-[#CBD5E1] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#38BDF8]" />
              </span>
              <span className="tabular-nums">{stats.onlineNow.toLocaleString("en-US")}</span>
              <span className="text-[#94A3B8] font-normal">ออนไลน์</span>
            </span>
            <span className="h-3 w-px bg-white/12" />
            <span className="inline-flex items-center gap-1.5">
              <Gamepad2 className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span className="font-semibold text-white tabular-nums">{totalMods}</span>
              <span className="text-[#94A3B8] hidden sm:inline">ม็อด</span>
            </span>
            <span className="h-3 w-px bg-white/12 hidden sm:inline-block" />
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span className="font-semibold text-white tabular-nums">
                {stats.totalDownloads.toLocaleString("en-US")}
              </span>
              <span className="text-[#94A3B8]">โหลดรวม</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label="เกมก่อนหน้า"
              className="w-9 h-9 rounded-full bg-[#0A0F1C]/72 hover:bg-[#101729] border border-white/[0.12] hover:border-[#38BDF8]/45 text-slate-200 hover:text-white flex items-center justify-center backdrop-blur-xl transition active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => stepSlide(1)}
              aria-label="เกมถัดไป"
              className="w-9 h-9 rounded-full bg-[#0A0F1C]/72 hover:bg-[#101729] border border-white/[0.12] hover:border-[#38BDF8]/45 text-slate-200 hover:text-white flex items-center justify-center backdrop-blur-xl transition active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Center/Left Featured Game Showcase */}
        <div className="max-w-2xl space-y-4 sm:space-y-5 mt-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={mod.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {/* Status Pills Row */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-md ${badge.cls}`}
                >
                  {badge.icon}
                  {current.badgeLabel}
                </span>

                {mod.modType === "thaifix" && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-400/20 text-amber-200 border border-amber-300/40 backdrop-blur-md">
                    <Wrench className="w-3 h-3" />
                    ThaiFix
                  </span>
                )}

                {mod.series && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/[0.08] text-slate-200 border border-white/[0.14] backdrop-blur-md">
                    <Layers className="w-3 h-3 text-[#7DD3FC]" />
                    {mod.series.name}
                    {mod.series.badgeLabel ? ` · ${mod.series.badgeLabel}` : ""}
                  </span>
                )}

                {updateInfo?.isActiveBadge && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-sky-500/16 text-amber-200 border border-sky-300/30 backdrop-blur-md">
                    <RefreshCw className="w-3 h-3" />
                    อัปเดต {updateInfo.version}
                  </span>
                )}
              </div>

              {/* Bold Display Title */}
              <div className="space-y-2">
                <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-[-0.028em] text-[#F8FAFC] [text-wrap:balance] drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]">
                  {mod.gameTitle}
                </h1>
                <p className="text-sm sm:text-base text-[#CBD5E1] font-medium">
                  {mod.thaiTitle}
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#94A3B8] line-clamp-2 max-w-[60ch]">
                  {mod.shortDescription}
                </p>
              </div>

              {/* Spec, Store, Critic & Price Strip */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs">
                {pcPlatforms.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0A0F1C]/75 border border-white/[0.10] backdrop-blur-md">
                    {pcPlatforms.map((p) => (
                      <StoreLogo key={p} platform={p} className="w-3.5 h-3.5" />
                    ))}
                  </span>
                )}

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0A0F1C]/75 border border-white/[0.10] text-slate-200 font-semibold tabular-nums backdrop-blur-md">
                  {mod.specs.version}
                  <span className="text-white/20">·</span>
                  <span className="text-[#7DD3FC]">{mod.specs.coveragePercent}%</span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0A0F1C]/75 border border-white/[0.10] text-white font-semibold tabular-nums backdrop-blur-md">
                  <Download className="w-3.5 h-3.5 text-[#38BDF8]" />
                  {dlCount.toLocaleString("en-US")}
                </span>

                {typeof mcScore === "number" && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0A0F1C]/75 border border-white/[0.10] text-white font-bold tabular-nums backdrop-blur-md">
                    <MetacriticLogo className="w-3.5 h-3.5" />
                    {mcScore}
                  </span>
                )}

                {typeof ocScore === "number" && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0A0F1C]/75 border border-white/[0.10] text-white font-bold tabular-nums backdrop-blur-md">
                    <OpenCriticLogo className="w-3.5 h-3.5" />
                    {ocScore}
                  </span>
                )}

                {price && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0A0F1C]/75 border border-white/[0.10] tabular-nums backdrop-blur-md">
                    <span className="text-[#94A3B8]">ราคาเกม</span>
                    {price.discountPercent > 0 && (
                      <span className="line-through text-slate-500">{price.initialFormatted}</span>
                    )}
                    <span
                      className={`font-bold ${
                        price.isFree || price.discountPercent > 0
                          ? "text-emerald-300"
                          : "text-white"
                      }`}
                    >
                      {price.finalFormatted}
                    </span>
                  </span>
                )}
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <Link
                  href={`/mods/${mod.slug}`}
                  className="btn-ps-primary inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-2xl text-sm font-bold"
                >
                  <span>เข้าดูและดาวน์โหลดม็อด</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={onJumpToLibrary}
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl text-sm font-semibold text-slate-100 bg-[#0A0F1C]/72 hover:bg-[#101729] border border-white/[0.14] hover:border-[#38BDF8]/45 backdrop-blur-xl transition active:scale-[0.97] cursor-pointer"
                >
                  <span>คลังม็อดทั้งหมด</span>
                  <ArrowDown className="w-4 h-4 text-[#7DD3FC]" />
                </button>

                <Link
                  href="/requests"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl text-sm font-medium text-[#CBD5E1] hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] backdrop-blur-xl transition active:scale-[0.97]"
                >
                  <MessageSquarePlus className="w-4 h-4 text-[#7DD3FC]" />
                  <span>เสนอม็อดไทย</span>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom PlayStation 5 XMB Interactive Game Dock */}
        <div className="space-y-2.5 pt-2">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span className="font-medium tracking-wide uppercase">
              Featured Library · เลือกเกมเพื่อพรีวิว
            </span>
            <span className="tabular-nums text-slate-400">
              {String(safeIdx + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="เลือกเกมไฮไลต์"
            className="flex lg:grid lg:grid-cols-6 gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 snap-x snap-mandatory"
          >
            {slides.map((s, idx) => {
              const isActive = idx === safeIdx;
              const sPrice = steamMap[s.mod.slug]?.price;
              return (
                <button
                  key={s.mod.slug}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative shrink-0 w-[178px] sm:w-[205px] lg:w-auto snap-start group text-left rounded-2xl p-1 transition-all duration-300 cursor-pointer focus-visible:outline-none ${
                    isActive
                      ? "bg-white/[0.11] ring-1 ring-[#38BDF8]/75 shadow-[0_14px_34px_-12px_rgba(56,189,248,0.45)] -translate-y-0.5"
                      : "bg-[#0A0F1C]/58 ring-1 ring-white/[0.09] hover:ring-white/25 hover:bg-[#101729]/80 opacity-80 hover:opacity-100"
                  }`}
                >
                  <div className="relative aspect-video w-full rounded-[13px] overflow-hidden bg-black">
                    <Image
                      src={s.mod.media.cover}
                      alt={s.mod.gameTitle}
                      fill
                      sizes="(max-width: 1024px) 210px, 230px"
                      className={`object-cover transition-transform duration-500 ${
                        isActive ? "scale-[1.03]" : "group-hover:scale-[1.04]"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/96 via-[#05070D]/55 to-transparent" />

                    {sPrice && sPrice.discountPercent > 0 && (
                      <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500 text-slate-950 shadow">
                        -{sPrice.discountPercent}%
                      </span>
                    )}

                    <div className="absolute bottom-1.5 left-2 right-2">
                      <p className="text-[11px] font-bold text-white truncate drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
                        {s.mod.gameTitle}
                      </p>
                      <p className="text-[10px] text-slate-200 truncate drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">{s.badgeLabel}</p>
                    </div>
                  </div>

                  {/* Signature PlayStation DualSense Light Bar beneath active tile */}
                  {isActive && (
                    <motion.div
                      layoutId="ps-dock-lightbar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="mt-1.5 mx-3 h-[3px] rounded-full ps-lightbar overflow-hidden relative"
                    >
                      {!paused && slides.length > 1 && (
                        <motion.span
                          key={`prog-${safeIdx}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: slideIntervalMs / 1000, ease: "linear" }}
                          className="absolute inset-0 origin-left bg-white/70"
                        />
                      )}
                    </motion.div>
                  )}
                  {!isActive && <div className="mt-1.5 h-[3px]" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
