import { NextRequest, NextResponse } from "next/server";
import { getAllModSlugs } from "@/data/mods";
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from "@/lib/admin";
import { touchVisitorOnlineFromPresence } from "@/lib/analytics";
import { getSiteStats, recordPresence } from "@/lib/store";
import {
  attachVisitorCookie,
  deriveSubmitterTag,
  generateVisitorId,
  sanitizeVisitorId,
  VISITOR_COOKIE_NAME,
} from "@/lib/visitor";

export const dynamic = "force-dynamic";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "local";
}

export async function GET() {
  const stats = await getSiteStats(getAllModSlugs());
  return NextResponse.json(stats);
}

export async function POST(req: NextRequest) {
  let sessionId = "";
  try {
    const body = (await req.json()) as { sessionId?: string };
    sessionId = String(body.sessionId || "").trim();
  } catch {
    sessionId = "";
  }

  const existingVid = sanitizeVisitorId(req.cookies.get(VISITOR_COOKIE_NAME)?.value);
  const visitorId = existingVid || generateVisitorId();
  const visitorTag = deriveSubmitterTag(visitorId);
  const isOwnDevice = verifyAdminSessionToken(req.cookies.get(ADMIN_COOKIE_NAME)?.value);
  const ua = req.headers.get("user-agent") || "";
  const secChUa = req.headers.get("sec-ch-ua") || "";
  const country =
    req.headers.get("x-vercel-ip-country") ||
    req.headers.get("cf-ipcountry") ||
    "TH";

  const [stats] = await Promise.all([
    recordPresence(sessionId, getClientIp(req), getAllModSlugs()),
    touchVisitorOnlineFromPresence({
      visitorTag,
      isOwnDevice,
      userAgent: ua,
      country,
      browserHint: /"Brave"/i.test(secChUa) ? "Brave" : undefined,
    }).catch(() => {}),
  ]);

  const res = NextResponse.json(stats);
  if (!existingVid) {
    attachVisitorCookie(res, visitorId);
  }
  return res;
}
