import type { Metadata } from "next";
import { MODS } from "@/data/mods";
import { SITE_CONFIG } from "@/data/site";
import { fetchBatchSteamSummary } from "@/lib/steam";
import { getAllLikeCounts, getHomePageStats } from "@/lib/store";
import { ModVaultClient, type VaultInitialParams } from "@/components/ModVaultClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `คลังม็อดภาษาไทย (${MODS.length} เกม) — แจกฟรี 100%`,
  description: `รวมม็อดภาษาไทยและ ThaiFix ครบทั้ง ${MODS.length} เกม โดย MaTaReaL กรองตามซีรีส์ แพลตฟอร์ม แนวเกม และราคาได้ทันที`,
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/mods`,
  },
};

export default async function ModsCatalogPage({
  searchParams,
}: {
  searchParams: Promise<VaultInitialParams>;
}) {
  const slugs = MODS.map((m) => m.slug);
  const [resolvedParams, { counts }, likeCounts, steamMap] = await Promise.all([
    searchParams,
    getHomePageStats(slugs),
    getAllLikeCounts(slugs),
    fetchBatchSteamSummary(MODS),
  ]);

  return (
    <ModVaultClient
      mods={MODS}
      downloadCounts={counts}
      likeCounts={likeCounts}
      steamMap={steamMap}
      initialParams={resolvedParams}
    />
  );
}
