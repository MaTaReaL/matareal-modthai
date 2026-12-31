"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import type { ModEntry } from "@/data/types";
import { SpecterOrb } from "./reactbits/SpecterOrb";
import Antigravity from "./reactbits/Antigravity";
import StarBorder from "./reactbits/StarBorder";
import BorderGlow from "./reactbits/BorderGlow";
import GradientText from "./reactbits/GradientText";
import ShinyText from "./reactbits/ShinyText";
import HalftoneReveal from "./reactbits/HalftoneReveal";
import { TrollDodgeButton } from "./TrollDodgeButton";
import { useLiteMode } from "@/lib/useLiteMode";

interface ScrollStoryShowcaseProps {
  mods: ModEntry[];
  onJumpToLibrary: () => void;
}

const PILLARS = [
  {
    num: "1",
    title: "แปลไทยครบ 100%",
    body: "ครอบคลุมเมนู ระบบเกม โน้ต และบทสนทนาด้วยสำนวนภาษาไทยที่เป็นธรรมชาติ",
    side: "left" as const,
  },
  {
    num: "2",
    title: "ฟอนต์ไทยคมชัดทุกจอ",
    body: "จัดตำแหน่งสระและวรรณยุกต์อย่างแม่นยำ อ่านชัดเจนทุกความละเอียด",
    side: "left" as const,
  },
  {
    num: "3",
    title: "ติดตั้งและถอนการติดตั้งสะอาด",
    body: "ไม่แก้ไขไฟล์ต้นฉบับของตัวเกม วางไฟล์แล้วใช้งานได้ทันที",
    side: "right" as const,
  },
  {
    num: "4",
    title: "แจกฟรีไม่แสวงหาผลกำไร",
    body: "ดาวน์โหลดได้ฟรีทุกเกม รองรับเฉพาะตัวเกมลิขสิทธิ์แท้",
    side: "right" as const,
  },
];

/**
 * ACT IV — Centered Focal Showcase with Anti-Aliased 2x DPR <SpecterOrb /> + 4 Concise Pillars.
 */
export function ScrollStoryShowcase({ mods, onJumpToLibrary }: ScrollStoryShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  const centerY = useTransform(smooth, [0, 0.5, 1], [60, 0, -52]);
  const centerScale = useTransform(smooth, [0, 0.5, 1], [0.92, 1.03, 0.96]);
  const backLeftX = useTransform(smooth, [0, 0.5, 1], [-18, -34, -22]);
  const backLeftRot = useTransform(smooth, [0, 0.5, 1], [-4, -10, -7]);
  const backRightX = useTransform(smooth, [0, 0.5, 1], [18, 34, 22]);
  const backRightRot = useTransform(smooth, [0, 0.5, 1], [4, 10, 7]);
  const leftColY = useTransform(smooth, [0, 0.5, 1], [28, 0, -20]);
  const rightColY = useTransform(smooth, [0, 0.5, 1], [42, 0, -28]);

  const picks = mods.slice(0, 3);
  if (picks.length < 3) return null;

  return (
    <section
      aria-label="มาตรฐานม็อดภาษาไทย MaTaReaL"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 lg:py-32 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.11] to-transparent"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-12 sm:mb-16 space-y-2">
          <p className="text-xs font-semibold">
            <ShinyText text="MATAREAL QUALITY STANDARD" speed={4.4} />
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em]">
            <GradientText colors={["#ffffff", "#69beff", "#a78bfa", "#79eac1", "#ffffff"]}>
              มาตรฐานการจัดทำม็อด
            </GradientText>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-center">
          {/* Left 4 Cols: Pillars 1 & 2 */}
          <motion.div style={{ y: leftColY }} className="md:col-span-4 space-y-10 sm:space-y-12">
            {PILLARS.filter((p) => p.side === "left").map((p) => (
              <div key={p.num} className="relative pl-4 sm:pl-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-7 -left-1 font-display font-bold text-[84px] leading-none text-white/[0.045]"
                >
                  {p.num}
                </span>
                <h3 className="relative z-10 font-display text-lg sm:text-xl font-semibold text-white mb-1.5">
                  {p.title}
                </h3>
                <p className="relative z-10 text-sm leading-relaxed text-[#a8adc7] max-w-[32ch]">
                  {p.body}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Center 4 Cols: Anti-Aliased 2x DPR SpecterOrb + 3D Layered Showcase */}
          <div className="md:col-span-4 flex flex-col items-center justify-center py-4">
            <motion.div
              style={{ y: centerY, scale: centerScale }}
              className="relative w-[260px] sm:w-[310px] h-[250px] sm:h-[290px] flex items-center justify-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-16 sm:-inset-20 z-0 opacity-90"
              >
                <SpecterOrb />
              </div>

              <motion.div
                style={{ x: backLeftX, rotate: backLeftRot }}
                className="absolute w-[185px] sm:w-[220px] aspect-[16/9] rounded-[16px] overflow-hidden ring-1 ring-white/20 shadow-[0_24px_50px_rgba(0,0,0,0.85)] opacity-75"
              >
                <Image src={picks[1].media.cover} alt="" fill sizes="220px" className="object-cover" />
              </motion.div>

              <motion.div
                style={{ x: backRightX, rotate: backRightRot }}
                className="absolute w-[185px] sm:w-[220px] aspect-[16/9] rounded-[16px] overflow-hidden ring-1 ring-white/20 shadow-[0_24px_50px_rgba(0,0,0,0.85)] opacity-75"
              >
                <Image src={picks[2].media.cover} alt="" fill sizes="220px" className="object-cover" />
              </motion.div>

              <Link
                href={`/mods/${picks[0].slug}`}
                className="group relative z-20 w-[235px] sm:w-[285px] aspect-[16/9] rounded-[20px] overflow-hidden ring-2 ring-white/80 shadow-[0_32px_70px_-14px_rgba(0,0,0,0.95),0_0_40px_-10px_rgba(105,190,255,0.45)] block bg-black"
              >
                <HalftoneReveal
                  src={picks[0].media.characterArt || picks[0].media.cover}
                  alt={picks[0].thaiTitle}
                  dotColor="#69beff"
                  dotSpacing={6}
                  className="w-full h-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white truncate">
                    {picks[0].gameTitle}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/65 border border-white/20 text-[10px] text-[#69beff] shrink-0">
                    <ShieldCheck className="w-3 h-3" /> 100%
                  </span>
                </div>
              </Link>
            </motion.div>

            <BorderGlow
              as={Link}
              href="/mods"
              glowColor="#69beff"
              secondaryColor="#a78bfa"
              borderWidth={1.6}
              className="mt-4"
              innerClassName="bg-[#0b0e1c]/90 hover:bg-[#141b36] backdrop-blur-xl text-white gap-2 px-6 py-2.5 text-xs font-semibold transition-colors"
            >
              <span>ดูคลังม็อดทั้งหมด</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#69beff]" />
            </BorderGlow>
          </div>

          {/* Right 4 Cols: Pillars 3 & 4 */}
          <motion.div
            style={{ y: rightColY }}
            className="md:col-span-4 space-y-10 sm:space-y-12 md:text-right"
          >
            {PILLARS.filter((p) => p.side === "right").map((p) => (
              <div key={p.num} className="relative pr-4 sm:pr-6 md:pl-0 pl-4">
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-7 left-0 md:left-auto md:-right-1 font-display font-bold text-[84px] leading-none text-white/[0.045]"
                >
                  {p.num}
                </span>
                <h3 className="relative z-10 font-display text-lg sm:text-xl font-semibold text-white mb-1.5">
                  {p.title}
                </h3>
                <p className="relative z-10 text-sm leading-relaxed text-[#a8adc7] max-w-[32ch] md:ml-auto">
                  {p.body}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Bottom Request CTA Banner powered by official React Bits <Antigravity /> interactive particle field
 * + clean floating parallax game cards (NO bright busy grid behind covers!).
 */
export function ScrollRequestBanner({ mods }: { mods: ModEntry[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { isFullDesktop } = useLiteMode();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  const f1Y = useTransform(smooth, [0, 1], [32, -36]);
  const f2Y = useTransform(smooth, [0, 1], [48, -54]);
  const f3Y = useTransform(smooth, [0, 1], [22, -24]);

  const samples = mods.slice(3, 6);
  if (samples.length < 3) return null;

  return (
    <div ref={ref} className="relative pt-8 pb-6">
      <div className="relative rounded-[28px] overflow-hidden border border-white/[0.13] bg-[#070914]/94 sm:backdrop-blur-xl p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
        {/* Official React Bits <Antigravity /> Interactive Particle Field (Full Desktop Only — zero WebGL overhead on mobile/iPad/low-end!) */}
        {isFullDesktop ? (
          <div className="pointer-events-none absolute inset-0 opacity-75">
            <Antigravity
              count={140}
              colors={["#3b82f6", "#69beff", "#8b5cf6"]}
              colorMode="flow"
              particleSize={1.4}
              magnetRadius={12}
              ringRadius={9}
              waveSpeed={0.35}
              autoAnimate
              interactive
              fieldMode="attract"
              ambient={0.35}
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 70% at 80% 25%, rgba(56, 189, 248, 0.18) 0%, rgba(124, 58, 237, 0.12) 45%, transparent 78%)",
            }}
          />
        )}

        {/* Soft dark scrim on left so text stays razor-crisp over particles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(7,9,20,0.88) 0%, rgba(7,9,20,0.55) 55%, rgba(7,9,20,0.28) 100%)",
          }}
        />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-3">
            <div className="select-none leading-none">
              <span
                className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] tracking-[0.11em] inline-block drop-shadow-[0_0_26px_rgba(105,190,255,0.45)]"
              >
                <GradientText colors={["#ffffff", "#7fd2ff", "#a78bfa", "#79eac1", "#ffffff"]}>
                  MATAREAL
                </GradientText>
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] leading-tight text-white/95">
              อยากให้แปลเกมไหน?
            </h2>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <TrollDodgeButton chance={0.25}>
                <StarBorder
                  as={Link}
                  href="/requests"
                  color="#69beff"
                  speed="4.8s"
                  thickness={1.5}
                  innerClassName="bg-white hover:bg-[#f2f6ff] active:scale-95 text-[#090b12] gap-2 px-6 py-3 text-sm font-semibold transition"
                >
                  <span>เสนอเกม</span>
                  <ArrowRight className="w-4 h-4" />
                </StarBorder>
              </TrollDodgeButton>
              <TrollDodgeButton chance={0.25}>
                <Link
                  href="/mods"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#06b6d4] via-[#2563eb] to-[#7c3aed] border border-white/35 text-sm font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_12px_32px_-8px_rgba(56,189,248,0.6)] hover:brightness-110 active:scale-95 transition"
                >
                  <span>ดูคลังม็อดทั้งหมด</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </TrollDodgeButton>
            </div>
          </div>

          <div className="md:col-span-5 relative h-[180px] sm:h-[210px] hidden sm:block">
            <motion.div
              style={{ y: f1Y, rotate: -7 }}
              className="absolute left-2 top-4 w-[170px] aspect-[16/9] rounded-[14px] overflow-hidden ring-1 ring-white/25 shadow-2xl"
            >
              <Image src={samples[0].media.cover} alt="" fill loading="eager" sizes="180px" className="object-cover" />
            </motion.div>
            <motion.div
              style={{ y: f2Y, rotate: 6 }}
              className="absolute right-2 top-0 w-[185px] aspect-[16/9] rounded-[14px] overflow-hidden ring-1 ring-white/30 shadow-2xl z-10"
            >
              <Image src={samples[1].media.cover} alt="" fill loading="eager" sizes="190px" className="object-cover" />
            </motion.div>
            <motion.div
              style={{ y: f3Y, rotate: -2 }}
              className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[195px] aspect-[16/9] rounded-[14px] overflow-hidden ring-2 ring-white/55 shadow-2xl z-20"
            >
              <Image src={samples[2].media.cover} alt="" fill loading="eager" sizes="200px" className="object-cover" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
