import { NextRequest, NextResponse } from "next/server";
import type { DevChatAttachment } from "@/data/types";
import { isCurrentUserAdmin } from "@/lib/admin";
import { getUserFromRequest } from "@/lib/userAuth";
import { deriveGuestPersona } from "@/lib/guestIdentity";
import {
  appendAdminChatReply,
  appendUserChatMessage,
  deleteChatThread,
  getAllChatThreads,
  getChatThread,
  getUserProfile,
  markChatThreadRead,
} from "@/lib/store";

function sanitizeGuestId(raw?: string | null): string {
  if (!raw || typeof raw !== "string") return "";
  return raw.trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
}

function getFallbackClientSeed(req: NextRequest): string {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";
  const ua = (req.headers.get("user-agent") || "").slice(0, 60);
  return `${ip}:${ua}`;
}

/**
 * GET /api/chat
 * - ?scope=admin -> Admin inbox (all threads + totalUnread)
 * - ?guestId=... -> Current user's own chat thread (real Google account OR persistent device guest)
 */
export async function GET(req: NextRequest) {
  const scope = req.nextUrl.searchParams.get("scope");

  if (scope === "admin") {
    if (!(await isCurrentUserAdmin())) {
      return NextResponse.json({ error: "เฉพาะผู้ดูแลระบบเท่านั้น" }, { status: 403 });
    }
    const threads = await getAllChatThreads();
    const totalUnread = threads.reduce((acc, t) => acc + (t.unreadByAdmin || 0), 0);
    return NextResponse.json({ ok: true, threads, totalUnread });
  }

  const googleUser = getUserFromRequest(req);
  const guestId = sanitizeGuestId(req.nextUrl.searchParams.get("guestId"));

  const threadId = googleUser
    ? `u_${googleUser.id}`
    : guestId
      ? `g_${guestId.replace(/^g_/, "")}`
      : "";

  if (!threadId) {
    return NextResponse.json({ ok: true, thread: null });
  }

  const thread = await getChatThread(threadId);
  return NextResponse.json({ ok: true, thread });
}

function sanitizeAttachment(raw: unknown): DevChatAttachment | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const obj = raw as Partial<DevChatAttachment>;
  if (typeof obj.dataUrl !== "string" || !obj.dataUrl.startsWith("data:")) return undefined;
  // Cap base64 payload at ~2.8MB (~2MB original file) to protect KV & network performance
  if (obj.dataUrl.length > 2_900_000) return undefined;
  const name =
    typeof obj.name === "string" && obj.name.trim()
      ? obj.name.trim().slice(0, 120)
      : "attachment";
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

/**
 * POST /api/chat
 * Actions:
 * - "user_send": User (logged-in Google account or persistent funny guest) sends text/image/file to developer
 * - "admin_reply": Admin replies with text/image/file to a thread
 * - "mark_read": Marks unread counter as 0 ("admin" or "user")
 * - "admin_delete": Deletes a thread (admin only)
 */
export async function POST(req: NextRequest) {
  let body: {
    action?: string;
    text?: string;
    attachment?: DevChatAttachment;
    guestId?: string;
    modSlug?: string;
    threadId?: string;
    reader?: "admin" | "user";
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "ข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  const action = body.action || "user_send";

  if (action === "user_send") {
    const text = (body.text || "").trim();
    const attachment = sanitizeAttachment(body.attachment);
    if (!text && !attachment) {
      return NextResponse.json({ error: "กรุณาพิมพ์ข้อความหรือแนบไฟล์ก่อนส่ง" }, { status: 400 });
    }
    if (body.attachment && !attachment) {
      return NextResponse.json({ error: "ไฟล์ใหญ่เกิน 2 MB หรือรูปแบบไม่รองรับ" }, { status: 400 });
    }
    if (text.length > 1200) {
      return NextResponse.json({ error: "ข้อความยาวเกิน 1,200 ตัวอักษร" }, { status: 400 });
    }

    const googleUser = getUserFromRequest(req);
    if (googleUser) {
      const profile = await getUserProfile(googleUser.id);
      const displayName = profile.displayName || googleUser.name;
      const avatar = profile.customAvatar || googleUser.picture;

      const thread = await appendUserChatMessage({
        threadId: `u_${googleUser.id}`,
        isGuest: false,
        userId: googleUser.id,
        email: googleUser.email,
        displayName,
        avatar,
        text,
        attachment,
        modSlug: body.modSlug,
      });

      return NextResponse.json({ ok: true, thread });
    }

    const cleanGuest = sanitizeGuestId(body.guestId);
    const effectiveSeed = cleanGuest || getFallbackClientSeed(req);
    const persona = deriveGuestPersona(effectiveSeed);
    const threadId = cleanGuest
      ? `g_${cleanGuest.replace(/^g_/, "")}`
      : `g_anon_${effectiveSeed.replace(/[^a-zA-Z0-9]/g, "").slice(0, 16)}`;

    const thread = await appendUserChatMessage({
      threadId,
      isGuest: true,
      displayName: persona.name,
      guestEmoji: persona.emoji,
      guestColor: persona.color,
      text,
      attachment,
      modSlug: body.modSlug,
    });

    return NextResponse.json({ ok: true, thread });
  }

  if (action === "admin_reply") {
    if (!(await isCurrentUserAdmin())) {
      return NextResponse.json({ error: "เฉพาะผู้ดูแลระบบเท่านั้น" }, { status: 403 });
    }
    const threadId = (body.threadId || "").trim();
    const text = (body.text || "").trim();
    const attachment = sanitizeAttachment(body.attachment);
    if (!threadId || (!text && !attachment)) {
      return NextResponse.json({ error: "กรุณาพิมพ์ข้อความหรือแนบไฟล์ก่อนส่ง" }, { status: 400 });
    }
    if (body.attachment && !attachment) {
      return NextResponse.json({ error: "ไฟล์ใหญ่เกิน 2 MB หรือรูปแบบไม่รองรับ" }, { status: 400 });
    }
    const thread = await appendAdminChatReply(threadId, text, attachment);
    if (!thread) {
      return NextResponse.json({ error: "ไม่พบห้องแชทนี้" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, thread });
  }

  if (action === "mark_read") {
    if (body.reader === "admin") {
      if (!(await isCurrentUserAdmin())) {
        return NextResponse.json({ error: "เฉพาะผู้ดูแลระบบเท่านั้น" }, { status: 403 });
      }
      const threadId = (body.threadId || "").trim();
      if (!threadId) return NextResponse.json({ ok: true });
      const thread = await markChatThreadRead(threadId, "admin");
      return NextResponse.json({ ok: true, thread });
    }

    const googleUser = getUserFromRequest(req);
    const guestId = sanitizeGuestId(body.guestId);
    const threadId = googleUser
      ? `u_${googleUser.id}`
      : guestId
        ? `g_${guestId.replace(/^g_/, "")}`
        : "";
    if (!threadId) return NextResponse.json({ ok: true });
    const thread = await markChatThreadRead(threadId, "user");
    return NextResponse.json({ ok: true, thread });
  }

  if (action === "admin_delete") {
    if (!(await isCurrentUserAdmin())) {
      return NextResponse.json({ error: "เฉพาะผู้ดูแลระบบเท่านั้น" }, { status: 403 });
    }
    const threadId = (body.threadId || "").trim();
    if (!threadId) {
      return NextResponse.json({ error: "ไม่พบรหัสห้องแชท" }, { status: 400 });
    }
    const deleted = await deleteChatThread(threadId);
    return NextResponse.json({ ok: deleted });
  }

  return NextResponse.json({ error: "คำสั่งไม่ถูกต้อง" }, { status: 400 });
}
