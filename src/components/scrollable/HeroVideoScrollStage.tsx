"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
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

interface HeroVideoScrollStageProps {
  stats: SiteStats;
  totalMods: number;
  onJumpToLibrary: () => void;
}

export function HeroVideoScrollStage({
  stats,
  totalMods,
  onJumpToLibrary,
}: HeroVideoScrollStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    const videoEl = videoRef.current;
    if (!sectionEl || !stageEl || !videoEl) return;

    // Pause video strictly so scroll position is the sole playback driver
    videoEl.pause();

    let targetTime = 0;
    let rafId = 0;

    const applySeek = () => {
      rafId = 0;
      if (!videoEl || !Number.isFinite(videoEl.duration) || videoEl.duration <= 0) return;
      if (Math.abs(videoEl.currentTime - targetTime) > 0.015) {
        try {
          videoEl.currentTime = targetTime;
        } catch {
          // ignore transient seek before metadata ready
        }
      }
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));

          if (Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
            targetTime = p * Math.max(0, videoEl.duration - 0.04);
            if (!rafId) rafId = requestAnimationFrame(applySeek);
          }

          if (heroTextRef.current) {
            const vis = Math.max(0, Math.min(1, 1 - p / 0.2));
            heroTextRef.current.style.opacity = String(vis);
            heroTextRef.current.style.transform = `translate3d(0, ${(1 - vis) * -36}px, 0)`;
            heroTextRef.current.style.pointerEvents = vis > 0.3 ? "auto" : "none";
          }

          const fade = Math.max(0, Math.min(1, 1 - Math.max(0, p - 0.76) / 0.24));
          stageEl.style.opacity = String(fade);
        },
      });
    }, sectionEl);

    const onLoadedMeta = () => {
      videoEl.pause();
      try {
        videoEl.currentTime = 0;
      } catch {
        // ignore
      }
    };
    videoEl.addEventListener("loadedmetadata", onLoadedMeta);

    return () => {
      videoEl.removeEventListener("loadedmetadata", onLoadedMeta);
      if (rafId) cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="MaTaReaL ม็อดภาษาไทย Veo Video Hero"
      className={`relative -mt-[22px] sm:-mt-[26px] w-full bg-transparent ${
        reducedMotion ? "min-h-[84svh]" : "h-[185svh] md:h-[225svh]"
      }`}
    >
      <div
        ref={stageRef}
        className={`${
          reducedMotion ? "relative min-h-[84svh]" : "sticky top-0 h-[100svh]"
        } w-full overflow-hidden flex items-center`}
        style={{
          maskImage:
            "linear-gradient(180deg, black 0%, black 80%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, black 0%, black 80%, transparent 100%)",
        }}
      >
        {/* Full-bleed fast-seek Veo 3.1 MP4 (zero HUD, zero pillarbox seams) */}
        <video
          ref={videoRef}
          src="/scrollable/hero-veo.mp4"
          poster="/scrollable/hero-veo-poster.webp"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-[68%_48%] pointer-events-none select-none"
        />

        {/* Soft left readability veil behind Hero copy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(7,6,9,0.88) 0%, rgba(7,6,9,0.52) 34%, rgba(7,6,9,0.0) 62%)",
          }}
        />

        {/* Pure Editorial Hero Center Content — Scaled up & lifted cleanly into left upper-center negative space */}
        <div
          ref={heroTextRef}
          className="relative z-20 max-w-[1480px] mx-auto w-full px-5 sm:px-8 pb-10 sm:pb-16 lg:-translate-y-8 xl:-translate-y-10"
        >
          <div className="max-w-2xl space-y-5 sm:space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/70 border border-[#f5c469]/35 backdrop-blur-md">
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
                <span className="block text-5xl sm:text-7xl lg:text-[78px] xl:text-[84px] text-white drop-shadow-[0_10px_34px_rgba(0,0,0,0.85)]">
                  MaTaReaL
                </span>
                <span className="block text-4xl sm:text-6xl lg:text-[64px] xl:text-[70px] bg-gradient-to-r from-[#ff77a9] via-[#ff4d8d] to-[#f5c469] bg-clip-text text-transparent pb-1.5">
                  ม็อดภาษาไทย
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#dfd9e6] leading-relaxed max-w-lg">
                {SITE_CONFIG.descriptionTh} — คัดฟอนต์ไทยแท้ แปลสำนวนธรรมชาติ ตรวจคุณภาพทุกบรรทัดเพื่อเกมเมอร์ไทย
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 max-w-lg">
              <div className="rounded-xl px-3.5 sm:px-4 py-3 bg-black/65 border border-white/12 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#a8a0b3]">
                  <Gamepad2 className="w-3.5 h-3.5 text-[#f5c469]" />
                  <span>ม็อดไทยทั้งหมด</span>
                </div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums mt-1">
                  {totalMods.toLocaleString("en-US")}{" "}
                  <span className="text-xs sm:text-sm font-normal text-[#9c94a6]">เกม</span>
                </div>
              </div>

              <div className="rounded-xl px-3.5 sm:px-4 py-3 bg-black/65 border border-white/12 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#a8a0b3]">
                  <Download className="w-3.5 h-3.5 text-[#ff4d8d]" />
                  <span>ดาวน์โหลดรวม</span>
                </div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums mt-1">
                  {stats.totalDownloads.toLocaleString("en-US")}
                </div>
              </div>

              <div className="rounded-xl px-3.5 sm:px-4 py-3 bg-black/65 border border-white/12 backdrop-blur-md">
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
                className="px-5 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-black/60 hover:bg-[#ff4d8d]/18 border border-white/12 hover:border-[#ff4d8d]/45 text-white/90 backdrop-blur-md inline-flex items-center gap-2 transition"
              >
                <MessageSquarePlus className="w-4 h-4 text-[#ff77a9]" />
                <span>เสนอม็อด</span>
                <ArrowRight className="w-4 h-4 opacity-75" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
