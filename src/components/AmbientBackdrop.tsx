"use client";

import { useEffect, useRef } from "react";
import { useSiteTheme } from "./ThemeProvider";

export function AmbientBackdrop() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);
  const { theme } = useSiteTheme();
  const isFestive = theme.isFestive;

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    // Never run mouse-tracking RAF loop on touch phones / iPads (saves 100% mobile CPU/GPU)
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.12;
      currentY += dy * 0.12;
      el.style.transform = `translate3d(${currentX - 310}px, ${currentY - 310}px, 0)`;

      // Subtle 3D mouse-parallax depth on ambient background orbs
      const nx = currentX / Math.max(1, window.innerWidth) - 0.5;
      const ny = currentY / Math.max(1, window.innerHeight) - 0.5;
      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translate3d(${(-nx * 44).toFixed(1)}px, ${(-ny * 28).toFixed(1)}px, 0)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translate3d(${(nx * 56).toFixed(1)}px, ${(ny * 36).toFixed(1)}px, 0)`;
      }
      if (orb3Ref.current) {
        orb3Ref.current.style.transform = `translate3d(${(-nx * 36).toFixed(1)}px, ${(ny * 26).toFixed(1)}px, 0)`;
      }

      // Stop RAF automatically once settled so idle desktop uses 0% GPU
      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      el.style.opacity = "1";

      const card = (e.target as HTMLElement | null)?.closest?.(".spot-card") as HTMLElement | null;
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Responsive Subtle AAA Marvel-Style Ensemble Backdrop (<picture> fetches ONLY 1 file per device!) */}
      <div className="backdrop-breathe absolute inset-0">
        <picture>
          <source media="(min-width: 768px)" srcSet="/brand/bg-landscape.webp" />
          <img
            src="/brand/bg-portrait.webp"
            alt=""
            decoding="async"
            fetchPriority="low"
            className="w-full h-full object-cover object-top md:object-center opacity-[0.50] md:opacity-[0.60] saturate-[0.80]"
          />
        </picture>
      </div>

      {/* Smooth Obsidian-Rose Veil so text and cards always stay razor-sharp & uncluttered */}
      <div
        className="absolute inset-0"
        style={{
          background: isFestive
            ? "radial-gradient(ellipse 88% 68% at 50% 22%, rgba(9,7,14,0.34) 0%, rgba(7,6,11,0.70) 58%, rgba(6,6,10,0.92) 100%)"
            : "radial-gradient(ellipse 85% 65% at 50% 25%, rgba(7,6,9,0.40) 0%, rgba(7,6,9,0.72) 60%, rgba(7,6,9,0.92) 100%)",
        }}
      />

      {/* GPU-Light Multi-Stop Dimensional Aurora Orbs with Mouse-Parallax Depth */}
      <div
        ref={orb1Ref}
        className="absolute -top-60 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-[8%] w-[620px] md:w-[1060px] h-[460px] md:h-[680px] will-change-transform"
      >
        <div
          className="aurora-orb-1 w-full h-full rounded-full"
          style={{
            background: isFestive
              ? "radial-gradient(ellipse at center, rgba(253,230,138,0.18) 0%, rgba(255,77,141,0.12) 26%, rgba(217,30,54,0.06) 52%, transparent 74%)"
              : "radial-gradient(ellipse at center, rgba(255,77,141,0.22) 0%, rgba(217,30,54,0.11) 34%, transparent 70%)",
          }}
        />
      </div>

      <div
        ref={orb2Ref}
        className="hidden sm:block absolute top-[14%] -right-52 w-[840px] h-[840px] will-change-transform"
      >
        <div
          className="aurora-orb-2 w-full h-full rounded-full"
          style={{
            background: isFestive
              ? "radial-gradient(circle, rgba(125,211,252,0.16) 0%, rgba(56,189,248,0.09) 28%, rgba(16,185,129,0.04) 52%, transparent 72%)"
              : "radial-gradient(circle, rgba(217,30,54,0.16) 0%, rgba(255,119,169,0.08) 38%, transparent 68%)",
          }}
        />
      </div>

      <div
        ref={orb3Ref}
        className="hidden lg:block absolute -bottom-56 -left-44 w-[860px] h-[680px] will-change-transform"
      >
        <div
          className="aurora-orb-3 w-full h-full rounded-full"
          style={{
            background: isFestive
              ? "radial-gradient(ellipse at center, rgba(255,77,141,0.14) 0%, rgba(245,196,105,0.08) 34%, rgba(125,211,252,0.04) 56%, transparent 74%)"
              : "radial-gradient(ellipse at center, rgba(255,77,141,0.14) 0%, rgba(217,30,54,0.06) 40%, transparent 70%)",
          }}
        />
      </div>

      {/* Subtle Crisp Dot Grid */}
      <div className="absolute inset-0 bg-subtle-grid opacity-35 md:opacity-45" />

      {/* Interactive Cursor-Following Dimensional Halo (Matches Festive Palette!) */}
      <div
        ref={cursorRef}
        className="hidden lg:block fixed top-0 left-0 w-[620px] h-[620px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          background: isFestive
            ? "radial-gradient(circle, rgba(254,243,199,0.16) 0%, rgba(255,119,169,0.10) 24%, rgba(125,211,252,0.06) 46%, transparent 70%)"
            : "radial-gradient(circle, rgba(255,77,141,0.16) 0%, rgba(217,30,54,0.07) 34%, transparent 68%)",
        }}
      />
    </div>
  );
}
