"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltShowcaseCardProps {
  children: ReactNode;
  className?: string;
  radiusClass?: string;
  maxTilt?: number;
  glareOpacity?: number;
}

/**
 * Interactive 3D perspective card with spring physics and live optical specular glass glare.
 * Glare is strictly clipped inside `radiusClass` so corners never show rectangular edges.
 */
export function TiltShowcaseCard({
  children,
  className = "",
  radiusClass = "rounded-2xl",
  maxTilt = 6,
  glareOpacity = 0.2,
}: TiltShowcaseCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const [hovered, setHovered] = useState(false);

  const springX = useSpring(rawX, { stiffness: 260, damping: 24, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 24, mass: 0.45 });

  const rotateX = useTransform(springY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [0, 1], [-maxTilt * 1.15, maxTilt * 1.15]);
  const glareBg = useTransform(
    [springX, springY],
    ([x, y]: number[]) =>
      `radial-gradient(360px circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,${glareOpacity}), rgba(83,177,255,${(glareOpacity * 0.45).toFixed(3)}) 38%, transparent 70%)`
  );

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    rawX.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
    rawY.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
  };

  const handleLeave = () => {
    setHovered(false);
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        ref={ref}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovered(true);
        }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative w-full h-full will-change-transform ${radiusClass} overflow-hidden`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className={`pointer-events-none absolute inset-0 ${radiusClass} z-20 mix-blend-screen`}
        />
      </motion.div>
    </div>
  );
}

interface MagneticPillProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic cursor pull wrapper for flagship PlayStation Blue pill CTAs.
 */
export function MagneticPill({ children, className = "", strength = 6 }: MagneticPillProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 320, damping: 20, mass: 0.3 });
  const y = useSpring(my, { stiffness: 320, damping: 20, mass: 0.3 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    mx.set(nx * strength);
    my.set(ny * strength);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ScrollRevealBandProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Smooth Apple-style editorial section reveal on scroll (GPU transform + opacity, once).
 */
export function ScrollRevealBand({ children, className = "", delay = 0 }: ScrollRevealBandProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
