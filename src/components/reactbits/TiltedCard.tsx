"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface TiltedCardProps {
  children: ReactNode;
  className?: string;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  glare?: boolean;
}

/**
 * React Bits <TiltedCard /> — smooth spring-physics 3D tilt container with subtle glare sweep.
 */
export function TiltedCard({
  children,
  className = "",
  rotateAmplitude = 11,
  scaleOnHover = 1.03,
  glare = true,
}: TiltedCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { damping: 24, stiffness: 220, mass: 0.7 });
  const rotateY = useSpring(useMotionValue(0), { damping: 24, stiffness: 220, mass: 0.7 });
  const scale = useSpring(1, { damping: 24, stiffness: 260 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ox = e.clientX - rect.left - rect.width / 2;
    const oy = e.clientY - rect.top - rect.height / 2;
    const rx = (oy / (rect.height / 2)) * -rotateAmplitude;
    const ry = (ox / (rect.width / 2)) * rotateAmplitude;
    rotateX.set(rx);
    rotateY.set(ry);
    if (glare) {
      setGlarePos({
        x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100,
        y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100,
        opacity: 1,
      });
    }
  };

  const handleMouseEnter = () => {
    scale.set(scaleOnHover);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    if (glare) setGlarePos((p) => ({ ...p, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative [perspective:1100px] ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full will-change-transform"
      >
        {children}
        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-30"
            style={{
              opacity: glarePos.opacity * 0.35,
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.42) 0%, rgba(105,190,255,0.12) 32%, transparent 64%)`,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}

export default TiltedCard;
