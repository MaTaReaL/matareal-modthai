"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Gamepad2,
  MessageSquarePlus,
  Users,
} from "lucide-react";
import type { SiteStats } from "@/lib/store";
import { SITE_CONFIG } from "@/data/site";
import { ThaiFlagIcon } from "@/components/BrandIcons";

interface ScrollCinematicIntroProps {
  stats: SiteStats;
  totalMods: number;
  onJumpToLibrary: () => void;
}

interface RelicSpec {
  id: string;
  src: string;
  alt: string;
  /** Position inside the 760x640 Planet Assembly coordinate space (%) */
  leftPct: number;
  topPct: number;
  widthPct: number;
  zIndex: number;
  /** Depth multiplier for mouse parallax (higher = closer to viewer) */
  depth: number;
  /** Idle zero-gravity float duration & delay */
  floatDur: number;
  floatDelay: number;
  /** Radial 3D fly-through targets on scroll (px / scale / deg) */
  flyX: number;
  flyY: number;
  flyScale: number;
  flyRotate: number;
  /** Start point for SVG energy filament to planet center (58%, 54%) */
  tetherStart?: [number, number];
}

const RELICS: RelicSpec[] = [
  {
    id: "pc-tower",
    src: "/scrollable/layers/pc_tower.webp",
    alt: "Modern Gaming PC Tower",
    leftPct: 37,
    topPct: 6,
    widthPct: 21,
    zIndex: 28,
    depth: 1.35,
    floatDur: 5.4,
    floatDelay: 0,
    flyX: -220,
    flyY: -260,
    flyScale: 1.55,
    flyRotate: -10,
    tetherStart: [46, 22],
  },
  {
    id: "controller",
    src: "/scrollable/layers/controller.webp",
    alt: "Next-Gen Dual-Analog Controller",
    leftPct: 58.5,
    topPct: 12,
    widthPct: 14,
    zIndex: 26,
    depth: 1.25,
    floatDur: 4.8,
    floatDelay: 0.7,
    flyX: 190,
    flyY: -250,
    flyScale: 1.6,
    flyRotate: 16,
    tetherStart: [63, 21],
  },
  {
    id: "arcade",
    src: "/scrollable/layers/arcade.webp",
    alt: "Classic Arcade Joystick & Cartridges",
    leftPct: 15,
    topPct: 31,
    widthPct: 19,
    zIndex: 24,
    depth: 1.1,
    floatDur: 6.1,
    floatDelay: 0.3,
    flyX: -320,
    flyY: -95,
    flyScale: 1.45,
    flyRotate: -14,
    tetherStart: [28, 41],
  },
  {
    id: "torii",
    src: "/scrollable/layers/torii.webp",
    alt: "Eastern Gaming Torii Gate",
    leftPct: 13.5,
    topPct: 56,
    widthPct: 16,
    zIndex: 25,
    depth: 1.15,
    floatDur: 5.8,
    floatDelay: 1.1,
    flyX: -340,
    flyY: 130,
    flyScale: 1.5,
    flyRotate: -12,
    tetherStart: [24, 62],
  },
  {
    id: "castle",
    src: "/scrollable/layers/castle.webp",
    alt: "Western Fantasy Castle & Golden Sword",
    leftPct: 26,
    topPct: 54,
    widthPct: 19.5,
    zIndex: 34,
    depth: 1.5,
    floatDur: 6.4,
    floatDelay: 0.4,
    flyX: -240,
    flyY: 220,
    flyScale: 1.72,
    flyRotate: -8,
    tetherStart: [38, 63],
  },
  {
    id: "d20",
    src: "/scrollable/layers/d20.webp",
    alt: "Carved Gold d20 RPG Die",
    leftPct: 35,
    topPct: 76,
    widthPct: 8.8,
    zIndex: 38,
    depth: 1.7,
    floatDur: 4.5,
    floatDelay: 1.5,
    flyX: -140,
    flyY: 290,
    flyScale: 1.85,
    flyRotate: 42,
  },
  {
    id: "crystal",
    src: "/scrollable/layers/crystal.webp",
    alt: "Glowing Rose Fantasy Crystal",
    leftPct: 45,
    topPct: 68,
    widthPct: 10.5,
    zIndex: 36,
    depth: 1.6,
    floatDur: 5.1,
    floatDelay: 0.9,
    flyX: -30,
    flyY: 280,
    flyScale: 1.8,
    flyRotate: 12,
  },
  {
    id: "handheld",
    src: "/scrollable/layers/handheld.webp",
    alt: "Smoked-Glass Pocket Handheld",
    leftPct: 81.5,
    topPct: 21,
    widthPct: 14.5,
    zIndex: 33,
    depth: 1.45,
    floatDur: 5.6,
    floatDelay: 0.5,
    flyX: 310,
    flyY: -120,
    flyScale: 1.65,
    flyRotate: 18,
    tetherStart: [84, 34],
  },
  {
    id: "disc",
    src: "/scrollable/layers/disc.webp",
    alt: "Iridescent Optical Game Disc",
    leftPct: 79,
    topPct: 58,
    widthPct: 16.5,
    zIndex: 35,
    depth: 1.55,
    floatDur: 5.0,
    floatDelay: 1.3,
    flyX: 330,
    flyY: 160,
    flyScale: 1.7,
    flyRotate: 35,
    tetherStart: [82, 62],
  },
];

export function ScrollCinematicIntro({
  stats,
  totalMods,
  onJumpToLibrary,
}: ScrollCinematicIntroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const planetSystemRef = useRef<HTMLDivElement>(null);
  const planetTiltRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const backRingRef = useRef<HTMLDivElement>(null);
  const frontRingRef = useRef<HTMLDivElement>(null);
  const tethersRef = useRef<SVGSVGElement>(null);
  const relicRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // GSAP ScrollTrigger 120fps Hardware-Accelerated 3D Multi-Layer Choreography (ZERO AI Video Boiling!)
  useEffect(() => {
    if (reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    if (!sectionEl || !stageEl) return;

    const ctx = gsap.context(() => {
      const isDesktop = window.innerWidth >= 1024;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });

      // Phase 1 (0.00 -> 0.28): Hero text lifts away cleanly while Planet glides toward center spotlight
      if (heroTextRef.current) {
        tl.to(
          heroTextRef.current,
          {
            y: -64,
            opacity: 0,
            duration: 0.24,
            ease: "power2.in",
          },
          0
        );
      }

      if (planetSystemRef.current) {
        tl.to(
          planetSystemRef.current,
          {
            xPercent: isDesktop ? -26 : 0,
            yPercent: isDesktop ? -2 : -6,
            scale: isDesktop ? 1.14 : 1.08,
            duration: 0.55,
            ease: "power1.inOut",
          },
          0.02
        );
      }

      // Phase 2 (0.14 -> 0.85): Central M Planet zooms majestically & Rings expand + tilt in true 3D
      if (sphereRef.current) {
        tl.to(
          sphereRef.current,
          {
            scale: 1.46,
            rotation: -6,
            duration: 0.72,
            ease: "power1.inOut",
          },
          0.14
        );
      }

      if (auraRef.current) {
        tl.to(
          auraRef.current,
          {
            scale: 1.85,
            opacity: 0.95,
            duration: 0.5,
            ease: "power1.out",
          },
          0.16
        );
      }

      const ringTargets = [backRingRef.current, frontRingRef.current].filter(Boolean);
      if (ringTargets.length > 0) {
        tl.to(
          ringTargets,
          {
            scale: 1.62,
            rotation: 12,
            duration: 0.72,
            ease: "power1.inOut",
          },
          0.14
        );
      }

      // Golden SVG filaments brighten at core ignition, then dissolve cleanly as relics break orbit
      if (tethersRef.current) {
        tl.to(
          tethersRef.current,
          { opacity: 1, scale: 1.18, duration: 0.24 },
          0.12
        ).to(
          tethersRef.current,
          { opacity: 0, scale: 1.45, duration: 0.28 },
          0.36
        );
      }

      // All 9 crisp Nano Banana 3D relics fly radially past the camera at distinct Z-depth speeds!
      RELICS.forEach((relic, idx) => {
        const el = relicRefs.current[idx];
        if (!el) return;
        const factor = isDesktop ? 1 : 0.52;
        tl.to(
          el,
          {
            x: relic.flyX * factor,
            y: relic.flyY * factor,
            scale: relic.flyScale,
            rotation: relic.flyRotate,
            duration: 0.76,
            ease: "power2.in",
          },
          0.14
        );
      });

      // Phase 3 (0.72 -> 1.00): Entire 3D stage fades smoothly into the Mod Library rising underneath
      tl.to(
        stageEl,
        {
          opacity: 0,
          duration: 0.26,
          ease: "power2.in",
        },
        0.74
      );
    }, sectionEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Subtle GPU-light 3D perspective mouse parallax on fine pointers (Desktop only)
  useEffect(() => {
    if (reducedMotion) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      if (planetTiltRef.current) {
        planetTiltRef.current.style.transform = `perspective(1200px) rotateY(${(cx * 9).toFixed(2)}deg) rotateX(${(-cy * 7).toFixed(2)}deg)`;
      }
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      ty = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="MaTaReaL ม็อดภาษาไทย 3D Planet Hero"
      className={`relative w-full bg-transparent ${
        reducedMotion ? "min-h-[84svh]" : "h-[175svh] md:h-[210svh]"
      }`}
    >
      {/* Inline scoped zero-gravity idle keyframes (GPU transform-only, zero layout thrash) */}
      <style jsx>{`
        @keyframes zeroGFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -10px, 0);
          }
        }
        @keyframes filamentPulse {
          0%, 100% {
            stroke-dashoffset: 0;
            opacity: 0.72;
          }
          50% {
            stroke-dashoffset: -28;
            opacity: 1;
          }
        }
        .relic-float {
          animation: zeroGFloat var(--dur, 5.5s) ease-in-out var(--delay, 0s) infinite;
        }
        .filament-flow {
          stroke-dasharray: 10 6;
          animation: filamentPulse 4.5s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .relic-float,
          .filament-flow {
            animation: none !important;
          }
        }
      `}</style>

      {/* Transparent Sticky Stage — 100% native integration with site AmbientBackdrop & FestiveSnowfall! */}
      <div
        ref={stageRef}
        className={`${
          reducedMotion ? "relative min-h-[84svh]" : "sticky top-0 h-[100svh]"
        } w-full overflow-hidden flex items-center`}
      >
        <div className="relative max-w-[1480px] mx-auto w-full px-5 sm:px-8 pb-10 sm:pb-16 lg:-translate-y-8 xl:-translate-y-10 grid lg:grid-cols-12 items-center gap-6 lg:gap-4">
          {/* LEFT 5 COLS: Pure Clean Editorial Hero (Immediate at 0% scroll!) */}
          <div ref={heroTextRef} className="lg:col-span-5 relative z-30 space-y-5 sm:space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/65 border border-[#f5c469]/35 backdrop-blur-md">
              <ThaiFlagIcon className="w-4 h-3 sm:w-5 sm:h-3.5 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-[#fde68a]">
                คลังม็อดภาษาไทยอย่างเป็นทางการ
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                แจกฟรี 100%
              </span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display font-extrabold tracking-tight leading-[1.0]">
                <span className="block text-5xl sm:text-7xl lg:text-[74px] xl:text-[82px] text-white drop-shadow-[0_10px_34px_rgba(0,0,0,0.85)]">
                  MaTaReaL
                </span>
                <span className="block text-4xl sm:text-6xl lg:text-[60px] xl:text-[68px] bg-gradient-to-r from-[#ff77a9] via-[#ff4d8d] to-[#f5c469] bg-clip-text text-transparent pb-1.5">
                  ม็อดภาษาไทย
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#dfd9e6] leading-relaxed max-w-lg">
                {SITE_CONFIG.descriptionTh} — คัดฟอนต์ไทยแท้ แปลสำนวนธรรมชาติ ตรวจคุณภาพทุกบรรทัดเพื่อเกมเมอร์ไทย
              </p>
            </div>

            {/* Real-Time Server Stats Strip */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 max-w-lg">
              <div className="rounded-xl px-3.5 sm:px-4 py-3 bg-black/60 border border-white/12 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#a8a0b3]">
                  <Gamepad2 className="w-3.5 h-3.5 text-[#f5c469]" />
                  <span>ม็อดไทยทั้งหมด</span>
                </div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums mt-1">
                  {totalMods.toLocaleString("en-US")}{" "}
                  <span className="text-xs sm:text-sm font-normal text-[#9c94a6]">เกม</span>
                </div>
              </div>

              <div className="rounded-xl px-3.5 sm:px-4 py-3 bg-black/60 border border-white/12 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#a8a0b3]">
                  <Download className="w-3.5 h-3.5 text-[#ff4d8d]" />
                  <span>ดาวน์โหลดรวม</span>
                </div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums mt-1">
                  {stats.totalDownloads.toLocaleString("en-US")}
                </div>
              </div>

              <div className="rounded-xl px-3.5 sm:px-4 py-3 bg-black/60 border border-white/12 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#a8a0b3]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>ออนไลน์</span>
                </div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums mt-1 flex items-center gap-1.5">
                  {stats.onlineNow.toLocaleString("en-US")}
                  <Users className="w-4 h-4 text-emerald-400/80" />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onJumpToLibrary}
                className="btn-pink-primary px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>สำรวจคลังม็อดทั้งหมด</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <Link
                href="/requests"
                className="px-5 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-black/55 hover:bg-[#ff4d8d]/18 border border-white/12 hover:border-[#ff4d8d]/45 text-white/90 backdrop-blur-md inline-flex items-center gap-2 transition"
              >
                <MessageSquarePlus className="w-4 h-4 text-[#ff77a9]" />
                <span>เสนอม็อด</span>
                <ArrowRight className="w-4 h-4 opacity-75" />
              </Link>
            </div>
          </div>

          {/* RIGHT 7 COLS: 4K-Crisp Multi-Layer 3D Planet of Gaming (100% Transparent Alpha!) */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <div
              ref={planetSystemRef}
              className="relative w-full max-w-[780px] aspect-[780/640] select-none will-change-transform"
            >
              <div
                ref={planetTiltRef}
                className="relative w-full h-full will-change-transform"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Soft Atmospheric Rose-Gold Backlight Halo (Zero box edges!) */}
                <div
                  ref={auraRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[57%] top-[53%] -translate-x-1/2 -translate-y-1/2 w-[74%] h-[74%] rounded-full opacity-70 will-change-transform"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(245,196,105,0.22) 0%, rgba(255,77,141,0.14) 36%, rgba(217,30,54,0.05) 58%, transparent 74%)",
                  }}
                />

                {/* LAYER 1 (z-10): BACK HALF OF 4K VECTOR METALLIC GOLD & ROSE-PINK PLANETARY RINGS */}
                <div
                  ref={backRingRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 will-change-transform"
                >
                  <OrbitalRingSvg half="back" />
                </div>

                {/* LAYER 2 (z-15): CRISP VECTOR GOLDEN ENERGY FILAMENTS CONNECTING M CORE TO RELICS */}
                <svg
                  ref={tethersRef}
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full z-15 will-change-transform"
                >
                  <defs>
                    <linearGradient id="tetherGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fde68a" stopOpacity="0.9" />
                      <stop offset="50%" stopColor="#ff77a9" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#f5c469" stopOpacity="0.65" />
                    </linearGradient>
                    <filter id="tetherGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="0.55" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  {RELICS.filter((r) => r.tetherStart).map((r) => {
                    const [sx, sy] = r.tetherStart!;
                    const cx = (sx + 58) * 0.5 + (sy < 50 ? -4 : 4);
                    const cy = (sy + 53) * 0.5 + (sx < 58 ? -5 : 5);
                    return (
                      <path
                        key={r.id}
                        d={`M ${sx} ${sy} Q ${cx} ${cy} 58 53`}
                        fill="none"
                        stroke="url(#tetherGold)"
                        strokeWidth="0.32"
                        strokeLinecap="round"
                        filter="url(#tetherGlow)"
                        className="filament-flow"
                      />
                    );
                  })}
                </svg>

                {/* LAYER 3 (z-20): CENTRAL CARVED 3D 'M' OBSIDIAN-GOLD PLANET SPHERE (100% Pristine Nano Banana) */}
                <div
                  ref={sphereRef}
                  className="absolute left-[58%] top-[53%] -translate-x-1/2 -translate-y-1/2 w-[47%] aspect-square z-20 will-change-transform"
                >
                  <div className="relative w-full h-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]">
                    <Image
                      src="/scrollable/layers/planet_sphere.webp"
                      alt="MaTaReaL Planet of Gaming Core"
                      fill
                      priority
                      sizes="(max-width: 768px) 240px, 380px"
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* LAYER 4 (z-30): FRONT HALF OF 4K VECTOR PLANETARY RINGS (Genuine 3D Occlusion in Front of Sphere!) */}
                <div
                  ref={frontRingRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 will-change-transform"
                >
                  <OrbitalRingSvg half="front" />
                </div>

                {/* LAYER 5 (z-24..38): ALL 9 RAZOR-SHARP NANO BANANA 3D RELICS IN ZERO-G ORBIT */}
                {RELICS.map((relic, idx) => (
                  <div
                    key={relic.id}
                    ref={(el) => {
                      relicRefs.current[idx] = el;
                    }}
                    style={{
                      left: `${relic.leftPct}%`,
                      top: `${relic.topPct}%`,
                      width: `${relic.widthPct}%`,
                      zIndex: relic.zIndex,
                    }}
                    className="absolute will-change-transform"
                  >
                    <div
                      className="relic-float w-full drop-shadow-[0_16px_28px_rgba(0,0,0,0.78)]"
                      style={
                        {
                          "--dur": `${relic.floatDur}s`,
                          "--delay": `${relic.floatDelay}s`,
                        } as React.CSSProperties
                      }
                    >
                      <img
                        src={relic.src}
                        alt={relic.alt}
                        decoding="async"
                        className="w-full h-auto block pointer-events-none select-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Infinite-resolution 4K Vector Brushed-Gold & Neon-Rose Planetary Rings.
 * Split cleanly into 'back' (upper arc behind sphere) and 'front' (lower arc sweeping in front of sphere)
 * for genuine Saturn-style 3D depth with zero raster pixelation!
 */
function OrbitalRingSvg({ half }: { half: "back" | "front" }) {
  const clipId = `ring-clip-${half}`;
  const goldGradId = `gold-ring-${half}`;
  const pinkGradId = `pink-ring-${half}`;
  const glowId = `pink-glow-${half}`;

  return (
    <svg
      viewBox="0 0 780 640"
      className="w-full h-full overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={goldGradId} x1="8%" y1="75%" x2="92%" y2="25%">
          <stop offset="0%" stopColor="#6e5023" />
          <stop offset="22%" stopColor="#e2b563" />
          <stop offset="48%" stopColor="#fff1c4" />
          <stop offset="72%" stopColor="#c89643" />
          <stop offset="100%" stopColor="#65471e" />
        </linearGradient>

        <linearGradient id={pinkGradId} x1="15%" y1="70%" x2="88%" y2="30%">
          <stop offset="0%" stopColor="#ff4d8d" stopOpacity="0.45" />
          <stop offset="35%" stopColor="#ff88b5" stopOpacity="1" />
          <stop offset="65%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ff4d8d" stopOpacity="0.65" />
        </linearGradient>

        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Split along the tilted ring equator so back arc passes BEHIND the sphere & front arc sweeps IN FRONT */}
        <clipPath id={clipId}>
          {half === "back" ? (
            <rect x="-400" y="-400" width="1600" height="400" />
          ) : (
            <rect x="-400" y="0" width="1600" height="400" />
          )}
        </clipPath>
      </defs>

      <g transform="translate(452 340) rotate(-24)">
        <g clipPath={`url(#${clipId})`}>
          {/* Outer Brushed-Gold Structural Band */}
          <ellipse
            cx="0"
            cy="0"
            rx="322"
            ry="136"
            stroke={`url(#${goldGradId})`}
            strokeWidth="20"
            strokeOpacity="0.94"
          />
          {/* Subtle Metallic Specular Hairline */}
          <ellipse
            cx="0"
            cy="0"
            rx="331"
            ry="140"
            stroke="#fff4d2"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          {/* Dark Recessed Groove */}
          <ellipse
            cx="0"
            cy="0"
            rx="302"
            ry="127"
            stroke="#0b0810"
            strokeWidth="12"
            strokeOpacity="0.88"
          />
          {/* Luminous Neon Rose-Pink Orbital Energy Track (#ff4d8d) */}
          <ellipse
            cx="0"
            cy="0"
            rx="302"
            ry="127"
            stroke={`url(#${pinkGradId})`}
            strokeWidth="3.6"
            filter={`url(#${glowId})`}
          />
          {/* Inner Brushed-Gold Structural Band */}
          <ellipse
            cx="0"
            cy="0"
            rx="276"
            ry="116"
            stroke={`url(#${goldGradId})`}
            strokeWidth="13"
            strokeOpacity="0.9"
          />
          {/* Delicate Outer Wire Halo */}
          <ellipse
            cx="0"
            cy="0"
            rx="344"
            ry="147"
            stroke="#f5c469"
            strokeWidth="1.1"
            strokeOpacity="0.34"
          />
        </g>
      </g>
    </svg>
  );
}
