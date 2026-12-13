import { NextResponse } from "next/server";
import { isCurrentUserAdmin } from "@/lib/admin";
import { getAnalyticsDashboardData } from "@/lib/analytics";

export const dynamic = "force-dynamic";

export async function GET() {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "ต้องเข้าสู่ระบบโหมดแอดมินก่อนดูสถิติ" },
      { status: 401 }
    );
  }

  const data = await getAnalyticsDashboardData();
  return NextResponse.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}
