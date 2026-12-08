import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { SITE_CONFIG } from "@/data/site";
import { isCurrentUserAdmin } from "@/lib/admin";
import { getModRequests, getVotedRequestIds } from "@/lib/store";
import {
  getClientIpFromHeaders,
  sanitizeVisitorId,
  VISITOR_COOKIE_NAME,
} from "@/lib/visitor";
import { RequestBoardClient } from "@/components/RequestBoardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "เสนอทำม็อดภาษาไทย",
  description: `บอร์ดเสนอเกมสำหรับทำม็อดแปลภาษาไทยโดย ${SITE_CONFIG.authorName} — วางลิงก์ Steam หรือพิมพ์ชื่อเกมเพื่อเสนอและโหวตเกมที่อยากให้แปลไทย`,
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/requests`,
  },
  openGraph: {
    title: `เสนอทำม็อดภาษาไทย | ${SITE_CONFIG.nameTh}`,
    description: `บอร์ดเสนอเกมสำหรับทำม็อดแปลภาษาไทยโดย ${SITE_CONFIG.authorName}`,
    images: [{ url: "/brand/og-site.jpg?v=3", width: 1200, height: 630 }],
  },
};

export default async function RequestsPage() {
  const [requests, isAdmin, cookieStore, hdrs] = await Promise.all([
    getModRequests(),
    isCurrentUserAdmin(),
    cookies(),
    headers(),
  ]);

  const visitorId = sanitizeVisitorId(cookieStore.get(VISITOR_COOKIE_NAME)?.value);
  const clientIp = getClientIpFromHeaders(hdrs);
  const initialVotedIds = await getVotedRequestIds(
    requests.map((r) => r.id),
    visitorId,
    clientIp
  );

  const safeRequests = isAdmin
    ? requests
    : requests.map(({ submitterTag: _hidden, ...rest }) => rest);

  return (
    <RequestBoardClient
      initialRequests={safeRequests}
      initialVotedIds={initialVotedIds}
      isAdmin={isAdmin}
    />
  );
}
