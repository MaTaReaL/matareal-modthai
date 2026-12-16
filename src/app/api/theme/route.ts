import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import type { HeroDisplayMode, SeasonalThemeMode } from "@/data/types";
import { isCurrentUserAdmin } from "@/lib/admin";
import { getSiteThemeSettings, setSiteThemeSettings } from "@/lib/store";
import { isValidMonthDay, resolveThemeState } from "@/lib/theme";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await getSiteThemeSettings();
  const resolved = resolveThemeState(settings);
  return NextResponse.json(
    { settings, resolved },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PUT(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "ต้องเข้าสู่ระบบโหมดแอดมินก่อนเปลี่ยนธีม" },
      { status: 401 }
    );
  }

  let body: {
    mode?: string;
    autoStart?: string;
    autoEnd?: string;
    heroMode?: string;
  };
  try {
    body = (await req.json()) as {
      mode?: string;
      autoStart?: string;
      autoEnd?: string;
      heroMode?: string;
    };
  } catch {
    return NextResponse.json({ error: "ข้อมูลคำขอไม่ถูกต้อง" }, { status: 400 });
  }

  const patch: {
    mode?: SeasonalThemeMode;
    autoStart?: string;
    autoEnd?: string;
    heroMode?: HeroDisplayMode;
  } = {};

  if (body.mode !== undefined) {
    if (body.mode !== "auto" && body.mode !== "festive" && body.mode !== "normal") {
      return NextResponse.json({ error: "โหมดธีมไม่ถูกต้อง" }, { status: 400 });
    }
    patch.mode = body.mode;
  }

  if (body.autoStart !== undefined) {
    if (!isValidMonthDay(body.autoStart)) {
      return NextResponse.json(
        { error: "รูปแบบวันเริ่มต้นต้องเป็น MM-DD เช่น 12-01" },
        { status: 400 }
      );
    }
    patch.autoStart = body.autoStart.trim();
  }

  if (body.autoEnd !== undefined) {
    if (!isValidMonthDay(body.autoEnd)) {
      return NextResponse.json(
        { error: "รูปแบบวันสิ้นสุดต้องเป็น MM-DD เช่น 01-07" },
        { status: 400 }
      );
    }
    patch.autoEnd = body.autoEnd.trim();
  }

  if (body.heroMode !== undefined) {
    if (
      body.heroMode !== "3d-parallax" &&
      body.heroMode !== "veo-video" &&
      body.heroMode !== "classic"
    ) {
      return NextResponse.json({ error: "โหมด Hero ไม่ถูกต้อง" }, { status: 400 });
    }
    patch.heroMode = body.heroMode;
  }

  const settings = await setSiteThemeSettings(patch);
  const resolved = resolveThemeState(settings);

  try {
    revalidatePath("/", "layout");
  } catch {
    // non-fatal if invoked outside standard request lifecycle
  }

  return NextResponse.json({ ok: true, settings, resolved });
}
