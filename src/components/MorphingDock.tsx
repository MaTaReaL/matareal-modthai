"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  ChevronDown,
  Headphones,
  LayoutGrid,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { MODS } from "@/data/mods";

type DockPanel = null | "search" | "filter" | "music";

export interface BgmDockState {
  enabled: boolean;
  playing: boolean;
  muted: boolean;
  volume: number;
  trackTitle: string;
  trackArtist: string;
  trackThumbnail?: string;
  trackUrl?: string;
  sourceType?: "youtube" | "local";
  currentTime?: number;
  duration?: number;
  trackCount: number;
}

const DEFAULT_BGM: BgmDockState = {
  enabled: true,
  playing: false,
  muted: false,
  volume: 0.05,
  trackTitle: "Loving Caliber feat. Emmi - Kissing Under The Mistletoe",
  trackArtist: "Epidemic Pop",
  trackThumbnail: "https://i.ytimg.com/vi/46xd4EFb5Bw/hqdefault.jpg",
  trackUrl: "https://www.youtube.com/watch?v=46xd4EFb5Bw",
  sourceType: "youtube",
  currentTime: 0,
  duration: 0,
  trackCount: 1,
};

const QUICK_FILTERS: { id: string; label: string; payload: Record<string, string | boolean> }[] = [
  { id: "all", label: "ทั้งหมด", payload: { reset: true } },
  { id: "sale", label: "กำลังลดราคา", payload: { onlyOnSale: true } },
  { id: "thaifix", label: "ThaiFix", payload: { modType: "thaifix" } },
  { id: "steam", label: "Steam", payload: { platform: "steam" } },
  { id: "xbox", label: "Xbox", payload: { platform: "xbox" } },
  { id: "epic", label: "Epic", payload: { platform: "epic" } },
  { id: "series", label: "โหมดซีรีส์", payload: { viewMode: "series" } },
];

/**
 * Unified Single-Shell <MorphingDock /> inspired by React Bits Pro Morphing Dock.
 * One smoked obsidian-sapphire container physically springs open and morphs width/height
 * across Search, Quick Filter, and Music (with 7px blur cross-dissolve, swapIcon chevron,
 * and live volume slider synced to FloatingMusicPlayer).
 */
export function MorphingDock() {
  const pathname = usePathname();
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [panel, setPanel] = useState<DockPanel>(null);
  const [query, setQuery] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [bgm, setBgm] = useState<BgmDockState>(DEFAULT_BGM);

  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onBgmState = (e: Event) => {
      const detail = (e as CustomEvent<BgmDockState>).detail;
      if (detail) setBgm(detail);
    };
    window.addEventListener("matareal-bgm-state", onBgmState);
    window.dispatchEvent(new CustomEvent("matareal-bgm-command", { detail: { type: "sync" } }));
    return () => window.removeEventListener("matareal-bgm-state", onBgmState);
  }, []);

  useEffect(() => {
    if (panel === "search") {
      const t = setTimeout(() => inputRef.current?.focus(), 70);
      return () => clearTimeout(t);
    }
  }, [panel]);

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanel(null);
    };
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setPanel(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [panel]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? MODS.filter(
          (m) =>
            m.gameTitle.toLowerCase().includes(q) ||
            m.thaiTitle.toLowerCase().includes(q) ||
            m.genres.some((g) => g.toLowerCase().includes(q)) ||
            (m.series?.name || "").toLowerCase().includes(q)
        )
      : MODS;
    return list.slice(0, 6);
  }, [query]);

  if (isAdmin) return null;

  const togglePanel = (next: DockPanel) => {
    setPanel((prev) => (prev === next ? null : next));
  };

  const sendBgm = (type: "toggle" | "next" | "prev" | "mute" | "volume", value?: number) => {
    window.dispatchEvent(new CustomEvent("matareal-bgm-command", { detail: { type, value } }));
  };

  const applyQuickFilter = (payload: Record<string, string | boolean>) => {
    setPanel(null);
    if (pathname === "/mods") {
      window.dispatchEvent(new CustomEvent("matareal-vault-filter", { detail: payload }));
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const params = new URLSearchParams();
    if (payload.onlyOnSale) params.set("sale", "1");
    if (typeof payload.modType === "string") params.set("type", payload.modType);
    if (typeof payload.platform === "string") params.set("platform", payload.platform);
    if (typeof payload.viewMode === "string") params.set("view", payload.viewMode);
    const qs = params.toString();
    router.push(qs ? `/mods?${qs}` : "/mods");
  };

  const ActiveHeaderIcon =
    panel === "search" ? Search : panel === "filter" ? SlidersHorizontal : Headphones;

  const shellWidth = panel
    ? "w-[min(510px,calc(100vw-20px))]"
    : "w-auto max-w-[calc(100vw-20px)]";

  return (
    <div
      ref={rootRef}
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[55] pointer-events-none select-none"
    >
      {/* Unified Upgraded Larger Morphing Dock with Luminous Rim */}
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 360, damping: 32 }}
        className={`relative pointer-events-auto ${shellWidth} rounded-[32px] bg-[#090c17]/92 backdrop-blur-[38px] border border-white/[0.18] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_28px_72px_-12px_rgba(0,0,0,0.95),0_0_40px_-14px_rgba(105,190,255,0.34)] overflow-hidden`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#69beff]/80 to-transparent"
        />
        {/* Expandable Inset Panel with 7px Gaussian Blur Cross-Dissolve */}
        <AnimatePresence initial={false} mode="wait">
          {panel && (
            <motion.div
              key={panel}
              initial={{ opacity: 0, height: 0, filter: "blur(7px)" }}
              animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
              exit={{ opacity: 0, height: 0, filter: "blur(7px)" }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-b border-white/[0.08]"
            >
              {/* Panel Header with Swapped Active Icon */}
              <div className="flex items-center justify-between px-4 pt-3.5 pb-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <ActiveHeaderIcon className="w-3.5 h-3.5 text-[#69beff]" />
                  <span>
                    {panel === "search"
                      ? "ค้นหาม็อดด่วน"
                      : panel === "filter"
                      ? "กรองคลังม็อด"
                      : "เพลงประกอบ"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPanel(null)}
                  aria-label="ปิดหน้าต่าง"
                  className="w-6 h-6 rounded-full bg-white/[0.07] hover:bg-white/[0.15] flex items-center justify-center text-white/80 hover:text-white transition cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {panel === "search" && (
                <div className="px-3 pb-3 space-y-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-[#70748a] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      ref={inputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="พิมพ์ชื่อเกม แนว หรือซีรีส์..."
                      className="w-full h-9 pl-9 pr-3 rounded-full bg-white/[0.06] border border-white/[0.12] focus:border-[#69beff] text-[13px] text-white placeholder:text-[#70748a] outline-none transition"
                    />
                  </div>
                  <div className="max-h-[240px] overflow-y-auto space-y-0.5 pr-0.5">
                    {results.length === 0 ? (
                      <p className="py-6 text-center text-xs text-[#70748a]">ไม่พบม็อดที่ตรงกัน</p>
                    ) : (
                      results.map((m) => (
                        <Link
                          key={m.slug}
                          href={`/mods/${m.slug}`}
                          onClick={() => setPanel(null)}
                          className="flex items-center gap-2.5 p-2 rounded-[12px] hover:bg-white/[0.07] transition"
                        >
                          <div className="relative w-12 h-7 rounded-[6px] overflow-hidden bg-black/50 shrink-0 ring-1 ring-white/15">
                            <Image
                              src={m.media.cover}
                              alt={m.gameTitle}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[12.5px] font-medium text-white truncate">
                              {m.gameTitle}
                            </p>
                            <p className="text-[11px] text-[#9fa5c4] truncate">{m.thaiTitle}</p>
                          </div>
                          <span className="px-1.5 py-0.5 rounded bg-white/[0.07] font-mono text-[10px] text-[#cfd3e6] shrink-0">
                            {m.specs.version}
                          </span>
                        </Link>
                      ))
                    )}
                  </div>
                </div>
              )}

              {panel === "filter" && (
                <div className="px-3.5 pb-3.5 flex flex-wrap gap-1.5">
                  {QUICK_FILTERS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => applyQuickFilter(f.payload)}
                      className="px-3 py-1.5 rounded-full text-[12px] font-medium text-[#e6e6e6] bg-white/[0.06] hover:bg-white hover:text-[#090b12] border border-white/[0.11] transition cursor-pointer"
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              )}

              {panel === "music" && (
                <div className="px-4 pb-4 space-y-3">
                  {/* Pro Morphing Dock Music Card: Real Artwork + Minimal Info + Live Progress */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-[#0c1224] ring-1 ring-white/20 shrink-0 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)]">
                      {bgm.trackThumbnail ? (
                        <img
                          src={bgm.trackThumbnail}
                          alt={bgm.trackTitle}
                          className={`w-full h-full object-cover transition-transform duration-700 ${
                            bgm.playing ? "scale-105" : "scale-100 opacity-85"
                          }`}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Headphones className="w-5 h-5 text-[#69beff]" />
                        </div>
                      )}
                      {bgm.playing && (
                        <span className="absolute bottom-1 right-1 inline-flex items-end gap-[2px] px-1.5 py-1 rounded-md bg-black/70 backdrop-blur-md">
                          <span className="w-[2.5px] h-2 bg-[#69beff] rounded-full animate-pulse" />
                          <span className="w-[2.5px] h-3 bg-white rounded-full animate-pulse [animation-delay:120ms]" />
                          <span className="w-[2.5px] h-1.5 bg-[#a78bfa] rounded-full animate-pulse [animation-delay:240ms]" />
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-[13px] font-bold text-white truncate leading-snug">
                        {bgm.trackTitle}
                      </p>
                      <p className="text-[11px] text-[#9fa5c4] truncate">
                        {bgm.enabled ? bgm.trackArtist : "ระบบเพลงปิดอยู่ชั่วคราว"}
                      </p>
                      <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#0e7ce8] via-[#69beff] to-[#a78bfa] transition-[width] duration-300"
                          style={{
                            width: `${
                              bgm.duration && bgm.duration > 0
                                ? Math.min(100, ((bgm.currentTime || 0) / bgm.duration) * 100)
                                : bgm.playing
                                  ? 32
                                  : 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Compact Transport + Sleek Volume Control */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => sendBgm("prev")}
                      disabled={!bgm.enabled}
                      aria-label="เพลงก่อนหน้า"
                      className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.11] flex items-center justify-center text-white disabled:opacity-40 transition cursor-pointer shrink-0"
                    >
                      <SkipBack className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => sendBgm("toggle")}
                      disabled={!bgm.enabled}
                      aria-label={bgm.playing ? "หยุดเพลงชั่วคราว" : "เล่นเพลง"}
                      className="h-9 px-4 rounded-full bg-white hover:bg-[#eef4ff] text-[#090b12] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-40 transition cursor-pointer shrink-0 shadow-[0_6px_18px_-6px_rgba(255,255,255,0.5)]"
                    >
                      {bgm.playing ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>พัก</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 ml-0.5" />
                          <span>เล่น</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => sendBgm("next")}
                      disabled={!bgm.enabled}
                      aria-label="เพลงถัดไป"
                      className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.11] flex items-center justify-center text-white disabled:opacity-40 transition cursor-pointer shrink-0"
                    >
                      <SkipForward className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex-1 flex items-center gap-2 px-3 h-9 rounded-full bg-white/[0.05] border border-white/[0.09] min-w-0">
                      <button
                        type="button"
                        onClick={() => sendBgm("mute")}
                        disabled={!bgm.enabled}
                        aria-label={bgm.muted ? "เปิดเสียง" : "ปิดเสียง"}
                        className="text-white/80 hover:text-white disabled:opacity-40 cursor-pointer shrink-0"
                      >
                        {bgm.muted || bgm.volume <= 0.001 ? (
                          <VolumeX className="w-3.5 h-3.5 text-rose-300" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 text-[#69beff]" />
                        )}
                      </button>
                      <input
                        type="range"
                        aria-label="ระดับเสียงเพลงประกอบ"
                        min={0}
                        max={0.4}
                        step={0.01}
                        value={bgm.muted ? 0 : bgm.volume}
                        disabled={!bgm.enabled}
                        onChange={(e) => sendBgm("volume", Number(e.target.value))}
                        className="flex-1 min-w-0 h-1 accent-[#69beff] cursor-pointer outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Zero-Clip Responsive Bottom Toolbar Row */}
        <div className="h-[54px] sm:h-[58px] px-2 sm:px-2.5 flex items-center justify-center gap-1 sm:gap-1.5">
          <Link
            href="/mods"
            onClick={() => setPanel(null)}
            className={`h-9 sm:h-10 px-2.5 sm:px-3.5 rounded-full inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-semibold transition cursor-pointer shrink-0 ${
              pathname === "/mods"
                ? "bg-gradient-to-r from-[#0e7ce8] to-[#6d3ef8] text-white shadow-[0_6px_20px_-6px_rgba(105,190,255,0.75)]"
                : "text-[#d0d6f0] hover:text-white hover:bg-white/[0.10]"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">คลังม็อด</span>
          </Link>

          <span className="w-px h-4 bg-white/[0.14] shrink-0" aria-hidden="true" />

          {[
            { id: "search" as const, icon: Search, label: "ค้นหาด่วน" },
            { id: "filter" as const, icon: SlidersHorizontal, label: "กรองด่วน" },
            { id: "music" as const, icon: Headphones, label: "เพลง", activeDot: bgm.playing },
          ].map((item) => {
            const Icon = item.icon;
            const active = panel === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => togglePanel(item.id)}
                aria-label={active ? `พับเก็บ ${item.label}` : item.label}
                title={item.label}
                aria-expanded={active}
                className={`relative h-9 sm:h-10 px-2.5 sm:px-3.5 rounded-full inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-medium transition cursor-pointer shrink-0 ${
                  active
                    ? "bg-white text-[#090b12] font-semibold shadow-[0_6px_20px_-6px_rgba(255,255,255,0.6)]"
                    : "text-[#c4cae2] hover:text-white hover:bg-white/[0.10]"
                }`}
              >
                {active ? (
                  <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                ) : (
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                )}
                <span className="hidden sm:inline whitespace-nowrap">{item.label}</span>
                {item.activeDot && !active && (
                  <span className="w-2 h-2 rounded-full bg-[#69beff] shadow-[0_0_10px_#69beff] shrink-0" />
                )}
              </button>
            );
          })}

          {showTop && (
            <>
              <span className="w-px h-4 bg-white/[0.14] shrink-0" aria-hidden="true" />
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="กลับด้านบน"
                title="กลับด้านบน"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full inline-flex items-center justify-center text-[#c4cae2] hover:text-white hover:bg-white/[0.12] transition cursor-pointer shrink-0"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
