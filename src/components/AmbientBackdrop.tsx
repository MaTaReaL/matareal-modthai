"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSiteTheme } from "./ThemeProvider";
import DarkVeil from "./reactbits/DarkVeil";
import Aurora from "./reactbits/Aurora";
import MoltenMetal from "./reactbits/MoltenMetal";
import AeroShards from "./reactbits/AeroShards";
import AeroShardsCanvas from "./reactbits/AeroShardsCanvas";
import { ChromaHaloCanvas } from "./reactbits/ChromaHaloCanvas";

/**
 * Global Obsidian Backdrop:
 * - Mobile / Touchscreens: ZERO heavy WebGL shaders -> crisp pure CSS sapphire/violet gradients for 60-120fps scrolling!
 * - Desktop `/board` (เว็บบอร์ด): official React Bits <MoltenMetal /> cobalt/violet liquid filaments
 * - Desktop `/requests` (เสนอม็อด): official React Bits <AeroShards /> WebGPU glass shards (with 60fps Canvas2D AeroShards fallback)
 * - Desktop `/mods` (คลังม็อด): official React Bits <Aurora /> balanced sapphire-indigo-violet curtain
 * - Desktop other pages: official React Bits <DarkVeil /> silk + <ChromaHaloCanvas /> smoke
 */
export function AmbientBackdrop() {
  const pathname = usePathname();
  const { theme } = useSiteTheme();
  const [isDesktop, setIsDesktop] = useState(false);
  const [aeroFallback, setAeroFallback] = useState(false);
  const isFestive = theme.isFestive;
  const isModVault = pathname === "/mods";
  const isWebboard = pathname === "/board" || pathname?.startsWith("/board/");
  const isRequests = pathname === "/requests" || pathname?.startsWith("/requests/");

  useEffect(() => {
    const check = () => {
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      setIsDesktop(fine && window.innerWidth >= 768);
    };
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const card = (e.target as HTMLElement | null)?.closest?.(".spot-card") as HTMLElement | null;
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isDesktop]);

  // Ultra-fast zero-WebGL pure CSS ambient backdrop for mobile / touch devices (0 GPU lag!)
  if (!isDesktop) {
    const mobileBg = isWebboard
      ? "radial-gradient(ellipse 90% 55% at 50% 0%, rgba(56, 36, 210, 0.28) 0%, rgba(16, 18, 48, 0.14) 50%, transparent 80%), radial-gradient(ellipse 75% 45% at 80% 80%, rgba(37, 99, 235, 0.16) 0%, transparent 72%)"
      : isRequests
        ? "radial-gradient(ellipse 90% 55% at 50% 0%, rgba(56, 189, 248, 0.22) 0%, rgba(79, 124, 255, 0.12) 48%, transparent 78%), radial-gradient(ellipse 70% 45% at 20% 75%, rgba(99, 102, 241, 0.14) 0%, transparent 72%)"
        : isModVault
          ? "radial-gradient(ellipse 95% 50% at 30% 0%, rgba(56, 189, 248, 0.22) 0%, rgba(99, 102, 241, 0.14) 45%, transparent 76%), radial-gradient(ellipse 80% 45% at 85% 15%, rgba(168, 85, 247, 0.18) 0%, transparent 70%)"
          : "radial-gradient(ellipse 90% 50% at 65% 10%, rgba(58, 86, 212, 0.22) 0%, rgba(79, 70, 229, 0.10) 45%, transparent 76%), radial-gradient(ellipse 75% 45% at 20% 70%, rgba(37, 99, 235, 0.12) 0%, transparent 72%)";

    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05060b]"
      >
        <div className="absolute inset-0" style={{ background: mobileBg }} />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05060b]"
    >
      {isWebboard ? (
        <>
          <MoltenMetal
            colors={["#0008ff", "#4700ff"]}
            coreColor="#FFFFFF"
            speed={0.35}
            scale={4}
            detail={3}
            glow={1.6}
            thickness={1}
            haze={0.75}
            mouseInteraction
            flareOnClick
            opacity={0.72}
            dpr={1.5}
            className="absolute inset-0 w-full h-full"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 70% at 50% 30%, rgba(5,6,14,0.38) 0%, rgba(5,6,12,0.72) 100%)",
            }}
          />
        </>
      ) : isRequests ? (
        <>
          {!aeroFallback ? (
            <AeroShards
              shardColor="#4f7cff"
              accentColor="#38bdf8"
              placement="full"
              material="glass"
              markers="plus"
              count={1300}
              depthOfField={0.75}
              glow={0.36}
              vignette={0.3}
              mouseInteraction
              pulseOnClick
              holdToGather
              dpr={1.5}
              onError={() => setAeroFallback(true)}
              className="absolute inset-0 w-full h-full"
            />
          ) : (
            <AeroShardsCanvas
              shardColor="#4f7cff"
              accentColor="#38bdf8"
              className="absolute inset-0 w-full h-full"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 85% 75% at 50% 25%, rgba(5,6,14,0.18) 0%, rgba(5,6,11,0.62) 100%)",
            }}
          />
        </>
      ) : isModVault ? (
        <>
          <Aurora
            colorStops={["#38bdf8", "#2563eb", "#6366f1", "#a855f7"]}
            amplitude={1.3}
            blend={0.22}
            height={0.54}
            scale={1.35}
            speed={0.75}
            glow={0.22}
            brightness={0.68}
            layers={3}
            opacity={0.72}
            dpr={1.75}
            className="absolute inset-0 w-full h-full"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,6,11,0.18) 0%, rgba(5,6,11,0.28) 54%, rgba(5,6,11,0.88) 100%)",
            }}
          />
        </>
      ) : (
        <>
          <DarkVeil
            color={isFestive ? "#c89d4c" : "#3a56d4"}
            speed={0.42}
            scale={1.32}
            rotation={12}
            flow={0.85}
            warp={0.85}
            brightness={0.62}
            sheen={0.55}
            glow={0.65}
            grain={0.03}
            mouseInteraction
            mouseStrength={0.35}
            opacity={0.78}
            dpr={1.5}
            className="absolute inset-0 w-full h-full"
          />
          <div
            className="absolute inset-0"
            style={{
              background: isFestive
                ? "radial-gradient(ellipse 52% 50% at 78% 36%, rgba(200,157,76,0.11) 0%, transparent 72%), radial-gradient(ellipse 52% 50% at 24% 62%, rgba(92,130,220,0.08) 0%, transparent 72%)"
                : "radial-gradient(ellipse 52% 52% at 78% 38%, rgba(79,70,229,0.13) 0%, rgba(58,86,212,0.05) 45%, transparent 74%), radial-gradient(ellipse 46% 48% at 22% 58%, rgba(58,86,212,0.07) 0%, transparent 72%)",
            }}
          />
        </>
      )}
      <ChromaHaloCanvas />
    </div>
  );
}
