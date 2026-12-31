import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest, isGoogleAuthConfigured } from "@/lib/userAuth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const user = getUserFromRequest(req);
  return NextResponse.json({
    configured: isGoogleAuthConfigured(),
    user,
  });
}
