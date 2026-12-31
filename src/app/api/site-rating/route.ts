import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/userAuth";
import { getSiteRatingSummary, setSiteRating } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const user = getUserFromRequest(req);
  const summary = await getSiteRatingSummary(user?.id);
  return NextResponse.json({ ok: true, ...summary });
}

export async function POST(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "กรุณาเข้าสู่ระบบด้วย Google เพื่อร่วมให้คะแนนเว็บไซต์" },
      { status: 401 }
    );
  }

  let stars = 0;
  try {
    const body = (await req.json()) as { stars?: number };
    stars = Number(body.stars);
  } catch {
    return NextResponse.json({ ok: false, error: "ข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  if (!Number.isFinite(stars) || stars < 1 || stars > 5) {
    return NextResponse.json({ ok: false, error: "กรุณาเลือกคะแนน 1–5 ดาว" }, { status: 400 });
  }

  const summary = await setSiteRating(user.id, stars);
  return NextResponse.json({ ok: true, ...summary });
}
