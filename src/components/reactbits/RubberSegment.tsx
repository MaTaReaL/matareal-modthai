"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

export interface RubberSegmentOption<T extends string | number> {
  value: T;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
}

interface RubberSegmentProps<T extends string | number> {
  options: RubberSegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  size?: "sm" | "md";
  accentClassName?: string;
  className?: string;
}

/**
 * React Bits <RubberSegment /> micro-interaction:
 * Elastic segmented pill thumb that stretches like rubber across the gap
 * and squashes smoothly into place on selection change.
 */
export function RubberSegment<T extends string | number>({
  options,
  value,
  onChange,
  ariaLabel,
  size = "sm",
  accentClassName = "bg-gradient-to-b from-[#1a8cf0] to-[#0066c4] shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_6px_18px_-6px_rgba(0,112,209,0.75)]",
  className = "",
}: RubberSegmentProps<T>) {
  const id = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [thumb, setThumb] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });
  const [stretching, setStretching] = useState(false);

  const activeIdx = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  );

  const measure = () => {
    const container = containerRef.current;
    const btn = btnRefs.current[activeIdx];
    if (!container || !btn) return;
    const cRect = container.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    setThumb({
      left: bRect.left - cRect.left,
      width: bRect.width,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    measure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx, options.length]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx]);

  const handleSelect = (next: T) => {
    if (next === value) return;
    setStretching(true);
    onChange(next);
    window.setTimeout(() => setStretching(false), 210);
  };

  const padClass = size === "md" ? "px-3.5 py-2 text-xs" : "px-3 py-1.5 text-[11.5px]";

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex items-center p-1 rounded-full bg-[#090c17]/90 border border-white/[0.11] backdrop-blur-xl select-none overflow-x-auto no-scrollbar ${className}`}
    >
      {thumb.ready && (
        <motion.span
          aria-hidden="true"
          layoutId={`rubber-thumb-${id}`}
          animate={{
            x: thumb.left - 4,
            width: thumb.width,
            scaleX: stretching ? 1.14 : 1,
            scaleY: stretching ? 0.86 : 1,
          }}
          transition={{
            x: { type: "spring", stiffness: 460, damping: 28, mass: 0.7 },
            width: { type: "spring", stiffness: 420, damping: 28 },
            scaleX: { duration: 0.18, ease: "easeOut" },
            scaleY: { duration: 0.18, ease: "easeOut" },
          }}
          className={`pointer-events-none absolute top-1 bottom-1 left-1 rounded-full z-0 ${accentClassName}`}
        />
      )}

      {options.map((opt, idx) => {
        const isActive = opt.value === value;
        return (
          <button
            key={String(opt.value)}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => handleSelect(opt.value)}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer ${padClass} ${
              isActive ? "text-white" : "text-[#a4aac4] hover:text-white"
            }`}
          >
            {opt.icon && <span className="shrink-0">{opt.icon}</span>}
            <span>{opt.label}</span>
            {opt.badge !== undefined && (
              <span
                className={`px-1.5 py-0.2 rounded-full font-mono text-[10px] tabular-nums ${
                  isActive ? "bg-white/22 text-white" : "bg-white/[0.07] text-[#a4aac4]"
                }`}
              >
                {opt.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default RubberSegment;
