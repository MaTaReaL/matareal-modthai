import { NextResponse } from "next/server";
import { USER_COOKIE_OPTIONS } from "@/lib/userAuth";

export const dynamic = "force-dynamic";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(USER_COOKIE_OPTIONS.name, "", {
    ...USER_COOKIE_OPTIONS,
    maxAge: 0,
  });
  return res;
}
