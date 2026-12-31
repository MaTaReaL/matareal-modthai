import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/userAuth";
import { extractYouTubeId, sanitizeTrack } from "@/lib/music";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user) {
    return NextResponse.json({ ok: false, error: "กรุณาเข้าสู่ระบบด้วย Google ก่อน" }, { status: 401 });
  }

  let rawUrl = "";
  try {
    const body = (await req.json()) as { url?: string };
    rawUrl = String(body.url || "").trim();
  } catch {
    return NextResponse.json({ ok: false, error: "ข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  const ytId = extractYouTubeId(rawUrl);
  if (!ytId) {
    return NextResponse.json(
      { ok: false, error: "กรุณาวางลิงก์ YouTube หรือ YouTube Music ที่ถูกต้อง" },
      { status: 400 }
    );
  }

  const canonical = `https://www.youtube.com/watch?v=${ytId}`;
  let title = `YouTube (${ytId})`;
  let artist = "YouTube";

  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(canonical)}&format=json`,
      { signal: AbortSignal.timeout(4500), cache: "no-store" }
    );
    if (res.ok) {
      const data = (await res.json()) as { title?: string; author_name?: string };
      if (data.title) title = data.title;
      if (data.author_name) artist = data.author_name;
    }
  } catch {
    // Fallback to ID title
  }

  const track = sanitizeTrack({
    id: `yt-${ytId}`,
    title,
    artist,
    url: canonical,
    youtubeId: ytId,
    tag: "My Playlist",
  });

  if (!track) {
    return NextResponse.json({ ok: false, error: "ไม่สามารถสร้างรายการเพลงได้" }, { status: 400 });
  }

  return NextResponse.json({ ok: true, track });
}
