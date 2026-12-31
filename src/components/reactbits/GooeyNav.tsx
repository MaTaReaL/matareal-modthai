"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface GooeyNavItem {
  id: string;
  label: string;
  badge?: number | string;
}

interface GooeyNavProps {
  items: GooeyNavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel?: string;
  colors?: string[];
  className?: string;
}

interface GooParticle {
  id: number;
  x: number;
  dx: number;
  dy: number;
  size: number;
  color: string;
}

/**
 * React Bits <GooeyNav /> adapted for filter pills & nav bars:
 * Liquid SVG gooey-filter pill indicator + floating droplet burst on selection change.
 */
export function GooeyNav({
  items,
  activeId,
  onSelect,
  ariaLabel,
  colors = ["#ffffff", "#69beff", "#a78bfa", "#34d399"],
  className = "",
}: GooeyNavProps) {
  const uid = useId().replace(/:/g, "");
  const filterId = `gooey-${uid}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });
  const [particles, setParticles] = useState<GooParticle[]>([]);
  const particleSeq = useRef(0);

  const activeIdx = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );

  const updatePill = () => {
    const container = containerRef.current;
    const btn = btnRefs.current[activeIdx];
    if (!container || !btn) return;
    const cRect = container.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    setPill({
      left: bRect.left - cRect.left,
      width: bRect.width,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    updatePill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx, items.length]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(updatePill);
    ro.observe(container);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx]);

  const triggerGooBurst = (idx: number) => {
    const container = containerRef.current;
    const btn = btnRefs.current[idx];
    if (!container || !btn) return;
    const cRect = container.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    const centerX = bRect.left - cRect.left + bRect.width / 2;

    const batch: GooParticle[] = Array.from({ length: 8 }, (_, i) => {
      const angle = (i / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const dist = 16 + Math.random() * 20;
      particleSeq.current += 1;
      return {
        id: particleSeq.current,
        x: centerX,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * (dist * 0.65),
        size: 5 + Math.random() * 5,
        color: colors[i % colors.length],
      };
    });
    setParticles(batch);
    window.setTimeout(() => setParticles([]), 520);
  };

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex items-center gap-1 p-1 rounded-full bg-[#090c17]/88 border border-white/[0.11] backdrop-blur-xl overflow-x-auto no-scrollbar select-none ${className}`}
    >
      {/* Hidden SVG Gooey Metaball Filter */}
      <svg aria-hidden="true" className="absolute w-0 h-0 pointer-events-none">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Gooey Liquid Pill + Droplet Burst Layer */}
      <div
        aria-hidden="true"
        style={{ filter: `url(#${filterId})` }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-full"
      >
        {pill.ready && (
          <motion.span
            animate={{ x: pill.left, width: pill.width }}
            transition={{ type: "spring", stiffness: 360, damping: 28, mass: 0.8 }}
            className="absolute top-1 bottom-1 left-0 rounded-full bg-white shadow-[0_0_24px_rgba(105,190,255,0.65)]"
          />
        )}

        <AnimatePresence>
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: p.x, y: 16, scale: 1, opacity: 1 }}
              animate={{ x: p.x + p.dx, y: 16 + p.dy, scale: 0, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
              }}
              className="absolute top-0 left-0 rounded-full -translate-x-1/2 -translate-y-1/2"
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Crisp Interactive Labels */}
      {items.map((item, idx) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => {
              if (item.id !== activeId) triggerGooBurst(idx);
              onSelect(item.id);
            }}
            className={`relative z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer ${
              isActive ? "text-[#090b12]" : "text-[#a8adc7] hover:text-white"
            }`}
          >
            <span>{item.label}</span>
            {item.badge !== undefined && (
              <span
                className={`px-1.5 py-0.2 rounded-full font-mono text-[10px] tabular-nums ${
                  isActive
                    ? "bg-[#090b12]/12 text-[#090b12]"
                    : "bg-white/[0.07] text-[#a8adc7]"
                }`}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default GooeyNav;
