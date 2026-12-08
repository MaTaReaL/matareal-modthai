import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";
import type { ModRequestItem, ModRequestStatus } from "@/data/types";
import { isCurrentUserAdmin } from "@/lib/admin";
import { extractSteamAppId, fetchLiveSteamData } from "@/lib/steam";
import {
  addModRequest,
  deleteModRequestAdmin,
  getModRequests,
  getVotedRequestIds,
  recordRequestSubmitter,
  updateModRequestAdmin,
  voteModRequest,
} from "@/lib/store";
import {
  attachVisitorCookie,
  deriveNetworkTag,
  deriveSubmitterTag,
  generateVisitorId,
  getClientIpFromHeaders,
  sanitizeVisitorId,
  VISITOR_COOKIE_NAME,
} from "@/lib/visitor";

export const dynamic = "force-dynamic";

function sanitizeSteamHeaderImage(url?: string): string | undefined {
  if (typeof url !== "string") return undefined;
  const trimmed = url.trim().slice(0, 320);
  if (
    /^https:\/\/(?:shared\.akamai\.steamstatic\.com|cdn\.akamai\.steamstatic\.com|cdn\.cloudflare\.steamstatic\.com|steamcdn-a\.akamaihd\.net)\/\S+$/i.test(
      trimmed
    )
  ) {
    return trimmed;
  }
  return undefined;
}

function extractTitleFallbackFromSteamUrl(input: string): string | undefined {
  const m = input.match(/store\.steampowered\.com\/app\/\d+\/([^/?#]+)/i);
  if (!m?.[1]) return undefined;
  const cleaned = decodeURIComponent(m[1]).replace(/[_-]+/g, " ").trim();
  return cleaned.length >= 2 ? cleaned : undefined;
}

function resolveVisitorIdentity(req: NextRequest, bodyVisitorId?: string) {
  const cookieVid = sanitizeVisitorId(req.cookies.get(VISITOR_COOKIE_NAME)?.value);
  const clientVid = sanitizeVisitorId(bodyVisitorId);
  const visitorId = cookieVid || clientVid || generateVisitorId();
  const shouldSetCookie = cookieVid !== visitorId;
  return { visitorId, shouldSetCookie };
}

function stripPrivateFields(item: ModRequestItem, isAdmin: boolean): ModRequestItem {
  if (isAdmin) return item;
  const { submitterTag: _hidden, ...rest } = item;
  return rest;
}

export async function GET(req: NextRequest) {
  const [requests, isAdmin] = await Promise.all([
    getModRequests(),
    isCurrentUserAdmin(),
  ]);
  const cookieVid = sanitizeVisitorId(req.cookies.get(VISITOR_COOKIE_NAME)?.value);
  const votedIds = await getVotedRequestIds(
    requests.map((r) => r.id),
    cookieVid,
    getClientIpFromHeaders(req.headers)
  );
  return NextResponse.json({
    requests: requests.map((r) => stripPrivateFields(r, isAdmin)),
    votedIds,
  });
}

export async function POST(req: NextRequest) {
  let body: {
    gameName?: string;
    steamAppId?: number;
    steamUrl?: string;
    headerImage?: string;
    priceLabel?: string;
    releaseDate?: string;
    note?: string;
    visitorId?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "ข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  const rawGameName = String(body.gameName || "").trim().slice(0, 240);
  if (rawGameName.length < 2) {
    return NextResponse.json({ error: "กรุณาระบุชื่อเกมหรือลิงก์ Steam" }, { status: 400 });
  }

  const inputAppId = extractSteamAppId(rawGameName);
  const bodyAppId =
    typeof body.steamAppId === "number" && Number.isInteger(body.steamAppId) && body.steamAppId > 0
      ? body.steamAppId
      : undefined;
  const steamAppId = bodyAppId || inputAppId || undefined;

  let gameName = rawGameName.slice(0, 140);
  let headerImage = sanitizeSteamHeaderImage(body.headerImage);
  let priceLabel = body.priceLabel ? String(body.priceLabel).slice(0, 40) : undefined;
  let releaseDate = body.releaseDate ? String(body.releaseDate).slice(0, 40) : undefined;

  // Always resolve real Steam title + hashed headerImage on the server when a raw URL was submitted
  // or when a valid hashed headerImage was not supplied.
  if (steamAppId && (inputAppId !== null || !headerImage)) {
    const live = await fetchLiveSteamData(steamAppId);
    if (live) {
      if (inputAppId !== null || !bodyAppId) {
        gameName = live.name.slice(0, 140);
      }
      headerImage = sanitizeSteamHeaderImage(live.headerImage) || headerImage;
      priceLabel = priceLabel || live.price?.finalFormatted;
      releaseDate = releaseDate || (live.releaseDate !== "-" ? live.releaseDate : undefined);
    } else if (inputAppId !== null) {
      gameName = extractTitleFallbackFromSteamUrl(rawGameName)?.slice(0, 140) || `Steam App ${steamAppId}`;
    }
  }

  const steamUrl =
    steamAppId
      ? `https://store.steampowered.com/app/${steamAppId}/`
      : typeof body.steamUrl === "string" &&
          body.steamUrl.startsWith("https://store.steampowered.com/")
        ? body.steamUrl.slice(0, 240)
        : undefined;

  if (!headerImage && steamAppId) {
    headerImage = `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${steamAppId}/header.jpg`;
  }

  const clientIp = getClientIpFromHeaders(req.headers);
  const userAgent = req.headers.get("user-agent") || "";
  const { visitorId, shouldSetCookie } = resolveVisitorIdentity(req, body.visitorId);
  const submitterTag = deriveSubmitterTag(visitorId);
  const netTag = deriveNetworkTag(clientIp, userAgent);

  const now = new Date();
  const item: ModRequestItem = {
    id: `REQ-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
    gameName,
    steamAppId,
    steamUrl,
    headerImage,
    priceLabel,
    releaseDate,
    note: body.note ? String(body.note).trim().slice(0, 400) : undefined,
    votes: 0,
    status: "รอพิจารณา",
    createdAt: now.toLocaleDateString("th-TH", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    createdAtIso: now.toISOString(),
    submitterTag,
  };

  const saved = await addModRequest(item, clientIp);
  if (!saved.ok) {
    const errRes = NextResponse.json(
      { error: saved.error, existing: saved.existing },
      { status: 409 }
    );
    if (shouldSetCookie) attachVisitorCookie(errRes, visitorId);
    return errRes;
  }

  const { usrCount, netCount } = await recordRequestSubmitter(submitterTag, netTag);
  const submitterStatusText =
    usrCount > 1
      ? `🔁 ผู้ใช้เดิม (เบราว์เซอร์เดิม • ครั้งที่ ${usrCount})`
      : netCount > 1
        ? `🕵️ เครือข่าย/อุปกรณ์เดิม (ครั้งที่ ${netCount})`
        : "🆕 ผู้ใช้ใหม่ (เสนอครั้งแรก)";

  // Notify dedicated Discord Requests Webhook (fallback to DISCORD_WEBHOOK_URL)
  const webhookUrl =
    process.env.DISCORD_REQUESTS_WEBHOOK_URL || process.env.DISCORD_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(4000),
        body: JSON.stringify({
          username: "MaTaReaL ม็อดไทย • เสนอม็อดใหม่",
          embeds: [
            {
              title: `[${item.id}] เสนอทำม็อดไทย: ${item.gameName}`,
              url: item.steamUrl || `${SITE_CONFIG.siteUrl}/requests`,
              description: item.note || "*ไม่มีหมายเหตุเพิ่มเติม*",
              color: 0xff4d8d,
              fields: [
                {
                  name: "ผู้เสนอ (ไม่ระบุตัวตน)",
                  value: `\`${submitterTag}\` • \`${netTag}\``,
                  inline: true,
                },
                {
                  name: "สถานะผู้ส่ง",
                  value: submitterStatusText,
                  inline: true,
                },
              ],
              thumbnail: item.headerImage ? { url: item.headerImage } : undefined,
              footer: { text: `${SITE_CONFIG.nameTh} • ${SITE_CONFIG.siteUrl}/requests` },
              timestamp: now.toISOString(),
            },
          ],
        }),
      });
    } catch {
      // Ignore transient Discord webhook failure
    }
  }

  const isAdmin = await isCurrentUserAdmin();
  const res = NextResponse.json({
    ok: true,
    item: stripPrivateFields(item, isAdmin),
  });
  if (shouldSetCookie) attachVisitorCookie(res, visitorId);
  return res;
}

export async function PATCH(req: NextRequest) {
  let body: {
    action?: "vote" | "admin_status";
    id?: string;
    visitorId?: string;
    status?: ModRequestStatus;
    adminReason?: string;
    modSlug?: string;
    externalModUrl?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "ข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  const id = String(body.id || "").trim();
  if (!id) {
    return NextResponse.json({ error: "ไม่พบรหัสรายการ" }, { status: 400 });
  }

  // Public Upvote (strictly once per user/IP)
  if (body.action === "vote") {
    const clientIp = getClientIpFromHeaders(req.headers);
    const { visitorId, shouldSetCookie } = resolveVisitorIdentity(req, body.visitorId);
    const res = await voteModRequest(id, clientIp, visitorId);
    if (!res.ok) {
      const errRes = NextResponse.json(
        { error: res.error, alreadyVoted: Boolean(res.alreadyVoted) },
        { status: 409 }
      );
      if (shouldSetCookie) attachVisitorCookie(errRes, visitorId);
      return errRes;
    }
    const isAdmin = await isCurrentUserAdmin();
    const okRes = NextResponse.json({
      ok: true,
      item: res.item ? stripPrivateFields(res.item, isAdmin) : undefined,
    });
    if (shouldSetCookie) attachVisitorCookie(okRes, visitorId);
    return okRes;
  }

  // Admin Status Change (Protected!)
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "เฉพาะแอดมินเท่านั้น" }, { status: 401 });
  }

  const validStatuses: ModRequestStatus[] = [
    "รอพิจารณา",
    "กำลังทำ",
    "ทำเสร็จแล้ว",
    "มีคนทำแล้ว",
    "ทำไม่ได้",
    "ไม่มีเกม",
  ];
  if (!body.status || !validStatuses.includes(body.status)) {
    return NextResponse.json({ error: "สถานะไม่ถูกต้อง" }, { status: 400 });
  }

  let safeExternalUrl = body.externalModUrl;
  if (safeExternalUrl !== undefined) {
    const trimmed = safeExternalUrl.trim().slice(0, 400);
    if (trimmed && !/^https?:\/\/\S+$/i.test(trimmed)) {
      return NextResponse.json(
        { error: "ลิงก์ม็อดต้องขึ้นต้นด้วย https:// หรือ http://" },
        { status: 400 }
      );
    }
    safeExternalUrl = trimmed;
  }

  const updated = await updateModRequestAdmin(id, {
    status: body.status,
    adminReason: body.adminReason,
    modSlug: body.modSlug,
    externalModUrl: safeExternalUrl,
  });
  if (!updated) {
    return NextResponse.json({ error: "ไม่พบรายการ" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, item: updated });
}

export async function DELETE(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "เฉพาะแอดมินเท่านั้น" }, { status: 401 });
  }

  const id = (req.nextUrl.searchParams.get("id") || "").trim();
  if (!id) {
    return NextResponse.json({ error: "ไม่พบรหัสรายการ" }, { status: 400 });
  }

  const deleted = await deleteModRequestAdmin(id);
  if (!deleted) {
    return NextResponse.json({ error: "ไม่พบรายการ" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, id });
}
