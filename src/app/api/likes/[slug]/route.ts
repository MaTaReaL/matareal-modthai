import crypto from "crypto";
import { NextResponse, type NextRequest } from "next/server";
import { getModBySlug } from "@/data/mods";
import { getLikeCount, hasVisitorLikedMod, toggleModLike } from "@/lib/store";
import { getUserFromRequest } from "@/lib/userAuth";

const VISITOR_COOKIE = "mr_like_vid";

function resolveVisitorKey(req: NextRequest): { key: string; newCookie?: string } {
  const googleUser = getUserFromRequest(req);
  if (googleUser?.id) {
    return { key: `g_${googleUser.id.slice(0, 36)}` };
  }
  const existing = req.cookies.get(VISITOR_COOKIE)?.value;
  if (existing && /^[a-zA-Z0-9_-]{8,48}$/.test(existing)) {
    return { key: existing };
  }
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "";
  const ua = req.headers.get("user-agent") || "";
  const fresh = crypto
    .createHash("sha256")
    .update(`${forwarded}|${ua}|${crypto.randomBytes(8).toString("hex")}`)
    .digest("hex")
    .slice(0, 24);
  return { key: fresh, newCookie: fresh };
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const mod = getModBySlug(slug);
  if (!mod) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  const googleUser = getUserFromRequest(req);
  const existingKey = googleUser?.id
    ? `g_${googleUser.id.slice(0, 36)}`
    : req.cookies.get(VISITOR_COOKIE)?.value || "";
  const [likes, liked] = await Promise.all([
    getLikeCount(slug),
    existingKey ? hasVisitorLikedMod(slug, existingKey) : Promise.resolve(false),
  ]);

  return NextResponse.json({ ok: true, slug, likes, liked });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const mod = getModBySlug(slug);
  if (!mod) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  const { key, newCookie } = resolveVisitorKey(req);
  const { likes, liked } = await toggleModLike(slug, key);

  const res = NextResponse.json({ ok: true, slug, likes, liked });
  if (newCookie) {
    res.cookies.set(VISITOR_COOKIE, newCookie, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
    });
  }
  return res;
}
