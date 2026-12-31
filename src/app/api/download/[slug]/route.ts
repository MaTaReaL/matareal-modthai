import { NextRequest, NextResponse } from "next/server";
import { getModBySlug } from "@/data/mods";
import { recordAnalyticsDownload } from "@/lib/analytics";
import { recordDownload } from "@/lib/store";
import { deriveSubmitterTag, sanitizeVisitorId, VISITOR_COOKIE_NAME } from "@/lib/visitor";

export const dynamic = "force-dynamic";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "local";
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const mod = getModBySlug(slug);
  if (!mod) {
    return NextResponse.json({ error: "Mod not found" }, { status: 404 });
  }

  let fileId = mod.files[0]?.id;
  let mirror: "primary" | "backup" = "primary";
  let sessionId: string | undefined;
  try {
    const body = (await req.json()) as {
      fileId?: string;
      mirror?: "primary" | "backup";
      sessionId?: string;
    };
    if (body.fileId) fileId = body.fileId;
    if (body.mirror === "backup") mirror = "backup";
    if (typeof body.sessionId === "string") sessionId = body.sessionId;
  } catch {
    // default file & primary mirror
  }

  const file = mod.files.find((f) => f.id === fileId) || mod.files[0];
  if (!file) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  const targetUrl =
    mirror === "backup" && file.backupUrl ? file.backupUrl : file.primaryUrl;

  let count: number | undefined;
  let counted = false;
  try {
    const res = await recordDownload(
      slug,
      getClientIp(req),
      `${file.id}:${mirror}`
    );
    count = res.count;
    counted = res.counted;
  } catch (err) {
    console.error(
      "[Download POST] recordDownload failed:",
      err instanceof Error ? err.message : String(err)
    );
  }

  if (counted) {
    const vid = sanitizeVisitorId(req.cookies.get(VISITOR_COOKIE_NAME)?.value);
    const visitorTag = vid ? deriveSubmitterTag(vid) : undefined;
    recordAnalyticsDownload(slug, mirror, sessionId, visitorTag).catch(() => {});
  }

  return NextResponse.json({
    ok: true,
    slug,
    fileName: file.fileName,
    url: targetUrl,
    downloads: count,
    counted,
  });
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const mod = getModBySlug(slug);
  if (!mod || !mod.files[0]) {
    return NextResponse.json({ error: "Mod not found" }, { status: 404 });
  }

  const fileId = req.nextUrl.searchParams.get("fileId");
  const mirror = req.nextUrl.searchParams.get("mirror") === "backup" ? "backup" : "primary";
  const file = (fileId && mod.files.find((f) => f.id === fileId)) || mod.files[0];
  const targetUrl =
    mirror === "backup" && file.backupUrl ? file.backupUrl : file.primaryUrl;

  try {
    const { counted } = await recordDownload(slug, getClientIp(req), `${file.id}:${mirror}`);
    if (counted) {
      const vid = sanitizeVisitorId(req.cookies.get(VISITOR_COOKIE_NAME)?.value);
      const visitorTag = vid ? deriveSubmitterTag(vid) : undefined;
      recordAnalyticsDownload(slug, mirror, undefined, visitorTag).catch(() => {});
    }
  } catch (err) {
    console.error(
      "[Download GET] recordDownload failed:",
      err instanceof Error ? err.message : String(err)
    );
  }
  return NextResponse.redirect(targetUrl, 302);
}
