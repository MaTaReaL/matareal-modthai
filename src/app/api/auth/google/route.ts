import { NextRequest, NextResponse } from "next/server";
import {
  buildGoogleOAuthUrl,
  createOAuthStateValue,
  isGoogleAuthConfigured,
  OAUTH_STATE_COOKIE_OPTIONS,
  resolveRequestOrigin,
  sanitizeRedirectPath,
} from "@/lib/userAuth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const nextPath = sanitizeRedirectPath(req.nextUrl.searchParams.get("next"));
  const origin = resolveRequestOrigin(req);

  if (!isGoogleAuthConfigured()) {
    const fallback = new URL(nextPath, origin);
    fallback.searchParams.set("google_auth", "unconfigured");
    return NextResponse.redirect(fallback);
  }

  const { state, cookieValue } = createOAuthStateValue(nextPath);
  const authUrl = buildGoogleOAuthUrl(origin, state);
  const res = NextResponse.redirect(authUrl);
  res.cookies.set(OAUTH_STATE_COOKIE_OPTIONS.name, cookieValue, OAUTH_STATE_COOKIE_OPTIONS);
  return res;
}
