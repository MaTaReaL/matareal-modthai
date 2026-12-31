"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, CornerDownLeft, Download, Search, Sparkles } from "lucide-react";
import type { ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import type { SiteStats } from "@/lib/store";
import raycastPrism from "@/assets/raycast-hero-prism.jpg";
import { MetacriticLogo, StoreLogo } from "./BrandIcons";

interface RaycastHeroProps {
  mods: ModEntry[];
  downloadCounts: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  stats: SiteStats;
  onJumpToLibrary: () => void;
  onOpenSearchModal?: () => void;
}

/**
 * ACT I — Raycast Midnight Command Center Hero.
 * Pure #040506 canvas with Banana 3 Coral/Cobalt glass prism artwork reacting softly to cursor
 * and scroll, Regular-weight 56px headline, neutral Mist CTA pair, GeistMono pipe meta strip,
 * and an interactive mouse-hover Raycast App Command Window that tilts upright as you scroll.
 */
export function RaycastHero({
  mods,
  downloadCounts,
  steamMap,
  stats,
  onJumpToLibrary,
  onOpenSearchModal,
}: RaycastHeroProps) {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);

  // Smooth cursor parallax for Banana 3 prism artwork
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 90, damping: 24 });
  const smy = useSpring(my, { stiffness: 90, damping: 24 });

  // Scroll-linked choreography (Cinetic-inspired continuity)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const artY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const artOpacity = useTransform(scrollYProgress, [0, 0.78], [0.92, 0.14]);
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  const { scrollYProgress: winProgress } = useScroll({
    target: windowRef,
    offset: ["start end", "center center"],
  });
  const winRotateX = useTransform(winProgress, [0, 1], [8, 0]);
  const winY = useTransform(winProgress, [0, 1], [32, 0]);

  const [cmdQuery, setCmdQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const cmdMods = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    const base = q
      ? mods.filter(
          (m) =>
            m.gameTitle.toLowerCase().includes(q) ||
            m.thaiTitle.toLowerCase().includes(q) ||
            m.genres.some((g) => g.toLowerCase().includes(q)) ||
            (m.series?.name || "").toLowerCase().includes(q)
        )
      : [...mods].sort((a, b) => {
          const scoreA = (a.featured ? 1000 : 0) + (downloadCounts[a.slug] || 0);
          const scoreB = (b.featured ? 1000 : 0) + (downloadCounts[b.slug] || 0);
          return scoreB - scoreA;
        });
    return base.slice(0, 6);
  }, [mods, cmdQuery, downloadCounts]);

  const safeIdx = Math.min(activeIdx, Math.max(0, cmdMods.length - 1));
  const activeMod = cmdMods[safeIdx] ?? mods[0];
  const activeSteam = activeMod ? steamMap[activeMod.slug] : null;
  const activeDl = activeMod ? downloadCounts[activeMod.slug] || 0 : 0;
  const activeMc = activeSteam?.metacritic?.score ?? activeMod?.critics?.metacriticScore;
  const totalDownloads =
    stats.totalDownloads || Object.values(downloadCounts).reduce((a, b) => a + b, 0);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 32;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 20;
    mx.set(nx);
    my.set(ny);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      aria-label="ศูนย์รวมม็อดภาษาไทย MaTaReaL"
      className="relative w-full overflow-hidden bg-[#040506] pt-28 sm:pt-36 pb-20 sm:pb-24"
    >
      {/* Full-Bleed Banana 3 Coral/Cobalt Geometric Hero Artwork — Mouse + Scroll Reactive */}
      <motion.div
        aria-hidden="true"
        style={{ y: artY, opacity: artOpacity, scale: artScale }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] sm:h-[820px] flex items-center justify-center overflow-hidden"
      >
        <motion.div
          style={{ x: smx, y: smy }}
          className="relative w-[135%] sm:w-[116%] max-w-[1680px] aspect-[16/9]"
        >
          <Image
            src={raycastPrism}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-92 mix-blend-screen"
          />
        </motion.div>
        {/* Subtle Cobalt Radial Wash + Clean Fade into #040506 Void */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 48% at 50% 26%, rgba(4, 63, 150, 0.28) 0%, rgba(6, 18, 37, 0.14) 48%, transparent 76%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(4,5,6,0.52) 0%, rgba(4,5,6,0.08) 38%, rgba(4,5,6,0.82) 78%, #040506 100%)",
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col items-center">
        {/* Centered Quiet Authority Hero Copy (Raycast exact Regular weight scale!) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-[740px] mx-auto space-y-5"
        >
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[6px] bg-[#1b1c1e]/80 border border-white/[0.08] font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#9c9c9d] backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff6363]" />
            <span>2027 EDITION · FREE FOR EVERYONE</span>
          </div>

          <h1 className="font-display font-normal text-[28px] sm:text-[48px] lg:text-[58px] leading-[1.16] tracking-[0.004em] text-white">
            คลังม็อดภาษาไทย
            <br />
            <span className="whitespace-nowrap">ที่ออกแบบมาเพื่อเกมเมอร์</span>
          </h1>

          <p className="text-[15px] sm:text-[16.5px] font-normal leading-[1.6] text-[#9c9c9d] max-w-[500px] mx-auto">
            แปลไทยครบทั้งเมนูและเนื้อเรื่อง ฟอนต์คมชัดทุกความละเอียด ติดตั้งง่ายในไม่กี่คลิก
            แจกฟรีทุกเกมไม่มีขาย
          </p>

          {/* Dual Neutral Mist + Obsidian Ghost Buttons (8px radius, zero chromatic noise) */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <button
              type="button"
              onClick={onJumpToLibrary}
              className="raycast-btn-mist h-10 px-4 text-[13.5px] font-medium gap-2 cursor-pointer"
            >
              <span>สำรวจคลัง {mods.length} เกม</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (onOpenSearchModal) onOpenSearchModal();
                else {
                  window.dispatchEvent(
                    new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true })
                  );
                }
              }}
              className="raycast-btn-ghost h-10 px-4 text-[13.5px] font-medium gap-2 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#9c9c9d]" />
              <span>ค้นหาม็อดทันที</span>
              <kbd className="px-1.5 py-0.5 rounded-[4px] bg-[#1b1c1e] border border-[#2f3031] font-mono text-[10px] text-[#9c9c9d] leading-none">
                /
              </kbd>
            </button>
          </div>

          {/* GeistMono Pipe-Separated Metadata Strip */}
          <div className="pt-1 font-mono text-[11.5px] sm:text-[12px] text-[#6a6b6c] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 tabular-nums">
            <span>{mods.length} เกมแปลไทย</span>
            <span className="text-[#2f3031]">|</span>
            <span>ดาวน์โหลดแล้ว {totalDownloads.toLocaleString("en-US")} ครั้ง</span>
            <span className="text-[#2f3031]">|</span>
            <span>Steam · Xbox · Epic</span>
            <span className="text-[#2f3031]">|</span>
            <span>ออนไลน์ {stats.onlineNow} คน</span>
          </div>
        </motion.div>

        {/* Interactive Raycast Command Window — Mouse-Hover Driven + Scroll Upright Tilt */}
        <div ref={windowRef} className="w-full max-w-[960px] mt-12 sm:mt-16 [perspective:1400px]">
          <motion.div
            style={{ rotateX: winRotateX, y: winY, transformOrigin: "50% 100%" }}
            className="raycast-key-card rounded-[16px] overflow-hidden bg-[#07080a]/92 backdrop-blur-2xl shadow-[0_40px_100px_rgba(0,0,0,0.88)]"
          >
            {/* Command Bar Input Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.07] bg-[#0b0c10]/85">
              <Search className="w-4 h-4 text-[#6a6b6c] shrink-0" />
              <input
                type="text"
                value={cmdQuery}
                onChange={(e) => {
                  setCmdQuery(e.target.value);
                  setActiveIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIdx((i) => Math.min(cmdMods.length - 1, i + 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIdx((i) => Math.max(0, i - 1));
                  } else if (e.key === "Enter" && activeMod) {
                    e.preventDefault();
                    router.push(`/mods/${activeMod.slug}`);
                  }
                }}
                placeholder="พิมพ์ชื่อเกมเพื่อกรอง หรือชี้เมาส์..."
                aria-label="ค้นหาด่วนในหน้าต่างคำสั่ง"
                className="flex-1 bg-transparent text-[14px] text-white placeholder-[#6a6b6c] focus:outline-none min-w-0"
              />
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-[5px] bg-[#1b1c1e] border border-[#2f3031] font-mono text-[10px] text-[#9c9c9d] shrink-0">
                {cmdQuery ? `${cmdMods.length} ผลลัพธ์` : "ชี้เมาส์เพื่อดูตัวอย่าง"}
              </span>
            </div>

            {/* Split Command Body: Left Mouse-Hover List · Right Live Preview */}
            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[330px]">
              {/* Left 5 Cols: Zero-Click Hover List */}
              <div className="md:col-span-5 p-2 border-b md:border-b-0 md:border-r border-white/[0.06] space-y-0.5">
                {cmdMods.length === 0 ? (
                  <p className="py-12 text-center text-xs text-[#6a6b6c]">
                    ไม่พบเกมที่ตรงกับคำค้น &ldquo;{cmdQuery}&rdquo;
                  </p>
                ) : (
                  cmdMods.map((m, idx) => {
                    const isActive = idx === safeIdx;
                    const st = steamMap[m.slug];
                    const disc = st?.price?.discountPercent || 0;
                    return (
                      <Link
                        key={m.slug}
                        href={`/mods/${m.slug}`}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onFocus={() => setActiveIdx(idx)}
                        className="relative flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] transition-colors"
                      >
                        {isActive && (
                          <motion.span
                            layoutId="raycast-cmd-row"
                            transition={{ type: "spring", stiffness: 520, damping: 38 }}
                            className="absolute inset-0 rounded-[8px] bg-white/[0.07] border border-white/[0.09]"
                          />
                        )}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-[#ff6363]"
                          />
                        )}
                        <div className="relative z-10 w-11 h-7 rounded-[5px] overflow-hidden bg-[#111214] shrink-0 ring-1 ring-white/10">
                          <Image
                            src={m.media.cover}
                            alt=""
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="relative z-10 min-w-0 flex-1">
                          <p
                            className={`text-[13px] font-medium truncate ${
                              isActive ? "text-white" : "text-[#9c9c9d]"
                            }`}
                          >
                            {m.gameTitle}
                          </p>
                          <p className="text-[11px] text-[#6a6b6c] truncate">
                            {m.specs.version} · {m.genres[0] || "แปลไทย"}
                          </p>
                        </div>
                        {disc > 0 && (
                          <span className="relative z-10 raycast-badge font-mono text-[10px] text-[#59d499] shrink-0">
                            -{disc}%
                          </span>
                        )}
                      </Link>
                    );
                  })
                )}
              </div>

              {/* Right 7 Cols: Live Preview Pane */}
              <div className="md:col-span-7 p-4 sm:p-5 flex flex-col justify-between gap-4 bg-[#07080a]">
                {activeMod && (
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeMod.slug}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="flex flex-col justify-between h-full gap-4"
                    >
                      <div className="space-y-3.5">
                        <div className="relative aspect-[16/9] w-full rounded-[10px] overflow-hidden bg-[#111214] ring-1 ring-white/10">
                          <Image
                            src={activeMod.media.cover}
                            alt={activeMod.thaiTitle}
                            fill
                            sizes="(max-width: 768px) 100vw, 520px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <h2 className="font-display text-[18px] font-medium text-white truncate">
                              {activeMod.thaiTitle}
                            </h2>
                            <p className="text-[13px] text-[#9c9c9d] line-clamp-2 leading-relaxed">
                              {activeMod.shortDescription}
                            </p>
                          </div>
                          {typeof activeMc === "number" && (
                            <span className="raycast-badge gap-1 font-mono text-[11px] text-white shrink-0">
                              <MetacriticLogo className="w-3 h-3" /> {activeMc}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#6a6b6c] tabular-nums">
                          <span className="inline-flex items-center gap-1">
                            {activeMod.stores.slice(0, 3).map((s) => (
                              <StoreLogo key={s.platform} platform={s.platform} className="w-3.5 h-3.5" />
                            ))}
                          </span>
                          <span>{activeMod.specs.version}</span>
                          <span className="text-[#2f3031]">|</span>
                          <span className="inline-flex items-center gap-1 text-[#9c9c9d]">
                            <Download className="w-3 h-3" />
                            {activeDl.toLocaleString("en-US")}
                          </span>
                          <span className="text-[#2f3031]">|</span>
                          <span className="inline-flex items-center gap-1 text-[#ff6363]">
                            <Sparkles className="w-3 h-3" />
                            {activeMod.specs.aiModel.split("+")[0].trim()}
                          </span>
                        </div>

                        <Link
                          href={`/mods/${activeMod.slug}`}
                          className="raycast-btn-mist h-8 px-3.5 text-[12.5px] font-medium gap-1.5 whitespace-nowrap shrink-0"
                        >
                          <span>เปิดหน้าม็อด</span>
                          <CornerDownLeft className="w-3 h-3" />
                        </Link>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
