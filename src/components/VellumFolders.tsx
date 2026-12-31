"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import type { ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import StarBorder from "./reactbits/StarBorder";
import GradientText from "./reactbits/GradientText";
import ShinyText from "./reactbits/ShinyText";
import FollowButton from "./FollowButton";

interface VellumFoldersProps {
  mods: ModEntry[];
  downloadCounts: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  onOpenAllSeries?: () => void;
}

export interface CollectionTheme {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  backBg: string;
  frontBg: string;
  lipGlow: string;
  accent: string;
  badgeText: string;
  items: ModEntry[];
}

function CollectionCard({
  folder,
  folderIdx,
  isOpen,
  isDimmed,
  onToggle,
  onHoverChange,
  steamMap,
  isMobile,
  scrollProgress,
}: {
  folder: CollectionTheme;
  folderIdx: number;
  isOpen: boolean;
  isDimmed: boolean;
  onToggle: () => void;
  onHoverChange: (hovering: boolean) => void;
  steamMap: Record<string, LiveSteamData | null>;
  isMobile: boolean;
  scrollProgress: MotionValue<number>;
}) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [scrollPeek, setScrollPeek] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const startY = 34 + folderIdx * 14;
  const folderY = useTransform(scrollProgress, [0, 0.55, 1], [startY, 0, -12]);

  useMotionValueEvent(scrollProgress, "change", (v) => {
    const peek = Math.max(0, Math.min(1, (v - 0.15) / 0.55));
    setScrollPeek(peek);
  });

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setTilt({ rx: ny * -9, ry: nx * 14 });
  };

  const resetTilt = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
    onHoverChange(false);
  };

  const previewItems = folder.items.slice(0, 3);
  const count = previewItems.length;
  const [hoveredCardSlug, setHoveredCardSlug] = useState<string | null>(null);

  // Edge-safe anchor so floating cards emerge directly above THIS folder without EVER clipping screen edges
  const cloudAnchorClass =
    folderIdx === 0
      ? "left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 justify-center lg:justify-start origin-bottom lg:origin-bottom-left"
      : folderIdx === 3
        ? "left-1/2 -translate-x-1/2 lg:left-auto lg:right-0 lg:translate-x-0 justify-center lg:justify-end origin-bottom lg:origin-bottom-right"
        : "left-1/2 -translate-x-1/2 justify-center origin-bottom";

  return (
    <motion.div
      ref={boxRef}
      style={{ y: isMobile ? 0 : folderY }}
      animate={{
        filter: isDimmed ? "blur(5px) saturate(0.75)" : "blur(0px) saturate(1)",
        opacity: isDimmed ? 0.36 : 1,
        scale: isDimmed ? 0.95 : hovered || isOpen ? 1.03 : 1,
      }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setHovered(true);
          onHoverChange(true);
        }
      }}
      onPointerMove={onPointerMove}
      onPointerLeave={resetTilt}
      className={`relative w-full max-w-[270px] sm:max-w-[304px] mx-auto pt-20 sm:pt-24 [perspective:1100px] will-change-[transform,filter,opacity] ${
        isOpen ? "z-40" : hovered ? "z-20" : "z-10"
      }`}
    >
      {/* FLOATING MOD CARDS EMERGING STRAIGHT OUT OF THIS FOLDER'S TOP (Zero layout gap, edge-safe, no X button) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.78 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 38, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onMouseLeave={() => setHoveredCardSlug(null)}
            className={`absolute bottom-[calc(100%-64px)] z-50 flex flex-wrap items-end gap-2.5 sm:gap-3 w-[min(92vw,420px)] sm:w-[min(92vw,520px)] pointer-events-none ${cloudAnchorClass}`}
          >
            {folder.items.map((mod, idx) => {
              const st = steamMap[mod.slug];
              const discount = st?.price?.discountPercent || 0;
              const isFocused = hoveredCardSlug === mod.slug;
              const isBlurred = hoveredCardSlug !== null && !isFocused;
              const baseTilt = ((idx % 3) - 1) * 2.4;
              const floatY = idx % 2 === 0 ? -3 : 3;

              return (
                <motion.div
                  key={mod.slug}
                  data-collection-interactive="true"
                  initial={{ opacity: 0, y: 54, scale: 0.72, rotate: baseTilt * 2.5 }}
                  animate={{
                    opacity: isBlurred ? 0.34 : 1,
                    y: isFocused ? -9 : [floatY, floatY - 5, floatY],
                    scale: isFocused ? 1.07 : isBlurred ? 0.94 : 1,
                    rotate: isFocused ? 0 : baseTilt,
                    filter: isBlurred ? "blur(2.5px)" : "blur(0px)",
                  }}
                  exit={{ opacity: 0, y: 40, scale: 0.76 }}
                  transition={{
                    opacity: { duration: 0.22 },
                    scale: { type: "spring", stiffness: 330, damping: 24 },
                    rotate: { type: "spring", stiffness: 290, damping: 22 },
                    y: isFocused
                      ? { type: "spring", stiffness: 330, damping: 22 }
                      : {
                          duration: 3.3 + (idx % 3) * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: idx * 0.14,
                        },
                  }}
                  onMouseEnter={() => setHoveredCardSlug(mod.slug)}
                  className="pointer-events-auto w-[148px] sm:w-[164px]"
                >
                  <Link
                    href={`/mods/${mod.slug}`}
                    className="group block rounded-2xl overflow-hidden bg-[#0c1124]/94 backdrop-blur-xl border border-white/20 hover:border-[#69beff]/90 shadow-[0_20px_44px_-12px_rgba(0,0,0,0.95),0_0_24px_-10px_rgba(105,190,255,0.55)] transition-colors"
                  >
                    <div className="relative w-full aspect-video overflow-hidden bg-black">
                      <Image
                        src={mod.media.cover}
                        alt={mod.thaiTitle}
                        fill
                        sizes="164px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
                      <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-black/72 backdrop-blur-md border border-white/15 font-mono text-[9px] font-bold text-white">
                        {mod.series?.badgeLabel ||
                          (discount > 0 ? `-${discount}%` : mod.specs.version)}
                      </span>
                    </div>
                    <div className="px-2.5 py-1.5">
                      <p className="font-display text-[11.5px] font-bold text-white group-hover:text-[#7dd3fc] truncate transition-colors">
                        {mod.gameTitle}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative h-[196px] sm:h-[208px] w-full [transform-style:preserve-3d]">
        {/* BACK SHELL */}
        <div
          aria-hidden="true"
          onClick={onToggle}
          className="absolute inset-0 cursor-pointer"
        >
          <div
            className="absolute -top-3.5 left-0 w-[44%] h-7 rounded-t-[14px] border-t border-x border-white/15"
            style={{ background: folder.backBg }}
          />
          <div
            className="absolute inset-0 rounded-[22px] rounded-tl-[8px] border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_30px_60px_-24px_rgba(0,0,0,0.9)]"
            style={{ background: folder.backBg }}
          />
        </div>

        {/* SUBTLE STRAIGHT PEEK PREVIEW CARDS (Zero tilt chaos!) */}
        <div className="absolute inset-x-3.5 top-2 bottom-4 pointer-events-none">
          {previewItems.map((mod, idx) => {
            const center = (count - 1) / 2;
            const offset = idx - center;
            const st = steamMap[mod.slug];
            const discount = st?.price?.discountPercent || 0;

            const scrollLift = scrollPeek * (14 + idx * 4);
            const closedY = idx * -4 + 6 - scrollLift;
            const hoverY = -42 - idx * 8;
            const targetY = isOpen ? -62 - idx * 6 : hovered ? hoverY : closedY;
            const targetX = isOpen ? offset * 14 : hovered ? offset * 10 : offset * 3;

            return (
              <motion.div
                key={mod.slug}
                initial={false}
                animate={{
                  x: targetX,
                  y: isOpen ? -16 : targetY,
                  rotate: 0,
                  opacity: isOpen ? 0 : 1,
                  scale: isOpen ? 0.86 : hovered ? 0.96 : 0.92,
                }}
                transition={{
                  type: "spring",
                  stiffness: 270,
                  damping: 25,
                }}
                style={{ zIndex: 10 + idx }}
                className="absolute inset-x-0 bottom-0 h-[136px] sm:h-[144px]"
              >
                <div className="relative w-full h-full rounded-[14px] overflow-hidden ring-1 ring-white/25 bg-[#0a0c14] shadow-[0_16px_34px_-14px_rgba(0,0,0,0.9)]">
                  <Image
                    src={mod.media.cover}
                    alt={mod.thaiTitle}
                    fill
                    sizes="280px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/35" />
                  <div className="absolute top-2 left-2.5 right-2.5 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold text-white truncate drop-shadow">
                      {mod.gameTitle}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-black/65 backdrop-blur-md border border-white/15 font-mono text-[9px] text-white/90 shrink-0">
                      {mod.series?.badgeLabel || (discount > 0 ? `-${discount}%` : mod.specs.version)}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FRONT CURVED FROSTED-GLASS POCKET (No lock icon — Follow button instead!) */}
        <motion.div
          role="button"
          tabIndex={0}
          onClick={onToggle}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onToggle();
            }
          }}
          aria-expanded={isOpen}
          aria-label={`${isOpen ? "พับเก็บ" : "ดูรายการใน"}คอลเล็กชัน ${folder.title}`}
          animate={{
            rotateX: isOpen ? -20 : hovered ? -12 + tilt.rx * 0.45 : -scrollPeek * 5,
            rotateY: hovered ? tilt.ry * 0.55 : 0,
          }}
          transition={{ type: "spring", stiffness: 280, damping: 24 }}
          style={{
            transformOrigin: "bottom center",
            background: folder.frontBg,
            zIndex: 35,
          }}
          className={`vellum-pocket absolute inset-x-0 bottom-0 h-[144px] sm:h-[152px] rounded-[22px] rounded-tr-[28px] border px-4 pb-4 pt-4 flex flex-col justify-between text-left cursor-pointer overflow-visible focus-visible:outline-none ${
            isOpen ? "border-[#69beff]/75 ring-1 ring-[#69beff]/45" : "border-white/[0.22]"
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full opacity-90"
            style={{ background: folder.lipGlow }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[22px] rounded-tr-[28px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,12,20,0.22) 0%, rgba(10,12,20,0.44) 52%, rgba(8,10,18,0.84) 100%)",
            }}
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span
              className="text-[11px] font-medium opacity-90 truncate"
              style={{ color: folder.badgeText }}
            >
              {folder.tag}
            </span>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-2">
            <div className="min-w-0 flex-1">
              <p
                className="font-display font-semibold text-[16px] sm:text-[17px] leading-tight tracking-[-0.02em] truncate"
                style={{ color: folder.accent }}
              >
                {folder.title}
              </p>
              <p
                className="text-[11px] mt-0.5 truncate opacity-85"
                style={{ color: folder.badgeText }}
              >
                {folder.items.length} เกม · {folder.subtitle}
              </p>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="shrink-0"
            >
              <FollowButton kind="collection" targetId={folder.id} compact />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/**
 * 2027 ACT III — คอลเล็กชัน (Collections Showcase).
 * - Clicking any collection opens a crisp horizontal row of all games in that collection (zero overlap, direct click to open!).
 * - Every collection has a Google-login-gated Follow ("ติดตาม") button instead of a lock icon.
 */
export function VellumFolders({
  mods,
  downloadCounts,
  steamMap,
  onOpenAllSeries,
}: VellumFoldersProps) {
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const [hoveredFolderId, setHoveredFolderId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const focusedFolderId = openFolderId ?? hoveredFolderId;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!openFolderId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenFolderId(null);
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-collection-interactive='true']")) return;
      setOpenFolderId(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [openFolderId]);

  const folders = useMemo<CollectionTheme[]>(() => {
    const f2f = mods
      .filter((m) => m.series?.id === "fears-to-fathom")
      .sort((a, b) => (a.series?.order || 0) - (b.series?.order || 0));

    const ddlc = mods
      .filter((m) => m.series?.id === "doki-doki-literature-club")
      .sort((a, b) => (a.series?.order || 0) - (b.series?.order || 0));

    const topPopular = [...mods]
      .sort(
        (a, b) =>
          (downloadCounts[b.slug] || 0) * 3 +
          (b.nexusDownloads || 0) -
          ((downloadCounts[a.slug] || 0) * 3 + (a.nexusDownloads || 0))
      )
      .slice(0, 4);

    const horrorReels = mods
      .filter(
        (m) =>
          m.genres.includes("สยองขวัญ") &&
          !f2f.some((x) => x.slug === m.slug) &&
          !ddlc.some((x) => x.slug === m.slug)
      )
      .slice(0, 4);

    return [
      {
        id: "ddlc-proofs",
        title: "Doki Doki",
        subtitle: "ซีรีส์ชมรมวรรณกรรม",
        tag: "คอลเล็กชันนิยายภาพ",
        backBg: "linear-gradient(180deg, #4b3136 0%, #2a1a1f 100%)",
        frontBg:
          "linear-gradient(160deg, rgba(235, 198, 206, 0.44) 0%, rgba(154, 108, 124, 0.40) 52%, rgba(62, 36, 48, 0.78) 100%)",
        lipGlow: "linear-gradient(90deg, transparent, rgba(255, 224, 232, 0.9), transparent)",
        accent: "#fff4f7",
        badgeText: "#f3dce2",
        items: ddlc.length > 0 ? ddlc : topPopular.slice(0, 3),
      },
      {
        id: "fears-to-fathom",
        title: "Fears to Fathom",
        subtitle: "ครบทั้งซีรีส์",
        tag: "ซีรีส์สยองขวัญ",
        backBg: "linear-gradient(180deg, #2b3838 0%, #161d20 100%)",
        frontBg:
          "linear-gradient(160deg, rgba(188, 214, 210, 0.40) 0%, rgba(92, 124, 128, 0.38) 52%, rgba(30, 44, 52, 0.78) 100%)",
        lipGlow: "linear-gradient(90deg, transparent, rgba(212, 245, 238, 0.85), transparent)",
        accent: "#f2fffd",
        badgeText: "#d2e8e4",
        items: f2f.length > 0 ? f2f : topPopular.slice(0, 4),
      },
      {
        id: "popular-vault",
        title: "ยอดนิยมตลอดกาล",
        subtitle: "ดาวน์โหลดสูงสุด",
        tag: "ติดอันดับคลัง",
        backBg: "linear-gradient(180deg, #203152 0%, #0f172a 100%)",
        frontBg:
          "linear-gradient(160deg, rgba(142, 188, 255, 0.42) 0%, rgba(56, 102, 178, 0.38) 52%, rgba(16, 30, 68, 0.80) 100%)",
        lipGlow: "linear-gradient(90deg, transparent, rgba(182, 224, 255, 0.92), transparent)",
        accent: "#f0f7ff",
        badgeText: "#cde4ff",
        items: topPopular,
      },
      {
        id: "night-reels",
        title: "สยองขวัญยามดึก",
        subtitle: "รวมเกมหลอนคัดพิเศษ",
        tag: "คอลเล็กชันคืนหลอน",
        backBg: "linear-gradient(180deg, #2c1b12 0%, #100b0c 100%)",
        frontBg:
          "linear-gradient(160deg, rgba(66, 36, 28, 0.72) 0%, rgba(24, 15, 20, 0.84) 58%, rgba(10, 8, 14, 0.94) 100%)",
        lipGlow: "linear-gradient(90deg, transparent, rgba(255, 196, 128, 0.78), transparent)",
        accent: "#fff3e4",
        badgeText: "#e6c9a8",
        items: horrorReels.length >= 2 ? horrorReels : topPopular.slice(0, 4),
      },
    ];
  }, [mods, downloadCounts]);

  return (
    <section
      id="vellum-collections"
      ref={sectionRef}
      aria-label="คอลเล็กชัน"
      className="relative w-full py-20 sm:py-28 scroll-mt-24 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.11] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 50% 58%, rgba(145, 134, 178, 0.12) 0%, rgba(18, 22, 36, 0.08) 52%, transparent 78%)",
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Clean Heading: "คอลเล็กชัน" */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6 sm:mb-8">
          <div className="space-y-1.5">
            <p className="text-xs font-medium">
              <ShinyText text="รวมชุดเกมคัดพิเศษ" speed={4.4} />
            </p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[2.6rem] tracking-[-0.03em] leading-[1.1]">
              <GradientText colors={["#ffffff", "#69beff", "#a78bfa", "#ffffff"]}>
                คอลเล็กชัน
              </GradientText>
            </h2>
          </div>

          {onOpenAllSeries && (
            <StarBorder
              as="button"
              type="button"
              onClick={onOpenAllSeries}
              color="#69beff"
              speed="5.4s"
              thickness={1.2}
              className="shrink-0 self-start md:self-auto cursor-pointer"
              innerClassName="bg-[#0b0e1c]/82 hover:bg-[#131830]/92 backdrop-blur-xl text-white gap-2 px-5 py-2.5 text-xs font-medium transition-colors"
            >
              <Layers className="w-3.5 h-3.5 text-[#69beff]" />
              <span>ดูโหมดซีรีส์ทั้งหมด</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </StarBorder>
          )}
        </div>

        {/* 4 Collection Folders Row (Zero reserved empty space above — cards pop straight out of the opened folder!) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 pb-4">
          {folders.map((folder, idx) => (
            <div key={folder.id} data-collection-interactive="true">
              <CollectionCard
                folder={folder}
                folderIdx={idx}
                isOpen={openFolderId === folder.id}
                isDimmed={Boolean(focusedFolderId && focusedFolderId !== folder.id)}
                onToggle={() => {
                  setOpenFolderId((prev) => (prev === folder.id ? null : folder.id));
                }}
                onHoverChange={(hovering) =>
                  setHoveredFolderId((prev) =>
                    hovering ? folder.id : prev === folder.id ? null : prev
                  )
                }
                steamMap={steamMap}
                isMobile={isMobile}
                scrollProgress={smoothScroll}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
