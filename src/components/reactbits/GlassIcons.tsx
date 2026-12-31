"use client";

import type { ReactNode } from "react";

export interface GlassIconItem {
  id: string;
  icon: ReactNode;
  label: string;
  color: "blue" | "purple" | "emerald" | "amber" | "rose" | "orange";
  badge?: number;
  active?: boolean;
  onClick?: () => void;
}

const COLOR_GRADIENTS: Record<GlassIconItem["color"], string> = {
  blue: "linear-gradient(135deg, #0ea5e9, #2563eb)",
  purple: "linear-gradient(135deg, #a855f7, #6366f1)",
  emerald: "linear-gradient(135deg, #34d399, #059669)",
  amber: "linear-gradient(135deg, #fbbf24, #d97706)",
  rose: "linear-gradient(135deg, #fb7185, #e11d48)",
  orange: "linear-gradient(135deg, #fb923c, #ea580c)",
};

/**
 * React Bits <GlassIcons /> — Iconic layered 3D tilted glass icon tiles.
 */
export function GlassIconButton({
  item,
  size = "md",
}: {
  item: GlassIconItem;
  size?: "sm" | "md";
}) {
  const boxSize = size === "sm" ? "w-11 h-11" : "w-14 h-14";

  return (
    <button
      type="button"
      onClick={item.onClick}
      className="group relative flex flex-col items-center gap-2 cursor-pointer focus-visible:outline-none select-none"
    >
      <span className={`relative block ${boxSize} [perspective:24em] [transform-style:preserve-3d]`}>
        {/* Colored Metallic Backing Plate */}
        <span
          aria-hidden="true"
          style={{ background: COLOR_GRADIENTS[item.color] }}
          className={`absolute inset-0 rounded-[16px] origin-bottom-right transition-transform duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] shadow-[0.4em_-0.4em_0.9em_rgba(0,0,0,0.4)] ${
            item.active
              ? "rotate-[24deg] translate-x-[-3px] translate-y-[-3px]"
              : "rotate-[14deg] group-hover:rotate-[24deg] group-hover:translate-x-[-3px] group-hover:translate-y-[-3px]"
          }`}
        />

        {/* Front Frosted Acrylic Glass Layer */}
        <span
          className={`absolute inset-0 rounded-[16px] bg-white/[0.16] backdrop-blur-md border border-white/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)] flex items-center justify-center text-white transition-transform duration-300 ease-[cubic-bezier(0.83,0,0.17,1)] ${
            item.active
              ? "translate-z-[16px] ring-2 ring-white/75"
              : "group-hover:[transform:translateZ(18px)]"
          }`}
        >
          {item.icon}
        </span>

        {typeof item.badge === "number" && item.badge > 0 && (
          <span className="absolute -top-1.5 -right-1.5 z-20 min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[#070b17] font-mono text-[10px] font-extrabold flex items-center justify-center shadow-md">
            {item.badge}
          </span>
        )}
      </span>

      <span
        className={`font-display text-xs font-bold transition-colors ${
          item.active ? "text-white" : "text-[#cbd5e1] group-hover:text-white"
        }`}
      >
        {item.label}
      </span>
    </button>
  );
}

export function GlassIcons({
  items,
  size = "md",
  className = "",
}: {
  items: GlassIconItem[];
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-6 sm:gap-7 ${className}`}>
      {items.map((item) => (
        <GlassIconButton key={item.id} item={item} size={size} />
      ))}
    </div>
  );
}

export default GlassIcons;
