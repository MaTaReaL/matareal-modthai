"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { EyeOff, ShieldCheck } from "lucide-react";
import { SlideCommit } from "@/components/reactbits/SlideCommit";
import { useUserAuth } from "@/components/UserAuthProvider";

interface AgeVerifyModalProps {
  open: boolean;
  onClose: () => void;
  onVerified?: () => void;
  /** Optional download continuation callback when triggered from a censored NSFW download click */
  downloadMode?: boolean;
  onProceedDownloadOnly?: () => void;
}

/**
 * Clean, Direct NSFW Censor Unlock Modal
 * - Clear human Thai: literally explains that sliding turns OFF the NSFW censor
 * - No confusing 18+ mixing, no verbose AI copy, no X button (click outside or Esc to close)
 */
export function AgeVerifyModal({
  open,
  onClose,
  onVerified,
  downloadMode = false,
  onProceedDownloadOnly,
}: AgeVerifyModalProps) {
  const { user, signInWithGoogle, confirmAgeVerified18 } = useUserAuth();
  const [mounted, setMounted] = useState(false);
  const [committed, setCommitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      setCommitted(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleCommit = async () => {
    setCommitted(true);
    await confirmAgeVerified18();
    window.setTimeout(() => {
      onVerified?.();
      onClose();
    }, 420);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#04050a]/82 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-[400px] rounded-[28px] border border-rose-400/22 bg-[#0a0811]/96 backdrop-blur-2xl shadow-[0_32px_90px_rgba(0,0,0,0.92),0_0_70px_-24px_rgba(244,63,94,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] overflow-hidden"
          >
            {/* Subtle Crimson Rim Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28"
              style={{
                background:
                  "radial-gradient(ellipse 75% 100% at 50% 0%, rgba(244,63,94,0.24) 0%, rgba(225,29,72,0.06) 55%, transparent 85%)",
              }}
            />

            <div className="relative z-10 p-6 sm:p-7 text-center space-y-5">
              {/* Crisp NSFW Emblem */}
              <div className="mx-auto inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-rose-500/18 border border-rose-400/45 shadow-[0_0_30px_-6px_rgba(244,63,94,0.6)]">
                <EyeOff className="w-4 h-4 text-rose-300 shrink-0" />
                <span className="font-mono text-sm font-extrabold tracking-wider text-rose-200">
                  NSFW
                </span>
              </div>

              {/* Short, Direct Human Copy */}
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-bold text-white tracking-[-0.02em]">
                  ปิดเซนเซอร์เนื้อหา NSFW
                </h2>
                <p className="text-xs sm:text-[13px] text-[#b4acc4]">
                  {downloadMode
                    ? "เกมนี้มีเนื้อหา NSFW เลื่อนแถบเพื่อปิดเซนเซอร์และดูภาพเต็ม"
                    : "เลื่อนแถบด้านล่างเพื่อปิดเซนเซอร์ภาพและเนื้อหา NSFW ทั้งหมด"}
                </p>
              </div>

              {/* Pixel-Aligned Crimson Slider */}
              <div className="pt-1">
                <SlideCommit
                  accent="rose"
                  committed={committed}
                  label="เลื่อนเพื่อปิดเซนเซอร์ NSFW"
                  committedLabel="ปิดเซนเซอร์ NSFW แล้ว"
                  onCommit={() => void handleCommit()}
                />
              </div>

              {/* Minimal Single-Line Footer */}
              <div className="pt-1 flex flex-col items-center gap-2 text-[11px] text-[#8b849e]">
                {user ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-300/85">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    บันทึกการปิดเซนเซอร์ไว้กับบัญชีของคุณ
                  </span>
                ) : (
                  <span>
                    จำไว้เฉพาะรอบนี้ ·{" "}
                    <button
                      type="button"
                      onClick={() => signInWithGoogle()}
                      className="text-rose-300 hover:text-white font-semibold hover:underline cursor-pointer"
                    >
                      ล็อกอินเพื่อจำถาวร
                    </button>
                  </span>
                )}

                {downloadMode && onProceedDownloadOnly && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onProceedDownloadOnly();
                    }}
                    className="text-[11px] text-white/55 hover:text-white underline underline-offset-4 transition cursor-pointer"
                  >
                    ข้ามไปดาวน์โหลดเลย
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default AgeVerifyModal;
