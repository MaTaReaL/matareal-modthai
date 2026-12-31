"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, MessageCircle, ShieldCheck, Sparkles, X } from "lucide-react";
import { MODS } from "@/data/mods";
import { SITE_CONFIG } from "@/data/site";
import { FacebookLogo, NexusModsLogo, ThaiFlagIcon } from "./BrandIcons";
import SpotlightCard from "./reactbits/SpotlightCard";
import MetallicPaint from "./reactbits/MetallicPaint";
import NeonLogo from "./reactbits/NeonLogo";
import ShinyText from "./reactbits/ShinyText";
import BorderGlow from "./reactbits/BorderGlow";
import { NexusConfirmLink } from "./NexusConfirmLink";

interface DeveloperProfileModalProps {
  open: boolean;
  onClose: () => void;
}

export function DeveloperProfileModal({ open, onClose }: DeveloperProfileModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  const thaiFixCount = MODS.filter((m) => m.modType === "thaifix").length;
  const fullModCount = MODS.length - thaiFixCount;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="โปรไฟล์ผู้พัฒนา MaTaReaL"
            initial={{ opacity: 0, scale: 0.94, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, y: 10, filter: "blur(6px)" }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg"
          >
            <SpotlightCard
              spotlightColor="rgba(105, 190, 255, 0.24)"
              borderColor="rgba(255, 255, 255, 0.16)"
              className="p-6 sm:p-7"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดโปรไฟล์ผู้พัฒนา"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/[0.07] hover:bg-white/[0.16] border border-white/[0.12] flex items-center justify-center text-white/80 hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-5">
                {/* MetallicPaint Seal + MATAREAL NeonLogo Header */}
                <div className="flex items-center gap-4">
                  <div className="relative w-[78px] h-[78px] rounded-full bg-white/[0.04] backdrop-blur-md ring-1 ring-white/25 shadow-[0_0_34px_-6px_rgba(225,29,72,0.52)] flex items-center justify-center shrink-0">
                    <MetallicPaint size={72} accent="crimson-gold" speed={0.9} />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#69beff]/15 border border-[#69beff]/35 text-[10px] font-bold text-[#69beff]">
                        <Sparkles className="w-2.5 h-2.5" />
                        Creator &amp; Modder
                      </span>
                      <ThaiFlagIcon className="w-4 h-3 shrink-0" />
                    </div>
                    <div className="w-[195px] h-[40px] -ml-1">
                      <NeonLogo
                        text="MATAREAL"
                        fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                        fontWeight={800}
                        scale={0.82}
                        baseColor="#a855f7"
                        colors={[
                          "#ffc9f4",
                          "#ea6fe0",
                          "#d351b6",
                          "#a6f3fa",
                          "#6fd6f7",
                          "#5aaef0",
                          "#2b4bb8",
                          "#121646",
                        ]}
                        heat={0.55}
                        radius={1}
                        softness={0.14}
                        swell={0.35}
                        idle="lit"
                        speed={0.8}
                        interactive
                        className="w-full h-full"
                      />
                    </div>
                    <p className="text-xs">
                      <ShinyText text="ผู้จัดทำม็อดภาษาไทยและ ThaiFix เพื่อชุมชนเกมเมอร์ไทย" speed={4.2} />
                    </p>
                  </div>
                </div>

                {/* Short Bio */}
                <p className="text-[13px] text-[#c7cde6] leading-relaxed">
                  มุ่งเน้นแปลภาษาไทยด้วยสำนวนที่เป็นธรรมชาติ จัดฟอนต์ไทยคมชัดไม่ให้สระลอย
                  รองรับหลายเอนจิน (Unreal, Unity, Godot, Custom) และเผยแพร่แจกฟรี 100%
                  เพื่อสนับสนุนการเล่นเกมลิขสิทธิ์แท้เท่านั้น
                </p>

                {/* Key Stats Grid */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl p-3 bg-white/[0.04] border border-white/[0.09] text-center">
                    <div className="font-display text-xl font-bold text-white tabular-nums">
                      {fullModCount}
                    </div>
                    <div className="text-[10.5px] text-[#9aa0bd]">ม็อดแปลไทย</div>
                  </div>
                  <div className="rounded-2xl p-3 bg-white/[0.04] border border-white/[0.09] text-center">
                    <div className="font-display text-xl font-bold text-amber-200 tabular-nums">
                      {thaiFixCount}
                    </div>
                    <div className="text-[10.5px] text-[#9aa0bd]">ThaiFix</div>
                  </div>
                  <div className="rounded-2xl p-3 bg-white/[0.04] border border-white/[0.09] text-center">
                    <div className="font-display text-xl font-bold text-emerald-300">
                      100%
                    </div>
                    <div className="text-[10.5px] text-[#9aa0bd]">แจกฟรีตลอดชีพ</div>
                  </div>
                </div>

                {/* Official Channels */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <NexusConfirmLink
                    href={SITE_CONFIG.nexusProfileUrl}
                    title={`Nexus Mods (${SITE_CONFIG.nexusUsername})`}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#F5A64B]/12 hover:bg-[#F5A64B]/22 border border-[#F5A64B]/35 text-[#F5A64B] text-xs font-semibold transition"
                  >
                    <NexusModsLogo className="w-3.5 h-3.5 shrink-0" />
                    <span>Nexus Mods</span>
                    <ExternalLink className="w-3 h-3 opacity-75" />
                  </NexusConfirmLink>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      window.dispatchEvent(new CustomEvent("matareal-open-chat"));
                    }}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#0ea5e9]/20 to-[#6d3ef8]/20 hover:from-[#0ea5e9]/32 hover:to-[#6d3ef8]/32 border border-[#69beff]/40 text-[#bae6fd] hover:text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>แชทติดต่อผู้พัฒนา</span>
                  </button>
                  <a
                    href={SITE_CONFIG.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-sky-500/12 hover:bg-sky-500/22 border border-sky-400/35 text-sky-200 text-xs font-semibold transition"
                  >
                    <FacebookLogo className="w-3.5 h-3.5 shrink-0" />
                    <span>Facebook</span>
                    <ExternalLink className="w-3 h-3 opacity-75" />
                  </a>
                </div>

                {/* Footer Policy + Quick Catalog Link */}
                <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#9aa0bd]">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ไม่แสวงหาผลกำไร · เกมแท้เท่านั้น
                  </span>

                  <BorderGlow
                    as={Link}
                    href="/mods"
                    onClick={onClose}
                    glowColor="#69beff"
                    secondaryColor="#a78bfa"
                    borderWidth={1.5}
                    innerClassName="bg-[#0e1529] hover:bg-[#15203d] text-white gap-1.5 px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    <span>เปิดคลังม็อด</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#69beff]" />
                  </BorderGlow>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default DeveloperProfileModal;
