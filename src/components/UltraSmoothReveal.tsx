"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

const ULTRA_SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

interface UltraSmoothRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}

/**
 * Ultra-smooth Apple/Linear-grade quintic scroll entrance reveal.
 * Uses GPU-only transform + opacity so sections & cards glide up effortlessly one by one.
 */
export function UltraSmoothReveal({
  children,
  delay = 0,
  y = 32,
  duration = 0.72,
  className = "",
}: UltraSmoothRevealProps) {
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
 * Individual staggered child reveal for cards & tiles gliding in one by one.
 */
export function UltraSmoothItem({
  children,
  index = 0,
  stepDelay = 0.065,
  y = 24,
  className = "",
}: UltraSmoothItemProps) {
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
