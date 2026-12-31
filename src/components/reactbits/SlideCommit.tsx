"use client";

import { useRef, useState } from "react";
import { Check, ChevronsRight } from "lucide-react";
import { playUiSound } from "@/lib/soundEffects";

interface SlideCommitProps {
  onCommit: () => void;
  label?: string;
  committedLabel?: string;
  committed?: boolean;
  accent?: "rose" | "gold" | "emerald";
  className?: string;
}

/**
 * React Bits <SlideCommit /> — Pixel-aligned drag-to-confirm slider with zero edge clipping.
 */
export function SlideCommit({
  onCommit,
  label = "เลื่อนไปทางขวาเพื่อยืนยัน",
  committedLabel = "เรียบร้อยแล้ว",
  committed = false,
  accent = "rose",
  className = "",
}: SlideCommitProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [ratio, setRatio] = useState(committed ? 1 : 0);
  const [done, setDone] = useState(committed);

  const isDone = committed || done;
  const thumbSize = 44;
  const inset = 4;

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const maxDrag = Math.max(1, rect.width - thumbSize - inset * 2);
    const next = Math.max(0, Math.min(1, (clientX - rect.left - thumbSize / 2 - inset) / maxDrag));
    setRatio(next);
    return next;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDone) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || isDone) return;
    const next = updateFromClientX(e.clientX);
    if (next >= 0.92) {
      setDragging(false);
      setRatio(1);
      setDone(true);
      playUiSound("slide_unlock");
      onCommit();
    }
  };

  const handlePointerUp = () => {
    if (!dragging || isDone) return;
    setDragging(false);
    if (ratio >= 0.85) {
      setRatio(1);
      setDone(true);
      playUiSound("slide_unlock");
      onCommit();
    } else {
      playUiSound("modal_close");
      setRatio(0);
    }
  };

  const trackTone =
    accent === "rose"
      ? "bg-[#1a0b12]/90 border-rose-400/40 shadow-[inset_0_1px_2px_rgba(255,228,236,0.12),0_12px_34px_-10px_rgba(244,63,94,0.4)]"
      : accent === "gold"
        ? "bg-amber-950/60 border-amber-300/45 shadow-[inset_0_1px_2px_rgba(255,248,220,0.18),0_12px_34px_-10px_rgba(245,158,11,0.42)]"
        : "bg-emerald-950/60 border-emerald-400/45";

  const fillBg =
    accent === "rose"
      ? "linear-gradient(90deg, rgba(225,29,72,0.55) 0%, rgba(244,63,94,0.82) 65%, rgba(251,113,133,0.92) 100%)"
      : accent === "gold"
        ? "linear-gradient(90deg, rgba(245,158,11,0.45) 0%, rgba(251,191,36,0.75) 65%, rgba(254,243,199,0.9) 100%)"
        : "linear-gradient(90deg, rgba(16,185,129,0.38) 0%, rgba(52,211,153,0.75) 100%)";

  const thumbTone =
    accent === "rose"
      ? "bg-gradient-to-br from-white via-rose-200 to-rose-400 text-[#260611] shadow-[0_4px_18px_rgba(244,63,94,0.65)]"
      : accent === "gold"
        ? "bg-gradient-to-br from-[#fffbeb] via-[#fde68a] to-[#f59e0b] text-[#241402] shadow-[0_4px_18px_rgba(251,191,36,0.65)]"
        : "bg-gradient-to-br from-white via-emerald-200 to-emerald-400 text-[#052016]";

  const labelTone = isDone
    ? "text-white"
    : accent === "rose"
      ? "text-rose-100/90"
      : accent === "gold"
        ? "text-amber-100/90"
        : "text-emerald-100/90";

  const showFill = isDone || ratio > 0.01;

  return (
    <div
      ref={trackRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative h-[54px] w-full rounded-full select-none touch-none overflow-hidden border transition-colors ${trackTone} ${
        isDone ? "cursor-default" : "cursor-grab active:cursor-grabbing"
      } ${className}`}
    >
      {/* Illuminated Fill Beam — hidden at rest so zero crescent leaks behind left thumb */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 rounded-full will-change-[width] ${
          dragging ? "transition-none" : "transition-[width,opacity] duration-300 ease-out"
        }`}
        style={{
          opacity: showFill ? 1 : 0,
          width: isDone
            ? "100%"
            : `calc(${thumbSize + inset * 2}px + ${ratio} * (100% - ${thumbSize + inset * 2}px))`,
          background: fillBg,
        }}
      />

      {/* Centered Label */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center pl-14 pr-6 text-center">
        <span
          className={`font-display text-xs sm:text-[13px] font-bold tracking-wide transition-opacity ${labelTone}`}
          style={{ opacity: isDone ? 1 : Math.max(0.22, 1 - ratio * 1.25) }}
        >
          {isDone ? committedLabel : label}
        </span>
      </div>

      {/* Pixel-Centered Circular Thumb */}
      <div
        style={{
          width: thumbSize,
          height: thumbSize,
          left: isDone
            ? `calc(100% - ${thumbSize + inset}px)`
            : `calc(${inset}px + ${ratio} * (100% - ${thumbSize + inset * 2}px))`,
        }}
        className={`absolute top-1/2 -translate-y-1/2 rounded-full flex items-center justify-center will-change-[left] ${
          dragging ? "transition-none scale-[1.03]" : "transition-[left,transform] duration-300 ease-out"
        } ${thumbTone}`}
      >
        {isDone ? <Check className="w-5 h-5 stroke-[2.8]" /> : <ChevronsRight className="w-5 h-5" />}
      </div>
    </div>
  );
}

export default SlideCommit;
