"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface ReflectiveCardProps {
  children: ReactNode;
  className?: string;
  accentColor?: string;
  secondaryColor?: string;
  metalness?: number;
  roughness?: number;
  tiltMax?: number;
}

/**
 * React Bits <ReflectiveCard /> — Brushed-metallic & iridescent acrylic reflective ID card.
 * Uses pure GPU CSS gradients + SVG micro-displacement grain + spring 3D pointer tilt (0 WebGL, 0 crash risk).
 */
export function ReflectiveCard({
  children,
  className = "",
  accentColor = "#69beff",
  secondaryColor = "#a78bfa",
  metalness = 0.85,
  roughness = 0.25,
  tiltMax = 12,
}: ReflectiveCardProps) {
  const uid = useId().replace(/:/g, "");
  const cardRef = useRef<HTMLDivElement>(null);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 24, mass: 0.7 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 24, mass: 0.7 });
  const scale = useSpring(1, { stiffness: 260, damping: 26 });

  const [pointer, setPointer] = useState({ x: 35, y: 28, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    rotateX.set((py - 0.5) * -tiltMax * 2);
    rotateY.set((px - 0.5) * tiltMax * 2);
    setPointer({ x: px * 100, y: py * 100, active: true });
  };

  const handleEnter = () => {
    scale.set(1.02);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    setPointer((p) => ({ ...p, active: false }));
  };

  const angle = Math.round(115 + (pointer.x - 50) * 0.85);
  const grainId = `rc-grain-${uid}`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`relative [perspective:1200px] select-none ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full rounded-[28px] overflow-hidden border border-white/25 bg-[#090d1c] shadow-[0_32px_80px_-18px_rgba(0,0,0,0.95),0_0_50px_-16px_rgba(105,190,255,0.42)] will-change-transform"
      >
        {/* Base Brushed-Metallic Obsidian Substrate */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(${angle}deg, #0b1022 0%, #151c36 32%, #0a0e1d 60%, #171530 100%)`,
          }}
        />

        {/* Iridescent Reflective Foil Band tracking pointer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pointer.active ? 0.58 * metalness : 0.3 * metalness,
            background: `
              radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(255,255,255,0.52) 0%, ${accentColor}38 22%, ${secondaryColor}26 44%, transparent 68%),
              linear-gradient(${angle + 18}deg, transparent 18%, rgba(255,255,255,0.16) 40%, ${accentColor}44 48%, #f8d47744 53%, ${secondaryColor}40 58%, transparent 76%)
            `,
            mixBlendMode: "screen",
          }}
        />

        {/* Fine Brushed Metal Horizontal Striations */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 3px)",
          }}
        />

        {/* Subtle SVG Metallic Micro-Grain */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
          style={{ opacity: Math.min(0.24, roughness * 0.7) }}
        >
          <filter id={grainId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${grainId})`} />
        </svg>

        {/* Crisp Fresnel Specular Glass Edge Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[28px]"
          style={{
            boxShadow:
              "inset 0 1.5px 1px rgba(255,255,255,0.52), inset 0 -1.5px 2px rgba(105,190,255,0.28), inset 1px 0 1px rgba(255,255,255,0.18)",
          }}
        />

        {/* Card Foreground Content */}
        <div className="relative z-10 w-full h-full">{children}</div>
      </motion.div>
    </div>
  );
}

export default ReflectiveCard;
