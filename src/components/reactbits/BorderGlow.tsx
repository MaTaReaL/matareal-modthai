"use client";

import { useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

type BorderGlowProps<T extends ElementType = "div"> = {
  as?: T;
  children?: ReactNode;
  className?: string;
  innerClassName?: string;
  radiusClass?: string;
  glowColor?: string;
  secondaryColor?: string;
  borderWidth?: number;
  alwaysVisible?: boolean;
  style?: CSSProperties;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "children" | "className" | "style">;

/**
 * React Bits <BorderGlow />:
 * Mouse-reactive mesh-gradient luminous border & outer aura that tracks cursor angle
 * around buttons, pill CTAs, and interactive cards.
 */
export function BorderGlow<T extends ElementType = "div">({
  as,
  children,
  className = "",
  innerClassName = "",
  radiusClass = "rounded-full",
  glowColor = "#69beff",
  secondaryColor = "#a78bfa",
  borderWidth = 1.5,
  alwaysVisible = true,
  style,
  ...rest
}: BorderGlowProps<T>) {
  const Component = (as || "div") as ElementType;
  const ref = useRef<HTMLElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    setCoords({ x, y, active: true });
  };

  const onLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <Component
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group/bglow relative inline-flex ${radiusClass} transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97] ${className}`}
      style={{
        padding: `${borderWidth}px`,
        ...style,
      }}
      {...rest}
    >
      {/* Outer Ambient Glow Halo */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-[3px] ${radiusClass} blur-md transition-opacity duration-300`}
        style={{
          opacity: coords.active ? 0.82 : alwaysVisible ? 0.34 : 0,
          background: `radial-gradient(120px circle at ${coords.x}% ${coords.y}%, ${glowColor}, ${secondaryColor} 58%, transparent 82%)`,
        }}
      />

      {/* Crisp Mouse-Tracking Border Ring */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${radiusClass} transition-opacity duration-300`}
        style={{
          opacity: coords.active ? 1 : alwaysVisible ? 0.72 : 0.25,
          background: `radial-gradient(140px circle at ${coords.x}% ${coords.y}%, #ffffff 0%, ${glowColor} 32%, ${secondaryColor} 68%, rgba(255,255,255,0.14) 100%)`,
        }}
      />

      {/* Inner Surface */}
      <span
        className={`relative z-10 inline-flex items-center justify-center w-full h-full ${radiusClass} ${innerClassName}`}
      >
        {children}
      </span>
    </Component>
  );
}

export default BorderGlow;
