"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Fingerprint, ShieldCheck, Sparkles, User, X } from "lucide-react";
import type { PublicUserCardData } from "@/data/types";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ReflectiveCard } from "@/components/reactbits/ReflectiveCard";
import MetallicPaint from "@/components/reactbits/MetallicPaint";

const ACCENT_PALETTE: Record<
  PublicUserCardData["cardAccent"],
  { primary: string; secondary: string; spotlight: string }
> = {
  sapphire: { primary: "#69beff", secondary: "#818cf8", spotlight: "rgba(105,190,255,0.24)" },
  violet: { primary: "#c084fc", secondary: "#6366f1", spotlight: "rgba(192,132,252,0.24)" },
  crimson: { primary: "#fb7185", secondary: "#f59e0b", spotlight: "rgba(251,113,133,0.24)" },
  emerald: { primary: "#34d399", secondary: "#38bdf8", spotlight: "rgba(52,211,153,0.24)" },
  rose: { primary: "#f472b6", secondary: "#fde68a", spotlight: "rgba(244,114,182,0.24)" },
};

const cardCache = new Map<string, PublicUserCardData>();

interface UserProfileCardTriggerProps {
  userId?: string;
  fallbackName: string;
  fallbackAvatar?: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Interactive Member Identity Pill:
 * - Hover: pops a sleek React Bits <SpotlightCard /> mini-profile (avatar, name, bio, stats)
 * - Click: opens full interactive 3D <ReflectiveCard /> Member ID Pass modal
 */
export function UserProfileCardTrigger({
  userId,
  fallbackName,
  fallbackAvatar,
  children,
  className = "",
}: UserProfileCardTriggerProps) {
  const [hovered, setHovered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [card, setCard] = useState<PublicUserCardData | null>(() =>
    userId ? cardCache.get(userId) || null : null
  );
  const hoverTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const fetchCard = async () => {
    if (!userId || cardCache.has(userId)) {
      if (userId && cardCache.has(userId)) setCard(cardCache.get(userId) || null);
      return;
    }
    try {
      const res = await fetch(`/api/user/public/${encodeURIComponent(userId)}`);
      if (!res.ok) return;
      const data = (await res.json()) as { ok?: boolean; card?: PublicUserCardData };
      if (data.ok && data.card) {
        cardCache.set(userId, data.card);
        setCard(data.card);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const displayName = card?.name || fallbackName || "ผู้เยี่ยมชม";
  const avatar = card?.avatar || fallbackAvatar;
  const bio = card?.bio || (userId ? "สมาชิกคลังม็อดไทย MaTaReaL" : "ผู้ร่วมส่งข้อมูลจากชุมชน");
  const accentKey = card?.cardAccent || "sapphire";
  const palette = ACCENT_PALETTE[accentKey] || ACCENT_PALETTE.sapphire;
  const memberSerial = card?.memberCode || "MR-GUEST-0000";
  const isVerified = Boolean(card || userId);

  return (
    <span
      className={`relative inline-flex items-center ${className}`}
      onMouseEnter={() => {
        if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
        void fetchCard();
        hoverTimerRef.current = window.setTimeout(() => setHovered(true), 120);
      }}
      onMouseLeave={() => {
        if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = window.setTimeout(() => setHovered(false), 160);
      }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          void fetchCard();
          setHovered(false);
          setModalOpen(true);
        }}
        className="inline-flex items-center gap-1.5 rounded-full hover:text-[#7fd2ff] transition cursor-pointer text-left"
      >
        {children || (
          <>
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatar}
                alt={displayName}
                className="w-5 h-5 rounded-full object-cover border border-white/20 shrink-0"
              />
            ) : (
              <span className="w-5 h-5 rounded-full bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                <User className="w-3 h-3 text-white/70" />
              </span>
            )}
            <span className="font-semibold underline decoration-white/20 underline-offset-2 hover:decoration-[#69beff]">
              {displayName}
            </span>
          </>
        )}
      </button>

      {/* Hover Mini-Profile SpotlightCard */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => {
              e.stopPropagation();
              setHovered(false);
              setModalOpen(true);
            }}
            className="absolute left-0 bottom-full mb-2 z-50 w-[260px] cursor-pointer"
          >
            <SpotlightCard spotlightColor={palette.spotlight} className="p-3.5 rounded-2xl">
              <div className="flex items-center gap-3">
                {avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatar}
                    alt={displayName}
                    className="w-11 h-11 rounded-xl object-cover border border-white/25 shrink-0"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 text-white/75" />
                  </div>
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="text-xs font-bold text-white truncate">{displayName}</p>
                    {isVerified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    )}
                  </div>
                  <p className="text-[10px] font-mono text-white/45">{memberSerial}</p>
                </div>
              </div>
              <p className="mt-2.5 text-[11px] text-white/75 line-clamp-2 leading-relaxed">{bio}</p>
              <div className="mt-2.5 pt-2 border-t border-white/[0.08] flex items-center justify-between text-[10px] text-[#7fd2ff] font-semibold">
                <span>
                  {card
                    ? `${card.followedCount} ติดตาม · ${card.downloadCount} โหลด`
                    : "สมาชิกชุมชน MaTaReaL"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  ดูบัตรสมาชิก
                </span>
              </div>
            </SpotlightCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Public Member ReflectiveCard Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {modalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setModalOpen(false)}
                className="fixed inset-0 z-[105] bg-black/78 backdrop-blur-md flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 10 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-[400px]"
                >
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    aria-label="ปิดบัตรสมาชิก"
                    className="absolute -top-3 -right-3 z-30 w-9 h-9 rounded-full bg-[#0f1629] border border-white/25 text-white/80 hover:text-white flex items-center justify-center shadow-xl cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <ReflectiveCard
                    accentColor={palette.primary}
                    secondaryColor={palette.secondary}
                    className="w-full"
                  >
                    <div className="p-6 space-y-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <MetallicPaint size={32} accent="crimson-gold" speed={0.85} />
                          <div>
                            <p className="font-display text-xs font-extrabold tracking-widest text-white">
                              MATAREAL ID
                            </p>
                            <p className="text-[10px] font-mono text-white/55">MEMBER PASS</p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[10px] font-bold text-emerald-200">
                          <ShieldCheck className="w-3 h-3" />
                          {card?.tierLabel || (isVerified ? "VERIFIED" : "COMMUNITY")}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        {avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={avatar}
                            alt={displayName}
                            className="w-16 h-16 rounded-2xl object-cover border-2 border-white/30 shadow-lg shrink-0"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/25 flex items-center justify-center shrink-0">
                            <User className="w-8 h-8 text-white/75" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="font-display text-xl font-extrabold text-white truncate">
                            {displayName}
                          </h3>
                          <p className="mt-1 text-xs text-white/75 leading-relaxed">{bio}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="rounded-2xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                          <p className="text-[10px] font-mono text-white/45">ติดตาม</p>
                          <p className="font-display text-lg font-bold text-white">
                            {card?.followedCount ?? 0}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                          <p className="text-[10px] font-mono text-white/45">ดาวน์โหลดม็อด</p>
                          <p className="font-display text-lg font-bold text-white">
                            {card?.downloadCount ?? 0}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/12 flex items-center justify-between">
                        <div>
                          <p className="text-[9px] font-mono tracking-widest text-white/40 uppercase">
                            MEMBER SERIAL
                          </p>
                          <p className="font-mono text-xs font-bold text-white/90">{memberSerial}</p>
                        </div>
                        <Fingerprint className="w-6 h-6 text-[#69beff]/70" />
                      </div>
                    </div>
                  </ReflectiveCard>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </span>
  );
}

export default UserProfileCardTrigger;
