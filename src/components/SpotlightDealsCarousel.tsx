"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Sparkles,
  Tag,
  ThumbsUp,
} from "lucide-react";
import type { ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import { ThaiFlagIcon } from "./BrandIcons";
import { UltraSmoothItem } from "./UltraSmoothReveal";
import { TrollDodgeButton } from "./TrollDodgeButton";
import GradientText from "./reactbits/GradientText";
import ShinyText from "./reactbits/ShinyText";

interface SpotlightDealsCarouselProps {
  mods: ModEntry[];
  downloadCounts: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
}

const PER_PAGE = 3;
const MAX_ITEMS = 12;

function PosterCard({
  mod,
  steam,
  downloads,
  priority = false,
}: {
  mod: ModEntry;
  steam: LiveSteamData | null | undefined;
  downloads: number;
  priority?: boolean;
}) {
  const [posterFailed, setPosterFailed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [shotIdx, setShotIdx] = useState(0);
  const shotIdxRef = useRef(0);
  shotIdxRef.current = shotIdx;
  const cardRef = useRef<HTMLAnchorElement>(null);
  const wheelLockRef = useRef(0);
  const posterUrl = !posterFailed ? steam?.posterImage : undefined;
  const price = steam?.price;
  const discount = price?.discountPercent || 0;
  const isThaiFix = mod.modType === "thaifix";

  const previewShots = useMemo(() => {
    const nonCover = mod.media.gallery.filter((g) => g.src !== mod.media.cover);
    const pool = nonCover.length >= 2 ? nonCover : mod.media.gallery;
    return pool.length > 0
      ? pool.slice(0, 4).map((g) => g.src)
      : [mod.media.cover];
  }, [mod.media.cover, mod.media.gallery]);

  // Boundary-aware mouse-wheel screenshot cycling: passes scroll to page once first/last image is reached!
  useEffect(() => {
    const el = cardRef.current;
    if (!el || !hovered || previewShots.length <= 1) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 2) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const cur = shotIdxRef.current;
      const atEnd = dir > 0 && cur >= previewShots.length - 1;
      const atStart = dir < 0 && cur <= 0;
      if (atEnd || atStart) {
        // Release wheel directly to page scroll immediately!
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
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [hovered, previewShots.length]);

  useEffect(() => {
    if (!hovered || previewShots.length <= 1) {
      setShotIdx(0);
      return;
    }
    const timer = window.setInterval(() => {
      if (performance.now() - wheelLockRef.current < 2400) return;
      setShotIdx((prev) => (prev + 1) % previewShots.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [hovered, previewShots.length]);

  return (
    <Link
      ref={cardRef}
      href={`/mods/${mod.slug}`}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      className="group relative block w-full aspect-[2/3] rounded-[24px] overflow-hidden border border-white/[0.14] hover:border-[#69beff]/65 bg-[#090c17] shadow-[0_26px_64px_-22px_rgba(0,0,0,0.92)] hover:shadow-[0_32px_74px_-18px_rgba(0,112,209,0.42),0_26px_64px_-22px_rgba(0,0,0,0.95)] transition-all duration-300 hover:-translate-y-1.5"
    >
      {/* Artwork Layer: Official Steam 600x900 Vertical Poster OR Curated Blurred-Backdrop Cover Composition */}
      {posterUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={posterUrl}
          alt={mod.thaiTitle}
          loading={priority ? "eager" : "lazy"}
          onError={() => setPosterFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.045]"
        />
      ) : (
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={mod.media.cover}
            alt=""
            fill
            sizes="(max-width: 768px) 82vw, 33vw"
            className="object-cover scale-125 blur-2xl opacity-55 saturate-150"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070a14]/35 via-[#070a14]/20 to-[#070a14]/92" />
          <div className="absolute inset-x-4 top-[14%] aspect-[16/9] rounded-[16px] overflow-hidden ring-1 ring-white/25 shadow-[0_24px_50px_rgba(0,0,0,0.85)]">
            <Image
              src={mod.media.cover}
              alt={mod.thaiTitle}
              fill
              sizes="(max-width: 768px) 76vw, 30vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </div>
      )}

      {/* Subtle Specular Top Rim + Atmospheric Dark Bottom Scrim (Top 75% stays 100% unobstructed art) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#05070f] via-[#05070f]/75 to-transparent"
      />

      {/* Hover In-Place Live Preview Drawer (Desktop Mouse Hover -> Auto-Cycling In-Game Shots + Specs, 1-Click Direct Open!) */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:flex absolute inset-0 z-20 flex-col justify-between gap-2 p-3.5 bg-[#070a16]/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="min-h-0 flex-1 overflow-hidden space-y-2">
              {/* Full-Aspect Smoothly Crossfading Thai In-Game Screenshots + Multi-Thumb Strip */}
              <div className="space-y-1.5">
                <div className="relative w-full aspect-[16/9] rounded-[12px] overflow-hidden ring-1 ring-[#69beff]/45 bg-[#04060c] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.9)]">
                  {previewShots.map((src, i) => (
                    <Image
                      key={src}
                      src={src}
                      alt={mod.thaiTitle}
                      fill
                      sizes="380px"
                      className={`object-contain transition-opacity duration-500 ease-out ${
                        i === shotIdx ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                  {previewShots.length > 1 && (
                    <span className="pointer-events-none absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-black/70 text-[9.5px] font-mono tabular-nums text-white/80">
                      {shotIdx + 1}/{previewShots.length}
                    </span>
                  )}
                </div>

                {previewShots.length > 1 && (
                  <div className="grid grid-cols-3 gap-1.5">
                    {previewShots.slice(0, 3).map((src, i) => (
                      <div
                        key={src}
                        className={`relative aspect-[16/9] rounded-[7px] overflow-hidden bg-[#04060c] transition-all duration-300 ${
                          i === shotIdx % Math.min(3, previewShots.length)
                            ? "ring-1.5 ring-[#69beff] opacity-100"
                            : "ring-1 ring-white/15 opacity-60"
                        }`}
                      >
                        <Image src={src} alt="" fill sizes="120px" className="object-contain" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <h3 className="font-display font-bold text-[15.5px] text-white leading-snug line-clamp-1">
                  {mod.gameTitle}
                </h3>

                {/* Steam Review + Genres Compact Row */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {steam?.steamReview && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0070d1]/20 border border-[#69beff]/35 text-[10px] text-[#7dd3fc] font-semibold tabular-nums">
                      <ThumbsUp className="w-2.5 h-2.5 shrink-0" />
                      <span>{steam.steamReview.percentPositive}%</span>
                    </span>
                  )}
                  {mod.genres.slice(0, 3).map((g) => (
                    <span
                      key={g}
                      className="px-2 py-0.5 rounded-full bg-white/[0.07] border border-white/[0.12] text-[10px] text-[#d5daf0]"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              {/* Concise Description + Compact Specs (Guaranteed zero overflow) */}
              <p className="text-[11.5px] text-[#c5cbe2] leading-snug line-clamp-2">
                {mod.shortDescription}
              </p>

              <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                <div className="rounded-lg bg-white/[0.045] border border-white/[0.08] px-2 py-1 min-w-0">
                  <div className="text-[#7e85a3] text-[9px] leading-tight">เอนจิน</div>
                  <div className="text-white font-semibold truncate">
                    {mod.specs.engine.split("(")[0].trim()}
                  </div>
                </div>
                <div className="rounded-lg bg-white/[0.045] border border-white/[0.08] px-2 py-1 min-w-0">
                  <div className="text-[#7e85a3] text-[9px] leading-tight">ข้อความที่แปล</div>
                  <div className="text-white font-semibold truncate">
                    {mod.specs.translatedLines.split(/[+(]/)[0].trim()}
                  </div>
                </div>
              </div>
            </div>

            <div className="shrink-0 space-y-2 pt-2 border-t border-white/[0.10]">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tracking-wide shadow-[0_4px_14px_-3px_rgba(56,189,248,0.55)] ${
                    isThaiFix
                      ? "bg-gradient-to-r from-amber-300 to-orange-400 text-[#1c1002]"
                      : "bg-gradient-to-r from-[#0ea5e9] via-[#2563eb] to-[#7c3aed] text-white border border-sky-200/45"
                  }`}
                >
                  <ThaiFlagIcon className="w-3.5 h-2.5" />
                  <span>{isThaiFix ? `ThaiFix · ${mod.specs.version}` : mod.specs.version}</span>
                </span>
                {price && discount > 0 ? (
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                    <span className="px-1.5 py-0.5 rounded bg-gradient-to-r from-emerald-400/25 to-teal-400/25 border border-emerald-300/35 text-emerald-300 font-bold text-[11px]">
                      -{discount}%
                    </span>
                    <span className="text-white font-semibold">{price.finalFormatted}</span>
                  </span>
                ) : price ? (
                  <span className="font-mono font-semibold text-white">
                    {price.isFree ? "เล่นฟรี" : price.finalFormatted}
                  </span>
                ) : null}
              </div>

              <div className="w-full py-2 rounded-full bg-white text-[#080c18] text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow">
                <span>ดูม็อด</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Floating Obsidian-Glass Identity + Price Bar */}
      <div className="absolute bottom-3.5 inset-x-3.5 z-10 space-y-2.5">
        <div className="space-y-0.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display font-semibold text-base sm:text-[17px] leading-snug text-white truncate drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              {mod.gameTitle}
            </h3>
            {downloads > 0 && (
              <span className="inline-flex items-center gap-1 text-[10.5px] font-mono tabular-nums text-white/75 shrink-0">
                <Download className="w-3 h-3 text-[#69beff]" />
                {downloads.toLocaleString("en-US")}
              </span>
            )}
          </div>
          <p className="text-[11.5px] text-[#c5cae0] truncate drop-shadow">
            {mod.genres.slice(0, 3).join(" · ")}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.12]">
          {/* Thai Mod Ready Pill */}
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.09] backdrop-blur-xl border border-white/15 text-[11px] font-medium text-white shrink-0">
            <ThaiFlagIcon className="w-4 h-2.5" />
            <span>{isThaiFix ? "ThaiFix" : "ม็อดไทย"}</span>
          </span>

          {/* Sleek MaTaReaL Glass Price / Discount Pill */}
          {price ? (
            discount > 0 ? (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#070b14]/88 backdrop-blur-xl border border-emerald-400/35 shadow-[0_8px_20px_-8px_rgba(16,185,129,0.55)]">
                <span className="px-1.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 font-mono font-bold text-[11px] tabular-nums leading-none">
                  -{discount}%
                </span>
                <span className="text-[10.5px] text-white/45 line-through font-mono tabular-nums hidden sm:inline">
                  {price.initialFormatted}
                </span>
                <span className="text-xs font-semibold text-white font-mono tabular-nums">
                  {price.finalFormatted}
                </span>
              </div>
            ) : price.isFree ? (
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#0070d1]/25 backdrop-blur-xl border border-[#69beff]/40 text-xs font-semibold text-[#bae6fd]">
                เล่นฟรี
              </span>
            ) : (
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#070b14]/82 backdrop-blur-xl border border-white/15 text-xs font-semibold text-white font-mono tabular-nums">
                {price.finalFormatted}
              </span>
            )
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#69beff] group-hover:translate-x-0.5 transition-transform">
              <span>ดูม็อด</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

/**
 * Editorial 3-Up Portrait Spotlight & Deals Carousel in MaTaReaL 2027 Obsidian × Sapphire style.
 * Surfaces live discounted Steam games with Thai mods first (plus top highlights if fewer than 6 deals).
 */
export function SpotlightDealsCarousel({
  mods,
  downloadCounts,
  steamMap,
}: SpotlightDealsCarouselProps) {
  const { items, discountedCount, endDateLabel } = useMemo(() => {
    const scoreOf = (m: ModEntry) =>
      (downloadCounts[m.slug] || 0) * 3 + (m.nexusDownloads || 0) + (m.featured ? 150 : 0);

    const onSale = mods
      .filter((m) => (steamMap[m.slug]?.price?.discountPercent || 0) > 0)
      .sort((a, b) => {
        const da = steamMap[a.slug]?.price?.discountPercent || 0;
        const db = steamMap[b.slug]?.price?.discountPercent || 0;
        if (db !== da) return db - da;
        return scoreOf(b) - scoreOf(a);
      });

    // Pick the soonest valid Steam sale end date label (if available)
    let endLabel: string | undefined;
    let soonestTs = Infinity;
    for (const m of onSale) {
      const p = steamMap[m.slug]?.price;
      if (p?.discountEndLabel && p.discountEndTimestamp && p.discountEndTimestamp < soonestTs) {
        soonestTs = p.discountEndTimestamp;
        endLabel = p.discountEndLabel;
      }
    }

    const picked: ModEntry[] = [...onSale.slice(0, MAX_ITEMS)];
    const seen = new Set(picked.map((m) => m.slug));

    // Keep desktop 3-card pages clean & full (at least 6 items / 2 pages)
    if (picked.length < 6) {
      const rest = [...mods]
        .filter((m) => !seen.has(m.slug))
        .sort((a, b) => {
          const aHasPoster = steamMap[a.slug]?.posterImage ? 1 : 0;
          const bHasPoster = steamMap[b.slug]?.posterImage ? 1 : 0;
          if (bHasPoster !== aHasPoster) return bHasPoster - aHasPoster;
          return scoreOf(b) - scoreOf(a);
        });
      for (const m of rest) {
        if (picked.length >= 9) break;
        picked.push(m);
        seen.add(m.slug);
      }
    }

    return {
      items: picked,
      discountedCount: onSale.length,
      endDateLabel: endLabel,
    };
  }, [mods, downloadCounts, steamMap]);

  const totalPages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const [page, setPage] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);
  const desktopRailRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const safePage = Math.min(page, totalPages - 1);

  const goPage = (next: number) => {
    const wrapped = (next + totalPages) % totalPages;
    setPage(wrapped);
    const el = desktopRailRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const target = totalPages <= 1 ? 0 : (wrapped / (totalPages - 1)) * maxScroll;
    el.scrollTo({ left: target, behavior: "smooth" });
  };

  // Sync active page indicator & support smooth horizontal Shift+Wheel / Trackpad scroll on desktop rail
  useEffect(() => {
    const el = desktopRailRef.current;
    if (!el) return;

    const onScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 2 || totalPages <= 1) {
        setPage(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
      setPage(Math.round(ratio * (totalPages - 1)));
    };

    const onWheel = (e: WheelEvent) => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 2) return;
      // Allow trackpad horizontal swipe OR Shift+Wheel to scroll rail smoothly
      const isHoriz = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!isHoriz) return;
      const delta = e.shiftKey && Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 0.5) return;
      const atLeft = el.scrollLeft <= 1 && delta < 0;
      const atRight = el.scrollLeft >= maxScroll - 1 && delta > 0;
      if (atLeft || atRight) return;
      e.preventDefault();
      el.scrollLeft += delta * 1.25;
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", onWheel);
    };
  }, [totalPages]);

  const onRailMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = desktopRailRef.current;
    if (!el || e.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setDragging(true);
  };

  const onRailMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = desktopRailRef.current;
    const d = dragRef.current;
    if (!el || !d.active) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 6) d.moved = true;
    el.scrollLeft = d.startScrollLeft - dx;
  };

  const endRailDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 80);
  };

  // Warm-cache vertical poster URLs so scrolling reveals cards with zero blank flash
  useEffect(() => {
    for (const mod of items) {
      const url = steamMap[mod.slug]?.posterImage;
      if (url) {
        const img = new window.Image();
        img.src = url;
      }
    }
  }, [items, steamMap]);

  useEffect(() => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const cardW = el.clientWidth * 0.78 + 14;
      if (cardW > 0) {
        setMobileActiveIdx(Math.min(items.length - 1, Math.max(0, Math.round(el.scrollLeft / cardW))));
      }
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [items.length]);

  if (items.length === 0) return null;

  const isDealsMode = discountedCount >= 3;

  return (
    <section
      id="spotlight-deals"
      aria-label={isDealsMode ? "ดีลเกมลดราคาพร้อมม็อดภาษาไทย" : "เกมเด่นพร้อมม็อดภาษาไทย"}
      className="relative w-full py-16 sm:py-22 lg:py-26 overflow-x-clip scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.11] to-transparent"
      />
      {/* Soft ambient sapphire-emerald spotlight glow behind poster stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[420px] opacity-65"
        style={{
          background: isDealsMode
            ? "radial-gradient(ellipse 62% 56% at 50% 50%, rgba(16,185,129,0.11) 0%, rgba(0,112,209,0.10) 42%, transparent 76%)"
            : "radial-gradient(ellipse 62% 56% at 50% 50%, rgba(0,112,209,0.13) 0%, rgba(109,62,248,0.10) 45%, transparent 76%)",
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Clean Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-[11px] font-semibold">
                {isDealsMode ? (
                  <Tag className="w-3 h-3 text-emerald-300" />
                ) : (
                  <Sparkles className="w-3 h-3 text-[#69beff]" />
                )}
                <ShinyText
                  text={
                    isDealsMode
                      ? `LIVE STEAM DEALS · ${discountedCount} เกมลดราคา`
                      : "CURATED SPOTLIGHT · โปสเตอร์เกมเด่น"
                  }
                  speed={4.4}
                />
              </span>
              {endDateLabel && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/12 border border-emerald-400/30 text-[11px] font-medium text-emerald-200">
                  ลดราคาถึง {endDateLabel}
                </span>
              )}
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold tracking-[-0.03em] leading-tight">
              <GradientText
                colors={
                  isDealsMode
                    ? ["#ffffff", "#6ee7b7", "#69beff", "#ffffff"]
                    : ["#ffffff", "#69beff", "#a78bfa", "#ffffff"]
                }
              >
                {isDealsMode ? "เกมลดราคา" : "เกมเด่น"}
              </GradientText>
            </h2>
          </div>

          <TrollDodgeButton chance={0.25}>
            <Link
              href={isDealsMode ? "/mods?sale=1" : "/mods"}
              className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] active:scale-95 border border-white/[0.12] hover:border-white/25 text-xs sm:text-[13px] font-semibold text-white/90 hover:text-white transition"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#69beff]" />
            </Link>
          </TrollDodgeButton>
        </div>

        {/* Desktop Smooth Horizontal Scrollable & Draggable Portrait Showcase */}
        <div className="hidden md:block relative">
          <div
            ref={desktopRailRef}
            onMouseDown={onRailMouseDown}
            onMouseMove={onRailMouseMove}
            onMouseUp={endRailDrag}
            onMouseLeave={endRailDrag}
            onClickCapture={(e) => {
              if (dragRef.current.moved) {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
            className={`flex gap-5 lg:gap-6 overflow-x-auto no-scrollbar py-2.5 px-1 -mx-1 select-none ${
              dragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {items.map((mod, idx) => (
              <UltraSmoothItem
                key={mod.slug}
                index={Math.min(idx, 3)}
                stepDelay={0.07}
                className="w-[348px] lg:w-[382px] xl:w-[404px] shrink-0"
              >
                <PosterCard
                  mod={mod}
                  steam={steamMap[mod.slug]}
                  downloads={downloadCounts[mod.slug] || 0}
                  priority={idx < 3}
                />
              </UltraSmoothItem>
            ))}
          </div>

          {/* Sleek Clickable Page Dots + Hint */}
          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const active = idx === safePage;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goPage(idx)}
                    aria-label={`ไปหน้าที่ ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      active
                        ? "w-8 bg-gradient-to-r from-[#69beff] to-[#6ee7b7] shadow-[0_0_14px_rgba(105,190,255,0.65)]"
                        : "w-2 bg-white/22 hover:bg-white/45"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Mobile Native Horizontal Snap Carousel (Buttery iOS swipe!) */}
        <div className="md:hidden">
          <div
            ref={mobileScrollRef}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-4 px-4"
          >
            {items.map((mod, idx) => (
              <div key={mod.slug} className="w-[78vw] max-w-[310px] shrink-0 snap-center">
                <PosterCard
                  mod={mod}
                  steam={steamMap[mod.slug]}
                  downloads={downloadCounts[mod.slug] || 0}
                  priority={idx < 2}
                />
              </div>
            ))}
          </div>

          {items.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-1.5">
              {items.map((m, idx) => (
                <span
                  key={m.slug}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === mobileActiveIdx
                      ? "w-6 bg-[#69beff]"
                      : "w-1.5 bg-white/20"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
