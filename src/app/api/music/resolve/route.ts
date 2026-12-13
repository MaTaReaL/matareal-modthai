import { NextRequest, NextResponse } from "next/server";
import { isCurrentUserAdmin } from "@/lib/admin";
import { extractYouTubeId } from "@/lib/music";

export const dynamic = "force-dynamic";

interface YouTubeOEmbedResponse {
  title?: string;
  author_name?: string;
  thumbnail_url?: string;
}

export async function POST(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "ต้องเข้าสู่ระบบโหมดแอดมินก่อนดึงข้อมูลเพลง YouTube" },
      { status: 401 }
    );
  }

  let body: { url?: string };
  try {
    body = (await req.json()) as { url?: string };
  } catch {
    return NextResponse.json({ error: "ข้อมูลคำขอไม่ถูกต้อง" }, { status: 400 });
  }

  const rawUrl = String(body.url || "").trim();
  const youtubeId = extractYouTubeId(rawUrl);
  if (!youtubeId) {
    return NextResponse.json(
      { error: "รองรับเฉพาะลิงก์ YouTube เท่านั้น (เช่น https://www.youtube.com/watch?v=... หรือ https://youtu.be/...)" },
      { status: 400 }
    );
  }

  const canonicalUrl = `https://www.youtube.com/watch?v=${youtubeId}`;
  let title = `YouTube Video (${youtubeId})`;
  let artist = "YouTube";
  let thumbnail = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`;
    const res = await fetch(oembedUrl, {
      cache: "no-store",
      headers: { "User-Agent": "MaTaReaL-ModThai/1.0" },
    });
    if (res.ok) {
      const meta = (await res.json()) as YouTubeOEmbedResponse;
      if (meta.title && meta.title.trim()) title = meta.title.trim().slice(0, 140);
      if (meta.author_name && meta.author_name.trim()) {
        artist = meta.author_name.trim().slice(0, 100);
      }
      if (meta.thumbnail_url && meta.thumbnail_url.startsWith("https://")) {
        thumbnail = meta.thumbnail_url;
      }
    }
  } catch {
    // Fallback to video ID if YouTube oEmbed temporarily unreachable
  }

  return NextResponse.json({
    ok: true,
    track: {
      id: `yt-${youtubeId}`,
      title,
      artist,
      sourceType: "youtube" as const,
      url: canonicalUrl,
      youtubeId,
      thumbnail,
      tag: "YouTube",
      enabled: true,
      addedAt: new Date().toISOString(),
    },
  });
}
