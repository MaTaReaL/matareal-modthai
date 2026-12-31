import { NextRequest, NextResponse } from "next/server";
import {
  createUserSessionToken,
  exchangeGoogleAuthCode,
  GOOGLE_STATE_COOKIE,
  OAUTH_STATE_COOKIE_OPTIONS,
  parseOAuthStateCookie,
  resolveRequestOrigin,
  USER_COOKIE_OPTIONS,
} from "@/lib/userAuth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const origin = resolveRequestOrigin(req);
  const code = req.nextUrl.searchParams.get("code");
  const returnedState = req.nextUrl.searchParams.get("state");
  const errorParam = req.nextUrl.searchParams.get("error");
  const parsedState = parseOAuthStateCookie(req.cookies.get(GOOGLE_STATE_COOKIE)?.value);
  const redirectTarget = new URL(parsedState?.next || "/", origin);

  const clearState = (res: NextResponse) => {
    res.cookies.set(OAUTH_STATE_COOKIE_OPTIONS.name, "", {
      ...OAUTH_STATE_COOKIE_OPTIONS,
      maxAge: 0,
    });
    return res;
  };

  if (errorParam || !code || !returnedState || !parsedState || parsedState.state !== returnedState) {
    redirectTarget.searchParams.set("google_auth", "cancelled");
    return clearState(NextResponse.redirect(redirectTarget));
  }

  try {
    const user = await exchangeGoogleAuthCode(code, origin);
    if (!user) {
      redirectTarget.searchParams.set("google_auth", "failed");
      return clearState(NextResponse.redirect(redirectTarget));
    }

    const token = createUserSessionToken(user);
    const res = NextResponse.redirect(redirectTarget);
    res.cookies.set(USER_COOKIE_OPTIONS.name, token, USER_COOKIE_OPTIONS);
    return clearState(res);
  } catch {
    redirectTarget.searchParams.set("google_auth", "failed");
    return clearState(NextResponse.redirect(redirectTarget));
  }
}
