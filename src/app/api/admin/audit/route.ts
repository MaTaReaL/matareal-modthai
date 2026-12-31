import { NextResponse } from "next/server";
import { isCurrentUserAdmin } from "@/lib/admin";
import { getAuditLogs } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isCurrentUserAdmin())) {
    return NextResponse.json({ error: "เฉพาะผู้ดูแลระบบเท่านั้น" }, { status: 403 });
  }
  const logs = await getAuditLogs(200);
  return NextResponse.json({ ok: true, logs });
}
