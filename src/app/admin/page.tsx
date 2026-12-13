import type { Metadata } from "next";
import { getAllModSlugs } from "@/data/mods";
import { isCurrentUserAdmin } from "@/lib/admin";
import { getAnalyticsDashboardData } from "@/lib/analytics";
import {
  getModRequests,
  getMusicPlaylistSettingsFresh,
  getSiteStats,
  getSiteThemeSettings,
} from "@/lib/store";
import { AdminLoginClient } from "@/components/AdminLoginClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const isAdmin = await isCurrentUserAdmin();

  const [stats, requests, themeSettings, musicSettings, analytics] = await Promise.all([
    getSiteStats(getAllModSlugs()),
    getModRequests(),
    getSiteThemeSettings(),
    getMusicPlaylistSettingsFresh(),
    isAdmin ? getAnalyticsDashboardData() : Promise.resolve(null),
  ]);

  const pendingRequestsCount = requests.filter((r) => r.status === "รอพิจารณา").length;

  return (
    <AdminLoginClient
      initialIsAdmin={isAdmin}
      stats={stats}
      pendingRequestsCount={pendingRequestsCount}
      initialThemeSettings={themeSettings}
      initialMusicSettings={musicSettings}
      initialAnalytics={analytics}
    />
  );
}
