"use client";

import type { ElementType, ReactNode } from "react";

interface GradientTextProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
}

/**
 * React Bits <GradientText />:
 * Smooth continuously animated multi-stop gradient text for flagship headlines.
 */
export function GradientText({
  as: Tag = "span",
  children,
  className = "",
  colors = ["#ffffff", "#69beff", "#a78bfa", "#79eac1", "#ffffff"],
  animationSpeed = 7,
}: GradientTextProps) {
  return (
    <Tag
      className={`inline-block bg-clip-text text-transparent animate-gradient-text pt-[0.22em] pb-[0.1em] -mt-[0.18em] leading-[1.32] ${className}`}
      style={{
        backgroundImage: `linear-gradient(110deg, ${colors.join(", ")})`,
        backgroundSize: "260% 100%",
        animationDuration: `${animationSpeed}s`,
      }}
    >
      {children}
    </Tag>
  );
}

export default GradientText;
