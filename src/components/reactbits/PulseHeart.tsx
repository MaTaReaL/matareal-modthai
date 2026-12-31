"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PulseHeartProps {
  liked: boolean;
  count: number;
  onToggle?: () => void;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  label?: string;
  className?: string;
}

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * Official React Bits-style <PulseHeart /> micro-interaction.
 * Organic heartbeat pulse, radial ring wave, and particle bursts when toggled.
 */
export function PulseHeart({
  liked,
  count,
  onToggle,
  disabled = false,
  size = "md",
  showCount = true,
  label,
  className = "",
}: PulseHeartProps) {
  const [burstKey, setBurstKey] = useState(0);

  const dims =
    size === "sm"
      ? { btn: "h-8 px-2.5 gap-1.5 text-xs", icon: "w-3.5 h-3.5", ring: "w-7 h-7", dist: 14 }
      : size === "lg"
      ? { btn: "h-11 px-4 gap-2.5 text-sm", icon: "w-5 h-5", ring: "w-10 h-10", dist: 22 }
      : { btn: "h-9 px-3.5 gap-2 text-xs", icon: "w-4 h-4", ring: "w-8 h-8", dist: 18 };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (disabled) return;
    if (!liked) setBurstKey((k) => k + 1);
    onToggle?.();
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      whileTap={{ scale: 0.9 }}
      aria-pressed={liked}
      aria-label={liked ? "ยกเลิกถูกใจม็อดนี้" : "กดถูกใจม็อดนี้"}
      className={`relative inline-flex items-center justify-center rounded-full border font-semibold transition-colors cursor-pointer select-none ${
        liked
          ? "bg-rose-500/18 border-rose-400/55 text-rose-200 shadow-[0_0_24px_-6px_rgba(244,63,94,0.65)]"
          : "bg-white/[0.05] hover:bg-white/[0.11] border-white/[0.14] hover:border-rose-300/40 text-[#d4d8ec] hover:text-white"
      } ${dims.btn} ${className}`}
    >
      <span className="relative inline-flex items-center justify-center">
        {/* Expanding shockwave ring + particles on like */}
        <AnimatePresence>
          {burstKey > 0 && liked && (
            <motion.span
              key={`ring-${burstKey}`}
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 1.9, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.52, ease: "easeOut" }}
              className={`pointer-events-none absolute rounded-full border-2 border-rose-400 ${dims.ring}`}
            />
          )}
        </AnimatePresence>

        {burstKey > 0 && liked && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {BURST_ANGLES.map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <motion.span
                  key={`${burstKey}-${deg}`}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{
                    x: Math.cos(rad) * dims.dist,
                    y: Math.sin(rad) * dims.dist,
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute w-1.5 h-1.5 rounded-full bg-rose-400"
                />
              );
            })}
          </span>
        )}

        {/* Heart SVG with organic heartbeat pulse */}
        <motion.svg
          viewBox="0 0 24 24"
          className={`${dims.icon} relative z-10`}
          animate={
            liked
              ? { scale: [1, 1.32, 0.92, 1.14, 1] }
              : { scale: 1 }
          }
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill={liked ? "#fb7185" : "none"}
            stroke={liked ? "#fb7185" : "currentColor"}
            strokeWidth={liked ? "1.6" : "1.9"}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </span>

      {label && <span>{label}</span>}

      {showCount && (
        <motion.span
          key={count}
          initial={{ y: -4, opacity: 0.6 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="font-mono tabular-nums"
        >
          {count.toLocaleString("en-US")}
        </motion.span>
      )}
    </motion.button>
  );
}

export default PulseHeart;
