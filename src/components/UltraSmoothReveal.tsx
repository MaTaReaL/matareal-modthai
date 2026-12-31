"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useLiteMode } from "@/lib/useLiteMode";

const ULTRA_SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

interface UltraSmoothRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}

/**
 * Ultra-smooth Apple/Linear-grade quintic scroll entrance reveal on capable desktop;
 * instant zero-overhead render on mobile/iPad/low-end devices so fast-scrolling NEVER stutters or leaves elements hidden!
 */
export function UltraSmoothReveal({
  children,
  delay = 0,
  y = 32,
  duration = 0.72,
  className = "",
}: UltraSmoothRevealProps) {
  const { isFullDesktop } = useLiteMode();

  if (!isFullDesktop) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.988 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -48px 0px" }}
      transition={{
        duration,
        delay,
        ease: ULTRA_SMOOTH_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface UltraSmoothItemProps {
  children: ReactNode;
  index?: number;
  stepDelay?: number;
  y?: number;
  className?: string;
}

/**
 * Individual staggered child reveal for cards & tiles gliding in one by one on desktop;
 * instant zero-jank render on mobile/iPad/low-end devices.
 */
export function UltraSmoothItem({
  children,
  index = 0,
  stepDelay = 0.065,
  y = 24,
  className = "",
}: UltraSmoothItemProps) {
  const { isFullDesktop } = useLiteMode();

  if (!isFullDesktop) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -32px 0px" }}
      transition={{
        duration: 0.62,
        delay: Math.min(index * stepDelay, 0.36),
        ease: ULTRA_SMOOTH_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
