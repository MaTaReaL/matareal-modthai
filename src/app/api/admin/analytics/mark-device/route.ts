import { NextRequest, NextResponse } from "next/server";
import { isCurrentUserAdmin } from "@/lib/admin";
import { setAdminDeviceTag } from "@/lib/analytics";
import {
  attachVisitorCookie,
  deriveSubmitterTag,
  generateVisitorId,
  sanitizeVisitorId,
  VISITOR_COOKIE_NAME,
} from "@/lib/visitor";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { visitorTag?: string; isOwn?: boolean; markCurrent?: boolean };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  let visitorId = sanitizeVisitorId(req.cookies.get(VISITOR_COOKIE_NAME)?.value);
  let createdNewCookie = false;
  if (!visitorId && body.markCurrent) {
    visitorId = generateVisitorId();
    createdNewCookie = true;
  }

  const targetTag = body.markCurrent
    ? visitorId
      ? deriveSubmitterTag(visitorId)
      : ""
    : String(body.visitorTag || "").trim();

  if (!targetTag) {
    return NextResponse.json({ error: "Missing visitorTag" }, { status: 400 });
  }

  const isOwn = body.isOwn !== false;
  const result = await setAdminDeviceTag(targetTag, isOwn);
  if (!result.ok) {
    return NextResponse.json(
      { error: "บันทึกไม่สำเร็จ (ฐานข้อมูลกำลังยุ่ง) กรุณาลองอีกครั้ง" },
      { status: 503 }
    );
  }

  const res = NextResponse.json({
    ok: true,
    visitorTag: targetTag,
    isOwn,
    adminTags: result.adminTags,
  });

  if (createdNewCookie && visitorId) {
    attachVisitorCookie(res, visitorId);
  }
  return res;
}
