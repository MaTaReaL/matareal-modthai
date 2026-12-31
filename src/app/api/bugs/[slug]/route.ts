import { NextRequest, NextResponse } from "next/server";
import { getModBySlug } from "@/data/mods";
import { SITE_CONFIG } from "@/data/site";
import {
  addBugReport,
  appendAuditLog,
  deleteBugReport,
  getBugReportById,
  getBugReports,
  getUserProfile,
  updateBugReportMessage,
  updateBugStatus,
} from "@/lib/store";
import { isCurrentUserAdmin } from "@/lib/admin";
import { getUserFromRequest } from "@/lib/userAuth";
import { deriveGuestPersona } from "@/lib/guestIdentity";
import type { BugReportItem, DevChatAttachment } from "@/data/types";

export const dynamic = "force-dynamic";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "local";
}

function sanitizeGuestId(raw?: string | null): string {
  if (!raw || typeof raw !== "string") return "";
  return raw.trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
}

function resolveBugVisitorKey(req: NextRequest, rawGuestId?: string | null): string {
  const googleUser = getUserFromRequest(req);
  if (googleUser?.id) return `u_${googleUser.id}`;
  const cleanGuest = sanitizeGuestId(rawGuestId);
  if (cleanGuest) return `g_${cleanGuest.replace(/^g_/, "")}`;
  return "";
}

function toClientBug(bug: BugReportItem, visitorKey: string, isAdmin: boolean): BugReportItem {
  const { reporterKey, ...rest } = bug;
  const isOwner = Boolean(visitorKey) && reporterKey === visitorKey;
  return {
    ...rest,
    canEdit: isAdmin || isOwner,
    canDelete: isAdmin || isOwner,
  };
}

function sanitizeAttachment(raw: unknown): DevChatAttachment | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const obj = raw as Partial<DevChatAttachment>;
  if (typeof obj.dataUrl !== "string" || !obj.dataUrl.startsWith("data:")) return undefined;
  if (obj.dataUrl.length > 2_900_000) return undefined;
  const name =
    typeof obj.name === "string" && obj.name.trim() ? obj.name.trim().slice(0, 120) : "attachment";
  const mimeType =
    typeof obj.mimeType === "string" && obj.mimeType.trim()
      ? obj.mimeType.trim().slice(0, 100)
      : "application/octet-stream";
  const kind: "image" | "file" =
    obj.kind === "image" || mimeType.startsWith("image/") ? "image" : "file";
  const size =
    typeof obj.size === "number" && Number.isFinite(obj.size) && obj.size >= 0
      ? Math.round(obj.size)
      : Math.round(obj.dataUrl.length * 0.75);
  return { kind, name, mimeType, size, dataUrl: obj.dataUrl };
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const mod = getModBySlug(slug);
  if (!mod) {
    return NextResponse.json({ error: "Mod not found" }, { status: 404 });
  }
  const [bugs, isAdmin] = await Promise.all([getBugReports(slug), isCurrentUserAdmin()]);
  const visitorKey = resolveBugVisitorKey(req, req.nextUrl.searchParams.get("guestId"));
  return NextResponse.json({
    slug,
    bugs: bugs.map((b) => toClientBug(b, visitorKey, isAdmin)),
  });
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

  let message = "";
  let imageFile: File | null = null;
  let imagePreview: string | undefined;
  let attachment: DevChatAttachment | undefined;
  let guestId = "";

  const contentType = req.headers.get("content-type") || "";
  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      message = String(form.get("message") || "").trim().slice(0, 1200);
      guestId = sanitizeGuestId(String(form.get("guestId") || ""));
      const rawPreview = String(form.get("imagePreview") || "").trim();
      if (rawPreview.startsWith("data:image/") && rawPreview.length < 220_000) {
        imagePreview = rawPreview;
      }
      const rawAttachment = String(form.get("attachment") || "").trim();
      if (rawAttachment) {
        try {
          attachment = sanitizeAttachment(JSON.parse(rawAttachment));
        } catch {
          // ignore malformed attachment JSON
        }
      }
      const maybeFile = form.get("image");
      if (maybeFile instanceof File && maybeFile.size > 0) {
        if (maybeFile.size > MAX_IMAGE_BYTES) {
          return NextResponse.json({ error: "ไฟล์ภาพต้องมีขนาดไม่เกิน 5 MB" }, { status: 400 });
        }
        if (!maybeFile.type.startsWith("image/")) {
          return NextResponse.json(
            { error: "รองรับเฉพาะไฟล์รูปภาพ (PNG, JPG, WebP)" },
            { status: 400 }
          );
        }
        imageFile = maybeFile;
      }
    } else {
      const body = (await req.json()) as {
        message?: string;
        guestId?: string;
        attachment?: DevChatAttachment;
      };
      message = String(body.message || "").trim().slice(0, 1200);
      guestId = sanitizeGuestId(body.guestId);
      attachment = sanitizeAttachment(body.attachment);
    }
  } catch {
    return NextResponse.json({ error: "ไม่สามารถอ่านข้อมูลที่ส่งมาได้" }, { status: 400 });
  }

  if (!message && !imageFile && !attachment) {
    return NextResponse.json(
      { error: "กรุณาแนบภาพ/ไฟล์ หรือพิมพ์รายละเอียดปัญหาอย่างน้อย 1 อย่าง" },
      { status: 400 }
    );
  }

  const googleUser = getUserFromRequest(req);
  const userProfile = googleUser ? await getUserProfile(googleUser.id) : null;
  const clientIp = getClientIp(req);
  const guestSeed = guestId || `${clientIp}:${req.headers.get("user-agent") || ""}`;
  const guestPersona = !googleUser ? deriveGuestPersona(guestSeed) : null;
  const reporterKey = googleUser
    ? `u_${googleUser.id}`
    : guestId
      ? `g_${guestId.replace(/^g_/, "")}`
      : `g_${clientIp.replace(/[^a-zA-Z0-9]/g, "_")}`;

  const reporterName = googleUser
    ? userProfile?.displayName || googleUser.name
    : guestPersona?.name || "ผู้เยี่ยมชม";

  const now = new Date();
  const report: BugReportItem = {
    id: `BUG-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
    slug,
    message,
    imagePreview,
    hasImage: Boolean(imageFile || attachment?.kind === "image"),
    attachment,
    version: mod.specs.version,
    status: "รับเรื่องแล้ว",
    createdAt: now.toLocaleDateString("th-TH", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    reporterKey,
    reporterUserId: googleUser?.id,
    reporterName,
    reporterAvatar: googleUser ? userProfile?.customAvatar || googleUser.picture : undefined,
    reporterIsGuest: !googleUser,
    reporterGuestEmoji: guestPersona?.emoji,
    reporterGuestColor: guestPersona?.color,
  };

  const saved = await addBugReport(slug, report, clientIp);
  if (!saved.ok) {
    return NextResponse.json({ error: saved.error }, { status: 429 });
  }

  await appendAuditLog({
    area: "bug",
    action: "create",
    targetId: report.id,
    targetLabel: `${mod.gameTitle} (${report.id})`,
    summary: message || (attachment ? `แนบไฟล์ ${attachment.name}` : "ส่งรูปภาพประกอบปัญหา"),
    actorType: googleUser ? "google" : "guest",
    actorCode: reporterKey,
    actorName: reporterName,
    actorEmoji: guestPersona?.emoji,
    actorColor: guestPersona?.color,
    actorUserId: googleUser?.id,
  });

  // Forward message + real attached image directly to Discord Webhook (internal admin alert only)
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  let discordSent = false;
  if (webhookUrl) {
    try {
      const embed: Record<string, unknown> = {
        title: `[${report.id}] แจ้งปัญหา — ${mod.gameTitle} (${mod.specs.version})`,
        description: message || (attachment ? `*แนบไฟล์ ${attachment.name}*` : "*ผู้ใช้งานส่งเฉพาะรูปภาพ*"),
        color: 0xff4d8d,
        footer: {
          text: `${SITE_CONFIG.nameTh} • ${SITE_CONFIG.siteUrl}/mods/${slug}`,
        },
        timestamp: now.toISOString(),
      };

      if (imageFile) {
        const ext = imageFile.name.split(".").pop()?.toLowerCase() || "jpg";
        const fileName = `${report.id.toLowerCase()}.${ext}`;
        embed.image = { url: `attachment://${fileName}` };

        const discordForm = new FormData();
        discordForm.append(
          "payload_json",
          JSON.stringify({
            username: "MaTaReaL ม็อดไทย",
            embeds: [embed],
          })
        );
        discordForm.append("files[0]", imageFile, fileName);

        const res = await fetch(webhookUrl, { method: "POST", body: discordForm });
        discordSent = res.ok;
      } else {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: "MaTaReaL ม็อดไทย",
            embeds: [embed],
          }),
        });
        discordSent = res.ok;
      }
    } catch {
      discordSent = false;
    }
  }

  const isAdmin = await isCurrentUserAdmin();
  return NextResponse.json({
    ok: true,
    report: toClientBug(report, reporterKey, isAdmin),
    discordSent,
  });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const mod = getModBySlug(slug);
  const isAdmin = await isCurrentUserAdmin();

  const body = (await req.json()) as {
    id?: string;
    status?: BugReportItem["status"];
    message?: string;
    guestId?: string;
  };

  if (!body.id) {
    return NextResponse.json({ error: "ข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  // Owner or Admin editing bug message
  if (typeof body.message === "string") {
    const existing = await getBugReportById(slug, body.id);
    if (!existing) return NextResponse.json({ error: "ไม่พบรายการ" }, { status: 404 });
    const visitorKey = resolveBugVisitorKey(req, body.guestId);
    if (!isAdmin && (!visitorKey || existing.reporterKey !== visitorKey)) {
      return NextResponse.json({ error: "ไม่มีสิทธิ์แก้ไขรายการนี้" }, { status: 403 });
    }
    const clean = body.message.trim();
    if (!clean && !existing.imagePreview && !existing.attachment) {
      return NextResponse.json({ error: "รายละเอียดต้องไม่ว่างเปล่าครับ" }, { status: 400 });
    }
    const updated = await updateBugReportMessage(slug, body.id, clean);
    if (!updated) return NextResponse.json({ error: "ไม่พบรายการ" }, { status: 404 });

    const googleUser = getUserFromRequest(req);
    const persona = !googleUser ? deriveGuestPersona(body.guestId || visitorKey) : null;
    await appendAuditLog({
      area: "bug",
      action: "edit",
      targetId: body.id,
      targetLabel: `${mod?.gameTitle || slug} (${body.id})`,
      summary: `แก้ไขแจ้งบั๊ก — เดิม: "${existing.message.slice(0, 80)}" -> ใหม่: "${clean.slice(0, 80)}"`,
      actorType: isAdmin ? "admin" : googleUser ? "google" : "guest",
      actorCode: visitorKey || "admin",
      actorName: isAdmin ? "MaTaReaL" : googleUser?.name || persona?.name || "ผู้เยี่ยมชม",
      actorEmoji: persona?.emoji,
      actorColor: persona?.color,
      actorUserId: googleUser?.id,
    });

    return NextResponse.json({ ok: true, report: toClientBug(updated, visitorKey, isAdmin) });
  }

  // Admin status update
  if (!isAdmin) {
    return NextResponse.json({ error: "เฉพาะแอดมินเท่านั้น" }, { status: 401 });
  }
  const valid: BugReportItem["status"][] = ["รับเรื่องแล้ว", "กำลังแก้ไข", "แก้ไขแล้ว"];
  if (!body.status || !valid.includes(body.status)) {
    return NextResponse.json({ error: "ข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }
  const updated = await updateBugStatus(slug, body.id, body.status);
  if (!updated) return NextResponse.json({ error: "ไม่พบรายการ" }, { status: 404 });
  return NextResponse.json({ ok: true, report: toClientBug(updated, "", true) });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const mod = getModBySlug(slug);
  const id = (req.nextUrl.searchParams.get("id") || "").trim();
  const guestId = sanitizeGuestId(req.nextUrl.searchParams.get("guestId"));
  if (!id) return NextResponse.json({ error: "ไม่พบรหัส" }, { status: 400 });

  const existing = await getBugReportById(slug, id);
  if (!existing) return NextResponse.json({ error: "ไม่พบรายการ" }, { status: 404 });

  const isAdmin = await isCurrentUserAdmin();
  const visitorKey = resolveBugVisitorKey(req, guestId);
  if (!isAdmin && (!visitorKey || existing.reporterKey !== visitorKey)) {
    return NextResponse.json({ error: "ไม่มีสิทธิ์ลบรายการนี้" }, { status: 403 });
  }

  const deleted = await deleteBugReport(slug, id);
  if (!deleted) return NextResponse.json({ error: "ไม่พบรายการ" }, { status: 404 });

  const googleUser = getUserFromRequest(req);
  const persona = !googleUser ? deriveGuestPersona(guestId || visitorKey) : null;
  await appendAuditLog({
    area: "bug",
    action: "delete",
    targetId: id,
    targetLabel: `${mod?.gameTitle || slug} (${id})`,
    summary: `ลบรายงานบั๊กของ ${existing.reporterName || "ผู้ใช้"}: "${existing.message.slice(0, 120)}"`,
    actorType: isAdmin ? "admin" : googleUser ? "google" : "guest",
    actorCode: visitorKey || "admin",
    actorName: isAdmin ? "MaTaReaL" : googleUser?.name || persona?.name || "ผู้เยี่ยมชม",
    actorEmoji: persona?.emoji,
    actorColor: persona?.color,
    actorUserId: googleUser?.id,
  });

  return NextResponse.json({ ok: true, id });
}
