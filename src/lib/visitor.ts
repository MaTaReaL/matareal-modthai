import crypto from "crypto";
import type { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";

export const VISITOR_COOKIE_NAME = "mt_vid";

const VISITOR_ID_REGEX = /^[A-Za-z0-9_-]{8,40}$/;

function getTagSalt(): string {
  return process.env.ADMIN_PASSWORD || process.env.UPSTASH_REDIS_REST_TOKEN || SITE_CONFIG.siteUrl;
}

export function getClientIpFromHeaders(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip") || "local";
}

export function sanitizeVisitorId(raw?: string | null): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  return VISITOR_ID_REGEX.test(trimmed) ? trimmed : undefined;
}

export function generateVisitorId(): string {
  return crypto.randomBytes(10).toString("hex");
}

export function deriveSubmitterTag(visitorId: string): string {
  const digest = crypto
    .createHash("sha256")
    .update(`usr:${getTagSalt()}:${visitorId}`)
    .digest("hex")
    .slice(0, 6)
    .toUpperCase();
  return `USR-${digest}`;
}

export function deriveNetworkTag(clientIp: string, userAgent: string): string {
  const digest = crypto
    .createHash("sha256")
    .update(`net:${getTagSalt()}:${clientIp}|${userAgent.slice(0, 120)}`)
    .digest("hex")
    .slice(0, 6)
    .toUpperCase();
  return `NET-${digest}`;
}

export function attachVisitorCookie(res: NextResponse, visitorId: string): void {
  res.cookies.set(VISITOR_COOKIE_NAME, visitorId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}
