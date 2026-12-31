"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, ShieldAlert, X } from "lucide-react";
import { HoldButton } from "@/components/reactbits/HoldButton";

interface NexusConfirmLinkProps {
  href: string;
  title?: string;
  children: ReactNode;
  className?: string;
  /** Optional hook executed right when the hold succeeds before opening Nexus */
  onConfirmed?: () => void;
  /** Render directly as an inline HoldButton instead of click-to-open confirm modal */
  inlineHold?: boolean;
  holdLabel?: string;
}

/**
 * Mandatory Hold-to-Confirm Gate for ALL Nexus Mods external links.
 * Clicking opens a focused confirmation dialog with <HoldButton /> so users never leave accidentally.
 */
export function NexusConfirmLink({
  href,
  title = "Nexus Mods",
  children,
  className = "",
  onConfirmed,
  inlineHold = false,
  holdLabel = "กดค้างเพื่อเปิด Nexus Mods...",
}: NexusConfirmLinkProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleConfirm = () => {
    onConfirmed?.();
    setOpen(false);
    window.open(href, "_blank", "noopener,noreferrer");
  };

  if (inlineHold) {
    return (
      <HoldButton
        onConfirm={handleConfirm}
        durationMs={950}
        holdLabel={holdLabel}
        fillColor="linear-gradient(90deg, rgba(217,119,6,0.55), rgba(249,115,22,0.72))"
        className={className}
      >
        {children}
      </HoldButton>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        className={`${/\bhidden\b/.test(className) ? "" : "inline-flex items-center"} cursor-pointer ${className}`}
      >
        {children}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 10 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-md rounded-3xl border border-amber-400/25 bg-[#0b0f1e]/96 backdrop-blur-2xl shadow-[0_32px_90px_rgba(0,0,0,0.9),0_0_40px_-10px_rgba(245,158,11,0.35)] p-6 space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500/25 to-orange-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
                        <ShieldAlert className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-wider text-amber-300/80">
                          External Redirect Confirm
                        </p>
                        <h3 className="font-display text-base font-bold text-white">
                          กำลังออกจากเว็บไปที่ Nexus Mods
                        </h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="ยกเลิก"
                      className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-white/75 space-y-1">
                    <p className="font-semibold text-white">{title}</p>
                    <p className="font-mono text-[11px] text-amber-200/80 truncate">{href}</p>
                  </div>

                  <div className="flex items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="px-4 py-3 rounded-2xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] text-xs font-semibold text-white/75 hover:text-white transition cursor-pointer"
                    >
                      ยกเลิก
                    </button>
                    <HoldButton
                      onConfirm={handleConfirm}
                      durationMs={950}
                      holdLabel="กดค้างไว้จนเต็มแถบ..."
                      fillColor="linear-gradient(90deg, rgba(245,158,11,0.5), rgba(234,88,12,0.85))"
                      className="flex-1 py-3 px-4 rounded-2xl border border-amber-300/40 bg-amber-500/18 hover:bg-amber-500/24 text-amber-100 font-display text-xs sm:text-sm font-bold shadow-[0_10px_28px_-8px_rgba(245,158,11,0.45)]"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>กดค้างเพื่อเปิด Nexus Mods</span>
                    </HoldButton>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

export default NexusConfirmLink;
