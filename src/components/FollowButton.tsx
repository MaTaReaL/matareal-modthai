"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, BellRing, Check, Sparkles } from "lucide-react";
import { useUserAuth } from "./UserAuthProvider";
import { GoogleMark } from "./UserAuthMenu";
import { playUiSound } from "@/lib/soundEffects";

interface FollowButtonProps {
  kind: "mod" | "collection";
  targetId: string;
  size?: "sm" | "md" | "lg";
  compact?: boolean;
  className?: string;
}

/**
 * Upgraded Jewel-Grade Login-Gated Follow ("ติดตาม") Button:
 * - Luminous animated gradient rim + frosted acrylic inner surface + hover sheen sweep
 * - Ringing bell spring animation + expanding pulse wave + sparkle burst when followed
 * - Guest users get a sleek Google login popover without blocking browsing or downloads
 */
export function FollowButton({
  kind,
  targetId,
  size = "md",
  compact = false,
  className = "",
}: FollowButtonProps) {
  const {
    user,
    profile,
    configured,
    signInWithGoogle,
    toggleFollowMod,
    toggleFollowCollection,
  } = useUserAuth();
  const [busy, setBusy] = useState(false);
  const [ringKey, setRingKey] = useState(0);
  const [showAuthHint, setShowAuthHint] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const isFollowed =
    kind === "mod"
      ? profile.followedMods.includes(targetId)
      : profile.followedCollections.includes(targetId);

  useEffect(() => {
    if (!showAuthHint) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setShowAuthHint(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [showAuthHint]);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      setShowAuthHint((prev) => !prev);
      return;
    }

    if (busy) return;
    setBusy(true);
    playUiSound(isFollowed ? "follow_off" : "follow_on");
    if (!isFollowed) setRingKey((k) => k + 1);
    try {
      if (kind === "mod") await toggleFollowMod(targetId);
      else await toggleFollowCollection(targetId);
    } finally {
      setBusy(false);
    }
  };

  const innerSizeClasses = compact
    ? "px-3.5 py-1.5 text-xs gap-1.5"
    : size === "lg"
      ? "px-6 py-3 text-sm sm:text-[15px] gap-2.5"
      : size === "sm"
        ? "px-4 py-2 text-xs sm:text-[13px] gap-2"
        : "px-5 py-2.5 text-sm gap-2";

  const iconSize = compact ? "w-3.5 h-3.5" : size === "lg" ? "w-4.5 h-4.5" : "w-4 h-4";

  return (
    <div ref={wrapRef} className={`relative inline-flex ${className}`}>
      <motion.button
        type="button"
        onClick={handleClick}
        disabled={busy}
        aria-pressed={isFollowed}
        whileHover={busy ? undefined : { scale: 1.045, y: -1 }}
        whileTap={busy ? undefined : { scale: 0.95 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        title={
          isFollowed
            ? "กำลังติดตาม — กดเพื่อเลิกติดตาม"
            : "กดติดตามเพื่อรับแจ้งเตือนอัปเดตทันที"
        }
        className={`group relative inline-flex rounded-full p-[1.5px] cursor-pointer disabled:opacity-60 select-none focus-visible:outline-none ${
          isFollowed
            ? "shadow-[0_0_28px_-6px_rgba(16,185,129,0.85),0_10px_28px_-10px_rgba(34,211,238,0.6)]"
            : "shadow-[0_0_26px_-8px_rgba(105,190,255,0.75),0_12px_28px_-12px_rgba(129,140,248,0.55)] hover:shadow-[0_0_34px_-6px_rgba(105,190,255,0.95)]"
        }`}
        style={{
          background: isFollowed
            ? "linear-gradient(135deg, #34d399 0%, #22d3ee 50%, #69beff 100%)"
            : "linear-gradient(135deg, #69beff 0%, #818cf8 52%, #e879f9 100%)",
        }}
      >
        {/* Expanding pulse wave on follow */}
        {isFollowed && ringKey > 0 && (
          <motion.span
            key={`pulse-${ringKey}`}
            aria-hidden="true"
            initial={{ scale: 0.92, opacity: 0.85 }}
            animate={{ scale: 1.45, opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-emerald-300"
          />
        )}

        {/* Inner Frosted-Glass Pill */}
        <span
          className={`relative overflow-hidden inline-flex items-center justify-center rounded-full font-display font-bold tracking-wide transition-all ${innerSizeClasses} ${
            isFollowed
              ? "bg-gradient-to-r from-[#06261d]/94 via-[#09322c]/92 to-[#072633]/94 text-emerald-50"
              : "bg-gradient-to-r from-[#0b132b]/92 via-[#121938]/90 to-[#191335]/92 group-hover:from-[#0f1d3e]/88 group-hover:to-[#221a47]/88 text-white"
          }`}
        >
          {/* Specular Top Hairline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
          />

          {/* Hover Light Sheen Sweep */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 group-hover:left-[140%]"
          />

          <motion.span
            key={`bell-${ringKey}-${isFollowed}`}
            animate={
              isFollowed
                ? { rotate: [0, -18, 16, -12, 8, 0] }
                : { rotate: [0, -8, 6, 0] }
            }
            transition={{ duration: 0.55, ease: "easeInOut" }}
            className="relative z-10 inline-flex items-center justify-center origin-top shrink-0"
          >
            {isFollowed ? (
              <BellRing className={`${iconSize} text-emerald-300 fill-emerald-300/25`} />
            ) : (
              <Bell className={`${iconSize} text-[#8fd4ff] group-hover:text-white transition-colors`} />
            )}
          </motion.span>

          <span className="relative z-10 whitespace-nowrap">
            {isFollowed ? "กำลังติดตาม" : "ติดตาม"}
          </span>

          {isFollowed ? (
            <span className="relative z-10 inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-400/25 border border-emerald-300/50 shrink-0">
              <Check className="w-2.5 h-2.5 text-emerald-200 stroke-[3]" />
            </span>
          ) : (
            <Sparkles className="relative z-10 w-3.5 h-3.5 text-[#c4b5fd] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition shrink-0" />
          )}
        </span>
      </motion.button>

      <AnimatePresence>
        {showAuthHint && !user && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="absolute right-0 bottom-full mb-2.5 w-[248px] rounded-2xl bg-[#080c1a]/96 backdrop-blur-2xl border border-white/[0.16] shadow-[0_20px_50px_-14px_rgba(0,0,0,0.95)] p-3.5 z-50 space-y-2.5 text-left"
          >
            <p className="text-xs font-semibold text-white leading-snug">
              ล็อกอินด้วย Google เพื่อกดติดตาม
            </p>
            <p className="text-[11px] text-[#94a3b8] leading-relaxed">
              ระบบจะบันทึกไว้ในหน้าโปรไฟล์และแจ้งเตือนผ่านเบราว์เซอร์เมื่อมีอัปเดตใหม่
            </p>
            {configured ? (
              <button
                type="button"
                onClick={() => signInWithGoogle()}
                className="w-full py-2 px-3 rounded-xl bg-white hover:bg-[#eef5ff] text-[#090b12] text-xs font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <GoogleMark className="w-3.5 h-3.5" />
                <span>เข้าสู่ระบบด้วย Google</span>
              </button>
            ) : (
              <p className="text-[11px] text-[#9fb2d8] bg-sky-500/10 border border-sky-400/25 rounded-lg px-2.5 py-2 leading-relaxed">
                ระบบล็อกอิน Google กำลังเปิดให้เชื่อมต่อเร็วๆ นี้ (โหลดม็อดได้ฟรีปกติทุกเกมครับ)
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FollowButton;
