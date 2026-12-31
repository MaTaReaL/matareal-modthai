"use client";

import { useRouter } from "next/navigation";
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
  viewCounts?: Record<string, number>;
  steamMap: Record<string, LiveSteamData | null>;
  initialStats: SiteStats;
  initialHeroMode?: HeroDisplayMode;
}

export function ShowcasePageClient({
  mods,
  downloadCounts,
  viewCounts = {},
  steamMap,
  initialStats,
  initialHeroMode = "ps-stage",
}: ShowcasePageClientProps) {
  const router = useRouter();
  const { theme } = useSiteTheme();
  const activeHeroMode: HeroDisplayMode = theme.settings.heroMode ?? initialHeroMode;

  const scrollToLibrary = () => {
    router.push("/mods");
  };

  if (activeHeroMode === "ps-stage" || activeHeroMode === "classic") {
    return (
      <HomeClient
        mods={mods}
        downloadCounts={downloadCounts}
        viewCounts={viewCounts}
        steamMap={steamMap}
        initialStats={initialStats}
        heroVariant="ps-stage"
      />
    );
  }

  return (
    <div className="relative w-full">
      {/* Legacy modes remain switchable anytime from /admin & AdminBar */}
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

      <div
        id="mod-library"
        className="relative z-20 -mt-20 sm:-mt-28 scroll-mt-16 pt-6"
      >
        <HomeClient
          mods={mods}
          downloadCounts={downloadCounts}
          viewCounts={viewCounts}
          steamMap={steamMap}
          initialStats={initialStats}
          heroVariant="classic"
        />
      </div>
    </div>
  );
}
