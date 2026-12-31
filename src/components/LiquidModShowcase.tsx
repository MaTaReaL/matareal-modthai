"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import type { ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import LiquidDrag, { type LiquidDragItem } from "./LiquidDrag";

interface LiquidModShowcaseProps {
  mods: ModEntry[];
  downloadCounts: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
}

const SLIDE_BACKGROUNDS = [
  "#07080a",
  "#080b12",
  "#11090b",
  "#070d12",
  "#0b0c10",
  "#0c0a12",
];

/**
 * ACT II — Interactive WebGL2 <LiquidDrag /> Showcase.
 * Always mounted on `/` (`#showcase`) so Navbar anchor always works.
 * Drag horizontally or click arrows to morph between 6 curated mods with real liquid refraction;
 * click the active cover to open its full mod page immediately.
 */
export function LiquidModShowcase({
  mods,
  downloadCounts,
  steamMap,
}: LiquidModShowcaseProps) {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });
  const frameScale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.45], [0.65, 1]);

  const featuredMods = useMemo(() => {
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
    const onSale = mods.filter((m) => (steamMap[m.slug]?.price?.discountPercent || 0) > 0);
    push(byLatest[0]);
    push(byPop[0]);
    push(onSale[0] || byLatest[1]);
    push(byPop[1]);
    for (const m of byLatest) {
      if (out.length >= 6) break;
      push(m);
    }
    return out;
  }, [mods, downloadCounts, steamMap]);

  const [activeIdx, setActiveIdx] = useState(0);

  const dragItems = useMemo<LiquidDragItem[]>(
    () =>
      featuredMods.map((m, i) => ({
        title: m.gameTitle,
        image: m.media.cover,
        background: SLIDE_BACKGROUNDS[i % SLIDE_BACKGROUNDS.length],
        color: "#e6e6e6",
        imageScale: 1.0,
        alt: m.thaiTitle,
      })),
    [featuredMods]
  );

  if (featuredMods.length === 0) return null;
  const activeMod = featuredMods[activeIdx] ?? featuredMods[0];
  const st = steamMap[activeMod.slug];
  const dl = downloadCounts[activeMod.slug] || 0;

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-label="ไฮไลต์ม็อดแนะนำ"
      className="relative w-full py-20 sm:py-28 scroll-mt-24 border-t border-white/[0.06]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Quiet Raycast Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6a6b6c]">
              INTERACTIVE SHOWCASE
            </p>
            <h2 className="font-display text-[28px] sm:text-[32px] font-medium tracking-[0.004em] leading-[1.15] text-white">
              ไฮไลต์ม็อดแนะนำ
            </h2>
            <p className="text-[15px] text-[#9c9c9d] max-w-[52ch]">
              ลากซ้าย-ขวาบนภาพเพื่อสลับม็อดด้วยเอฟเฟกต์กระจกเหลว หรือคลิกที่ภาพเพื่อเข้าหน้าดาวน์โหลด
            </p>
          </div>
          <div className="font-mono text-xs text-[#6a6b6c] tabular-nums shrink-0">
            0{activeIdx + 1} / 0{featuredMods.length}
          </div>
        </div>

        {/* Scroll-Lifted WebGL2 LiquidDrag Frame */}
        <motion.div
          style={{ scale: frameScale, opacity: frameOpacity }}
          className="raycast-key-card rounded-[20px] overflow-hidden bg-[#07080a] p-1.5 sm:p-2"
        >
          <div className="rounded-[14px] overflow-hidden bg-[#07080a]">
            <div className="w-full aspect-[16/10] sm:aspect-[16/9] max-h-[560px]">
              <LiquidDrag
                items={dragItems}
                initialIndex={0}
                duration={0.95}
                dragSensitivity={1.05}
                distortion={1.55}
                dispersion={0.85}
                shine={1.25}
                titleSize={0.9}
                imageSize={1.0}
                rotateImages={false}
                fontFamily="var(--font-anuphan), var(--font-jakarta), sans-serif"
                fontWeight={400}
                maxDpr={2}
                draggable
                keyboard
                showArrows
                loop
                onIndexChange={setActiveIdx}
                onActiveClick={(idx) => {
                  const target = featuredMods[idx];
                  if (target) router.push(`/mods/${target.slug}`);
                }}
                ariaLabel="แกลเลอรีม็อดแนะนำแบบกระจกเหลว"
              />
            </div>

            {/* Single Clean Metadata Strip Below Canvas */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-t border-white/[0.06] bg-[#07080a]">
              <div className="min-w-0 space-y-0.5">
                <p className="text-[14px] font-medium text-white truncate">
                  {activeMod.thaiTitle}
                </p>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[11.5px] text-[#6a6b6c] tabular-nums">
                  <span>{activeMod.specs.version}</span>
                  <span className="text-[#2f3031]">|</span>
                  <span className="inline-flex items-center gap-1 text-[#9c9c9d]">
                    <Download className="w-3 h-3" />
                    {dl.toLocaleString("en-US")}
                  </span>
                  {st?.price && (
                    <>
                      <span className="text-[#2f3031]">|</span>
                      <span className={st.price.discountPercent > 0 ? "text-[#59d499]" : "text-[#9c9c9d]"}>
                        {st.price.finalFormatted}
                        {st.price.discountPercent > 0 ? ` (-${st.price.discountPercent}%)` : ""}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="hidden md:flex items-center gap-1.5" aria-hidden="true">
                  {featuredMods.map((m, i) => (
                    <span
                      key={m.slug}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        i === activeIdx ? "w-5 bg-[#e6e6e6]" : "w-1.5 bg-[#2f3031]"
                      }`}
                    />
                  ))}
                </div>
                <Link
                  href={`/mods/${activeMod.slug}`}
                  className="raycast-btn-mist inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium whitespace-nowrap"
                >
                  <span>เปิดหน้าม็อด</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
