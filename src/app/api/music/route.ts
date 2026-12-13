import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import type { MusicPlaylistSettings } from "@/data/types";
import { isCurrentUserAdmin } from "@/lib/admin";
import { sanitizeMusicSettings } from "@/lib/music";
import { getMusicPlaylistSettingsFresh, setMusicPlaylistSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await getMusicPlaylistSettingsFresh();
  return NextResponse.json(
    { settings },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PUT(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "ต้องเข้าสู่ระบบโหมดแอดมินก่อนจัดการเพลย์ลิสต์เพลง" },
      { status: 401 }
    );
  }

  let body: Partial<MusicPlaylistSettings>;
  try {
    body = (await req.json()) as Partial<MusicPlaylistSettings>;
  } catch {
    return NextResponse.json({ error: "ข้อมูลคำขอไม่ถูกต้อง" }, { status: 400 });
  }

  const sanitized = sanitizeMusicSettings(body);
  let saved: MusicPlaylistSettings;
  try {
    saved = await setMusicPlaylistSettings(sanitized);
  } catch {
    return NextResponse.json(
      { error: "บันทึกไม่สำเร็จ (ฐานข้อมูลกำลังยุ่ง) กรุณากดบันทึกอีกครั้งครับ" },
      { status: 503 }
    );
  }

  try {
    revalidatePath("/", "layout");
  } catch {
    // non-fatal
  }

  return NextResponse.json({ ok: true, settings: saved });
}
