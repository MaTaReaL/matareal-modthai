import type { MetadataRoute } from "next";
import { MODS } from "@/data/mods";
import { SITE_CONFIG } from "@/data/site";

function parseModDate(releasedOrder?: string): Date {
  if (releasedOrder && /^\d{4}-\d{2}-\d{2}$/.test(releasedOrder)) {
    const parsed = new Date(`${releasedOrder}T00:00:00.000Z`);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date("2026-12-01T00:00:00.000Z");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestModDate = MODS.reduce<Date>((latest, mod) => {
    const d = parseModDate(mod.releasedOrder);
    return d > latest ? d : latest;
  }, new Date("2026-12-01T00:00:00.000Z"));

  const modEntries: MetadataRoute.Sitemap = MODS.map((mod) => {
    const imageUrls = Array.from(
      new Set([
        `${SITE_CONFIG.siteUrl}${mod.media.cover}`,
        `${SITE_CONFIG.siteUrl}${mod.media.header}`,
        ...mod.media.gallery.map((g) => `${SITE_CONFIG.siteUrl}${g.src}`),
      ])
    );

    return {
      url: `${SITE_CONFIG.siteUrl}/mods/${mod.slug}`,
      lastModified: parseModDate(mod.releasedOrder),
      changeFrequency: mod.trending || mod.featured ? "daily" : "weekly",
      priority: mod.trending ? 1.0 : mod.featured ? 0.95 : 0.85,
      images: imageUrls,
    };
  });

  return [
    {
      url: SITE_CONFIG.siteUrl,
      lastModified: latestModDate,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${SITE_CONFIG.siteUrl}/mods`,
      lastModified: latestModDate,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${SITE_CONFIG.siteUrl}/board`,
      lastModified: latestModDate,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.siteUrl}/requests`,
      lastModified: latestModDate,
      changeFrequency: "daily",
      priority: 0.75,
    },
    ...modEntries,
  ];
}
