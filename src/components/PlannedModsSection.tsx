"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { PLANNED_MODS, type PlannedStatus } from "@/data/plannedMods";
import { SteamLogo } from "./BrandIcons";
import { UltraSmoothItem } from "./UltraSmoothReveal";
import { TrollDodgeButton } from "./TrollDodgeButton";
import GradientText from "./reactbits/GradientText";

function getStatusBadgeStyle(status: PlannedStatus) {
  switch (status) {
    case "awaiting-pc":
      return {
        cls: "bg-gradient-to-r from-rose-500/85 via-fuchsia-500/80 to-amber-400/85 border-white/40 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_8px_22px_-4px_rgba(244,63,94,0.65)]",
        dot: "bg-white shadow-[0_0_8px_#ffffff]",
      };
    case "exploring":
      return {
        cls: "bg-gradient-to-r from-sky-500/30 via-cyan-400/25 to-blue-600/30 border-sky-300/45 text-sky-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_6px_18px_-6px_rgba(56,189,248,0.5)]",
        dot: "bg-sky-300 shadow-[0_0_8px_#7dd3fc]",
      };
    case "blocked":
      return {
        cls: "bg-gradient-to-r from-rose-500/30 via-pink-500/25 to-red-600/30 border-rose-300/45 text-rose-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_6px_18px_-6px_rgba(244,63,94,0.48)]",
        dot: "bg-rose-300 shadow-[0_0_8px_#fda4af]",
      };
    case "awaiting-release":
      return {
        cls: "bg-gradient-to-r from-violet-500/30 via-fuchsia-500/22 to-indigo-600/30 border-violet-300/45 text-violet-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_6px_18px_-6px_rgba(167,139,250,0.5)]",
        dot: "bg-violet-300 shadow-[0_0_8px_#c4b5fd]",
      };
    default:
      return {
        cls: "bg-gradient-to-r from-amber-400/28 via-yellow-400/20 to-orange-500/28 border-amber-300/45 text-amber-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_6px_18px_-6px_rgba(251,191,36,0.45)]",
        dot: "bg-amber-300 shadow-[0_0_8px_#fde68a]",
      };
  }
}

/**
 * Planned Mods Showcase near the top of the homepage:
 * - Flagship featured spotlight card for GTA VI
 * - Pure mouse-wheel horizontal rail for upcoming / waiting candidate games (zero arrow clutter)
 */
export function PlannedModsSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  // Smooth momentum mouse-wheel horizontal scrolling (without snap-mandatory fighting scrollLeft!)
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;

    let targetScroll = el.scrollLeft;
    let rafId = 0;

    const updateProgress = () => {
      const max = el.scrollWidth - el.clientWidth;
      setScrollProgress(max > 1 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
    };

    const animate = () => {
      const diff = targetScroll - el.scrollLeft;
      if (Math.abs(diff) < 0.6) {
        el.scrollLeft = targetScroll;
        updateProgress();
        rafId = 0;
        return;
      }
      el.scrollLeft += diff * 0.22;
      updateProgress();
      rafId = requestAnimationFrame(animate);
    };

    const onWheel = (e: WheelEvent) => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 2) return;

      const primaryDelta =
        Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(primaryDelta) < 0.5) return;

      const currentTarget = rafId ? targetScroll : el.scrollLeft;
      const atLeftEdge = currentTarget <= 1 && primaryDelta < 0;
      const atRightEdge = currentTarget >= maxScroll - 1 && primaryDelta > 0;
      if (atLeftEdge || atRightEdge) return;

      e.preventDefault();
      e.stopPropagation();

      if (!rafId) targetScroll = el.scrollLeft;
      const factor = e.deltaMode === 1 ? 36 : 1.45;
      targetScroll = Math.max(0, Math.min(maxScroll, targetScroll + primaryDelta * factor));
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    const onScroll = () => {
      if (!rafId) targetScroll = el.scrollLeft;
      updateProgress();
    };

    updateProgress();
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = railRef.current;
    if (!el || e.button !== 0) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = railRef.current;
    const st = dragStateRef.current;
    if (!el || !st.active) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 5) st.moved = true;
    el.scrollLeft = st.startScrollLeft - dx;
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setDragging(false);
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 60);
  };

  if (PLANNED_MODS.length === 0) return null;

  const featured = PLANNED_MODS.find((m) => m.featured) || PLANNED_MODS[0];
  const others = PLANNED_MODS.filter((m) => m.id !== featured.id);
  const featStatus = getStatusBadgeStyle(featured.status);

  return (
    <section
      id="planned-roadmap"
      aria-label="เกมที่มีแผนจะทำม็อดภาษาไทย"
      className="relative w-full py-10 sm:py-14 overflow-x-clip scroll-mt-24"
    >
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
        {/* Clean Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-tight">
              <GradientText colors={["#ffffff", "#fda4af", "#fde68a", "#69beff", "#ffffff"]}>
                เกมที่มีแผนจะทำม็อดภาษาไทย
              </GradientText>
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400/20 to-orange-500/20 border border-amber-300/35 text-[11px] font-semibold text-amber-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
              ไม่การันตี
            </span>
          </div>

          <TrollDodgeButton chance={0.25}>
            <Link
              href="/requests"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.13] active:scale-95 border border-white/[0.13] hover:border-[#69beff]/50 text-xs font-semibold text-white transition"
            >
              <span>เสนอเกม</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#69beff]" />
            </Link>
          </TrollDodgeButton>
        </div>

        {/* FLAGSHIP FEATURED PLANNED GAME: GTA VI */}
        <a
          href={featured.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block rounded-[26px] overflow-hidden border border-white/[0.16] hover:border-rose-300/60 bg-[#080b16] shadow-[0_30px_80px_-26px_rgba(0,0,0,0.95),0_0_52px_-20px_rgba(244,63,94,0.32)] hover:shadow-[0_34px_90px_-22px_rgba(244,63,94,0.45),0_0_64px_-18px_rgba(251,191,36,0.28)] transition-all duration-300 active:scale-[0.992]"
        >
          {/* Specular Vice-Sunset Top Rim */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 z-20 h-[1.5px] bg-gradient-to-r from-transparent via-rose-300/80 via-50% to-amber-200/75"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Artwork */}
            <div className="lg:col-span-7 relative aspect-[16/9] lg:aspect-auto lg:min-h-[260px] overflow-hidden bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.coverImage}
                alt={featured.gameTitle}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#080b16] hidden lg:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b16] via-transparent to-black/25 lg:hidden"
              />
            </div>

            {/* Right Identity & Developer Note */}
            <div className="lg:col-span-5 relative p-5 sm:p-7 flex flex-col justify-between gap-4 bg-gradient-to-br from-[#0c0e1c]/96 via-[#120e1f]/94 to-[#080b16]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-60 h-60 rounded-full bg-rose-500/18 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-16 w-52 h-52 rounded-full bg-amber-400/14 blur-3xl"
              />

              <div className="relative z-10 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold ${featStatus.cls}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${featStatus.dot}`} />
                    <span>{featured.statusLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.07] border border-white/14 text-[10.5px] font-semibold text-amber-200">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    <span>เป้าหมายหลัก</span>
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-tight">
                  <GradientText colors={["#ffffff", "#fda4af", "#fde68a", "#ffffff"]}>
                    {featured.gameTitle}
                  </GradientText>
                </h3>

                <p className="text-sm sm:text-[15px] font-medium text-[#f1f4ff] leading-relaxed pl-3.5 border-l-2 border-rose-400/75">
                  &ldquo;{featured.note}&rdquo;
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/[0.09]">
                <div className="flex flex-wrap items-center gap-1.5">
                  {featured.genres.map((g) => (
                    <span
                      key={g}
                      className="px-2.5 py-0.5 rounded-full bg-white/[0.07] border border-white/[0.12] text-[11px] text-[#d6dcf2]"
                    >
                      {g}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-200 group-hover:text-white transition">
                  <span>{featured.storeName}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </a>

        {/* Smooth Mouse-Wheel & Drag Horizontal Rail of Remaining Planned Games */}
        <div className="space-y-3">
          <div
            ref={railRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={endDrag}
            onMouseLeave={endDrag}
            className={`flex gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 select-none ${
              dragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {others.map((item, idx) => {
              const st = getStatusBadgeStyle(item.status);
              return (
                <UltraSmoothItem key={item.id} index={idx} stepDelay={0.055} y={18} className="shrink-0 flex">
                  <a
                    href={item.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    draggable={false}
                    onClick={(e) => {
                      if (dragStateRef.current.moved) {
                        e.preventDefault();
                      }
                    }}
                    className="group relative w-[256px] sm:w-[280px] shrink-0 rounded-[20px] overflow-hidden border border-white/[0.11] hover:border-[#69beff]/50 bg-[#090c17]/88 backdrop-blur-xl shadow-[0_18px_46px_-22px_rgba(0,0,0,0.92)] hover:shadow-[0_22px_54px_-18px_rgba(56,189,248,0.22),0_18px_46px_-22px_rgba(0,0,0,0.95)] transition-all duration-300 hover:-translate-y-1 active:scale-[0.98] flex flex-col"
                  >
                  <div className="relative w-full aspect-[460/215] overflow-hidden bg-[#060811]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.coverImage}
                      alt={item.gameTitle}
                      loading="lazy"
                      draggable={false}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090c17] via-transparent to-black/30" />

                    <span
                      className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border backdrop-blur-xl text-[10px] font-semibold ${st.cls}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                      <span>{item.statusLabel}</span>
                    </span>
                  </div>

                  <div className="px-3.5 py-3 flex-1 flex flex-col justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display font-semibold text-sm text-white truncate group-hover:text-[#bae6fd] transition-colors">
                          {item.gameTitle}
                        </h3>
                        <ExternalLink className="w-3 h-3 text-white/30 group-hover:text-white/80 shrink-0 transition-colors" />
                      </div>
                      <p className="text-[11px] text-[#9aa1bc] line-clamp-1">{item.note}</p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-white/[0.06]">
                      <div className="flex items-center gap-1 min-w-0 overflow-hidden">
                        {item.genres.slice(0, 2).map((g) => (
                          <span
                            key={g}
                            className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.09] text-[10px] text-[#cbd0e6] truncate"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                      <SteamLogo className="w-3.5 h-3.5 opacity-80 shrink-0" />
                    </div>
                  </div>
                </a>
                </UltraSmoothItem>
              );
            })}
          </div>

          {/* Minimal Scroll Progress Rail Indicator */}
          <div className="flex items-center justify-center">
            <div className="w-36 h-1 rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-400 via-amber-300 to-[#69beff] transition-transform duration-150 ease-out"
                style={{
                  width: "36%",
                  transform: `translateX(${scrollProgress * 178}%)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
