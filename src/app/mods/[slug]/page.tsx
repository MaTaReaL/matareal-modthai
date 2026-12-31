import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MODS, getAllModSlugs, getModBySlug, getModsBySeries } from "@/data/mods";
import { SITE_CONFIG } from "@/data/site";
import type { ModEntry } from "@/data/types";
import { fetchLiveSteamData } from "@/lib/steam";
import { cookies } from "next/headers";
import { getBugReports, getDownloadCount, getLikeCount, hasVisitorLikedMod } from "@/lib/store";
import { isCurrentUserAdmin } from "@/lib/admin";
import { ModDetailClient } from "@/components/ModDetailClient";

export const dynamic = "force-dynamic";

function getRelatedMods(mod: ModEntry, limit = 4): ModEntry[] {
  const genreSet = new Set(mod.genres);
  return MODS.filter((other) => other.slug !== mod.slug)
    .map((other) => {
      const sharedGenres = other.genres.filter((g) => genreSet.has(g)).length;
      const score =
        sharedGenres * 3 +
        (other.trending ? 2 : 0) +
        (other.featured ? 1 : 0);
      return { other, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (b.other.releasedOrder || "").localeCompare(a.other.releasedOrder || "");
    })
    .slice(0, limit)
    .map((item) => item.other);
}

export async function generateStaticParams() {
  return getAllModSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mod = getModBySlug(slug);
  if (!mod) return { title: "ไม่พบม็อด" };

  const title =
    mod.seoTitle ||
    `${mod.gameTitle} ม็อดไทย แปลไทย (${mod.specs.version}) ดาวน์โหลดฟรี`;
  const description =
    mod.seoDescription ||
    `${mod.shortDescription} | โดย ${SITE_CONFIG.authorName} — โหลดตรงเต็มสปีดพร้อมคู่มือติดตั้ง`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/mods/${mod.slug}`;

  const autoKeywords = Array.from(
    new Set([
      `${mod.gameTitle} ม็อดไทย`,
      `${mod.gameTitle} ม็อดภาษาไทย`,
      `${mod.gameTitle} แปลไทย`,
      `${mod.gameTitle} ภาษาไทย`,
      `${mod.gameTitle} Thai Mod`,
      `ดาวน์โหลดม็อดไทย ${mod.gameTitle}`,
      `วิธีลงม็อดไทย ${mod.gameTitle}`,
      SITE_CONFIG.nameTh,
      SITE_CONFIG.nameEn,
      ...mod.seoKeywords,
    ])
  );

  return {
    title,
    description,
    keywords: autoKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      locale: "th_TH",
      url: canonicalUrl,
      siteName: `${SITE_CONFIG.nameTh} (${SITE_CONFIG.nameEn})`,
      title: `${title} | ${SITE_CONFIG.nameTh}`,
      description,
      publishedTime: mod.releasedOrder
        ? `${mod.releasedOrder}T00:00:00.000Z`
        : undefined,
      images: [
        {
          url: mod.media.ogImage,
          width: 1200,
          height: 630,
          alt: mod.thaiTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.nameTh}`,
      description,
      images: [mod.media.ogImage],
    },
  };
}

export default async function ModDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = getModBySlug(slug);
  if (!mod) notFound();

  const steamStore = mod.stores.find((s) => s.platform === "steam" && s.steamAppId);
  const seriesMods = mod.series ? getModsBySeries(mod.series.id) : [];
  const relatedMods = getRelatedMods(mod, 4);

  const cookieStore = await cookies();
  const likeVid = cookieStore.get("mr_like_vid")?.value || "";

  const [downloads, likes, initialLiked, bugs, steamData, isAdmin] = await Promise.all([
    getDownloadCount(mod.slug),
    getLikeCount(mod.slug),
    likeVid ? hasVisitorLikedMod(mod.slug, likeVid) : Promise.resolve(false),
    getBugReports(mod.slug),
    fetchLiveSteamData(
      steamStore?.steamAppId,
      mod.fallbackSteam,
      mod.critics,
      mod.estimatedPriceThb
    ),
    isCurrentUserAdmin(),
  ]);

  const pageUrl = `${SITE_CONFIG.siteUrl}/mods/${mod.slug}`;
  const primaryFile = mod.files.find((f) => !f.optional) || mod.files[0];
  const screenshotUrls = Array.from(
    new Set([
      `${SITE_CONFIG.siteUrl}${mod.media.cover}`,
      ...mod.media.gallery.map((g) => `${SITE_CONFIG.siteUrl}${g.src}`),
    ])
  );

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `${mod.gameTitle} ม็อดภาษาไทย`,
      alternateName: [mod.thaiTitle, `${mod.gameTitle} ม็อดไทย`, `${mod.gameTitle} แปลไทย`],
      applicationCategory: "GameApplication",
      operatingSystem: "Windows 10, Windows 11",
      softwareVersion: mod.specs.version,
      fileSize: mod.specs.fileSize,
      softwareRequirements: mod.specs.supportedGamePlatform,
      inLanguage: "th-TH",
      isAccessibleForFree: true,
      datePublished: mod.releasedOrder || undefined,
      dateModified: mod.releasedOrder || undefined,
      keywords: mod.seoKeywords.join(", "),
      description: mod.seoDescription || mod.shortDescription,
      url: pageUrl,
      downloadUrl: primaryFile?.primaryUrl || pageUrl,
      image: `${SITE_CONFIG.siteUrl}${mod.media.ogImage}`,
      screenshot: screenshotUrls,
      author: {
        "@type": "Person",
        name: SITE_CONFIG.authorName,
        url: SITE_CONFIG.nexusProfileUrl,
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "THB",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: SITE_CONFIG.nameTh,
          item: SITE_CONFIG.siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: `${mod.gameTitle} ม็อดไทย`,
          item: pageUrl,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ModDetailClient
        mod={mod}
        seriesMods={seriesMods}
        relatedMods={relatedMods}
        initialDownloads={downloads}
        initialLikes={likes}
        initialLiked={initialLiked}
        initialBugs={bugs}
        steamData={steamData}
        isAdmin={isAdmin}
      />
    </>
  );
}
