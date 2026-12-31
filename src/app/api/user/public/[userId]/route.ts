import { NextResponse, type NextRequest } from "next/server";
import { getUserProfile } from "@/lib/store";

export const dynamic = "force-dynamic";

function deriveMemberCode(userId: string): string {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash = (hash * 31 + userId.charCodeAt(i)) >>> 0;
  }
  const part1 = String(hash % 10000).padStart(4, "0");
  const part2 = String((hash >>> 12) % 10000).padStart(4, "0");
  return `MR-${part1}-${part2}`;
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  const { userId } = await context.params;
  const cleanId = (userId || "").trim().slice(0, 80);
  if (!cleanId) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  const fallbackName = (req.nextUrl.searchParams.get("name") || "สมาชิก MaTaReaL").slice(0, 48);
  const fallbackAvatar = req.nextUrl.searchParams.get("avatar") || undefined;
  const profile = await getUserProfile(cleanId);
  const followedCount = profile.followedMods.length + profile.followedCollections.length;
  const downloadCount = profile.downloadedMods.length;
  const tierLabel =
    downloadCount >= 10 || followedCount >= 8
      ? "VIP COLLECTOR"
      : downloadCount >= 3 || followedCount >= 3
        ? "MOD HUNTER"
        : "MEMBER PASS";

  return NextResponse.json({
    ok: true,
    card: {
      id: cleanId,
      name: profile.displayName || fallbackName,
      avatar: profile.customAvatar || fallbackAvatar,
      bio: profile.bio || "สมาชิกชุมชนม็อดภาษาไทย MaTaReaL",
      cardAccent: profile.cardAccent || "sapphire",
      memberCode: deriveMemberCode(cleanId),
      followedCount,
      downloadCount,
      tierLabel,
    },
  });
}
