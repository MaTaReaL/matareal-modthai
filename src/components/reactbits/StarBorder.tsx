"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";

type StarBorderProps<T extends ElementType = "button"> = {
  as?: T;
  className?: string;
  innerClassName?: string;
  color?: string;
  speed?: string;
  thickness?: number;
  radiusClass?: string;
  children?: ReactNode;
  style?: CSSProperties;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "color" | "children" | "style">;

/**
 * Official React Bits <StarBorder /> adapted for MaTaReaL Obsidian × Sapphire × Violet UI.
 * Two luminous star beams orbit smoothly along the top & bottom edges of any pill button or link.
 */
export function StarBorder<T extends ElementType = "button">({
  as,
  className = "",
  innerClassName = "",
  color = "#69beff",
  speed = "5.5s",
  thickness = 1.5,
  radiusClass = "rounded-full",
  children,
  style,
  ...rest
}: StarBorderProps<T>) {
  const Component = (as || "button") as ElementType;

  return (
    <Component
      className={`star-border-container relative inline-flex overflow-hidden ${radiusClass} ${className}`}
      style={{
        padding: `${thickness}px`,
        ...style,
      }}
      {...rest}
    >
      {/* Bottom orbiting star trail */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute w-[300%] h-[58%] opacity-85 bottom-[-12px] right-[-250%] rounded-full animate-star-movement-bottom z-0"
        style={{
          background: `radial-gradient(circle, ${color} 0%, transparent 14%)`,
          animationDuration: speed,
        }}
      />
      {/* Top orbiting star trail */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute w-[300%] h-[58%] opacity-85 top-[-12px] left-[-250%] rounded-full animate-star-movement-top z-0"
        style={{
          background: `radial-gradient(circle, ${color} 0%, transparent 14%)`,
          animationDuration: speed,
        }}
      />
      {/* Inner pill / button body */}
      <span
        className={`relative z-10 inline-flex items-center justify-center w-full h-full ${radiusClass} ${innerClassName}`}
      >
        {children}
      </span>
    </Component>
  );
}

export default StarBorder;
