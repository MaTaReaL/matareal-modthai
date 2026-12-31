import { NextRequest, NextResponse } from "next/server";
import { getAllModSlugs } from "@/data/mods";
import { getUserFromRequest } from "@/lib/userAuth";
import { getUserSubmissions } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const { requests, bugs } = await getUserSubmissions(user.id, getAllModSlugs());
  return NextResponse.json({ ok: true, requests, bugs });
}
