"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Cpu,
  Download,
  Eye,
  FileText,
  Flame,
  Image as ImageIcon,
  RefreshCw,
  Sparkles,
  Tag,
  Zap,
} from "lucide-react";
import type { ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import HoloCard from "./reactbits/HoloCard";
import DepthCarousel from "./reactbits/DepthCarousel";

export interface DeckSlide {
  mod: ModEntry;
  badgeLabel: string;
  badgeType: "sale" | "popular" | "latest" | "trending" | "updated";
}

interface DeckMood {
  primary: string;
  secondary: string;
  bloom: string;
  wash: string;
}

interface HeroHoloDeckProps {
  slides: DeckSlide[];
  activeIdx: number;
  setActiveIdx: (idx: number) => void;
  paused: boolean;
  setPaused: (v: boolean) => void;
  slideIntervalMs: number;
  downloadCounts: Record<string, number>;
  viewCounts?: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  mood: DeckMood;
}

const CARD_ASPECT = 63 / 95; // Sleek tall collector card proportion
const PRESET_BY_IDX = ["shards", "stars", "cosmos", "bursts", "rainbow", "glitter"] as const;

function getActivityChip(slide: DeckSlide) {
  switch (slide.badgeType) {
    case "updated":
      return {
        cls: "bg-sky-400/24 border-sky-300/60 text-sky-100",
        icon: <RefreshCw className="w-2.5 h-2.5 text-sky-300" />,
      };
    case "sale":
      return {
        cls: "bg-emerald-400/24 border-emerald-300/60 text-emerald-100",
        icon: <Tag className="w-2.5 h-2.5 text-emerald-300" />,
      };
    case "popular":
      return {
        cls: "bg-amber-400/24 border-amber-300/60 text-amber-100",
        icon: <Flame className="w-2.5 h-2.5 text-amber-300" />,
      };
    case "trending":
      return {
        cls: "bg-violet-400/24 border-violet-300/60 text-violet-100",
        icon: <Zap className="w-2.5 h-2.5 text-violet-300" />,
      };
    default:
      return {
        cls: "bg-white/15 border-white/35 text-white",
        icon: <Sparkles className="w-2.5 h-2.5 text-[#69beff]" />,
      };
  }
}

/**
 * Extracts ONLY real extra translated assets (images, songs, poems, notes, UI textures)
 * strictly from the mod's actual metadata — returns empty array if none exist.
 */
function extractExtraTranslatedAssets(mod: ModEntry): string[] {
  const combined = `${mod.specs.translatedLines} ${mod.shortDescription} ${mod.features.slice(0, 3).join(" ")}`;
  const extras: string[] = [];

  const imgMatch = combined.match(/(?:ภาพ(?:ปริศนา|ในเกม|ป้าย|ประกอบ)?|texture[s]?)\s*(\d[\d,]*)\s*(?:ใบ|ภาพ|รูป|ไฟล์)?/i);
  if (imgMatch) {
    extras.push(`ภาพ ${imgMatch[1]} ใบ`);
  } else if (/แปลภาพ|ภาพปริศนา|ป้ายในเกม|texture/i.test(combined)) {
    extras.push("ภาพ/ป้ายในเกม");
  }

  const songMatch = combined.match(/เพลง\s*(\d[\d,]*)\s*(?:เพลง)?/);
  if (songMatch) {
    extras.push(`เพลง ${songMatch[1]} เพลง`);
  } else if (/เนื้อเพลง|แปลเพลง/i.test(combined)) {
    extras.push("เพลง");
  }

  if (/บทกวี|กวี/i.test(combined)) {
    extras.push("กวี");
  }

  if (extras.length === 0 && /โน้ต|จดหมาย|ไดอารี/i.test(combined)) {
    extras.push("โน้ต/เอกสาร");
  }

  return extras.slice(0, 3);
}

/**
 * Clean Collector Holo-Card Deck (Strict Data Whitelist ONLY):
 * Engine · Translated Lines · Extra Translated Assets (images/songs/poems) ·
 * Live Steam Price (with active discount) · Downloads · Views.
 */
export function HeroHoloDeck({
  slides,
  activeIdx,
  setActiveIdx,
  paused,
  setPaused,
  slideIntervalMs,
  downloadCounts,
  viewCounts = {},
  steamMap,
  mood,
}: HeroHoloDeckProps) {
  const [deckHovered, setDeckHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => {
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      setIsDesktop(fine && window.innerWidth >= 768);
    };
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const count = slides.length;
  if (count === 0) return null;
  const safeIdx = Math.min(activeIdx, Math.max(0, count - 1));

  const carouselItems = slides.map((slide, idx) => {
    const mod = slide.mod;
    const st = steamMap[mod.slug];
    const dlCount = downloadCounts[mod.slug] || 0;
    const viewCount = viewCounts[mod.slug] || 0;
    const price = st?.price;
    const discount = price?.discountPercent || 0;
    const isThaiFix = mod.modType === "thaifix";
    const shortEngine = mod.specs.engine.split("(")[0].trim().slice(0, 24);
    const shortLines = mod.specs.translatedLines.split(/[+(]/)[0].trim();
    const extraAssets = extractExtraTranslatedAssets(mod);
    const chip = getActivityChip(slide);

    return {
      key: mod.slug,
      render: ({ isActive }: { isActive: boolean; offset: number }) => {
        if (!isActive) {
          return (
            <div className="relative w-full h-full rounded-[26px] overflow-hidden border-2 border-amber-200/30 bg-[#0b0e1c] shadow-[0_28px_70px_-18px_rgba(0,0,0,0.94)] hover:border-amber-200/65 transition-colors">
              <Image
                src={mod.media.cover}
                alt={mod.gameTitle}
                fill
                sizes="360px"
                className="object-cover opacity-55 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#070a14]/75 via-[#070a14]/45 to-[#060812]/94" />
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold backdrop-blur-md ${chip.cls}`}
                >
                  {chip.icon}
                  <span>{slide.badgeLabel}</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-black/60 border border-amber-200/30 font-mono text-[10px] text-amber-100">
                  #0{idx + 1}
                </span>
              </div>
              <div className="absolute bottom-4 inset-x-4">
                <p className="font-display font-bold text-sm text-white truncate drop-shadow">
                  {mod.gameTitle}
                </p>
              </div>
            </div>
          );
        }

        return (
          <HoloCard
            image={mod.media.cover}
            alt={mod.thaiTitle}
            preset={PRESET_BY_IDX[idx % PRESET_BY_IDX.length]}
            aspectRatio={CARD_ASPECT}
            intensity={0.5}
            edgeSparkle={0.9}
            frame={4}
            glare={0.58}
            foilColor={mood.primary}
            radius={26}
            tiltMax={11}
            hoverScale={1.025}
            idle
            shadow
            className="!w-full !h-full"
            style={{ width: "100%", height: "100%" }}
          >
            <Link
              href={`/mods/${mod.slug}`}
              className="group relative h-full w-full p-[13px] sm:p-[15px] flex flex-col text-left"
            >
              {/* Authentic Collector TCG Slab Plate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[7px] rounded-[20px] border border-amber-200/40"
                style={{
                  background:
                    "linear-gradient(168deg, rgba(14,17,32,0.82) 0%, rgba(10,13,25,0.90) 52%, rgba(7,9,18,0.97) 100%)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,244,214,0.42), inset 0 0 28px rgba(105,190,255,0.12)",
                }}
              />

              {/* TCG HEADER: Elevated Version Pill + Bold Title + Price/Discount */}
              <div className="relative z-10 px-1.5 pt-0.5 pb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="shrink-0 px-2.5 py-0.5 rounded-full text-[10.5px] font-black tracking-wide uppercase text-[#050814] ring-1 ring-white/50 shadow-[0_0_16px_-2px_rgba(105,190,255,0.7)]"
                    style={{
                      background: isThaiFix
                        ? "linear-gradient(135deg, #fef08a, #f59e0b)"
                        : `linear-gradient(135deg, #ffffff, ${mood.primary})`,
                    }}
                  >
                    {isThaiFix ? `ThaiFix · ${mod.specs.version}` : mod.specs.version}
                  </span>
                  <span className="font-display font-bold text-[14.5px] sm:text-[15.5px] text-white truncate">
                    {mod.gameTitle}
                  </span>
                </div>

                {discount > 0 && (
                  <span className="shrink-0 px-2 py-0.5 rounded-md bg-gradient-to-r from-emerald-400 to-teal-300 text-[#031a12] font-mono font-extrabold text-[10px] tabular-nums shadow-[0_4px_14px_-2px_rgba(16,185,129,0.7)]">
                    -{discount}%
                  </span>
                )}
              </div>

              {/* TCG ARTWORK FRAME + IMMEDIATE SPECIES/ENGINE RIBBON */}
              <div className="relative z-10 px-1 space-y-1.5">
                <div className="relative w-full aspect-video rounded-[12px] overflow-hidden bg-[#04060c] ring-2 ring-amber-200/50 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.92)]">
                  <Image
                    src={mod.media.cover}
                    alt={mod.thaiTitle}
                    fill
                    priority
                    sizes="360px"
                    className="object-contain bg-[#04060c] transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span
                    className={`pointer-events-none absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold backdrop-blur-md shadow ${chip.cls}`}
                  >
                    {chip.icon}
                    <span>{slide.badgeLabel}</span>
                  </span>
                </div>

                {/* Classic TCG Metallic Info Bar directly under artwork */}
                <div className="px-2.5 py-1 rounded-[7px] bg-gradient-to-r from-amber-300/18 via-white/[0.12] to-amber-300/18 border border-amber-200/30 flex items-center justify-between gap-2 text-[10px] font-mono text-amber-100">
                  <span className="inline-flex items-center gap-1 truncate">
                    <Cpu className="w-3 h-3 text-[#69beff] shrink-0" />
                    <span className="truncate font-semibold">{shortEngine}</span>
                  </span>
                  <span className="text-amber-200/75 shrink-0">NO.0{idx + 1}</span>
                </div>
              </div>

              {/* TCG MOVE / ABILITY BLOCKS (Zero empty dead void — structured like real TCG abilities!) */}
              <div className="relative z-10 flex-1 flex flex-col justify-evenly px-1.5 py-2.5 divide-y divide-white/[0.09]">
                {/* Ability 1: Translation Scope & Extra Assets */}
                <div className="py-2 flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2 min-w-0">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-gradient-to-br from-[#38bdf8]/35 to-[#6366f1]/35 border border-[#69beff]/50 flex items-center justify-center shrink-0">
                      <FileText className="w-3 h-3 text-[#bae6fd]" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-xs font-bold text-white leading-tight">
                        {isThaiFix ? "แก้สระลอย & ฟอนต์ไทย" : "แปลภาษาไทยครบ"}
                      </div>
                      {extraAssets.length > 0 ? (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {extraAssets.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-violet-400/18 border border-violet-300/35 text-[9.5px] font-semibold text-violet-200"
                            >
                              <ImageIcon className="w-2.5 h-2.5" />
                              {item}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <div className="text-[10px] text-[#98a1c0] mt-0.5 truncate">
                          {mod.specs.fontUsed.split("(")[0].trim()}
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="font-mono font-extrabold text-[12.5px] text-[#7dd3fc] shrink-0 tabular-nums">
                    {shortLines}
                  </span>
                </div>

                {/* Ability 2: Live Steam Price */}
                <div className="py-2 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400/30 to-teal-500/30 border border-emerald-300/45 flex items-center justify-center shrink-0">
                      <Tag className="w-3 h-3 text-emerald-200" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-xs font-bold text-white leading-tight">
                        ราคาเกมปัจจุบัน
                      </div>
                      <div className="text-[10px] text-[#98a1c0] truncate">
                        {discount > 0 ? `กำลังลดราคา -${discount}%` : "อัปเดตสดจาก Steam"}
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    {price ? (
                      discount > 0 ? (
                        <div className="flex flex-col items-end font-mono tabular-nums leading-tight">
                          <span className="text-[9.5px] text-white/40 line-through">
                            {price.initialFormatted}
                          </span>
                          <span className="text-[13px] font-extrabold text-emerald-300">
                            {price.finalFormatted}
                          </span>
                        </div>
                      ) : price.isFree ? (
                        <span className="px-2 py-0.5 rounded-full bg-[#0070d1]/25 border border-[#69beff]/40 text-[11px] font-bold text-[#7dd3fc]">
                          เล่นฟรี
                        </span>
                      ) : (
                        <span className="font-mono text-[13px] font-extrabold text-white tabular-nums">
                          {price.finalFormatted}
                        </span>
                      )
                    ) : (
                      <span className="font-mono text-xs text-white/55">—</span>
                    )}
                  </div>
                </div>
              </div>

              {/* TCG FOOTER BAR: Downloads + Views + Progress Pips */}
              <div className="relative z-10 px-1.5 pt-2 pb-0.5 space-y-2 border-t border-amber-200/25">
                <div className="grid grid-cols-2 gap-1.5 text-[10.5px] font-mono tabular-nums">
                  <div className="px-2.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[#9aa0bd]">
                      <Download className="w-3 h-3 text-[#69beff]" />
                      <span>โหลด</span>
                    </span>
                    <span className="text-white font-bold">
                      {dlCount.toLocaleString("en-US")}
                    </span>
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[#9aa0bd]">
                      <Eye className="w-3 h-3 text-violet-300" />
                      <span>เข้าชม</span>
                    </span>
                    <span className="text-white font-bold">
                      {viewCount.toLocaleString("en-US")}
                    </span>
                  </div>
                </div>

                {/* Subtle deck progress bar */}
                <div
                  className="grid gap-1"
                  style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
                >
                  {slides.map((s, i) => {
                    const active = i === safeIdx;
                    const done = i < safeIdx;
                    return (
                      <span
                        key={s.mod.slug}
                        className="h-[3px] rounded-full bg-white/[0.16] overflow-hidden relative"
                      >
                        {done && <span className="absolute inset-0 bg-amber-200/75 rounded-full" />}
                        {active && (
                          <motion.span
                            key={`${safeIdx}-${paused}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: paused ? 0.55 : 1 }}
                            transition={{
                              duration: paused ? 0.2 : slideIntervalMs / 1000,
                              ease: "linear",
                            }}
                            className="absolute inset-0 origin-left bg-white rounded-full"
                          />
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            </Link>
          </HoloCard>
        );
      },
    };
  });

  if (!isDesktop) {
    const activeSlide = slides[safeIdx];
    const mod = activeSlide.mod;
    const st = steamMap[mod.slug];
    const dlCount = downloadCounts[mod.slug] || 0;
    const viewCount = viewCounts[mod.slug] || 0;
    const price = st?.price;
    const discount = price?.discountPercent || 0;
    const isThaiFix = mod.modType === "thaifix";
    const shortEngine = mod.specs.engine.split("(")[0].trim().slice(0, 24);
    const shortLines = mod.specs.translatedLines.split(/[+(]/)[0].trim();
    const chip = getActivityChip(activeSlide);

    return (
      <div className="w-full max-w-[340px] mx-auto">
        <Link
          href={`/mods/${mod.slug}`}
          className="block rounded-[22px] border border-amber-200/35 bg-[#0b0e1c]/95 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.9)] overflow-hidden p-3 space-y-2.5 active:scale-[0.985] transition-transform"
        >
          <div className="flex items-center justify-between gap-2 px-0.5">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-black uppercase text-[#050814]"
                style={{
                  background: isThaiFix
                    ? "linear-gradient(135deg, #fef08a, #f59e0b)"
                    : `linear-gradient(135deg, #ffffff, ${mood.primary})`,
                }}
              >
                {isThaiFix ? `ThaiFix · ${mod.specs.version}` : mod.specs.version}
              </span>
              <span className="font-display font-bold text-sm text-white truncate">
                {mod.gameTitle}
              </span>
            </div>
            {discount > 0 && (
              <span className="shrink-0 px-2 py-0.5 rounded-md bg-emerald-400 text-[#031a12] font-mono font-extrabold text-[10px] tabular-nums">
                -{discount}%
              </span>
            )}
          </div>

          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#04060c] ring-1 ring-amber-200/35">
            <Image
              src={mod.media.cover}
              alt={mod.thaiTitle}
              fill
              priority
              sizes="340px"
              className="object-cover"
            />
            <span
              className={`pointer-events-none absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold bg-black/60 ${chip.cls}`}
            >
              {chip.icon}
              <span>{activeSlide.badgeLabel}</span>
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#a8adc7] px-0.5">
            <span className="inline-flex items-center gap-1 truncate">
              <Cpu className="w-3 h-3 text-[#69beff] shrink-0" />
              <span className="truncate">{shortEngine}</span>
            </span>
            <span className="text-[#7dd3fc] font-bold shrink-0">{shortLines}</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-[10.5px] font-mono tabular-nums pt-1 border-t border-white/[0.08]">
            <div className="px-2 py-1.5 rounded-lg bg-white/[0.04] flex items-center justify-between gap-1">
              <Download className="w-3 h-3 text-[#69beff] shrink-0" />
              <span className="text-white font-bold truncate">{dlCount.toLocaleString("en-US")}</span>
            </div>
            <div className="px-2 py-1.5 rounded-lg bg-white/[0.04] flex items-center justify-between gap-1">
              <Eye className="w-3 h-3 text-violet-300 shrink-0" />
              <span className="text-white font-bold truncate">{viewCount.toLocaleString("en-US")}</span>
            </div>
            <div className="px-2 py-1.5 rounded-lg bg-white/[0.04] flex items-center justify-center">
              {price ? (
                price.isFree ? (
                  <span className="text-[#7dd3fc] font-bold">ฟรี</span>
                ) : (
                  <span className={discount > 0 ? "text-emerald-300 font-bold" : "text-white font-bold"}>
                    {price.finalFormatted}
                  </span>
                )
              ) : (
                <span className="text-white/50">—</span>
              )}
            </div>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center lg:items-center w-full overflow-visible">
      <div className="relative w-[342px] lg:w-[366px] px-1 pb-4 pt-1 overflow-visible">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 rounded-full blur-3xl transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 50% 48%, ${mood.bloom} 0%, transparent 66%)`,
            opacity: deckHovered ? 0.95 : 0.65,
          }}
        />

        <DepthCarousel
          items={carouselItems}
          activeIndex={safeIdx}
          onIndexChange={setActiveIdx}
          spacingX={116}
          depthStep={135}
          rotateStep={17}
          maxVisibleSide={2}
          onHoverChange={(h) => {
            setDeckHovered(h);
            setPaused(h);
          }}
          className="w-full aspect-[63/95]"
        />
      </div>
    </div>
  );
}
