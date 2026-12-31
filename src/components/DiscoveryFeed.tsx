"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Loader2,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
} from "lucide-react";
import type { ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import type { ResolvedModUpdate } from "@/lib/updates";
import {
  buildDiscoveryFeedBlocks,
  computeRecommendations,
  readLocalModHistory,
  type DiscoveryBlock,
  type LocalModHistory,
  type RecommendedModItem,
} from "@/lib/recommendations";
import { useUserAuth } from "./UserAuthProvider";
import { StoreLogo, ThaiFlagIcon } from "./BrandIcons";
import { UltraSmoothItem, UltraSmoothReveal } from "./UltraSmoothReveal";
import { TrollDodgeButton } from "./TrollDodgeButton";
import GradientText from "./reactbits/GradientText";
import ShinyText from "./reactbits/ShinyText";
import { playUiSound } from "@/lib/soundEffects";

interface DiscoveryFeedProps {
  mods: ModEntry[];
  downloadCounts: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  updateInfoMap: Record<string, ResolvedModUpdate | null>;
}

function getModShots(mod: ModEntry) {
  const nonCover = mod.media.gallery.filter((g) => g.src !== mod.media.cover);
  const pool = nonCover.length >= 2 ? nonCover : mod.media.gallery;
  if (pool.length === 0) {
    return [{ src: mod.media.cover, alt: mod.thaiTitle, caption: mod.thaiTitle, tag: "Cover" }];
  }
  return pool.slice(0, 4);
}

/**
 * Sleek MaTaReaL 2027 Hover-Preview Mod Card:
 * - On mouse hover: smoothly crossfades in-game screenshots (500ms) AND fans out
 *   3 mini screenshot cards like a physical folder so multiple in-game scenes show at once!
 * - 1 single click navigates straight to /mods/[slug].
 */
function HoverPreviewModCard({
  mod,
  steam,
  downloads,
  reason,
  size = "compact",
}: {
  mod: ModEntry;
  steam: LiveSteamData | null | undefined;
  downloads: number;
  reason?: string;
  size?: "compact" | "wide";
}) {
  const [hovered, setHovered] = useState(false);
  const [shotIdx, setShotIdx] = useState(0);
  const shotIdxRef = useRef(0);
  shotIdxRef.current = shotIdx;
  const cardRef = useRef<HTMLAnchorElement>(null);
  const wheelLockRef = useRef(0);
  const shots = useMemo(() => getModShots(mod), [mod]);
  const price = steam?.price;
  const discount = price?.discountPercent || 0;
  const isThaiFix = mod.modType === "thaifix";

  // Boundary-aware mouse-wheel screenshot cycling: releases to page scroll at first/last shot!
  useEffect(() => {
    const el = cardRef.current;
    if (!el || !hovered || shots.length <= 1) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 2) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const cur = shotIdxRef.current;
      if ((dir > 0 && cur >= shots.length - 1) || (dir < 0 && cur <= 0)) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const now = performance.now();
      if (now - wheelLockRef.current < 150) return;
      wheelLockRef.current = now;
      const next = cur + dir;
      shotIdxRef.current = next;
      setShotIdx(next);
      playUiSound("wheel_shot", { markExplicit: false });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [hovered, shots.length]);

  useEffect(() => {
    if (!hovered || shots.length <= 1) {
      setShotIdx(0);
      return;
    }
    const timer = window.setInterval(() => {
      if (performance.now() - wheelLockRef.current < 2400) return;
      setShotIdx((prev) => (prev + 1) % shots.length);
    }, 2100);
    return () => window.clearInterval(timer);
  }, [hovered, shots.length]);

  const fanShots = shots.slice(0, 3);

  return (
    <Link
      ref={cardRef}
      href={`/mods/${mod.slug}`}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      className="group relative flex flex-col rounded-[22px] border border-white/[0.11] hover:border-[#69beff]/65 bg-[#080c17]/88 backdrop-blur-xl shadow-[0_20px_54px_-24px_rgba(0,0,0,0.92)] hover:shadow-[0_28px_68px_-16px_rgba(0,112,209,0.4),0_20px_54px_-24px_rgba(0,0,0,0.95)] transition-all duration-300 hover:-translate-y-1.5 hover:z-30 active:scale-[0.985]"
    >
      {/* Fanned Multi-Screenshot Deck Emerging Above Card (Folder-style hover preview!) */}
      <AnimatePresence>
        {hovered && fanShots.length >= 2 && (
          <div
            aria-hidden="true"
            className="hidden md:flex pointer-events-none absolute -top-[74px] inset-x-0 z-30 items-end justify-center gap-1.5 px-2"
          >
            {fanShots.map((shot, i) => {
              const centerOffset = i - (fanShots.length - 1) / 2;
              const rot = centerOffset * 8;
              const lift = Math.abs(centerOffset) * 7;
              const isCurrent = i === shotIdx % fanShots.length;
              return (
                <motion.div
                  key={shot.src}
                  initial={{ opacity: 0, y: 36, scale: 0.72, rotate: 0 }}
                  animate={{
                    opacity: 1,
                    y: lift,
                    scale: isCurrent ? 1.07 : 0.96,
                    rotate: rot,
                  }}
                  exit={{ opacity: 0, y: 26, scale: 0.78, rotate: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 24,
                    delay: i * 0.035,
                  }}
                  className={`relative w-[34%] aspect-[16/9] rounded-[11px] overflow-hidden bg-[#04060c] shadow-[0_16px_34px_rgba(0,0,0,0.92)] ${
                    isCurrent
                      ? "ring-2 ring-[#69beff] z-20"
                      : "ring-1 ring-white/30 z-10 opacity-90"
                  }`}
                >
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    sizes="140px"
                    className="object-contain"
                  />
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* 16:9 Media Stage with Smooth 500ms Crossfade */}
      <div className="relative w-full aspect-[16/9] rounded-t-[21px] overflow-hidden bg-[#050710]">
        {/* Base Cover */}
        <Image
          src={mod.media.cover}
          alt={mod.thaiTitle}
          fill
          sizes={size === "wide" ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 84vw, 25vw"}
          className={`object-cover transition-all duration-500 ease-out ${
            hovered ? "opacity-0 scale-105" : "opacity-100 scale-100"
          }`}
        />
        {/* Smoothly Crossfading Full-Aspect In-Game Screenshots */}
        {shots.map((shot, idx) => (
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            fill
            sizes={size === "wide" ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 84vw, 25vw"}
            className={`object-contain bg-[#04060c] transition-opacity duration-500 ease-out ${
              hovered && idx === shotIdx
                ? "opacity-100"
                : "opacity-0"
            }`}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080c17] via-transparent to-black/25" />

        {/* Top Badges */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#070a14]/75 backdrop-blur-md border border-white/15 text-[10px] font-semibold text-white/90">
            <ThaiFlagIcon className="w-3.5 h-2.5" />
            <span>{isThaiFix ? "ThaiFix" : "ม็อดไทย"}</span>
          </span>
          {discount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 text-[#031a12] font-mono font-extrabold text-[10.5px] tabular-nums shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_6px_16px_-3px_rgba(16,185,129,0.65)]">
              -{discount}%
            </span>
          )}
        </div>

        {/* Hover Screenshot Cycle Progress Dots */}
        {hovered && shots.length > 1 && (
          <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md">
            {shots.map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === shotIdx ? "w-4 bg-[#69beff]" : "w-1 bg-white/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Card Body (Concise — Clean Title + Short Description) */}
      <div className={`${size === "wide" ? "p-4 sm:p-5" : "p-3.5"} flex-1 flex flex-col justify-between gap-2.5`}>
        <div className="space-y-1">
          <h3
            className={`font-display font-semibold text-white truncate group-hover:text-[#bae6fd] transition-colors ${
              size === "wide" ? "text-base sm:text-[17px]" : "text-sm"
            }`}
          >
            {mod.gameTitle}
          </h3>
          <p className="text-[11px] text-[#9aa1bc] line-clamp-1">
            {mod.shortDescription}
          </p>
        </div>

        {/* Compact Genre & Review Row */}
        <div className="flex flex-wrap items-center gap-1.5">
          {mod.genres.slice(0, size === "wide" ? 3 : 2).map((g) => (
            <span
              key={g}
              className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.09] text-[10px] text-[#cbd0e6]"
            >
              {g}
            </span>
          ))}
          {steam?.steamReview && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#0070d1]/25 to-cyan-500/20 border border-[#69beff]/35 text-[10px] text-[#7dd3fc] font-medium">
              <ThumbsUp className="w-2.5 h-2.5" />
              {steam.steamReview.percentPositive}%
            </span>
          )}
        </div>

        {/* Bottom Price + Downloads Row */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.07] text-xs">
          <div className="inline-flex items-center gap-1.5 text-[11px] text-[#8d94b2] font-mono tabular-nums">
            <Download className="w-3 h-3 text-[#69beff]" />
            <span>{downloads.toLocaleString("en-US")}</span>
          </div>

          {price ? (
            discount > 0 ? (
              <div className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <span className="text-[10.5px] text-white/40 line-through">
                  {price.initialFormatted}
                </span>
                <span className="font-semibold text-emerald-300">{price.finalFormatted}</span>
              </div>
            ) : price.isFree ? (
              <span className="font-semibold text-[#7dd3fc]">เล่นฟรี</span>
            ) : (
              <span className="font-mono font-semibold text-white/90">{price.finalFormatted}</span>
            )
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#69beff]">
              <span>ดูม็อด</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

/**
 * Single-Game Rich Editorial Spotlight Block (inspired by Video 2's single-game deep cards
 * in MaTaReaL 2027 Obsidian × Sapphire × Glass aesthetic).
 */
function SingleGameSpotlightBlock({
  block,
  steam,
  downloads,
}: {
  block: Extract<DiscoveryBlock, { kind: "single" }>;
  steam: LiveSteamData | null | undefined;
  downloads: number;
}) {
  const { mod, reason } = block;
  const shots = useMemo(() => getModShots(mod), [mod]);
  const [activeShotIdx, setActiveShotIdx] = useState<number | null>(null);
  const activeShotRef = useRef<number | null>(null);
  activeShotRef.current = activeShotIdx;
  const heroStageRef = useRef<HTMLAnchorElement>(null);
  const wheelLockRef = useRef(0);
  const price = steam?.price;
  const discount = price?.discountPercent || 0;

  useEffect(() => {
    const el = heroStageRef.current;
    if (!el || shots.length <= 1) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 2) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const cur = activeShotRef.current === null ? 0 : activeShotRef.current;
      if ((dir > 0 && cur >= shots.length - 1) || (dir < 0 && cur <= 0)) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const now = performance.now();
      if (now - wheelLockRef.current < 150) return;
      wheelLockRef.current = now;
      const next = cur + dir;
      activeShotRef.current = next;
      setActiveShotIdx(next);
      playUiSound("wheel_shot", { markExplicit: false });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [shots.length]);

  const mainSrc =
    activeShotIdx !== null && shots[activeShotIdx] ? shots[activeShotIdx].src : mod.media.cover;
  const mainCaption =
    activeShotIdx !== null && shots[activeShotIdx]
      ? shots[activeShotIdx].caption
      : mod.thaiTitle;

  const pcPlatforms = mod.stores
    .map((s) => s.platform)
    .filter((p): p is "steam" | "xbox" | "epic" => p === "steam" || p === "xbox" || p === "epic")
    .filter((p, idx, arr) => arr.indexOf(p) === idx);

  return (
    <article className="relative rounded-[26px] border border-white/[0.12] bg-[#080b16]/86 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_80px_-28px_rgba(0,0,0,0.94)] overflow-hidden p-4 sm:p-6">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#69beff]/55 to-transparent"
      />

      {/* Top Row: Clean Title + Status + Genre Pills */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4 pb-3.5 border-b border-white/[0.08]">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-extrabold tracking-wide leading-none shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_18px_-4px_rgba(56,189,248,0.55)] ${
                mod.modType === "thaifix"
                  ? "bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 text-[#1b1102] border border-amber-100/70"
                  : "bg-gradient-to-r from-[#38bdf8] via-[#3b82f6] to-[#7c3aed] text-white border border-sky-200/50"
              }`}
            >
              <span className="translate-y-[0.5px]">
                {mod.modType === "thaifix" ? `ThaiFix · ${mod.specs.version}` : mod.specs.version}
              </span>
            </span>
            <span className="text-[11.5px] text-[#9aa1be]">
              {mod.specs.engine.split("(")[0].trim()} · {mod.specs.translatedLines.split(/[+(]/)[0].trim()}
            </span>
          </div>
          <Link
            href={`/mods/${mod.slug}`}
            className="font-display text-xl sm:text-2xl font-semibold text-white hover:text-[#69beff] transition-colors tracking-[-0.02em] block truncate"
          >
            {mod.gameTitle}
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {mod.genres.slice(0, 4).map((g) => (
            <span
              key={g}
              className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-[11px] font-medium text-[#cfd4ea]"
            >
              {g}
            </span>
          ))}
        </div>
      </div>

      {/* Main Split: Left Large Preview Stage | Right 2x2 In-Game Screenshots + Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left 7 cols: Hero Cover / Active Hovered or Wheel-Cycled Screenshot (Full Aspect Ratio) */}
        <Link
          ref={heroStageRef}
          href={`/mods/${mod.slug}`}
          className="lg:col-span-7 group relative block w-full aspect-[16/9] rounded-[18px] overflow-hidden border border-white/15 hover:border-[#69beff]/60 bg-[#04060c] shadow-[0_22px_54px_-18px_rgba(0,0,0,0.92)] transition-all"
        >
          <Image
            src={mainSrc}
            alt={mainCaption}
            fill
            sizes="(max-width: 1024px) 100vw, 56vw"
            className={`${activeShotIdx !== null ? "object-contain" : "object-cover"} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="pointer-events-none absolute bottom-3 inset-x-3.5 flex items-center justify-between gap-3">
            <span className="text-xs text-white/90 truncate drop-shadow">{mainCaption}</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[10.5px] font-semibold text-white shrink-0">
              <ShieldCheck className="w-3 h-3 text-[#69beff]" />
              <span>ดูม็อด</span>
            </span>
          </div>
        </Link>

        {/* Right 5 cols: 2x2 Hoverable Screenshot Grid + Summary + Telemetry + CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
          {shots.length > 0 && (
            <div
              onMouseLeave={() => setActiveShotIdx(null)}
              className="grid grid-cols-2 gap-2"
            >
              {shots.slice(0, 4).map((shot, idx) => {
                const active = activeShotIdx === idx;
                return (
                  <Link
                    key={shot.src}
                    href={`/mods/${mod.slug}`}
                    onMouseEnter={() => setActiveShotIdx(idx)}
                    className={`relative aspect-[16/9] rounded-[12px] overflow-hidden bg-[#04060c] transition-all ${
                      active
                        ? "ring-2 ring-[#69beff] scale-[1.02] opacity-100"
                        : "ring-1 ring-white/14 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 1024px) 46vw, 20vw"
                      className="object-contain"
                    />
                  </Link>
                );
              })}
            </div>
          )}

          <p className="text-xs text-[#aeb4cf] line-clamp-2 leading-relaxed">
            {mod.shortDescription}
          </p>

          {/* Compact Telemetry + Price + Direct CTA */}
          <div className="pt-2.5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-xs text-[#9ca2be]">
              {pcPlatforms.length > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  {pcPlatforms.map((p) => (
                    <StoreLogo key={p} platform={p} className="w-3.5 h-3.5" />
                  ))}
                </span>
              )}
              {steam?.steamReview && (
                <span className="inline-flex items-center gap-1 text-[#7dd3fc] font-medium">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  {steam.steamReview.percentPositive}%
                </span>
              )}
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <Download className="w-3 h-3 text-[#69beff]" />
                {downloads.toLocaleString("en-US")}
              </span>
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              {price && (
                discount > 0 ? (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-300 font-bold">
                      -{discount}%
                    </span>
                    <span className="text-white font-semibold">{price.finalFormatted}</span>
                  </span>
                ) : (
                  <span className="text-xs font-mono font-semibold text-white/90">
                    {price.isFree ? "เล่นฟรี" : price.finalFormatted}
                  </span>
                )
              )}

              <TrollDodgeButton chance={0.25}>
                <Link
                  href={`/mods/${mod.slug}`}
                  className="pill-white-cta px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span>ดูม็อด</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </TrollDodgeButton>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Personalized "แนะนำโดยอ้างอิงจากเกมที่คุณโหลด" + Progressive Deep Discovery Feed
 * Built in MaTaReaL 2027 Obsidian × Sapphire × VisionOS Glass aesthetic.
 */
export function DiscoveryFeed({
  mods,
  downloadCounts,
  steamMap,
  updateInfoMap,
}: DiscoveryFeedProps) {
  const { profile } = useUserAuth();
  const [localHistory, setLocalHistory] = useState<LocalModHistory>({ downloaded: [], viewed: [] });
  const [recPage, setRecPage] = useState(0);
  const [visibleBlockCount, setVisibleBlockCount] = useState(4);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalHistory(readLocalModHistory());
  }, []);

  const signals = useMemo(() => {
    const profileDl = (profile.downloadedMods || []).map((x) => x.slug);
    const profileUsed = (profile.usedMods || []).map((x) => x.slug);
    const profileFollowed = profile.followedMods || [];

    const dedupe = (arr: string[]) => Array.from(new Set(arr.filter(Boolean)));
    return {
      downloadedSlugs: dedupe([...profileDl, ...localHistory.downloaded]),
      followedSlugs: dedupe(profileFollowed),
      viewedSlugs: dedupe([...profileUsed, ...localHistory.viewed]),
    };
  }, [profile.downloadedMods, profile.usedMods, profile.followedMods, localHistory]);

  const { items: recItems, hasPersonalSignals, seedMods } = useMemo(
    () => computeRecommendations(mods, downloadCounts, steamMap, signals),
    [mods, downloadCounts, steamMap, signals]
  );

  const feedBlocks = useMemo(
    () => buildDiscoveryFeedBlocks(mods, downloadCounts, steamMap, updateInfoMap, recItems),
    [mods, downloadCounts, steamMap, updateInfoMap, recItems]
  );

  // Progressive scroll expansion (smoothly loads batches as user scrolls down)
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || visibleBlockCount >= feedBlocks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleBlockCount((prev) => Math.min(feedBlocks.length, prev + 3));
        }
      },
      { rootMargin: "320px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visibleBlockCount, feedBlocks.length]);

  const recPerPage = 4;
  const topRecPool = recItems.slice(0, 12);
  const totalRecPages = Math.max(1, Math.ceil(topRecPool.length / recPerPage));
  const safeRecPage = Math.min(recPage, totalRecPages - 1);
  const activeRecSlice: RecommendedModItem[] = topRecPool.slice(
    safeRecPage * recPerPage,
    safeRecPage * recPerPage + recPerPage
  );

  const visibleBlocks = feedBlocks.slice(0, visibleBlockCount);
  const hasMoreBlocks = visibleBlockCount < feedBlocks.length;

  return (
    <div className="relative w-full">
      {/* SECTION A: Personalized "แนะนำสำหรับคุณ" */}
      <section
        id="for-you"
        aria-label="แนะนำสำหรับคุณ"
        className="relative w-full py-14 sm:py-20 overflow-x-clip scroll-mt-24"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.11] to-transparent"
        />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-semibold tracking-[-0.03em] leading-tight">
              <GradientText colors={["#ffffff", "#69beff", "#c4b5fd", "#ffffff"]}>
                แนะนำสำหรับคุณ
              </GradientText>
            </h2>

            {totalRecPages > 1 && (
              <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                {Array.from({ length: totalRecPages }).map((_, idx) => {
                  const active = idx === safeRecPage;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setRecPage(idx)}
                      aria-label={`ชุดแนะนำที่ ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? "w-8 bg-gradient-to-r from-[#69beff] to-[#a78bfa] shadow-[0_0_14px_rgba(105,190,255,0.65)]"
                          : "w-2 bg-white/22 hover:bg-white/45"
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={safeRecPage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
            >
              {activeRecSlice.map((rec, idx) => (
                <UltraSmoothItem key={rec.mod.slug} index={idx} stepDelay={0.07}>
                  <HoverPreviewModCard
                    mod={rec.mod}
                    steam={steamMap[rec.mod.slug]}
                    downloads={downloadCounts[rec.mod.slug] || 0}
                  />
                </UltraSmoothItem>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION B: Deep Scrollable Discovery Feed (Single-Game Spotlights + Genre & Category Rows) */}
      <section
        id="discovery-stream"
        aria-label="สำรวจเพิ่มเติมสำหรับคุณ"
        className="relative w-full py-12 sm:py-16 overflow-x-clip scroll-mt-24"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.11] to-transparent"
        />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-16">
          {/* Feed Intro Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-semibold tracking-[-0.03em] leading-tight">
              <GradientText colors={["#ffffff", "#69beff", "#79eac1", "#ffffff"]}>
                สำรวจเพิ่มเติม
              </GradientText>
            </h2>

            <Link
              href="/mods"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] active:scale-95 border border-white/[0.12] hover:border-white/25 text-xs font-semibold text-white/90 hover:text-white transition"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#69beff]" />
            </Link>
          </div>

          {/* Progressive Mixed Feed Blocks */}
          <div className="space-y-10 sm:space-y-14">
            {visibleBlocks.map((block) => {
              if (block.kind === "single") {
                return (
                  <UltraSmoothReveal key={block.id}>
                    <SingleGameSpotlightBlock
                      block={block}
                      steam={steamMap[block.mod.slug]}
                      downloads={downloadCounts[block.mod.slug] || 0}
                    />
                  </UltraSmoothReveal>
                );
              }

              return (
                <UltraSmoothReveal key={block.id} className="space-y-4 sm:space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-[-0.02em]">
                      {block.title}
                    </h3>
                    <Link
                      href={block.viewAllHref}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7dd3fc] hover:text-white transition shrink-0"
                    >
                      <span>ดูทั้งหมด</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {block.kind === "pair" ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                      {block.mods.map((m, idx) => (
                        <UltraSmoothItem key={m.slug} index={idx} stepDelay={0.08}>
                          <HoverPreviewModCard
                            mod={m}
                            steam={steamMap[m.slug]}
                            downloads={downloadCounts[m.slug] || 0}
                            size="wide"
                          />
                        </UltraSmoothItem>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                      {block.mods.map((m, idx) => (
                        <UltraSmoothItem key={m.slug} index={idx} stepDelay={0.065}>
                          <HoverPreviewModCard
                            mod={m}
                            steam={steamMap[m.slug]}
                            downloads={downloadCounts[m.slug] || 0}
                            size="compact"
                          />
                        </UltraSmoothItem>
                      ))}
                    </div>
                  )}
                </UltraSmoothReveal>
              );
            })}
          </div>

          {/* Progressive Auto-Load Sentinel (Bottom CTA lives inside ScrollRequestBanner below) */}
          {hasMoreBlocks && (
            <div ref={sentinelRef} className="pt-4 flex flex-col items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setVisibleBlockCount((prev) => Math.min(feedBlocks.length, prev + 4))
                }
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.13] active:scale-95 border border-white/[0.14] hover:border-[#69beff]/55 text-xs sm:text-sm font-semibold text-white transition cursor-pointer"
              >
                <Loader2 className="w-3.5 h-3.5 text-[#69beff] animate-spin" />
                <span>โหลดเพิ่ม</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
