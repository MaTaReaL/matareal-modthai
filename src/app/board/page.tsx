import type { Metadata } from "next";
import { CommunityBoardClient } from "@/components/CommunityBoardClient";
import type { ClientBoardPost } from "@/app/api/board/route";
import { isCurrentUserAdmin } from "@/lib/admin";
import { getAllBoardPosts } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "เว็บบอร์ดชุมชน — MaTaReaL ม็อดไทย",
  description: "พื้นที่พูดคุย อวดภาพม็อด แชร์คลิป และคอมเมนต์อย่างอิสระของชาวคลังม็อดไทย",
};

export default async function CommunityBoardPage() {
  const [rawPosts, isAdmin] = await Promise.all([
    getAllBoardPosts(),
    isCurrentUserAdmin(),
  ]);

  const initialPosts: ClientBoardPost[] = rawPosts.map((post) => {
    const { likedBy: _likedBy, authorKey: _authorKey, comments, ...rest } = post;
    void _likedBy;
    void _authorKey;
    return {
      ...rest,
      likedByMe: false,
      canEdit: isAdmin,
      canDelete: isAdmin,
      comments: (comments || []).map((c) => {
        const { authorKey: _cAuthorKey, ...cRest } = c;
        void _cAuthorKey;
        return {
          ...cRest,
          canEdit: isAdmin,
          canDelete: isAdmin,
        };
      }),
    };
  });

  return <CommunityBoardClient initialPosts={initialPosts} initialIsAdmin={isAdmin} />;
}
