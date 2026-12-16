"use client";

import type { ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import type { SiteStats } from "@/lib/store";
import { HomeClient } from "@/components/HomeClient";
import { ScrollCinematicIntro } from "./ScrollCinematicIntro";

interface ShowcasePageClientProps {
  mods: ModEntry[];
  downloadCounts: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  initialStats: SiteStats;
}

export function ShowcasePageClient({
  mods,
  downloadCounts,
  steamMap,
  initialStats,
}: ShowcasePageClientProps) {
  const scrollToLibrary = () => {
    const el = document.getElementById("mod-library");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative w-full">
      {/* 1. 4K-Crisp Multi-Layer 3D Planet Hero (0% scroll) -> Seamless 120fps Exploded Portal into Mod Library */}
      <ScrollCinematicIntro
        stats={initialStats}
        totalMods={mods.length}
        onJumpToLibrary={scrollToLibrary}
      />

      {/* 2. Existing Full Mod Hub Directly Below (100% Untouched Logic) */}
      <div
        id="mod-library"
        className="relative z-20 -mt-20 sm:-mt-28 scroll-mt-16 pt-6"
      >
        <HomeClient
          mods={mods}
          downloadCounts={downloadCounts}
          steamMap={steamMap}
          initialStats={initialStats}
        />
      </div>
    </div>
  );
}
