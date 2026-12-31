import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/userAuth";
import { getUserProfile, saveUserProfile } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user) {
    return NextResponse.json({ ok: false, error: "กรุณาเข้าสู่ระบบด้วย Google ก่อน" }, { status: 401 });
  }
  const profile = await getUserProfile(user.id);
  return NextResponse.json({ ok: true, user, profile });
}

export async function POST(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user) {
    return NextResponse.json({ ok: false, error: "กรุณาเข้าสู่ระบบด้วย Google ก่อน" }, { status: 401 });
  }

  let body: {
    action?:
      | "toggle_follow_mod"
      | "toggle_follow_collection"
      | "record_download"
      | "record_used"
      | "update_settings";
    slug?: string;
    collectionId?: string;
    browserNotifications?: boolean;
    notifyOnModUpdate?: boolean;
    notifyOnCollectionUpdate?: boolean;
    notifyOnRequestStatus?: boolean;
    notifyOnBugStatus?: boolean;
    notifiedUpdateIds?: string[];
    knownSubmissionStatuses?: Record<string, string>;
    displayName?: string;
    bio?: string;
    customAvatar?: string;
    cardAccent?: "sapphire" | "violet" | "emerald" | "crimson" | "rose";
    ageVerified18?: boolean;
    musicSource?: "admin" | "user";
    userPlaylist?: import("@/data/types").MusicTrack[];
    autoPlayMusic?: boolean;
    showNameOnRequests?: boolean;
    showNameOnBugs?: boolean;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "ข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  const current = await getUserProfile(user.id);
  const nowIso = new Date().toISOString();

  if (body.action === "toggle_follow_mod" && typeof body.slug === "string" && body.slug.trim()) {
    const slug = body.slug.trim().slice(0, 80);
    const exists = current.followedMods.includes(slug);
    const followedMods = exists
      ? current.followedMods.filter((s) => s !== slug)
      : [slug, ...current.followedMods];
    const profile = await saveUserProfile(user.id, { followedMods });
    return NextResponse.json({ ok: true, followed: !exists, profile });
  }

  if (
    body.action === "toggle_follow_collection" &&
    typeof body.collectionId === "string" &&
    body.collectionId.trim()
  ) {
    const cid = body.collectionId.trim().slice(0, 80);
    const exists = current.followedCollections.includes(cid);
    const followedCollections = exists
      ? current.followedCollections.filter((c) => c !== cid)
      : [cid, ...current.followedCollections];
    const profile = await saveUserProfile(user.id, { followedCollections });
    return NextResponse.json({ ok: true, followed: !exists, profile });
  }

  if (body.action === "record_download" && typeof body.slug === "string" && body.slug.trim()) {
    const slug = body.slug.trim().slice(0, 80);
    const downloadedMods = [
      { slug, at: nowIso },
      ...current.downloadedMods.filter((x) => x.slug !== slug),
    ].slice(0, 80);
    const usedMods = [
      { slug, at: nowIso },
      ...current.usedMods.filter((x) => x.slug !== slug),
    ].slice(0, 80);
    const profile = await saveUserProfile(user.id, { downloadedMods, usedMods });
    return NextResponse.json({ ok: true, profile });
  }

  if (body.action === "record_used" && typeof body.slug === "string" && body.slug.trim()) {
    const slug = body.slug.trim().slice(0, 80);
    const usedMods = [
      { slug, at: nowIso },
      ...current.usedMods.filter((x) => x.slug !== slug),
    ].slice(0, 80);
    const profile = await saveUserProfile(user.id, { usedMods });
    return NextResponse.json({ ok: true, profile });
  }

  if (body.action === "update_settings") {
    const patch: Partial<typeof current> = {};
    if (typeof body.browserNotifications === "boolean") {
      patch.browserNotifications = body.browserNotifications;
    }
    if (typeof body.notifyOnModUpdate === "boolean") {
      patch.notifyOnModUpdate = body.notifyOnModUpdate;
    }
    if (typeof body.notifyOnCollectionUpdate === "boolean") {
      patch.notifyOnCollectionUpdate = body.notifyOnCollectionUpdate;
    }
    if (typeof body.notifyOnRequestStatus === "boolean") {
      patch.notifyOnRequestStatus = body.notifyOnRequestStatus;
    }
    if (typeof body.notifyOnBugStatus === "boolean") {
      patch.notifyOnBugStatus = body.notifyOnBugStatus;
    }
    if (Array.isArray(body.notifiedUpdateIds)) {
      patch.notifiedUpdateIds = Array.from(
        new Set([...current.notifiedUpdateIds, ...body.notifiedUpdateIds])
      ).slice(-120);
    }
    if (body.knownSubmissionStatuses && typeof body.knownSubmissionStatuses === "object") {
      patch.knownSubmissionStatuses = {
        ...current.knownSubmissionStatuses,
        ...body.knownSubmissionStatuses,
      };
    }
    if (typeof body.displayName === "string") {
      patch.displayName = body.displayName;
    }
    if (typeof body.bio === "string") {
      patch.bio = body.bio;
    }
    if (typeof body.customAvatar === "string") {
      patch.customAvatar = body.customAvatar;
    }
    if (typeof body.cardAccent === "string") {
      patch.cardAccent = body.cardAccent;
    }
    if (typeof body.ageVerified18 === "boolean") {
      patch.ageVerified18 = body.ageVerified18;
    }
    if (body.musicSource === "admin" || body.musicSource === "user") {
      patch.musicSource = body.musicSource;
    }
    if (Array.isArray(body.userPlaylist)) {
      patch.userPlaylist = body.userPlaylist;
    }
    if (typeof body.autoPlayMusic === "boolean") {
      patch.autoPlayMusic = body.autoPlayMusic;
    }
    if (typeof body.showNameOnRequests === "boolean") {
      patch.showNameOnRequests = body.showNameOnRequests;
    }
    if (typeof body.showNameOnBugs === "boolean") {
      patch.showNameOnBugs = body.showNameOnBugs;
    }
    const profile = await saveUserProfile(user.id, patch);
    return NextResponse.json({ ok: true, profile });
  }

  return NextResponse.json({ ok: false, error: "ไม่รองรับคำสั่งนี้" }, { status: 400 });
}
