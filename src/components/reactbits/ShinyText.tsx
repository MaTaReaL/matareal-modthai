"use client";

import type { ElementType, ReactNode } from "react";

interface ShinyTextProps {
  as?: ElementType;
  children?: ReactNode;
  text?: string;
  className?: string;
  speed?: number;
  disabled?: boolean;
}

/**
 * React Bits <ShinyText />:
 * Smooth silver-ice luminous gleam gliding across sub-headlines and eyebrow labels.
 */
export function ShinyText({
  as: Tag = "span",
  children,
  text,
  className = "",
  speed = 4.6,
  disabled = false,
}: ShinyTextProps) {
  return (
    <Tag
      className={`inline-block bg-clip-text text-transparent ${
        disabled ? "" : "animate-shiny-text"
      } ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(120deg, rgba(196,204,232,0.72) 34%, rgba(255,255,255,1) 50%, rgba(105,190,255,0.88) 56%, rgba(196,204,232,0.72) 68%)",
        backgroundSize: "240% 100%",
        animationDuration: `${speed}s`,
      }}
    >
      {children ?? text}
    </Tag>
  );
}

export default ShinyText;
