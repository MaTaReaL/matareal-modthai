import type { Metadata } from "next";
import { getAllModSlugs } from "@/data/mods";
import { isAdminConfigured, isCurrentUserAdmin } from "@/lib/admin";
import { getAnalyticsDashboardData } from "@/lib/analytics";
import {
  getAllChatThreads,
  getAuditLogs,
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

  const [stats, requests, themeSettings, musicSettings, analytics, chatThreads, auditLogs] = await Promise.all([
    getSiteStats(getAllModSlugs()),
    getModRequests(),
    getSiteThemeSettings(),
    getMusicPlaylistSettingsFresh(),
    isAdmin ? getAnalyticsDashboardData() : Promise.resolve(null),
    isAdmin ? getAllChatThreads() : Promise.resolve([]),
    isAdmin ? getAuditLogs(200) : Promise.resolve([]),
  ]);

  const pendingRequestsCount = requests.filter((r) => r.status === "รอพิจารณา").length;

  return (
    <AdminLoginClient
      initialIsAdmin={isAdmin}
      adminConfigured={isAdminConfigured()}
      stats={stats}
      pendingRequestsCount={pendingRequestsCount}
      initialRequests={requests}
      initialThemeSettings={themeSettings}
      initialMusicSettings={musicSettings}
      initialAnalytics={analytics}
      initialChatThreads={chatThreads}
      initialAuditLogs={auditLogs}
    />
  );
}
