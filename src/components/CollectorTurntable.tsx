"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import type { ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import StarBorder from "./reactbits/StarBorder";
import GradientText from "./reactbits/GradientText";
import ShinyText from "./reactbits/ShinyText";
import { useLiteMode } from "@/lib/useLiteMode";

interface CollectorTurntableProps {
  mods: ModEntry[];
  downloadCounts: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
}

interface GalleryMood {
  slotLabel: string;
  accent: string;
  bgGlow: string;
}

const GALLERY_MOODS: GalleryMood[] = [
  {
    slotLabel: "ไฮไลต์ล่าสุด",
    accent: "#69beff",
    bgGlow: "radial-gradient(ellipse 64% 52% at 50% 48%, rgba(0, 112, 209, 0.24) 0%, transparent 72%)",
  },
  {
    slotLabel: "ยอดนิยมสูงสุด",
    accent: "#c4a3ff",
    bgGlow: "radial-gradient(ellipse 64% 52% at 50% 48%, rgba(114, 58, 240, 0.24) 0%, transparent 72%)",
  },
  {
    slotLabel: "คะแนนรีวิวสูงสุด",
    accent: "#79eac1",
    bgGlow: "radial-gradient(ellipse 64% 52% at 50% 48%, rgba(34, 168, 124, 0.20) 0%, transparent 72%)",
  },
  {
    slotLabel: "กำลังลดราคา",
    accent: "#f8c97f",
    bgGlow: "radial-gradient(ellipse 64% 52% at 50% 48%, rgba(214, 134, 54, 0.20) 0%, transparent 72%)",
  },
  {
    slotLabel: "แนะนำโดยทีมงาน",
    accent: "#ff99b0",
    bgGlow: "radial-gradient(ellipse 64% 52% at 50% 48%, rgba(204, 54, 88, 0.20) 0%, transparent 72%)",
  },
  {
    slotLabel: "คลังเด่นประจำปี",
    accent: "#d6ddf0",
    bgGlow: "radial-gradient(ellipse 64% 52% at 50% 48%, rgba(138, 152, 186, 0.18) 0%, transparent 72%)",
  },
];

/**
 * 2027 ACT II — Floating 3D Circular Gallery (inspired by React Bits Circular Carousel / Circular Gallery).
 * - NO circular table platter, NO faint giant text behind!
 * - Pinned sticky scroll viewport (`md:h-[260vh]` track with `md:sticky md:top-0 md:h-[100svh]`):
 *   as the user scrolls through the section, the 6 floating 3D game cards rotate smoothly in mid-air
 *   through EXACTLY 1 full 360° revolution at a calm, comfortable pace before releasing to the next act!
 */
export function CollectorTurntable({
  mods,
  downloadCounts,
  steamMap,
}: CollectorTurntableProps) {
  const router = useRouter();
  const trackRef = useRef<HTMLElement>(null);

  const lineup = useMemo(() => {
    const seen = new Set<string>();
    const out: ModEntry[] = [];
    const push = (m: ModEntry | undefined) => {
      if (!m || seen.has(m.slug) || out.length >= 6) return;
      seen.add(m.slug);
      out.push(m);
    };

    const byLatest = [...mods].sort((a, b) =>
      (b.releasedOrder || "").localeCompare(a.releasedOrder || "")
    );
    const byPop = [...mods].sort(
      (a, b) =>
        (downloadCounts[b.slug] || 0) * 3 +
        (b.nexusDownloads || 0) -
        ((downloadCounts[a.slug] || 0) * 3 + (a.nexusDownloads || 0))
    );
    const byScore = [...mods].sort(
      (a, b) =>
        (steamMap[b.slug]?.metacritic?.score ?? b.critics?.metacriticScore ?? 0) -
        (steamMap[a.slug]?.metacritic?.score ?? a.critics?.metacriticScore ?? 0)
    );
    const onSale = mods.filter((m) => (steamMap[m.slug]?.price?.discountPercent || 0) > 0);

    push(byLatest[0]);
    push(byPop[0]);
    push(byScore[0]);
    push(onSale[0] || byLatest[1]);
    push(byPop[1]);
    for (const m of byLatest) {
      if (out.length >= 6) break;
      push(m);
    }
    return out;
  }, [mods, downloadCounts, steamMap]);

  const count = lineup.length;
  const stepDeg = count > 0 ? 360 / count : 60;

  // Smooth, unhurried scroll-driven rotation across tall pinned viewport
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 44, damping: 28, mass: 0.65 });

  const [scrollAngle, setScrollAngle] = useState(0);
  const [manualOffset, setManualOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const { isLite: isMobile } = useLiteMode();
  const lastScrollAtRef = useRef(0);
  const hoverTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  // Calm, controlled scroll sweep (records scroll timestamp so stationary mouse never hijacks rotation)
  useMotionValueEvent(smoothScroll, "change", (v) => {
    if (dragging || isMobile) return;
    lastScrollAtRef.current = performance.now();
    setScrollAngle(-v * 270);
  });

  const angleDeg = (isMobile ? 0 : scrollAngle) + manualOffset;

  const dragRef = useRef<{ active: boolean; startX: number; startManual: number; moved: boolean }>({
    active: false,
    startX: 0,
    startManual: 0,
    moved: false,
  });

  const activeIdx = useMemo(() => {
    if (count === 0) return 0;
    const raw = ((-angleDeg / stepDeg) % count + count) % count;
    return Math.round(raw) % count;
  }, [angleDeg, stepDeg, count]);

  const activeMod = lineup[activeIdx];
  const mood = GALLERY_MOODS[activeIdx % GALLERY_MOODS.length];
  const activeSteam = activeMod ? steamMap[activeMod.slug] : null;
  const activeDl = activeMod ? downloadCounts[activeMod.slug] || 0 : 0;

  const goToIndex = (targetIdx: number) => {
    const desiredMod = -targetIdx * stepDeg;
    const diff = ((((desiredMod - angleDeg) % 360) + 540) % 360) - 180;
    setManualOffset((prev) => prev + diff);
  };

  const stepSlot = (dir: number) => {
    goToIndex((activeIdx + dir + count) % count);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startManual: manualOffset,
      moved: false,
    };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    setManualOffset(dragRef.current.startManual + dx * 0.34);
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
    const snappedTotal = Math.round(angleDeg / stepDeg) * stepDeg;
    setManualOffset(snappedTotal - (isMobile ? 0 : scrollAngle));
  };

  if (count < 3 || !activeMod) return null;

  // Ultra-smooth native horizontal swipe rail on mobile, iPad, and low-end devices (zero 420vh sticky 3D scroll jank!)
  if (isMobile) {
    return (
      <section
        id="featured-gallery"
        ref={trackRef}
        aria-label="แนะนำ 6 เกมเด่น"
        className="relative w-full py-12 sm:py-16 scroll-mt-20"
      >
        <span id="turntable-stage" className="absolute top-0 left-0" aria-hidden="true" />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 space-y-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#69beff]">
                แนะนำพิเศษ
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-white">
                แนะนำ
              </h2>
            </div>
            <Link
              href="/mods"
              className="text-xs font-semibold text-[#7dd3fc] hover:text-white inline-flex items-center gap-1 shrink-0"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            {lineup.map((m, i) => {
              const slotMood = GALLERY_MOODS[i % GALLERY_MOODS.length];
              const st = steamMap[m.slug];
              const dl = downloadCounts[m.slug] || 0;
              return (
                <Link
                  key={m.slug}
                  href={`/mods/${m.slug}`}
                  className="snap-start shrink-0 w-[78vw] max-w-[320px] sm:w-[310px] rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0b0e1c]/95 shadow-lg active:scale-[0.985] transition-transform"
                >
                  <div className="relative aspect-video w-full bg-[#060812]">
                    <Image
                      src={m.media.cover}
                      alt={m.thaiTitle}
                      fill
                      sizes="320px"
                      className="object-cover"
                    />
                    <span
                      className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/70 border border-white/15"
                      style={{ color: slotMood.accent }}
                    >
                      {slotMood.slotLabel}
                    </span>
                    {st?.price && st.price.discountPercent > 0 && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-400 text-[#031a12]">
                        -{st.price.discountPercent}%
                      </span>
                    )}
                  </div>
                  <div className="p-3.5 space-y-1.5">
                    <h3 className="font-display font-bold text-sm text-white truncate">
                      {m.gameTitle}
                    </h3>
                    <p className="text-xs text-[#a8adc7] truncate">{m.thaiTitle}</p>
                    <div className="flex items-center justify-between pt-1 text-[11px] font-mono text-white/75 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Download className="w-3 h-3 text-[#69beff]" />
                        {dl.toLocaleString("en-US")}
                      </span>
                      {st?.price ? (
                        <span className={st.price.discountPercent > 0 || st.price.isFree ? "text-emerald-300 font-bold" : "text-white/85"}>
                          {st.price.isFree ? "เล่นฟรี" : st.price.finalFormatted}
                        </span>
                      ) : (
                        <span className="text-white/50">{m.specs.version}</span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="featured-gallery"
      ref={trackRef}
      aria-label="แนะนำ 6 เกมเด่น"
      className="relative w-full lg:h-[420vh] scroll-mt-20"
    >
      {/* Alias anchor so old #turntable-stage links still resolve */}
      <span id="turntable-stage" className="absolute top-0 left-0" aria-hidden="true" />

      {/* Pinned 100svh Sticky Viewport on Capable Desktop — stays locked while cards rotate 1 full 360° turn! */}
      <div className="lg:sticky lg:top-0 lg:h-[100svh] w-full flex flex-col justify-center py-16 lg:pt-8 lg:pb-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{ background: mood.bgGlow }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.10] to-transparent"
        />

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-10 md:pt-14">
          {/* Clean Section Heading with GradientText + ShinyText */}
          <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2.5 text-xs font-medium mb-2">
              <ShinyText text={mood.slotLabel} speed={4.2} className="font-semibold" />
              <span className="text-white/25">·</span>
              <span className="font-mono text-[#9fa5c4] tabular-nums">
                0{activeIdx + 1} / 0{count}
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.03em]">
              <GradientText colors={["#ffffff", mood.accent, "#a78bfa", "#ffffff"]}>
                แนะนำ
              </GradientText>
            </h2>
          </div>

          {/* Pure Floating 3D Circular Arc of Game Cards (NO circular table platter!) */}
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className={`relative mx-auto w-full max-w-[1340px] h-[300px] sm:h-[420px] lg:h-[500px] flex items-center justify-center touch-pan-y select-none [perspective:1500px] ${
              dragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {lineup.map((m, i) => {
              const theta = ((i * stepDeg + angleDeg) * Math.PI) / 180;
              const sinT = Math.sin(theta);
              const cosT = Math.cos(theta);
              const depth = (cosT + 1) / 2; // 0 = far back, 1 = front center
              const isFront = i === activeIdx;

              // Floating curved 3D ribbon / circular gallery trajectory (Enlarged Flagship Scale)
              const xPct = sinT * (isMobile ? 35 : 44);
              const yPx = (1 - depth) * 32 - (isFront ? 12 : 0);
              const rotY = -sinT * (isMobile ? 22 : 34);
              const scale = isFront ? 1.15 : 0.58 + depth * 0.30;
              const opacity = isFront ? 1 : 0.24 + depth * 0.60;
              const blurPx = isFront ? 0 : Math.max(0.6, (1 - depth) * 4.8);
              const zIndex = isFront ? 40 : Math.round(10 + depth * 22);

              const leftPct = Number((50 + xPct).toFixed(3));
              const topPx = Math.round(yPx);
              const rotYFixed = Number(rotY.toFixed(2));
              const scaleFixed = Number(scale.toFixed(3));
              const opacityFixed = Number(opacity.toFixed(3));
              const topCss =
                topPx === 0
                  ? "50%"
                  : topPx > 0
                    ? `calc(50% + ${topPx}px)`
                    : `calc(50% - ${Math.abs(topPx)}px)`;

              return (
                <button
                  key={m.slug}
                  type="button"
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse" || isFront || dragging) return;
                    // Ignore accidental hover passes while user is actively scrolling
                    if (performance.now() - lastScrollAtRef.current < 420) return;
                    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
                    hoverTimerRef.current = window.setTimeout(() => {
                      if (performance.now() - lastScrollAtRef.current >= 420 && !dragging) {
                        goToIndex(i);
                      }
                    }, 160);
                  }}
                  onPointerLeave={() => {
                    if (hoverTimerRef.current) {
                      window.clearTimeout(hoverTimerRef.current);
                      hoverTimerRef.current = null;
                    }
                  }}
                  onClick={() => {
                    if (dragRef.current.moved) return;
                    router.push(`/mods/${m.slug}`);
                  }}
                  aria-label={`เปิดหน้าม็อด ${m.gameTitle}`}
                  style={{
                    left: `${leftPct}%`,
                    top: topCss,
                    transform: `translate(-50%, -50%) perspective(1200px) rotateY(${rotYFixed}deg) scale(${scaleFixed})`,
                    opacity: opacityFixed,
                    filter: blurPx > 0 ? `blur(${blurPx.toFixed(2)}px) saturate(0.85)` : "none",
                    zIndex,
                  }}
                  className={`group absolute w-[250px] sm:w-[390px] lg:w-[490px] aspect-[16/9] rounded-[24px] overflow-hidden cursor-pointer focus-visible:outline-none transition-[filter,box-shadow] duration-300 ${
                    isFront
                      ? "ring-2 ring-white/90 shadow-[0_40px_90px_-16px_rgba(0,0,0,0.96),0_0_56px_-10px_rgba(105,190,255,0.5)]"
                      : "ring-1 ring-white/20 shadow-[0_24px_50px_-16px_rgba(0,0,0,0.9)]"
                  }`}
                >
                  <Image
                    src={m.media.cover}
                    alt={m.thaiTitle}
                    fill
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 440px, 560px"
                    draggable={false}
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/10 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-left">
                    <span className="text-xs sm:text-sm font-semibold text-white truncate drop-shadow">
                      {m.gameTitle}
                    </span>
                    <span
                      className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-black/65 border border-white/15 shrink-0"
                      style={{ color: isFront ? mood.accent : "rgba(255,255,255,0.75)" }}
                    >
                      0{i + 1}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Clean Active Game Capsule (Zero <- -> arrow clutter — pure scroll & drag!) */}
          <div className="mt-6 sm:mt-8 flex items-center justify-center">
            <div className="w-full sm:w-auto sm:min-w-[460px] max-w-[580px] flex items-center justify-between gap-4 px-5 py-3 rounded-full bg-white/[0.06] border border-white/[0.14] backdrop-blur-xl transition-colors duration-300 shadow-[0_18px_46px_-18px_rgba(0,0,0,0.88)]">
              <div className="min-w-0 flex-1 text-left">
                <p className="font-display font-semibold text-sm sm:text-[15px] text-white truncate">
                  {activeMod.thaiTitle}
                </p>
                <div className="flex items-center gap-2 text-[11.5px] text-[#a8adc7] tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Download className="w-3 h-3" style={{ color: mood.accent }} />
                    {activeDl.toLocaleString("en-US")}
                  </span>
                  <span className="text-white/25">·</span>
                  <span
                    className={
                      activeSteam?.price?.discountPercent
                        ? "text-emerald-300 font-medium"
                        : "text-[#cfd3e6]"
                    }
                  >
                    {activeSteam?.price?.finalFormatted || activeMod.specs.version}
                  </span>
                </div>
              </div>
              <StarBorder
                as={Link}
                href={`/mods/${activeMod.slug}`}
                color={mood.accent}
                speed="4.8s"
                thickness={1.5}
                className="shrink-0"
                innerClassName="bg-white hover:bg-[#f2f6ff] text-[#090b12] gap-1.5 px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors"
              >
                <span>เปิดหน้าม็อด</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </StarBorder>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
