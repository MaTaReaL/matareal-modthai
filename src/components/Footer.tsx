"use client";

import Link from "next/link";
import { ExternalLink, ShieldCheck, Snowflake } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { FacebookLogo, NexusModsLogo } from "./BrandIcons";
import { useSiteTheme } from "./ThemeProvider";
import { useLiteMode } from "@/lib/useLiteMode";
import NeonLogo from "./reactbits/NeonLogo";
import MetallicPaint from "./reactbits/MetallicPaint";
import PeekRating from "./reactbits/PeekRating";
import { NexusConfirmLink } from "./NexusConfirmLink";

export function Footer() {
  const { theme } = useSiteTheme();
  const { isFullDesktop } = useLiteMode();

  return (
    <footer className="relative z-10 border-t border-white/[0.09] bg-[#05060b]/94 backdrop-blur-xl mt-12 pb-28 sm:pb-24">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 space-y-8">
        {/* Formal Distribution & Non-Commercial Policy Notice */}
        <div className="glass-panel rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4 text-xs sm:text-[13px] leading-relaxed text-[#a8adc7]">
          <div className="w-9 h-9 rounded-xl bg-[#0070d1]/15 border border-[#69beff]/25 flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-4.5 h-4.5 text-[#69beff]" />
          </div>
          <div className="space-y-1.5 flex-1">
            <p className="text-white font-semibold text-sm">
              นโยบายการเผยแพร่และสิทธิ์การใช้งานม็อดภาษาไทย
            </p>
            <p>
              ผลงานม็อดภาษาไทยทั้งหมดจัดทำและเผยแพร่เพื่อประโยชน์แก่ชุมชนผู้เล่นโดยไม่แสวงหาผลกำไร
              ไม่มีการจำหน่าย และสนับสนุนเฉพาะตัวเกมลิขสิทธิ์แท้เท่านั้น ช่องทางการเผยแพร่อย่างเป็นทางการมีเพียงเว็บไซต์นี้,
              โปรไฟล์{" "}
              <NexusConfirmLink
                href={SITE_CONFIG.nexusProfileUrl}
                title={`Nexus Mods (${SITE_CONFIG.nexusUsername})`}
                className="inline-flex items-center gap-1 align-middle text-[#F5A64B] hover:underline font-medium"
              >
                <NexusModsLogo className="w-3.5 h-3.5 inline-block" />
                Nexus Mods ({SITE_CONFIG.nexusUsername})
              </NexusConfirmLink>{" "}
              และเพจ{" "}
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 align-middle text-[#69beff] hover:underline font-medium"
              >
                <FacebookLogo className="w-3.5 h-3.5 inline-block" />
                Facebook ({SITE_CONFIG.facebookName})
              </a>{" "}
              โปรดตรวจสอบแหล่งที่มาทุกครั้งก่อนดาวน์โหลด เพื่อความปลอดภัยของอุปกรณ์และป้องกันไฟล์ดัดแปลงจากบุคคลภายนอก
            </p>
          </div>
        </div>

        {/* Site Rating Micro-Widget (Login-Gated PeekRating) */}
        <div className="flex justify-center pt-1">
          <PeekRating />
        </div>

        {/* Single Unified Brand Lockup + Formal Links (Zero duplicate logos/titles) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-2">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <div className="w-10 h-10 rounded-full bg-white/[0.04] backdrop-blur-md ring-1 ring-white/20 shadow-[0_0_24px_-6px_rgba(225,29,72,0.45)] flex items-center justify-center shrink-0">
              <MetallicPaint size={34} accent="crimson-gold" speed={0.85} />
            </div>
            {isFullDesktop ? (
              <div className="w-[152px] h-[38px] shrink-0 overflow-hidden">
                <NeonLogo
                  text="MATAREAL"
                  fontFamily="Plus Jakarta Sans, Anuphan, sans-serif"
                  fontWeight={700}
                  scale={0.76}
                  baseColor="#d8e4ff"
                  colors={["#0070d1", "#69beff", "#8b5cf6", "#ffffff"]}
                  heat={0.75}
                  radius={0.35}
                  idle="drift"
                  speed={0.65}
                  igniteOnClick
                  interactive
                  className="w-full h-full"
                />
              </div>
            ) : (
              <span className="font-display font-extrabold text-lg tracking-[0.14em] bg-clip-text text-transparent bg-gradient-to-r from-[#d8e4ff] via-[#69beff] to-[#a78bfa]">
                MATAREAL
              </span>
            )}

            <div className="flex items-center gap-2 text-xs text-[#8f95b5]">
              <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/12 text-[#a5d8ff] font-medium">
                ม็อดไทย · 2027
              </span>
              {theme.isFestive && (
                <span className="inline-flex items-center gap-1 text-amber-200/90 font-medium">
                  <Snowflake className="w-3 h-3 text-sky-200" />
                  Happy Holidays {theme.targetNewYear}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#9fa5c4]">
            <Link href="/" className="hover:text-white transition">
              หน้าแรก
            </Link>
            <Link href="/mods" className="hover:text-white transition">
              คลังม็อด
            </Link>
            <Link href="/requests" className="hover:text-white transition">
              เสนอม็อดไทย
            </Link>
            <Link href="/privacy" className="hover:text-white transition">
              ความเป็นส่วนตัว
            </Link>
            <Link href="/terms" className="hover:text-white transition">
              ข้อกำหนดใช้งาน
            </Link>
            <NexusConfirmLink
              href={SITE_CONFIG.nexusProfileUrl}
              title={`Nexus Mods (${SITE_CONFIG.nexusUsername})`}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#F5A64B] font-medium transition"
            >
              <NexusModsLogo className="w-3.5 h-3.5" />
              <span>Nexus Mods</span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </NexusConfirmLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
