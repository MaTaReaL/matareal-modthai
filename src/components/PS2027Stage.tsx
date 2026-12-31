"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  LayoutGrid,
  RefreshCw,
} from "lucide-react";
import type { FilterablePlatform, ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import type { SiteStats } from "@/lib/store";
import type { ResolvedModUpdate } from "@/lib/updates";
import { StoreLogo } from "./BrandIcons";
import { MagneticPill } from "./motion2027";
import { TrollDodgeButton } from "./TrollDodgeButton";
import SideRays from "./reactbits/SideRays";
import StarBorder from "./reactbits/StarBorder";
import BorderGlow from "./reactbits/BorderGlow";
import GradientText from "./reactbits/GradientText";
import ShinyText from "./reactbits/ShinyText";
import NeonLogo from "./reactbits/NeonLogo";
import { HeroHoloDeck } from "./HeroHoloDeck";

export interface PSHeroSlide {
  mod: ModEntry;
  badgeLabel: string;
  badgeType: "sale" | "popular" | "latest" | "trending" | "updated";
}

interface PS2027StageProps {
  slides: PSHeroSlide[];
  activeIdx: number;
  setActiveIdx: (idx: number) => void;
  paused: boolean;
  setPaused: (v: boolean) => void;
  slideIntervalMs: number;
  downloadCounts: Record<string, number>;
  viewCounts?: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  updateInfoMap: Record<string, ResolvedModUpdate | null>;
  stats: SiteStats;
  totalMods: number;
  onJumpToLibrary?: () => void;
}

interface MoodPalette {
  primary: string;
  secondary: string;
  bloom: string;
  wash: string;
}

const SLIDE_MOODS: MoodPalette[] = [
  {
    primary: "#69beff",
    secondary: "#4f46e5",
    bloom: "rgba(56, 130, 255, 0.34)",
    wash: "rgba(18, 56, 130, 0.38)",
  },
  {
    primary: "#c19cff",
    secondary: "#3b82f6",
    bloom: "rgba(139, 76, 255, 0.36)",
    wash: "rgba(62, 24, 138, 0.38)",
  },
  {
    primary: "#93c5fd",
    secondary: "#6366f1",
    bloom: "rgba(147, 197, 253, 0.28)",
    wash: "rgba(44, 54, 92, 0.36)",
  },
  {
    primary: "#fbbf24",
    secondary: "#3b82f6",
    bloom: "rgba(235, 140, 52, 0.28)",
    wash: "rgba(88, 48, 22, 0.32)",
  },
  {
    primary: "#f472b6",
    secondary: "#6366f1",
    bloom: "rgba(220, 62, 128, 0.30)",
    wash: "rgba(86, 24, 58, 0.34)",
  },
  {
    primary: "#6ee7b7",
    secondary: "#2563eb",
    bloom: "rgba(42, 186, 138, 0.28)",
    wash: "rgba(16, 68, 58, 0.34)",
  },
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

/**
 * 2027 ACT I — Clean Hero Stage powered by React Bits <SideRays /> + <HoloCard /> + <CipherReveal />.
 * Zero vertical wipe seams, zero overly bright grid, zero sharp corner glare leaks, and
 * real circular game cover thumbnails instead of generic colored balls.
 */
export function PS2027Stage({
  slides,
  activeIdx,
  setActiveIdx,
  paused,
  setPaused,
  slideIntervalMs,
  downloadCounts,
  viewCounts = {},
  steamMap,
  updateInfoMap,
  stats,
  totalMods,
  onJumpToLibrary,
}: PS2027StageProps) {
  const safeIdx = Math.min(activeIdx, Math.max(0, slides.length - 1));
  const current = slides[safeIdx];
  const mood = SLIDE_MOODS[safeIdx % SLIDE_MOODS.length];
  const stageRef = useRef<HTMLElement>(null);
  const dragStartX = useRef<number | null>(null);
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

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const leftY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const leftOpacity = useTransform(scrollYProgress, [0, 0.88], [1, 0.25]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const rightScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (slides.length <= 1) return;
      if (e.key === "ArrowRight") setActiveIdx((safeIdx + 1) % slides.length);
      else if (e.key === "ArrowLeft") setActiveIdx((safeIdx - 1 + slides.length) % slides.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [safeIdx, slides.length, setActiveIdx]);

  if (!current) return null;

  const mod = current.mod;
  const updateInfo = updateInfoMap[mod.slug];
  const pcPlatforms = getPcPlatforms(mod);
  const totalDownloads = stats.totalDownloads || Object.values(downloadCounts).reduce((a, b) => a + b, 0);

  const stepSlide = (dir: number) => {
    setActiveIdx((safeIdx + dir + slides.length) % slides.length);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    dragStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 65 && slides.length > 1) {
      stepSlide(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      ref={stageRef}
      aria-label="ไฮไลต์ MaTaReaL ม็อดไทย"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden select-none"
    >
      {/* LAYER 1: Seamless Full-Bleed Backdrop + Official React Bits <SideRays /> (ZERO seams, ZERO bright grid!) */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mod.slug}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.34, scale: 1.01 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full"
          >
            <Image
              src={mod.media.cover}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center blur-[6px] saturate-[0.9]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Smooth Radial & Directional Obsidian Vignette */}
        <div
          className="absolute inset-0 transition-colors duration-1000"
          style={{
            background: `radial-gradient(ellipse 68% 62% at 72% 46%, ${mood.wash} 0%, transparent 72%)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(5,6,11,0.96) 0%, rgba(5,6,11,0.84) 46%, rgba(5,6,11,0.48) 76%, rgba(5,6,11,0.82) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,6,11,0.78) 0%, rgba(5,6,11,0.12) 30%, rgba(5,6,11,0.58) 78%, #05060b 100%)",
          }}
        />

        {/* Official React Bits SideRays — desktop only to keep mobile 60-120fps lag-free */}
        {isDesktop && (
          <SideRays
            rayColor1={mood.primary}
            rayColor2={mood.secondary}
            origin="top-right"
            speed={0.55}
            intensity={0.75}
            spread={0.85}
            density={0.8}
            dust={0.25}
            followMouse
            mouseInfluence={0.22}
            opacity={0.48}
            maxDevicePixelRatio={1.5}
            className="absolute inset-0 w-full h-full"
          />
        )}
      </motion.div>

      {/* Top breathing room under spacious navbar */}
      <div className="h-[78px] sm:h-28 lg:h-32 shrink-0" />

      {/* LAYER 2: Asymmetric 12-Col Foreground */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 flex-1 flex items-center py-3 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-center w-full">
          {/* LEFT 7 COLS — Crisp Editorial Copy (Minimal, zero ad bloat) */}
          <motion.div
            style={{ y: leftY, opacity: leftOpacity }}
            className="lg:col-span-7 space-y-5 sm:space-y-6 select-text"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mod.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4 sm:space-y-5"
              >
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#b4b9d1]">
                  <span className="inline-flex items-center gap-2" style={{ color: mood.primary }}>
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: mood.primary, boxShadow: `0 0 10px ${mood.primary}` }}
                    />
                    <span className="font-mono tabular-nums">0{safeIdx + 1} / 0{slides.length}</span>
                    <span>· {current.badgeLabel}</span>
                  </span>
                  {pcPlatforms.length > 0 && (
                    <>
                      <span className="text-white/25">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        {pcPlatforms.map((p) => (
                          <StoreLogo key={p} platform={p} className="w-3.5 h-3.5" />
                        ))}
                      </span>
                    </>
                  )}
                  {updateInfo?.isActiveBadge && (
                    <>
                      <span className="text-white/25">·</span>
                      <span className="inline-flex items-center gap-1 text-amber-200">
                        <RefreshCw className="w-3 h-3" /> {updateInfo.version}
                      </span>
                    </>
                  )}
                </div>

                <div className="space-y-1.5">
                  {/* Authentic React Bits NeonLogo on desktop; crisp zero-WebGL gradient mark on mobile */}
                  {isDesktop ? (
                    <div className="w-[240px] sm:w-[295px] h-[52px] sm:h-[62px] -ml-2">
                      <NeonLogo
                        text="MATAREAL"
                        fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                        fontWeight={800}
                        scale={0.82}
                        baseColor="#a855f7"
                        colors={[
                          "#ffc9f4",
                          "#ea6fe0",
                          "#d351b6",
                          "#a6f3fa",
                          "#6fd6f7",
                          "#5aaef0",
                          "#2b4bb8",
                          "#121646",
                        ]}
                        heat={0.55}
                        radius={1}
                        softness={0.14}
                        swell={0.35}
                        idle="lit"
                        speed={0.8}
                        interactive
                        igniteOnClick
                        className="w-full h-full"
                      />
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 pb-0.5">
                      <span className="font-display font-extrabold text-[22px] tracking-[0.14em] bg-clip-text text-transparent bg-gradient-to-r from-[#a6f3fa] via-[#69beff] to-[#ea6fe0] drop-shadow-[0_0_16px_rgba(105,190,255,0.45)]">
                        MATAREAL
                      </span>
                    </div>
                  )}

                  <h1 className="font-display font-semibold text-[2rem] sm:text-5xl lg:text-[3.7rem] xl:text-[4.2rem] leading-[1.06] tracking-[-0.03em] [text-wrap:balance]">
                    <GradientText
                      colors={["#ffffff", mood.primary, "#d8e4ff", "#a78bfa", "#ffffff"]}
                      animationSpeed={7}
                    >
                      {mod.gameTitle}
                    </GradientText>
                  </h1>
                  <p className="font-display font-medium text-base sm:text-xl">
                    <ShinyText text={mod.thaiTitle} speed={4.5} />
                  </p>
                </div>

                <p className="text-[13.5px] sm:text-[15px] leading-relaxed text-[#a8adc7] max-w-[48ch] line-clamp-2">
                  {mod.shortDescription}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1 sm:pt-2">
                  {/* Prominent Standout Flagship CTA to Catalog ("ดูคลังม็อดทั้งหมด" — no game count) */}
                  <MagneticPill strength={7}>
                    <TrollDodgeButton chance={0.25}>
                      <Link
                        href="/mods"
                        className="group relative inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-8 py-3 sm:py-4 rounded-full overflow-hidden text-[13.5px] sm:text-[15px] font-bold text-white bg-gradient-to-r from-[#06b6d4] via-[#2563eb] to-[#7c3aed] border border-white/40 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.6),inset_0_-2px_8px_rgba(15,23,42,0.35),0_0_38px_-4px_rgba(56,189,248,0.65),0_18px_46px_-10px_rgba(99,102,241,0.85)] hover:shadow-[inset_0_1.5px_0_rgba(255,255,255,0.75),0_0_52px_-2px_rgba(56,189,248,0.85),0_22px_54px_-8px_rgba(124,58,237,0.9)] hover:brightness-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent -translate-x-[150%] skew-x-[-20deg] group-hover:translate-x-[280%] transition-transform duration-700 ease-out"
                        />
                        <LayoutGrid className="relative z-10 w-4 h-4 shrink-0" />
                        <span className="relative z-10">ดูคลังม็อดทั้งหมด</span>
                        <ArrowRight className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </TrollDodgeButton>
                  </MagneticPill>

                  <TrollDodgeButton
                    alwaysDodge
                    persistKey="hero-view-mod-btn"
                    patience={3}
                    dodgeBounds={{ minX: 18, maxX: 165, minY: -52, maxY: 52 }}
                  >
                    <MagneticPill strength={4}>
                      <StarBorder
                        as={Link}
                        href={`/mods/${mod.slug}`}
                        color={mood.primary}
                        speed="4.2s"
                        thickness={1.5}
                        innerClassName="bg-white/95 hover:bg-white text-[#090b12] gap-1.5 sm:gap-2 px-4 sm:px-6 py-3 sm:py-3.5 text-[13px] sm:text-[14px] font-semibold active:scale-95 transition"
                      >
                        <span>ดูม็อดนี้</span>
                        <ArrowRight className="w-4 h-4" />
                      </StarBorder>
                    </MagneticPill>
                  </TrollDodgeButton>
                </div>

                {/* Real Circular Game Thumbnail Avatars (NO generic colored balls!) */}
                <div className="pt-2">
                  <div className="inline-flex flex-wrap items-center gap-3 px-2.5 py-2 pr-4 rounded-full bg-white/[0.05] border border-white/[0.11] backdrop-blur-xl">
                    <div className="flex items-center -space-x-2">
                      {slides.slice(0, 5).map((s, i) => (
                        <button
                          key={s.mod.slug}
                          type="button"
                          onClick={() => setActiveIdx(i)}
                          title={s.mod.gameTitle}
                          aria-label={`ดู ${s.mod.gameTitle}`}
                          className={`relative w-7 h-7 rounded-full overflow-hidden ring-2 transition-transform hover:scale-110 hover:z-20 cursor-pointer shrink-0 ${
                            i === safeIdx ? "ring-white z-10" : "ring-[#070910]"
                          }`}
                          style={{ zIndex: i === safeIdx ? 15 : 5 - i }}
                        >
                          <Image
                            src={s.mod.media.cover}
                            alt={s.mod.gameTitle}
                            fill
                            sizes="28px"
                            className="object-cover"
                          />
                        </button>
                      ))}
                    </div>
                    <p className="text-[12.5px] text-[#cfd3e6] tabular-nums">
                      <span className="font-semibold text-white">{totalMods} เกม</span>
                      <span className="mx-1.5 text-white/30">·</span>
                      ดาวน์โหลด{" "}
                      <span className="font-semibold text-white">
                        {totalDownloads.toLocaleString("en-US")}
                      </span>{" "}
                      ครั้ง
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* RIGHT 5 COLS — Unified Collector Holo Card Deck (63:88 Slab + Hover Wheel Cycling!) */}
          <motion.div
            style={{ y: rightY, scale: rightScale }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <HeroHoloDeck
              slides={slides}
              activeIdx={safeIdx}
              setActiveIdx={setActiveIdx}
              paused={paused}
              setPaused={setPaused}
              slideIntervalMs={slideIntervalMs}
              downloadCounts={downloadCounts}
              viewCounts={viewCounts}
              steamMap={steamMap}
              mood={mood}
            />
          </motion.div>
        </div>
      </div>

      {/* LAYER 3: Minimal Bottom Circular Game Switcher (Zero arrows, zero instructional text!) */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-24 sm:pb-10 pt-2">
        <div className="flex items-center justify-center sm:justify-end gap-3.5">
          <span className="font-mono text-xs text-white/70 tabular-nums">
            0{safeIdx + 1} / 0{slides.length}
          </span>
          <div className="flex items-center gap-2" role="tablist" aria-label="เลือกเกมไฮไลต์">
            {slides.map((s, i) => {
              const active = i === safeIdx;
              return (
                <button
                  key={s.mod.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`ฉาก ${i + 1}: ${s.mod.gameTitle}`}
                  title={s.mod.gameTitle}
                  onClick={() => setActiveIdx(i)}
                  className={`relative rounded-full overflow-hidden transition-all duration-300 cursor-pointer shrink-0 ${
                    active
                      ? "w-9 h-9 ring-2 ring-white ring-offset-2 ring-offset-[#05060b] scale-105 shadow-[0_0_20px_rgba(105,190,255,0.45)]"
                      : "w-7 h-7 ring-1 ring-white/25 opacity-70 hover:opacity-100 hover:scale-110"
                  }`}
                >
                  <Image
                    src={s.mod.media.cover}
                    alt={s.mod.gameTitle}
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
