import { MODS } from "@/data/mods";
import { SITE_CONFIG } from "@/data/site";
import { fetchBatchSteamSummary } from "@/lib/steam";
import { getHomePageStats, getSiteThemeSettings } from "@/lib/store";
import { getAllModViewCounts } from "@/lib/analytics";
import { ShowcasePageClient } from "@/components/scrollable/ShowcasePageClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const slugs = MODS.map((m) => m.slug);

  const [{ counts, stats: initialStats }, steamMap, themeSettings, viewCounts] = await Promise.all([
    getHomePageStats(slugs),
    fetchBatchSteamSummary(MODS),
    getSiteThemeSettings(),
    getAllModViewCounts(),
  ]);

  // Long-term SEO Knowledge Graph: WebSite + Creator Entity (sameAs) + Mod Hub ItemList
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_CONFIG.nameTh,
      alternateName: [SITE_CONFIG.nameEn, "MaTaReaL", "ม็อดไทย MaTaReaL"],
      url: SITE_CONFIG.siteUrl,
      description: SITE_CONFIG.descriptionTh,
      inLanguage: "th-TH",
      publisher: {
        "@type": "Person",
        name: SITE_CONFIG.authorName,
        url: SITE_CONFIG.siteUrl,
        sameAs: [
          SITE_CONFIG.nexusProfileUrl,
          SITE_CONFIG.facebookUrl,
          "https://github.com/MaTaReaL",
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "รายการม็อดภาษาไทยโดย MaTaReaL",
      numberOfItems: MODS.length,
      itemListElement: MODS.map((mod, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${mod.gameTitle} ม็อดไทย`,
        url: `${SITE_CONFIG.siteUrl}/mods/${mod.slug}`,
        image: `${SITE_CONFIG.siteUrl}${mod.media.cover}`,
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ShowcasePageClient
        mods={MODS}
        downloadCounts={counts}
        viewCounts={viewCounts}
        steamMap={steamMap}
        initialStats={initialStats}
        initialHeroMode={themeSettings.heroMode ?? "ps-stage"}
      />
    </>
  );
}
