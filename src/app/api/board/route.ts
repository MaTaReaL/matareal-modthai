import { NextRequest, NextResponse } from "next/server";
import type {
  BoardCategory,
  BoardComment,
  BoardPost,
  BoardPostMedia,
  DevChatAttachment,
} from "@/data/types";
import { isCurrentUserAdmin } from "@/lib/admin";
import { deriveGuestPersona } from "@/lib/guestIdentity";
import { getUserFromRequest } from "@/lib/userAuth";
import {
  addBoardComment,
  appendAuditLog,
  createBoardPost,
  deleteBoardComment,
  deleteBoardPost,
  getAllBoardPosts,
  getBoardPostById,
  getUserProfile,
  toggleBoardPostLike,
  togglePinBoardPost,
  updateBoardComment,
  updateBoardPost,
} from "@/lib/store";

const VALID_CATEGORIES = new Set<BoardCategory>([
  "พูดคุยทั่วไป",
  "อวดภาพ / ม็อด",
  "คลิป / ไฮไลต์",
  "ถาม-ตอบ",
]);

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

export interface ClientBoardComment extends Omit<BoardComment, "authorKey"> {
  canEdit: boolean;
  canDelete: boolean;
}

export interface ClientBoardPost extends Omit<BoardPost, "likedBy" | "authorKey" | "comments"> {
  likedByMe: boolean;
  canEdit: boolean;
  canDelete: boolean;
  comments: ClientBoardComment[];
}

function toClientPost(post: BoardPost, visitorKey: string, isAdmin: boolean): ClientBoardPost {
  const likedSet = new Set(post.likedBy || []);
  const { likedBy: _likedBy, authorKey: postAuthorKey, comments, ...rest } = post;
  void _likedBy;
  const isPostOwner = Boolean(visitorKey) && postAuthorKey === visitorKey;
  return {
    ...rest,
    likedByMe: visitorKey ? likedSet.has(visitorKey) : false,
    canEdit: isAdmin || isPostOwner,
    canDelete: isAdmin || isPostOwner,
    comments: (comments || []).map((c) => {
      const { authorKey: cAuthorKey, ...cRest } = c;
      const isCommentOwner = Boolean(visitorKey) && cAuthorKey === visitorKey;
      return {
        ...cRest,
        canEdit: isAdmin || isCommentOwner,
        canDelete: isAdmin || isCommentOwner,
      };
    }),
  };
}

/** Parse YouTube / YouTube Shorts / Streamable / direct mp4-webm URLs safely */
function sanitizeEmbedOrVideoUrl(
  rawUrl: string
): { kind: "embed" | "video"; url: string; originalUrl: string } | null {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 500) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();

    if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(parsed.pathname)) {
      return { kind: "video", url: parsed.toString(), originalUrl: trimmed };
    }

    let ytId = "";
    if (host === "youtu.be") {
      ytId = parsed.pathname.slice(1).split("/")[0] || "";
    } else if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname === "/watch") ytId = parsed.searchParams.get("v") || "";
      else if (parsed.pathname.startsWith("/shorts/")) ytId = parsed.pathname.split("/")[2] || "";
      else if (parsed.pathname.startsWith("/embed/")) ytId = parsed.pathname.split("/")[2] || "";
      else if (parsed.pathname.startsWith("/live/")) ytId = parsed.pathname.split("/")[2] || "";
    }
    if (ytId && /^[a-zA-Z0-9_-]{6,16}$/.test(ytId)) {
      return {
        kind: "embed",
        url: `https://www.youtube-nocookie.com/embed/${ytId}`,
        originalUrl: trimmed,
      };
    }

    if (host === "streamable.com") {
      const code = parsed.pathname.replace(/^\/e\//, "/").slice(1).split("/")[0];
      if (code && /^[a-zA-Z0-9_-]{4,16}$/.test(code)) {
        return {
          kind: "embed",
          url: `https://streamable.com/e/${code}`,
          originalUrl: trimmed,
        };
      }
    }

    return null;
  } catch {
    return null;
  }
}

function sanitizeAttachment(raw: unknown): DevChatAttachment | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const obj = raw as Partial<DevChatAttachment>;
  if (typeof obj.dataUrl !== "string" || !obj.dataUrl.startsWith("data:")) return undefined;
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

function sanitizeMediaList(raw: unknown): BoardPostMedia[] {
  if (!Array.isArray(raw)) return [];
  const out: BoardPostMedia[] = [];
  for (const item of raw) {
    if (out.length >= 4) break;
    if (!item || typeof item !== "object") continue;
    const m = item as Partial<BoardPostMedia>;
    if (typeof m.url !== "string" || !m.url.trim()) continue;

    if (m.kind === "image") {
      if (!m.url.startsWith("data:image/")) continue;
      if (m.url.length > 2_600_000) continue;
      out.push({
        id: `med_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        kind: "image",
        name: typeof m.name === "string" ? m.name.trim().slice(0, 100) : "image.webp",
        mimeType: typeof m.mimeType === "string" ? m.mimeType.slice(0, 60) : "image/webp",
        size:
          typeof m.size === "number" && Number.isFinite(m.size)
            ? Math.round(m.size)
            : Math.round(m.url.length * 0.75),
        url: m.url,
      });
    } else if (m.kind === "video") {
      if (m.url.startsWith("data:video/")) {
        if (m.url.length > 5_800_000) continue;
        out.push({
          id: `med_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          kind: "video",
          name: typeof m.name === "string" ? m.name.trim().slice(0, 100) : "clip.mp4",
          mimeType: typeof m.mimeType === "string" ? m.mimeType.slice(0, 60) : "video/mp4",
          size:
            typeof m.size === "number" && Number.isFinite(m.size)
              ? Math.round(m.size)
              : Math.round(m.url.length * 0.75),
          url: m.url,
        });
      } else {
        const parsed = sanitizeEmbedOrVideoUrl(m.url);
        if (parsed) {
          out.push({
            id: `med_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
            kind: parsed.kind,
            url: parsed.url,
            originalUrl: parsed.originalUrl,
          });
        }
      }
    } else if (m.kind === "embed") {
      const parsed = sanitizeEmbedOrVideoUrl(m.originalUrl || m.url);
      if (parsed) {
        out.push({
          id: `med_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          kind: parsed.kind,
          url: parsed.url,
          originalUrl: parsed.originalUrl,
        });
      }
    } else if (m.kind === "file") {
      if (!m.url.startsWith("data:") || m.url.length > 2_900_000) continue;
      out.push({
        id: `med_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        kind: "file",
        name: typeof m.name === "string" && m.name.trim() ? m.name.trim().slice(0, 120) : "file",
        mimeType:
          typeof m.mimeType === "string" && m.mimeType.trim()
            ? m.mimeType.slice(0, 100)
            : "application/octet-stream",
        size:
          typeof m.size === "number" && Number.isFinite(m.size)
            ? Math.round(m.size)
            : Math.round(m.url.length * 0.75),
        url: m.url,
      });
    }
  }
  return out;
}

async function resolveAuthor(req: NextRequest, rawGuestId?: string) {
  const googleUser = getUserFromRequest(req);
  const isAdmin = await isCurrentUserAdmin();

  if (googleUser) {
    const profile = await getUserProfile(googleUser.id).catch(() => null);
    return {
      authorKey: `u_${googleUser.id}`,
      authorName: (profile?.displayName || googleUser.name || "สมาชิก").trim().slice(0, 60),
      authorAvatar: profile?.customAvatar || googleUser.picture || undefined,
      authorUserId: googleUser.id,
      authorIsGuest: false,
      authorGuestEmoji: undefined,
      authorGuestColor: undefined,
      isAdmin,
    };
  }

  const cleanGuest = sanitizeGuestId(rawGuestId);
  const seed = cleanGuest || getFallbackClientSeed(req);
  const persona = deriveGuestPersona(seed);
  const fallbackKey = seed.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 32) || "anon";
  return {
    authorKey: cleanGuest ? `g_${cleanGuest.replace(/^g_/, "")}` : `g_${fallbackKey}`,
    authorName: persona.name,
    authorAvatar: undefined,
    authorUserId: undefined,
    authorIsGuest: true,
    authorGuestEmoji: persona.emoji,
    authorGuestColor: persona.color,
    isAdmin: false,
  };
}

export async function GET(req: NextRequest) {
  const googleUser = getUserFromRequest(req);
  const cleanGuest = sanitizeGuestId(req.nextUrl.searchParams.get("guestId"));
  const isAdmin = await isCurrentUserAdmin();
  const visitorKey = googleUser
    ? `u_${googleUser.id}`
    : cleanGuest
      ? `g_${cleanGuest.replace(/^g_/, "")}`
      : "";

  const posts = await getAllBoardPosts();
  return NextResponse.json({
    ok: true,
    isAdmin,
    posts: posts.map((p) => toClientPost(p, visitorKey, isAdmin)),
  });
}

export async function POST(req: NextRequest) {
  let body: {
    action?: string;
    guestId?: string;
    category?: BoardCategory;
    title?: string;
    text?: string;
    media?: BoardPostMedia[];
    postId?: string;
    commentId?: string;
    image?: string;
    attachment?: DevChatAttachment;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "ข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  const action = body.action || "create_post";
  const author = await resolveAuthor(req, body.guestId);
  const isAdmin = await isCurrentUserAdmin();
  const actorMeta = {
    actorType: (author.isAdmin ? "admin" : author.authorIsGuest ? "guest" : "google") as
      | "admin"
      | "google"
      | "guest",
    actorCode: author.authorKey,
    actorName: author.authorName,
    actorEmoji: author.authorGuestEmoji,
    actorColor: author.authorGuestColor,
    actorUserId: author.authorUserId,
  };

  if (action === "create_post") {
    const text = (body.text || "").trim();
    const title = (body.title || "").trim();
    const media = sanitizeMediaList(body.media);
    if (!text && !title && media.length === 0) {
      return NextResponse.json(
        { error: "พิมพ์ข้อความหรือแนบรูป/คลิป/ไฟล์ก่อนโพสต์ครับ" },
        { status: 400 }
      );
    }
    const category: BoardCategory =
      body.category && VALID_CATEGORIES.has(body.category) ? body.category : "พูดคุยทั่วไป";

    const created = await createBoardPost({
      category,
      title: title || undefined,
      text,
      media,
      ...author,
    });

    await appendAuditLog({
      area: "board_post",
      action: "create",
      targetId: created.id,
      targetLabel: created.title || created.text.slice(0, 60) || `[${category}]`,
      summary: `โพสต์ใหม่ในหมวด ${category}${media.length ? ` (แนบ ${media.length} สื่อ/ไฟล์)` : ""}`,
      ...actorMeta,
    });

    return NextResponse.json({
      ok: true,
      post: toClientPost(created, author.authorKey, isAdmin),
    });
  }

  if (action === "edit_post") {
    const postId = (body.postId || "").trim();
    const existing = await getBoardPostById(postId);
    if (!existing) {
      return NextResponse.json({ error: "ไม่พบโพสต์นี้แล้ว" }, { status: 404 });
    }
    if (!isAdmin && existing.authorKey !== author.authorKey) {
      return NextResponse.json({ error: "ไม่มีสิทธิ์แก้ไขโพสต์นี้" }, { status: 403 });
    }
    const nextTitle = body.title !== undefined ? body.title.trim() : existing.title || "";
    const nextText = body.text !== undefined ? body.text.trim() : existing.text;
    const nextCat =
      body.category && VALID_CATEGORIES.has(body.category) ? body.category : existing.category;
    if (!nextTitle && !nextText && existing.media.length === 0) {
      return NextResponse.json({ error: "ข้อความต้องไม่ว่างเปล่าครับ" }, { status: 400 });
    }

    const updated = await updateBoardPost(postId, {
      title: nextTitle,
      text: nextText,
      category: nextCat,
    });
    if (!updated) {
      return NextResponse.json({ error: "ไม่พบโพสต์นี้แล้ว" }, { status: 404 });
    }

    await appendAuditLog({
      area: "board_post",
      action: "edit",
      targetId: postId,
      targetLabel: updated.title || updated.text.slice(0, 60) || postId,
      summary: `แก้ไขโพสต์ — เดิม: "${(existing.title || existing.text).slice(0, 80)}" -> ใหม่: "${(updated.title || updated.text).slice(0, 80)}"`,
      ...actorMeta,
    });

    return NextResponse.json({
      ok: true,
      post: toClientPost(updated, author.authorKey, isAdmin),
    });
  }

  if (action === "add_comment") {
    const postId = (body.postId || "").trim();
    const text = (body.text || "").trim();
    const image =
      typeof body.image === "string" &&
      body.image.startsWith("data:image/") &&
      body.image.length <= 2_400_000
        ? body.image
        : undefined;
    const attachment = sanitizeAttachment(body.attachment);

    if (!postId) {
      return NextResponse.json({ error: "ไม่พบโพสต์" }, { status: 400 });
    }
    if (!text && !image && !attachment) {
      return NextResponse.json({ error: "พิมพ์คอมเมนต์หรือแนบไฟล์ก่อนส่งครับ" }, { status: 400 });
    }

    const updated = await addBoardComment(postId, {
      ...author,
      text,
      image,
      attachment,
    });
    if (!updated) {
      return NextResponse.json({ error: "ไม่พบโพสต์นี้แล้ว" }, { status: 404 });
    }

    await appendAuditLog({
      area: "board_comment",
      action: "create",
      targetId: postId,
      targetLabel: updated.title || updated.text.slice(0, 60) || postId,
      summary: `คอมเมนต์: "${text.slice(0, 120) || (attachment ? attachment.name : "แนบรูปภาพ")}"`,
      ...actorMeta,
    });

    return NextResponse.json({
      ok: true,
      post: toClientPost(updated, author.authorKey, isAdmin),
    });
  }

  if (action === "edit_comment") {
    const postId = (body.postId || "").trim();
    const commentId = (body.commentId || "").trim();
    const text = (body.text || "").trim();
    if (!text) {
      return NextResponse.json({ error: "ข้อความคอมเมนต์ต้องไม่ว่างครับ" }, { status: 400 });
    }
    const existing = await getBoardPostById(postId);
    if (!existing) {
      return NextResponse.json({ error: "ไม่พบโพสต์นี้แล้ว" }, { status: 404 });
    }
    const target = (existing.comments || []).find((c) => c.id === commentId);
    if (!target) {
      return NextResponse.json({ error: "ไม่พบคอมเมนต์นี้" }, { status: 404 });
    }
    if (!isAdmin && target.authorKey !== author.authorKey) {
      return NextResponse.json({ error: "ไม่มีสิทธิ์แก้ไขคอมเมนต์นี้" }, { status: 403 });
    }
    const updated = await updateBoardComment(postId, commentId, text);

    await appendAuditLog({
      area: "board_comment",
      action: "edit",
      targetId: commentId,
      targetLabel: existing.title || existing.text.slice(0, 60) || postId,
      summary: `แก้ไขคอมเมนต์ — เดิม: "${target.text.slice(0, 80)}" -> ใหม่: "${text.slice(0, 80)}"`,
      ...actorMeta,
    });

    return NextResponse.json({
      ok: true,
      post: updated ? toClientPost(updated, author.authorKey, isAdmin) : null,
    });
  }

  if (action === "toggle_like") {
    const postId = (body.postId || "").trim();
    if (!postId) {
      return NextResponse.json({ error: "ไม่พบโพสต์" }, { status: 400 });
    }
    const res = await toggleBoardPostLike(postId, author.authorKey);
    if (!res) {
      return NextResponse.json({ error: "ไม่พบโพสต์นี้แล้ว" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, postId, likes: res.likes, likedByMe: res.liked });
  }

  if (action === "toggle_pin") {
    if (!isAdmin) {
      return NextResponse.json({ error: "เฉพาะผู้ดูแลระบบเท่านั้น" }, { status: 403 });
    }
    const postId = (body.postId || "").trim();
    const updated = await togglePinBoardPost(postId);
    if (!updated) {
      return NextResponse.json({ error: "ไม่พบโพสต์นี้แล้ว" }, { status: 404 });
    }
    return NextResponse.json({
      ok: true,
      post: toClientPost(updated, author.authorKey, isAdmin),
    });
  }

  if (action === "delete_post") {
    const postId = (body.postId || "").trim();
    const existing = await getBoardPostById(postId);
    if (!existing) {
      return NextResponse.json({ error: "ไม่พบโพสต์นี้แล้ว" }, { status: 404 });
    }
    if (!isAdmin && existing.authorKey !== author.authorKey) {
      return NextResponse.json({ error: "ไม่มีสิทธิ์ลบโพสต์นี้" }, { status: 403 });
    }
    await deleteBoardPost(postId);

    await appendAuditLog({
      area: "board_post",
      action: "delete",
      targetId: postId,
      targetLabel: existing.title || existing.text.slice(0, 60) || postId,
      summary: `ลบโพสต์ของ ${existing.authorName}: "${(existing.title || existing.text).slice(0, 120)}"`,
      ...actorMeta,
    });

    return NextResponse.json({ ok: true, postId });
  }

  if (action === "delete_comment") {
    const postId = (body.postId || "").trim();
    const commentId = (body.commentId || "").trim();
    const existing = await getBoardPostById(postId);
    if (!existing) {
      return NextResponse.json({ error: "ไม่พบโพสต์นี้แล้ว" }, { status: 404 });
    }
    const target = (existing.comments || []).find((c) => c.id === commentId);
    if (!target) {
      return NextResponse.json({ error: "ไม่พบคอมเมนต์นี้" }, { status: 404 });
    }
    if (!isAdmin && target.authorKey !== author.authorKey) {
      return NextResponse.json({ error: "ไม่มีสิทธิ์ลบคอมเมนต์นี้" }, { status: 403 });
    }
    const updated = await deleteBoardComment(postId, commentId);

    await appendAuditLog({
      area: "board_comment",
      action: "delete",
      targetId: commentId,
      targetLabel: existing.title || existing.text.slice(0, 60) || postId,
      summary: `ลบคอมเมนต์ของ ${target.authorName}: "${target.text.slice(0, 120)}"`,
      ...actorMeta,
    });

    return NextResponse.json({
      ok: true,
      post: updated ? toClientPost(updated, author.authorKey, isAdmin) : null,
    });
  }

  return NextResponse.json({ error: "action ไม่รองรับ" }, { status: 400 });
}
