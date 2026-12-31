"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "framer-motion";

export interface DepthCarouselItem {
  key: string;
  render: (state: { isActive: boolean; offset: number }) => ReactNode;
}

interface DepthCarouselProps {
  items: DepthCarouselItem[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  className?: string;
  perspective?: number;
  spacingX?: number;
  depthStep?: number;
  rotateStep?: number;
  maxVisibleSide?: number;
  wheelEnabled?: boolean;
  onHoverChange?: (hovered: boolean) => void;
}

/**
 * React Bits <DepthCarousel /> — 3D Z-depth perspective carousel.
 * Cards fan smoothly into 3D perspective depth behind the active foreground card,
 * supporting mouse-wheel cycling on hover, drag swipe, and direct side-card click.
 */
export function DepthCarousel({
  items,
  activeIndex,
  onIndexChange,
  className = "",
  perspective = 1400,
  spacingX = 84,
  depthStep = 135,
  rotateStep = 16,
  maxVisibleSide = 2,
  wheelEnabled = true,
  onHoverChange,
}: DepthCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const dragStartRef = useRef<number | null>(null);
  const count = items.length;
  const safeIdx = count > 0 ? ((activeIndex % count) + count) % count : 0;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !wheelEnabled || count <= 1) return;

    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 2) return;

      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      if (now - wheelLockRef.current < 240) return;

      wheelAccumRef.current += delta;
      if (Math.abs(wheelAccumRef.current) < 24) return;

      const dir = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      wheelLockRef.current = now;
      onIndexChange((safeIdx + dir + count) % count);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [count, onIndexChange, safeIdx, wheelEnabled]);

  if (count === 0) return null;

  const getCircularOffset = (idx: number) => {
    let diff = idx - safeIdx;
    const half = count / 2;
    if (diff > half) diff -= count;
    if (diff < -half) diff += count;
    return diff;
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => {
        wheelAccumRef.current = 0;
        onHoverChange?.(false);
      }}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        dragStartRef.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (dragStartRef.current === null) return;
        const dx = e.clientX - dragStartRef.current;
        dragStartRef.current = null;
        if (Math.abs(dx) > 42 && count > 1) {
          const dir = dx < 0 ? 1 : -1;
          onIndexChange((safeIdx + dir + count) % count);
        }
      }}
      style={{ perspective: `${perspective}px` }}
      className={`relative select-none [transform-style:preserve-3d] ${className}`}
    >
      {items.map((item, idx) => {
        const offset = getCircularOffset(idx);
        const abs = Math.abs(offset);
        const isActive = offset === 0;
        const hidden = abs > maxVisibleSide;

        const translateX = offset * spacingX;
        const translateY = abs * 10;
        const translateZ = -abs * depthStep;
        const rotateY = -offset * rotateStep;
        const scale = isActive ? 1 : Math.max(0.72, 1 - abs * 0.11);
        const opacity = hidden ? 0 : isActive ? 1 : Math.max(0.28, 1 - abs * 0.32);
        const blurPx = isActive ? 0 : Math.min(4.2, abs * 1.85);
        const zIndex = 30 - abs * 5;

        return (
          <motion.div
            key={item.key}
            initial={false}
            animate={{
              x: translateX,
              y: translateY,
              z: translateZ,
              rotateY,
              scale,
              opacity,
              filter: blurPx > 0 ? `blur(${blurPx}px) saturate(0.84)` : "blur(0px) saturate(1)",
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 26,
              mass: 0.9,
            }}
            onClick={() => {
              if (!isActive && !hidden) onIndexChange(idx);
            }}
            style={{
              zIndex,
              transformStyle: "preserve-3d",
              pointerEvents: hidden ? "none" : "auto",
            }}
            className={`absolute inset-0 ${isActive ? "" : "cursor-pointer"}`}
          >
            {item.render({ isActive, offset })}
          </motion.div>
        );
      })}
    </div>
  );
}

export default DepthCarousel;
