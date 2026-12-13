import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from "@/lib/admin";
import { recordAnalyticsEvent } from "@/lib/analytics";
import {
  attachVisitorCookie,
  deriveSubmitterTag,
  generateVisitorId,
  sanitizeVisitorId,
  VISITOR_COOKIE_NAME,
} from "@/lib/visitor";

export const dynamic = "force-dynamic";

const BOT_UA_REGEX =
  /bot|crawl|spider|slurp|mediapartners|headless|lighthouse|pingdom|uptime|vercel-screenshot|facebookexternalhit|twitterbot|discordbot|python-requests|curl\/|wget\/|aiohttp|httpx|go-http-client|playwright|puppeteer|selenium|phantomjs|bytespider|petalbot|ahrefs|semrush|mj12bot|dotbot/i;

export async function POST(req: NextRequest) {
  const ua = req.headers.get("user-agent") || "";
  if (BOT_UA_REGEX.test(ua)) {
    return NextResponse.json({ ok: true, ignored: "bot" });
  }

  let body: {
    eventType?: string;
    sessionId?: string;
    pathname?: string;
    referrer?: string;
    deltaSec?: number;
    browserHint?: string;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const eventType =
    body.eventType === "heartbeat" || body.eventType === "leave"
      ? body.eventType
      : "pageview";
  const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";
  if (!sessionId) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const existingVid = sanitizeVisitorId(req.cookies.get(VISITOR_COOKIE_NAME)?.value);
  const isReturning = Boolean(existingVid);
  const visitorId = existingVid || generateVisitorId();
  const visitorTag = deriveSubmitterTag(visitorId);

  const country =
    req.headers.get("x-vercel-ip-country") ||
    req.headers.get("cf-ipcountry") ||
    "TH";

  const isOwnDevice = verifyAdminSessionToken(req.cookies.get(ADMIN_COOKIE_NAME)?.value);

  const secChUa = req.headers.get("sec-ch-ua") || "";
  const browserHint =
    typeof body.browserHint === "string" && body.browserHint.trim()
      ? body.browserHint.trim()
      : /"Brave"/i.test(secChUa)
        ? "Brave"
        : undefined;

  try {
    await recordAnalyticsEvent({
      eventType,
      sessionId,
      visitorTag,
      isReturning,
      isOwnDevice,
      pathname: typeof body.pathname === "string" ? body.pathname : "/",
      referrer: typeof body.referrer === "string" ? body.referrer : "",
      deltaSec: typeof body.deltaSec === "number" ? body.deltaSec : 0,
      userAgent: ua,
      browserHint,
      country,
    });
  } catch {
    // Analytics must never break user experience
  }

  const res = NextResponse.json({ ok: true });
  if (!existingVid) {
    attachVisitorCookie(res, visitorId);
  }
  return res;
}
