"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { playUiSound } from "@/lib/soundEffects";

interface HoldButtonProps {
  onConfirm: () => void;
  durationMs?: number;
  children: ReactNode;
  holdLabel?: string;
  fillColor?: string;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * React Bits <HoldButton /> — Press-and-hold confirmation button.
 * Prevents accidental logouts and confirms external redirects with a tactile progress fill.
 */
export function HoldButton({
  onConfirm,
  durationMs = 1100,
  children,
  holdLabel = "กดค้างเพื่อยืนยัน...",
  fillColor = "rgba(244, 63, 94, 0.42)",
  className = "",
  disabled = false,
  ariaLabel,
}: HoldButtonProps) {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [doneFlash, setDoneFlash] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);
  const firedRef = useRef(false);

  const stopHold = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    if (!firedRef.current) setProgress(0);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startHold = () => {
    if (disabled) return;
    firedRef.current = false;
    setDoneFlash(false);
    setHolding(true);
    startRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(1, elapsed / durationMs);
      setProgress(pct);
      if (pct >= 1) {
        firedRef.current = true;
        setHolding(false);
        setDoneFlash(true);
        playUiSound("hold_confirm");
        onConfirm();
        window.setTimeout(() => {
          setProgress(0);
          setDoneFlash(false);
          firedRef.current = false;
        }, 450);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <motion.button
      type="button"
      disabled={disabled}
      aria-label={ariaLabel}
      onPointerDown={(e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        startHold();
      }}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === "Enter" || e.key === " ") stopHold();
      }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      className={`relative inline-flex items-center justify-center overflow-hidden select-none touch-none cursor-pointer disabled:opacity-50 leading-none ${className}`}
    >
      {/* Progress fill beam */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 transition-[opacity]"
        style={{
          width: `${Math.round(progress * 100)}%`,
          background: fillColor,
          opacity: holding || doneFlash ? 1 : 0,
        }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2 w-full leading-none">
        {holding && holdLabel ? holdLabel : children}
      </span>
    </motion.button>
  );
}

export default HoldButton;
