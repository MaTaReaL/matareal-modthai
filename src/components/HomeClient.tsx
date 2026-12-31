"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import type { SiteStats } from "@/lib/store";
import { getModUpdateInfo, getUpdatedModFeed, type ResolvedModUpdate } from "@/lib/updates";
import { FestiveHolidayRibbon } from "./FestiveDecor";
import { PS2027Stage } from "./PS2027Stage";
import { PlannedModsSection } from "./PlannedModsSection";
import { CollectorTurntable } from "./CollectorTurntable";
import { VellumFolders } from "./VellumFolders";
import { SpotlightDealsCarousel } from "./SpotlightDealsCarousel";
import { InteractiveCatalogExplorer } from "./InteractiveCatalogExplorer";
import { DiscoveryFeed } from "./DiscoveryFeed";
import { ScrollRequestBanner } from "./ScrollStoryShowcase";
import { UltraSmoothReveal } from "./UltraSmoothReveal";
import { HomepageDodgeTroll } from "./HomepageDodgeTroll";
import CountUp from "./reactbits/CountUp";

interface HomeClientProps {
  mods: ModEntry[];
  downloadCounts: Record<string, number>;
  viewCounts?: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  initialStats: SiteStats;
  heroVariant?: "ps-stage" | "classic";
}

interface HeroSlide {
  mod: ModEntry;
  badgeLabel: string;
  badgeType: "sale" | "popular" | "latest" | "trending" | "updated";
}

function getPopularityScore(
  mod: ModEntry,
  downloadCounts: Record<string, number>,
  st: LiveSteamData | null | undefined
): number {
  const webDl = downloadCounts[mod.slug] || 0;
  const nexusDl = mod.nexusDownloads || 0;
  const steamRev = st?.steamReview?.reviewCount || 0;
  return webDl * 3 + nexusDl + Math.round(Math.log10(steamRev + 1) * 8);
}

function buildHeroSlides(
  mods: ModEntry[],
  downloadCounts: Record<string, number>,
  steamMap: Record<string, LiveSteamData | null>
): HeroSlide[] {
  const slides: HeroSlide[] = [];
  const seen = new Set<string>();
  const pushUnique = (
    mod: ModEntry | undefined,
    badgeLabel: string,
    badgeType: HeroSlide["badgeType"]
  ) => {
    if (!mod || seen.has(mod.slug)) return;
    seen.add(mod.slug);
    slides.push({ mod, badgeLabel, badgeType });
  };

  const byLatest = [...mods].sort((a, b) =>
    (b.releasedOrder || "").localeCompare(a.releasedOrder || "")
  );
  pushUnique(byLatest[0], "มาใหม่ล่าสุด", "latest");

  // Auto-surface freshly updated version mods
  const updatedFeed = getUpdatedModFeed(mods);
  const firstUpdatedMod = updatedFeed[0]
    ? mods.find((m) => m.slug === updatedFeed[0].slug)
    : undefined;
  if (firstUpdatedMod && updatedFeed[0]) {
    pushUnique(firstUpdatedMod, `อัปเดต ${updatedFeed[0].update.version}`, "updated");
  }

  const byPop = [...mods].sort(
    (a, b) =>
      getPopularityScore(b, downloadCounts, steamMap[b.slug]) -
      getPopularityScore(a, downloadCounts, steamMap[a.slug])
  );
  pushUnique(byPop.find((m) => !seen.has(m.slug)), "ยอดโหลดสูงสุด", "popular");

  const onSale = mods
    .filter((m) => (steamMap[m.slug]?.price?.discountPercent || 0) > 0)
    .sort(
      (a, b) =>
        (steamMap[b.slug]?.price?.discountPercent || 0) -
        (steamMap[a.slug]?.price?.discountPercent || 0)
    );
  if (onSale[0]) {
    const pct = steamMap[onSale[0].slug]?.price?.discountPercent || 0;
    pushUnique(onSale[0], `ลดราคา -${pct}%`, "sale");
  }

  const secondUpdatedEntry = updatedFeed
    .map((u) => ({ u, m: mods.find((x) => x.slug === u.slug) }))
    .find((x) => x.m && !seen.has(x.m.slug));
  if (secondUpdatedEntry?.m) {
    pushUnique(secondUpdatedEntry.m, `อัปเดต ${secondUpdatedEntry.u.update.version}`, "updated");
  }

  const recentSlugs = new Set(byLatest.slice(0, 6).map((m) => m.slug));
  const byTrending = [...mods].sort((a, b) => {
    const score = (m: ModEntry) => {
      const st = steamMap[m.slug];
      const dl = (downloadCounts[m.slug] || 0) * 4 + (m.nexusDownloads || 0);
      const rev = Math.log10((st?.steamReview?.reviewCount || 0) + 1) * 10;
      return dl + rev + (recentSlugs.has(m.slug) ? 25 : 0) + (m.trending ? 12 : 0);
    };
    return score(b) - score(a);
  });
  pushUnique(byTrending.find((m) => !seen.has(m.slug)), "กำลังเป็นกระแส", "trending");

  for (const m of onSale) {
    if (slides.length >= 6) break;
    const pct = steamMap[m.slug]?.price?.discountPercent || 0;
    pushUnique(m, `ลดราคา -${pct}%`, "sale");
  }
  for (const m of byPop) {
    if (slides.length >= 6) break;
    pushUnique(m, "ยอดนิยม", "popular");
  }
  for (const m of byLatest) {
    if (slides.length >= 6) break;
    pushUnique(m, "ม็อดล่าสุด", "latest");
  }
  return slides.slice(0, 6);
}

const SLIDE_INTERVAL_MS = 6500;

export function HomeClient({
  mods,
  downloadCounts,
  viewCounts = {},
  steamMap,
  initialStats,
  heroVariant = "ps-stage",
}: HomeClientProps) {
  const router = useRouter();
  const slides = useMemo(
    () => buildHeroSlides(mods, downloadCounts, steamMap),
    [mods, downloadCounts, steamMap]
  );
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stats, setStats] = useState<SiteStats>(initialStats);

  // Real-time visitor presence heartbeat
  useEffect(() => {
    let sid = "";
    try {
      sid = sessionStorage.getItem("mr_sid") || "";
      if (!sid) {
        sid = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
        sessionStorage.setItem("mr_sid", sid);
      }
    } catch {
      sid = `s_${Math.random().toString(36).slice(2, 10)}`;
    }
    let cancelled = false;
    const ping = async () => {
      try {
        const res = await fetch("/api/presence", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId: sid }),
        });
        if (!res.ok) return;
        const data = (await res.json()) as SiteStats;
        if (!cancelled && typeof data.onlineNow === "number") {
          setStats((prev) => ({
            ...data,
            totalVisits: Math.max(prev.totalVisits, data.totalVisits || 0),
            totalDownloads: Math.max(prev.totalDownloads, data.totalDownloads || 0),
          }));
        }
      } catch {
        // ignore transient glitches
      }
    };
    ping();
    const interval = setInterval(() => {
      if (typeof document !== "undefined" && !document.hidden) ping();
    }, 120_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const safeIdx = Math.min(activeIdx, Math.max(0, slides.length - 1));

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [slides.length, paused]);

  const updateInfoMap = useMemo(() => {
    const map: Record<string, ResolvedModUpdate | null> = {};
    for (const m of mods) map[m.slug] = getModUpdateInfo(m);
    return map;
  }, [mods]);

  const goToCatalog = () => router.push("/mods");

  return (
    <div className="w-full relative z-10">
      {/* Playful Floating DodgeField Troll Squad (12 iconic characters at random spots) */}
      <HomepageDodgeTroll />

      {/* ACT I: Obsidian × Sapphire × Violet Hero with Unified Collector Holo-Card Deck */}
      {heroVariant === "ps-stage" && slides.length > 0 && (
        <PS2027Stage
          slides={slides}
          activeIdx={safeIdx}
          setActiveIdx={setActiveIdx}
          paused={paused}
          setPaused={setPaused}
          slideIntervalMs={SLIDE_INTERVAL_MS}
          downloadCounts={downloadCounts}
          viewCounts={viewCounts}
          steamMap={steamMap}
          updateInfoMap={updateInfoMap}
          stats={stats}
          totalMods={mods.length}
          onJumpToLibrary={goToCatalog}
        />
      )}

      {/* Hairline Live Telemetry Strip */}
      <section
        aria-label="สถิติคลังม็อดแบบเรียลไทม์"
        className={`relative border-y border-white/[0.08] bg-[#070912]/65 backdrop-blur-md ${
          heroVariant === "classic" ? "mt-24" : ""
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
          {[
            { label: "กำลังออนไลน์", rawValue: stats.onlineNow, unit: "คน", live: true },
            { label: "ผู้เข้าชมทั้งหมด", rawValue: stats.totalVisits, unit: "ครั้ง" },
            { label: "ยอดดาวน์โหลดรวม", rawValue: stats.totalDownloads, unit: "ครั้ง" },
            { label: "คลังม็อดภาษาไทย · ฟรี 100%", rawValue: stats.totalMods, unit: "เกม" },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-5 sm:py-7 ${idx % 2 === 1 ? "pl-5 sm:pl-8" : "pr-5 sm:pr-8"} ${
                idx >= 2 ? "lg:pl-8" : "lg:pr-8"
              } ${idx === 0 ? "lg:pl-0" : ""}`}
            >
              <div className="text-[11px] sm:text-xs text-[#9fa5c4] flex items-center gap-2">
                {stat.live && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
                )}
                <span>{stat.label}</span>
              </div>
              <div className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-semibold tracking-[-0.03em] text-[#F5F5F7] tabular-nums mt-1">
                <CountUp
                  to={stat.rawValue}
                  from={0}
                  separator=","
                  duration={1.15}
                  easing="expo"
                />{" "}
                <span className="text-xs sm:text-sm font-normal text-[#70748a]">{stat.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FestiveHolidayRibbon />

      {/* TOP ROADMAP: Planned / Candidate Games (Non-Guaranteed) */}
      <UltraSmoothReveal>
        <PlannedModsSection />
      </UltraSmoothReveal>

      {/* ACT II: Scroll-Scrubbed 3D Floating Featured Gallery ("แนะนำ") */}
      <CollectorTurntable
        mods={mods}
        downloadCounts={downloadCounts}
        steamMap={steamMap}
      />

      {/* ACT III: Editorial 3-Up Portrait Spotlight & Deals Carousel */}
      <UltraSmoothReveal>
        <SpotlightDealsCarousel
          mods={mods}
          downloadCounts={downloadCounts}
          steamMap={steamMap}
        />
      </UltraSmoothReveal>

      {/* ACT IV: Interactive Tabbed Catalog Explorer + Live Thai Screenshot Preview */}
      <UltraSmoothReveal>
        <InteractiveCatalogExplorer
          mods={mods}
          downloadCounts={downloadCounts}
          steamMap={steamMap}
          updateInfoMap={updateInfoMap}
        />
      </UltraSmoothReveal>

      {/* ACT V: Vellum Frosted-Glass Collections (Moved below Quick Catalog Explorer) */}
      <UltraSmoothReveal>
        <VellumFolders
          mods={mods}
          downloadCounts={downloadCounts}
          steamMap={steamMap}
          onOpenAllSeries={() => router.push("/mods?view=series")}
        />
      </UltraSmoothReveal>

      {/* ACT VI: Personalized Recommendations + Deep Progressive Discovery Stream */}
      <DiscoveryFeed
        mods={mods}
        downloadCounts={downloadCounts}
        steamMap={steamMap}
        updateInfoMap={updateInfoMap}
      />

      {/* Bottom Floating Parallax Request Banner */}
      <UltraSmoothReveal className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-2 pb-24">
        <ScrollRequestBanner mods={mods} />
      </UltraSmoothReveal>
    </div>
  );
}
