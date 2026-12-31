import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";
import type { ModRequestItem, ModRequestStatus } from "@/data/types";
import { isCurrentUserAdmin } from "@/lib/admin";
import { deriveGuestPersona } from "@/lib/guestIdentity";
import { getUserFromRequest } from "@/lib/userAuth";
import { extractSteamAppId, fetchLiveSteamData } from "@/lib/steam";
import {
  addModRequest,
  appendAuditLog,
  deleteModRequestAdmin,
  getModRequestById,
  getModRequests,
  getUserProfile,
  getVotedRequestIds,
  recordRequestSubmitter,
  updateModRequestAdmin,
  updateModRequestOwner,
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

function sanitizeGuestId(raw?: string | null): string {
  if (!raw || typeof raw !== "string") return "";
  return raw.trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
}

function extractTitleFallbackFromSteamUrl(input: string): string | undefined {
  const m = input.match(/store\.steampowered\.com\/app\/\d+\/([^/?#]+)/i);
  if (!m?.[1]) return undefined;
  const cleaned = decodeURIComponent(m[1]).replace(/[_-]+/g, " ").trim();
  return cleaned.length >= 2 ? cleaned : undefined;
}

function resolveVisitorIdentity(req: NextRequest, bodyVisitorId?: string, bodyGuestId?: string) {
  const googleUser = getUserFromRequest(req);
  const cleanGuest = sanitizeGuestId(bodyGuestId);
  if (googleUser?.id) {
    return {
      visitorId: `g_${googleUser.id.slice(0, 36)}`,
      ownerKey: `u_${googleUser.id}`,
      shouldSetCookie: false,
      googleUser,
      cleanGuest,
    };
  }
  const cookieVid = sanitizeVisitorId(req.cookies.get(VISITOR_COOKIE_NAME)?.value);
  const clientVid = sanitizeVisitorId(bodyVisitorId);
  const visitorId = cookieVid || clientVid || generateVisitorId();
  const shouldSetCookie = cookieVid !== visitorId;
  const ownerKey = cleanGuest ? `g_${cleanGuest.replace(/^g_/, "")}` : `v_${visitorId}`;
  return { visitorId, ownerKey, shouldSetCookie, googleUser: null, cleanGuest };
}

function isRequestOwner(
  item: ModRequestItem,
  ownerKey: string,
  submitterTag: string,
  googleUserId?: string
): boolean {
  if (googleUserId && item.requesterUserId && item.requesterUserId === googleUserId) return true;
  if (ownerKey && item.ownerKey && item.ownerKey === ownerKey) return true;
  if (submitterTag && item.submitterTag && item.submitterTag === submitterTag) return true;
  return false;
}

function toClientRequest(
  item: ModRequestItem,
  isAdmin: boolean,
  ownerKey: string,
  submitterTag: string,
  googleUserId?: string
): ModRequestItem {
  const owned = isRequestOwner(item, ownerKey, submitterTag, googleUserId);
  const { ownerKey: _hiddenOwner, submitterTag: rawTag, requesterUserId, ...rest } = item;
  void _hiddenOwner;

  // Always derive deterministic Google-Docs animal persona for admin view when no guest name was stored historically
  const fallbackPersona = rawTag ? deriveGuestPersona(rawTag) : undefined;
  const base: ModRequestItem = {
    ...rest,
    requesterGuestName: item.requesterGuestName || fallbackPersona?.name,
    requesterGuestEmoji: item.requesterGuestEmoji || fallbackPersona?.emoji,
    requesterGuestColor: item.requesterGuestColor || fallbackPersona?.color,
    canEdit: isAdmin || owned,
    canDelete: isAdmin || owned,
  };

  if (isAdmin) {
    return { ...base, submitterTag: rawTag, requesterUserId };
  }
  if (item.requesterName && requesterUserId) {
    return { ...base, requesterUserId };
  }
  return base;
}

export async function GET(req: NextRequest) {
  const [requests, isAdmin] = await Promise.all([
    getModRequests(),
    isCurrentUserAdmin(),
  ]);
  const googleUser = getUserFromRequest(req);
  const guestId = sanitizeGuestId(req.nextUrl.searchParams.get("guestId"));
  const cookieVid = googleUser?.id
    ? `g_${googleUser.id.slice(0, 36)}`
    : sanitizeVisitorId(req.cookies.get(VISITOR_COOKIE_NAME)?.value);
  const ownerKey = googleUser?.id
    ? `u_${googleUser.id}`
    : guestId
      ? `g_${guestId.replace(/^g_/, "")}`
      : cookieVid
        ? `v_${cookieVid}`
        : "";
  const submitterTag = cookieVid ? deriveSubmitterTag(cookieVid) : "";

  const votedIds = await getVotedRequestIds(
    requests.map((r) => r.id),
    cookieVid,
    getClientIpFromHeaders(req.headers)
  );
  return NextResponse.json({
    requests: requests.map((r) =>
      toClientRequest(r, isAdmin, ownerKey, submitterTag, googleUser?.id)
    ),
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
    guestId?: string;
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
  const { visitorId, ownerKey, shouldSetCookie, googleUser, cleanGuest } = resolveVisitorIdentity(
    req,
    body.visitorId,
    body.guestId
  );
  const submitterTag = deriveSubmitterTag(visitorId);
  const netTag = deriveNetworkTag(clientIp, userAgent);
  const userProfile = googleUser ? await getUserProfile(googleUser.id) : null;
  const showName = userProfile ? userProfile.showNameOnRequests : true;
  const guestPersona = deriveGuestPersona(cleanGuest || submitterTag);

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
    ownerKey,
    requesterGuestName: guestPersona.name,
    requesterGuestEmoji: guestPersona.emoji,
    requesterGuestColor: guestPersona.color,
    requesterUserId: googleUser?.id,
    requesterName: googleUser && showName ? userProfile?.displayName || googleUser.name : undefined,
    requesterAvatar:
      googleUser && showName ? userProfile?.customAvatar || googleUser.picture : undefined,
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

  await appendAuditLog({
    area: "request",
    action: "create",
    targetId: item.id,
    targetLabel: item.gameName,
    summary: item.note ? `เสนอเกมใหม่ พร้อมหมายเหตุ: "${item.note.slice(0, 120)}"` : "เสนอเกมใหม่เข้าบอร์ด",
    actorType: googleUser ? "google" : "guest",
    actorCode: submitterTag,
    actorName: googleUser ? userProfile?.displayName || googleUser.name : guestPersona.name,
    actorEmoji: googleUser ? undefined : guestPersona.emoji,
    actorColor: googleUser ? undefined : guestPersona.color,
    actorUserId: googleUser?.id,
  });

  const { usrCount, netCount } = await recordRequestSubmitter(submitterTag, netTag);
  const submitterStatusText =
    usrCount > 1
      ? `🔁 ผู้ใช้เดิม (เบราว์เซอร์เดิม • ครั้งที่ ${usrCount})`
      : netCount > 1
        ? `🕵️ เครือข่าย/อุปกรณ์เดิม (ครั้งที่ ${netCount})`
        : "🆕 ผู้ใช้ใหม่ (เสนอครั้งแรก)";

  // Internal admin webhook alert (only if env configured)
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
                  name: "ผู้เสนอ",
                  value: `${guestPersona.emoji} ${googleUser ? userProfile?.displayName || googleUser.name : guestPersona.name} (\`${submitterTag}\`)`,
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
      // Ignore transient webhook failure
    }
  }

  const isAdmin = await isCurrentUserAdmin();
  const res = NextResponse.json({
    ok: true,
    item: toClientRequest(item, isAdmin, ownerKey, submitterTag, googleUser?.id),
  });
  if (shouldSetCookie) attachVisitorCookie(res, visitorId);
  return res;
}

export async function PATCH(req: NextRequest) {
  let body: {
    action?: "vote" | "admin_status" | "owner_edit";
    id?: string;
    visitorId?: string;
    guestId?: string;
    gameName?: string;
    note?: string;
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

  const { visitorId, ownerKey, shouldSetCookie, googleUser, cleanGuest } = resolveVisitorIdentity(
    req,
    body.visitorId,
    body.guestId
  );
  const submitterTag = deriveSubmitterTag(visitorId);
  const isAdmin = await isCurrentUserAdmin();

  // Public Upvote (strictly once per user/IP)
  if (body.action === "vote") {
    const clientIp = getClientIpFromHeaders(req.headers);
    const res = await voteModRequest(id, clientIp, visitorId);
    if (!res.ok) {
      const errRes = NextResponse.json(
        { error: res.error, alreadyVoted: Boolean(res.alreadyVoted) },
        { status: 409 }
      );
      if (shouldSetCookie) attachVisitorCookie(errRes, visitorId);
      return errRes;
    }
    const okRes = NextResponse.json({
      ok: true,
      item: res.item
        ? toClientRequest(res.item, isAdmin, ownerKey, submitterTag, googleUser?.id)
        : undefined,
    });
    if (shouldSetCookie) attachVisitorCookie(okRes, visitorId);
    return okRes;
  }

  // Owner (logged-in OR guest device) editing their own submitted request anytime
  if (body.action === "owner_edit") {
    const existing = await getModRequestById(id);
    if (!existing) {
      return NextResponse.json({ error: "ไม่พบรายการ" }, { status: 404 });
    }
    if (!isAdmin && !isRequestOwner(existing, ownerKey, submitterTag, googleUser?.id)) {
      return NextResponse.json({ error: "ไม่มีสิทธิ์แก้ไขรายการนี้" }, { status: 403 });
    }
    const nextGameName = typeof body.gameName === "string" ? body.gameName.trim() : existing.gameName;
    if (nextGameName.length < 2) {
      return NextResponse.json({ error: "กรุณาระบุชื่อเกมอย่างน้อย 2 ตัวอักษร" }, { status: 400 });
    }
    const updated = await updateModRequestOwner(id, {
      gameName: nextGameName,
      note: typeof body.note === "string" ? body.note : existing.note,
    });
    if (!updated) {
      return NextResponse.json({ error: "ไม่พบรายการ" }, { status: 404 });
    }

    const guestPersona = deriveGuestPersona(cleanGuest || submitterTag);
    const userProfile = googleUser ? await getUserProfile(googleUser.id).catch(() => null) : null;
    await appendAuditLog({
      area: "request",
      action: "edit",
      targetId: id,
      targetLabel: updated.gameName,
      summary: `แก้ไขข้อเสนอเกม — เดิม: "${existing.gameName}" (${existing.note || "-"}) -> ใหม่: "${updated.gameName}" (${updated.note || "-"})`,
      actorType: isAdmin ? "admin" : googleUser ? "google" : "guest",
      actorCode: submitterTag,
      actorName: isAdmin
        ? "MaTaReaL"
        : googleUser
          ? userProfile?.displayName || googleUser.name
          : guestPersona.name,
      actorEmoji: !isAdmin && !googleUser ? guestPersona.emoji : undefined,
      actorColor: !isAdmin && !googleUser ? guestPersona.color : undefined,
      actorUserId: googleUser?.id,
    });

    const okRes = NextResponse.json({
      ok: true,
      item: toClientRequest(updated, isAdmin, ownerKey, submitterTag, googleUser?.id),
    });
    if (shouldSetCookie) attachVisitorCookie(okRes, visitorId);
    return okRes;
  }

  // Admin Status Change (Protected!)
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

  return NextResponse.json({
    ok: true,
    item: toClientRequest(updated, true, ownerKey, submitterTag, googleUser?.id),
  });
}

export async function DELETE(req: NextRequest) {
  const id = (req.nextUrl.searchParams.get("id") || "").trim();
  const guestId = sanitizeGuestId(req.nextUrl.searchParams.get("guestId"));
  const visitorParam = req.nextUrl.searchParams.get("visitorId") || undefined;

  if (!id) {
    return NextResponse.json({ error: "ไม่พบรหัสรายการ" }, { status: 400 });
  }

  const existing = await getModRequestById(id);
  if (!existing) {
    return NextResponse.json({ error: "ไม่พบรายการ" }, { status: 404 });
  }

  const isAdmin = await isCurrentUserAdmin();
  const { visitorId, ownerKey, googleUser, cleanGuest } = resolveVisitorIdentity(
    req,
    visitorParam,
    guestId
  );
  const submitterTag = deriveSubmitterTag(visitorId);

  if (!isAdmin && !isRequestOwner(existing, ownerKey, submitterTag, googleUser?.id)) {
    return NextResponse.json({ error: "ไม่มีสิทธิ์ลบรายการนี้" }, { status: 403 });
  }

  const deleted = await deleteModRequestAdmin(id);
  if (!deleted) {
    return NextResponse.json({ error: "ไม่พบรายการ" }, { status: 404 });
  }

  // Always record deletions (especially owner self-deletion of mistaken requests!) in Backend Audit Log
  const guestPersona = deriveGuestPersona(cleanGuest || submitterTag);
  const userProfile = googleUser ? await getUserProfile(googleUser.id).catch(() => null) : null;
  await appendAuditLog({
    area: "request",
    action: "delete",
    targetId: id,
    targetLabel: existing.gameName,
    summary: isAdmin
      ? `แอดมินลบรายการเสนอเกม "${existing.gameName}" (สถานะเดิม: ${existing.status}, โหวต ${existing.votes})`
      : `ผู้เสนอลบเกมที่เสนอเอง: "${existing.gameName}" (สถานะเดิม: ${existing.status}, โหวต ${existing.votes}, หมายเหตุ: ${existing.note || "-"})`,
    actorType: isAdmin ? "admin" : googleUser ? "google" : "guest",
    actorCode: submitterTag,
    actorName: isAdmin
      ? "MaTaReaL"
      : googleUser
        ? userProfile?.displayName || googleUser.name
        : guestPersona.name,
    actorEmoji: !isAdmin && !googleUser ? guestPersona.emoji : undefined,
    actorColor: !isAdmin && !googleUser ? guestPersona.color : undefined,
    actorUserId: googleUser?.id,
  });

  return NextResponse.json({ ok: true, id });
}
