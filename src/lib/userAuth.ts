import crypto from "crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import type { PublicGoogleUser } from "@/data/types";

export const USER_COOKIE_NAME = "mr_user_session";
export const GOOGLE_STATE_COOKIE = "mr_google_oauth_state";
const USER_SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 30; // 30 days
const STATE_MAX_AGE_SEC = 60 * 10; // 10 minutes

interface SignedUserPayload extends PublicGoogleUser {
  exp: number;
}

function getSigningSecret(): string {
  return (
    process.env.SESSION_SIGNING_KEY ||
    process.env.GOOGLE_CLIENT_SECRET ||
    process.env.ADMIN_SECRET ||
    "local-dev-only-user-session-key"
  );
}

export function isGoogleAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim()
  );
}

export function sanitizeRedirectPath(input?: string | null): string {
  if (!input || typeof input !== "string") return "/";
  const trimmed = input.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return "/";
  return trimmed.slice(0, 240);
}

export function resolveRequestOrigin(req: NextRequest): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    const reqHost = req.headers.get("host") || "";
    const isLocal = /^localhost(?::\d+)?$|^127\.0\.0\.1(?::\d+)?$/i.test(reqHost);
    if (!isLocal) {
      return configured.replace(/\/+$/, "");
    }
  }
  const proto =
    req.headers.get("x-forwarded-proto") ||
    (req.nextUrl.protocol ? req.nextUrl.protocol.replace(/:$/, "") : "http");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || req.nextUrl.host;
  return `${proto}://${host}`;
}

export function createUserSessionToken(user: PublicGoogleUser): string {
  const payloadObj: SignedUserPayload = {
    id: user.id.slice(0, 80),
    name: user.name.slice(0, 80),
    email: user.email.slice(0, 120),
    picture: user.picture?.slice(0, 320),
    exp: Math.floor(Date.now() / 1000) + USER_SESSION_MAX_AGE_SEC,
  };
  const encoded = Buffer.from(JSON.stringify(payloadObj), "utf-8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyUserSessionToken(token?: string | null): PublicGoogleUser | null {
  if (!token || typeof token !== "string") return null;
  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0 || dotIdx === token.length - 1) return null;

  const encoded = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");

  const a = Buffer.from(sig, "utf-8");
  const b = Buffer.from(expectedSig, "utf-8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf-8")
    ) as Partial<SignedUserPayload>;
    if (
      !parsed ||
      typeof parsed.id !== "string" ||
      typeof parsed.email !== "string" ||
      typeof parsed.name !== "string" ||
      typeof parsed.exp !== "number" ||
      parsed.exp < Math.floor(Date.now() / 1000)
    ) {
      return null;
    }
    return {
      id: parsed.id,
      name: parsed.name,
      email: parsed.email,
      picture: typeof parsed.picture === "string" ? parsed.picture : undefined,
    };
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<PublicGoogleUser | null> {
  const store = await cookies();
  const token = store.get(USER_COOKIE_NAME)?.value;
  return verifyUserSessionToken(token);
}

export function getUserFromRequest(req: NextRequest): PublicGoogleUser | null {
  const token = req.cookies.get(USER_COOKIE_NAME)?.value;
  return verifyUserSessionToken(token);
}

export function createOAuthStateValue(nextPath: string): { state: string; cookieValue: string } {
  const state = crypto.randomBytes(20).toString("hex");
  const safeNext = sanitizeRedirectPath(nextPath);
  const cookieValue = Buffer.from(JSON.stringify({ state, next: safeNext }), "utf-8").toString(
    "base64url"
  );
  return { state, cookieValue };
}

export function parseOAuthStateCookie(
  raw?: string | null
): { state: string; next: string } | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(Buffer.from(raw, "base64url").toString("utf-8")) as {
      state?: string;
      next?: string;
    };
    if (!parsed?.state || typeof parsed.state !== "string") return null;
    return {
      state: parsed.state,
      next: sanitizeRedirectPath(parsed.next),
    };
  } catch {
    return null;
  }
}

export function buildGoogleOAuthUrl(origin: string, state: string): string {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim() || "";
  const redirectUri = `${origin}/api/auth/google/callback`;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    prompt: "select_account",
    access_type: "online",
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

export async function exchangeGoogleAuthCode(
  code: string,
  origin: string
): Promise<PublicGoogleUser | null> {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) return null;

  const redirectUri = `${origin}/api/auth/google/callback`;
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
    cache: "no-store",
  });

  if (!tokenRes.ok) return null;
  const tokenJson = (await tokenRes.json()) as { access_token?: string };
  if (!tokenJson.access_token) return null;

  const profileRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${tokenJson.access_token}` },
    cache: "no-store",
  });
  if (!profileRes.ok) return null;

  const profile = (await profileRes.json()) as {
    sub?: string;
    email?: string;
    name?: string;
    picture?: string;
  };
  if (!profile.sub || !profile.email) return null;

  return {
    id: profile.sub,
    email: profile.email,
    name: (profile.name || profile.email.split("@")[0] || "ผู้ใช้งาน").trim(),
    picture:
      typeof profile.picture === "string" && /^https:\/\//i.test(profile.picture)
        ? profile.picture
        : undefined,
  };
}

export const USER_COOKIE_OPTIONS = {
  name: USER_COOKIE_NAME,
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: USER_SESSION_MAX_AGE_SEC,
};

export const OAUTH_STATE_COOKIE_OPTIONS = {
  name: GOOGLE_STATE_COOKIE,
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: STATE_MAX_AGE_SEC,
};
