"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, MessageSquarePlus, Sparkles, User } from "lucide-react";
import { useUserAuth } from "./UserAuthProvider";
import HoldButton from "./reactbits/HoldButton";
import { getOrCreateGuestIdentity, type PersistentGuestIdentity } from "@/lib/guestIdentity";

export function GoogleMark({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.02c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.12A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.38-2.27V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.12Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.59 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.12C6.23 6.88 8.88 4.77 12 4.77Z"
      />
    </svg>
  );
}

export function UserAuthMenu() {
  const { user, displayName, displayAvatar, configured, loading, signInWithGoogle, signOut } =
    useUserAuth();
  const [open, setOpen] = useState(false);
  const [guest, setGuest] = useState<PersistentGuestIdentity | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setGuest(getOrCreateGuestIdentity());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const effectiveName = displayName || user?.name || "";
  const effectiveAvatar = displayAvatar || user?.picture;
  const firstName = effectiveName.split(/\s+/)[0] || effectiveName;

  return (
    <div ref={rootRef} className="relative shrink-0">
      {user ? (
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={`บัญชี Google: ${user.name}`}
          className="inline-flex items-center gap-2 h-8 sm:h-10 pl-1 pr-2.5 sm:pr-3 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.14] hover:border-[#69beff]/55 transition cursor-pointer"
        >
          <span className="relative w-6 h-6 sm:w-7 sm:h-7 shrink-0">
            {effectiveAvatar ? (
              <img
                src={effectiveAvatar}
                alt={effectiveName}
                referrerPolicy="no-referrer"
                className="w-full h-full rounded-full object-cover ring-1 ring-white/25"
              />
            ) : (
              <span className="w-full h-full rounded-full bg-gradient-to-br from-[#69beff] to-[#8b5cf6] text-[#05070e] font-bold text-xs flex items-center justify-center">
                {firstName.slice(0, 1).toUpperCase()}
              </span>
            )}
            <span className="pointer-events-none absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0b1020] shadow-[0_0_8px_#34d399]" />
          </span>
          <span className="hidden xl:inline text-xs font-semibold text-white max-w-[92px] truncate">
            {firstName}
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="เข้าสู่ระบบด้วย Google (ไม่บังคับ)"
          title="เข้าสู่ระบบด้วย Google (ไม่บังคับ)"
          className="inline-flex items-center justify-center gap-1.5 w-8 h-8 sm:w-10 sm:h-10 xl:w-auto xl:px-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.13] border border-white/[0.12] hover:border-white/25 text-xs font-medium text-[#d8dcef] hover:text-white transition cursor-pointer"
        >
          <GoogleMark className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="hidden xl:inline whitespace-nowrap">เข้าสู่ระบบ</span>
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 8, scale: 0.96, filter: "blur(6px)" }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-3 right-3 top-[74px] sm:absolute sm:left-auto sm:top-auto sm:right-0 sm:mt-3 sm:w-[372px] rounded-[24px] bg-[#0a0e1e]/[0.98] backdrop-blur-2xl border border-white/[0.18] shadow-[0_32px_84px_-16px_rgba(0,0,0,0.96),inset_0_1px_0_rgba(255,255,255,0.16)] p-5 z-50"
          >
            {user ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 pb-4 border-b border-white/[0.1]">
                  <span className="relative w-12 h-12 shrink-0">
                    {effectiveAvatar ? (
                      <img
                        src={effectiveAvatar}
                        alt={effectiveName}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-[#69beff]/50"
                      />
                    ) : (
                      <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#69beff] to-[#8b5cf6] text-[#05070e] font-bold text-base flex items-center justify-center">
                        {firstName.slice(0, 1).toUpperCase()}
                      </span>
                    )}
                    <span className="pointer-events-none absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-2 ring-[#0a0e1e] shadow-[0_0_10px_#34d399]" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="text-base font-bold text-white truncate">{effectiveName}</div>
                    <div className="text-xs text-[#a5b0cf] truncate">{user.email}</div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <Link
                    href="/account"
                    onClick={() => setOpen(false)}
                    className="w-full h-11 px-4 rounded-xl bg-gradient-to-r from-[#0ea5e9]/30 via-[#2563eb]/28 to-[#7c3aed]/28 hover:from-[#0ea5e9]/42 hover:to-[#7c3aed]/40 border border-[#69beff]/45 hover:border-[#69beff]/75 text-[13.5px] font-bold text-white inline-flex items-center justify-center gap-2 leading-none shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition"
                  >
                    <User className="w-4 h-4 text-[#7dd3fc] shrink-0" />
                    <span className="translate-y-[1px]">หน้าโปรไฟล์ &amp; ติดตามของฉัน</span>
                  </Link>
                  <Link
                    href="/requests"
                    onClick={() => setOpen(false)}
                    className="w-full h-11 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] hover:border-white/25 text-[13.5px] font-semibold text-[#e6eeff] hover:text-white inline-flex items-center justify-center gap-2 leading-none transition"
                  >
                    <MessageSquarePlus className="w-4 h-4 text-[#69beff] shrink-0" />
                    <span className="translate-y-[1px]">บอร์ดเสนอทำม็อดไทย</span>
                  </Link>
                </div>

                <HoldButton
                  disabled={loading}
                  durationMs={1000}
                  holdLabel="กดค้างเพื่อออกจากระบบ..."
                  fillColor="linear-gradient(90deg, rgba(244,63,94,0.45), rgba(225,29,72,0.85))"
                  onConfirm={async () => {
                    await signOut();
                    setOpen(false);
                  }}
                  className="w-full h-11 px-4 rounded-xl bg-white/[0.05] hover:bg-rose-500/20 border border-white/[0.12] hover:border-rose-400/45 text-[13px] font-semibold text-[#e2e8f0] hover:text-rose-200 transition"
                >
                  <LogOut className="w-4 h-4 shrink-0" />
                  <span className="translate-y-[1px]">{loading ? "กำลังออก..." : "กดค้างเพื่อออกจากระบบ"}</span>
                </HoldButton>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-white">
                    <Sparkles className="w-4 h-4 text-[#69beff]" />
                    <span>บัญชี Google</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/18 text-emerald-200 border border-emerald-400/35">
                    ไม่บังคับ
                  </span>
                </div>

                <p className="text-xs text-[#b7c0dc] leading-relaxed">
                  โหลดม็อดได้ฟรีทุกเกมโดยไม่ต้องล็อกอิน หรือเชื่อม Google เพื่อซิงค์ประวัติและชื่อบัญชีของคุณ
                </p>

                {configured ? (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      signInWithGoogle();
                    }}
                    className="w-full h-11 px-4 rounded-xl bg-white hover:bg-[#eef5ff] text-[#090b12] text-[13.5px] font-bold inline-flex items-center justify-center gap-2.5 shadow-[0_10px_28px_-8px_rgba(255,255,255,0.5)] transition cursor-pointer"
                  >
                    <GoogleMark className="w-4 h-4 shrink-0" />
                    <span>ดำเนินการต่อด้วย Google</span>
                  </button>
                ) : (
                  <div className="space-y-2.5">
                    {guest && (
                      <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.05] border border-white/[0.1] px-3 py-2.5">
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg"
                          style={{
                            borderColor: `${guest.color}66`,
                            backgroundColor: `${guest.color}22`,
                          }}
                        >
                          {guest.emoji}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">{guest.name}</div>
                          <div className="text-[10.5px] text-white/55">
                            ชื่อประจำเครื่องนี้ (ใช้โพสต์ แชท แจ้งบั๊กได้ทันที)
                          </div>
                        </div>
                      </div>
                    )}
                    <p className="text-[11px] text-[#9fb2d8] bg-sky-500/10 border border-sky-400/20 rounded-xl px-3 py-2 leading-relaxed">
                      โหลดม็อด โพสต์บอร์ด และคุยกับผู้พัฒนาได้ฟรีโดยไม่ต้องล็อกอิน (ระบบเชื่อมบัญชี Google กำลังเปิดใช้งานเร็วๆ นี้)
                    </p>
                  </div>
                )}
                <div className="pt-2 border-t border-white/[0.08]">
                  <Link
                    href="/account"
                    onClick={() => setOpen(false)}
                    className="w-full h-10 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-semibold text-[#cbd5e1] hover:text-white inline-flex items-center justify-center gap-2 transition"
                  >
                    <User className="w-3.5 h-3.5 text-[#69beff]" />
                    <span>ไปหน้าศูนย์บัญชีผู้ใช้</span>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default UserAuthMenu;
