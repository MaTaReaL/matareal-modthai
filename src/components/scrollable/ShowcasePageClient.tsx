"use client";

import type { HeroDisplayMode, ModEntry } from "@/data/types";
import type { LiveSteamData } from "@/lib/steam";
import type { SiteStats } from "@/lib/store";
import { HomeClient } from "@/components/HomeClient";
import { useSiteTheme } from "@/components/ThemeProvider";
import { ScrollCinematicIntro } from "./ScrollCinematicIntro";
import { HeroVideoScrollStage } from "./HeroVideoScrollStage";

interface ShowcasePageClientProps {
  mods: ModEntry[];
  downloadCounts: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  initialStats: SiteStats;
  initialHeroMode?: HeroDisplayMode;
}

export function ShowcasePageClient({
  mods,
  downloadCounts,
  steamMap,
  initialStats,
  initialHeroMode = "3d-parallax",
}: ShowcasePageClientProps) {
  const { theme } = useSiteTheme();
  const activeHeroMode: HeroDisplayMode = theme.settings.heroMode ?? initialHeroMode;

  const scrollToLibrary = () => {
    const el = document.getElementById("mod-library");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (activeHeroMode === "classic") {
    return (
      <HomeClient
        mods={mods}
        downloadCounts={downloadCounts}
        steamMap={steamMap}
        initialStats={initialStats}
      />
    );
  }

  return (
    <div className="relative w-full">
      {/* Live-switchable Hero Mode controlled from /admin & AdminBar */}
      {activeHeroMode === "veo-video" ? (
        <HeroVideoScrollStage
          stats={initialStats}
          totalMods={mods.length}
          onJumpToLibrary={scrollToLibrary}
        />
      ) : (
        <ScrollCinematicIntro
          stats={initialStats}
          totalMods={mods.length}
          onJumpToLibrary={scrollToLibrary}
        />
      )}

      {/* Existing Full Mod Hub Directly Below (100% Untouched Logic) */}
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
