"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export interface DodgeFieldRenderState {
  dodges: number;
  gave: boolean;
  caught: boolean;
  fleeing: boolean;
  offsetX: number;
  offsetY: number;
}

export interface DodgeFieldProps {
  children?: ReactNode | ((state: DodgeFieldRenderState) => ReactNode);
  taunts?: string[];
  patience?: number;
  fieldWidth?: number;
  fieldHeight?: number;
  reach?: number;
  radius?: number;
  falloff?: number;
  fleeDuration?: number;
  returnDuration?: number;
  returnBounce?: number;
  axis?: "both" | "x" | "y";
  wall?: "clamp" | "bounce";
  onDodge?: (dodges: number) => void;
  onCatch?: (dodges: number) => void;
  className?: string;
}

const DEFAULT_TAUNTS = ["จับฉันสิ", "ไม่โดน!", "ช้าไปนะ", "เกือบแล้ว!", "อ่ะ ยอมก็ได้"];

/**
 * React Bits <DodgeField /> micro-interaction primitive:
 * Smoothly repels its child away from the user's cursor until `patience` dodges
 * are reached, then relents so the user can finally catch & click it!
 * Also supports touch taps so mobile users can chase & catch it too.
 */
export function DodgeField({
  children,
  taunts = DEFAULT_TAUNTS,
  patience = 5,
  fieldWidth = 260,
  fieldHeight = 190,
  reach = 88,
  radius = 128,
  falloff = 1.9,
  fleeDuration = 135,
  returnDuration = 620,
  returnBounce = 0.22,
  axis = "both",
  wall = "clamp",
  onDodge,
  onCatch,
  className = "",
}: DodgeFieldProps) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dodges, setDodges] = useState(0);
  const [gave, setGave] = useState(false);
  const [caught, setCaught] = useState(false);
  const [fleeing, setFleeing] = useState(false);

  const dodgesRef = useRef(0);
  const gaveRef = useRef(false);
  const caughtRef = useRef(false);
  const fleeingRef = useRef(false);
  const lastDodgeTsRef = useRef(0);
  const returnTimerRef = useRef<number | null>(null);

  const resetHome = useCallback(() => {
    setOffset({ x: 0, y: 0 });
    fleeingRef.current = false;
    setFleeing(false);
  }, []);

  useEffect(() => {
    return () => {
      if (returnTimerRef.current) window.clearTimeout(returnTimerRef.current);
    };
  }, []);

  const triggerDodge = useCallback(
    (dx: number, dy: number, dist: number) => {
      if (caughtRef.current || gaveRef.current) return;

      const now = performance.now();
      const maxX = Math.max(24, fieldWidth / 2 - 42);
      const maxY = Math.max(24, fieldHeight / 2 - 38);

      // Compute repulsion vector away from cursor
      let nx = dist > 0.5 ? dx / dist : Math.cos(now * 0.01);
      let ny = dist > 0.5 ? dy / dist : Math.sin(now * 0.01);
      // Add slight playful perpendicular swerve so it feels alive, never stuck in a straight line
      const swerve = (dodgesRef.current % 2 === 0 ? 1 : -1) * 0.28;
      const rx = nx * Math.cos(swerve) - ny * Math.sin(swerve);
      const ry = nx * Math.sin(swerve) + ny * Math.cos(swerve);
      nx = rx;
      ny = ry;

      const proximity = Math.max(0, 1 - dist / radius);
      const force = Math.pow(proximity, 1 / Math.max(0.5, falloff));
      let nextX = axis === "y" ? 0 : nx * reach * (0.65 + 0.55 * force);
      let nextY = axis === "x" ? 0 : ny * reach * (0.65 + 0.55 * force);

      if (wall === "bounce") {
        if (Math.abs(nextX) > maxX) nextX = -Math.sign(nextX) * (maxX * 0.72);
        if (Math.abs(nextY) > maxY) nextY = -Math.sign(nextY) * (maxY * 0.72);
      } else {
        nextX = Math.max(-maxX, Math.min(maxX, nextX));
        nextY = Math.max(-maxY, Math.min(maxY, nextY));
      }

      setOffset({ x: nextX, y: nextY });
      fleeingRef.current = true;
      setFleeing(true);

      // Count distinct dodge bursts every 320ms so grazing doesn't instantly exhaust patience
      if (now - lastDodgeTsRef.current > 320) {
        lastDodgeTsRef.current = now;
        const nextCount = dodgesRef.current + 1;
        dodgesRef.current = nextCount;
        setDodges(nextCount);
        onDodge?.(nextCount);

        if (nextCount >= patience) {
          gaveRef.current = true;
          setGave(true);
          if (returnTimerRef.current) window.clearTimeout(returnTimerRef.current);
          returnTimerRef.current = window.setTimeout(() => {
            resetHome();
          }, 420);
        }
      }

      if (returnTimerRef.current) window.clearTimeout(returnTimerRef.current);
      returnTimerRef.current = window.setTimeout(() => {
        if (!caughtRef.current) resetHome();
      }, 1500);
    },
    [axis, falloff, fieldHeight, fieldWidth, onDodge, patience, radius, reach, resetHome, wall]
  );

  const offsetRef = useRef({ x: 0, y: 0 });
  offsetRef.current = offset;

  useEffect(() => {
    const onWindowPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || caughtRef.current || gaveRef.current) return;
      const el = fieldRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2 + offsetRef.current.x * 0.45;
      const cy = rect.top + rect.height / 2 + offsetRef.current.y * 0.45;
      const dx = cx - e.clientX;
      const dy = cy - e.clientY;
      const dist = Math.hypot(dx, dy);
      if (dist < radius) {
        triggerDodge(dx, dy, dist);
      } else if (fleeingRef.current && dist > radius * 1.45) {
        if (returnTimerRef.current) window.clearTimeout(returnTimerRef.current);
        returnTimerRef.current = window.setTimeout(() => {
          if (!caughtRef.current) resetHome();
        }, 240);
      }
    };

    window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onWindowPointerMove);
    };
  }, [radius, resetHome, triggerDodge]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (caughtRef.current) return;

    // On touch / quick click before relenting, dodge playfully first until patience is reached!
    if (!gaveRef.current && dodgesRef.current < Math.max(2, Math.min(3, patience))) {
      const angle = Math.random() * Math.PI * 2;
      triggerDodge(Math.cos(angle) * 40, Math.sin(angle) * 40, 20);
      return;
    }

    caughtRef.current = true;
    gaveRef.current = true;
    setCaught(true);
    setGave(true);
    resetHome();
    onCatch?.(dodgesRef.current);
  };

  const state: DodgeFieldRenderState = {
    dodges,
    gave,
    caught,
    fleeing,
    offsetX: offset.x,
    offsetY: offset.y,
  };

  const bounceCurve =
    returnBounce > 0
      ? `cubic-bezier(0.34, ${(1.15 + returnBounce * 1.4).toFixed(2)}, 0.64, 1)`
      : "cubic-bezier(0.22, 1, 0.36, 1)";

  const tauntIndex = caught
    ? taunts.length - 1
    : gave
      ? taunts.length - 1
      : Math.min(dodges, Math.max(0, taunts.length - 2));

  return (
    <div
      ref={fieldRef}
      style={{ width: fieldWidth, height: fieldHeight }}
      className={`relative flex items-center justify-center select-none pointer-events-none ${className}`}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            caughtRef.current = true;
            setCaught(true);
            onCatch?.(dodgesRef.current);
          }
        }}
        style={{
          transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
          transition: fleeing
            ? `transform ${fleeDuration}ms cubic-bezier(0.22, 1, 0.36, 1)`
            : `transform ${returnDuration}ms ${bounceCurve}`,
        }}
        className="pointer-events-auto cursor-pointer outline-none"
      >
        {typeof children === "function" ? (
          children(state)
        ) : children ? (
          children
        ) : (
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/25 text-xs font-bold text-white backdrop-blur-xl shadow-xl">
            {taunts[tauntIndex] || DEFAULT_TAUNTS[0]}
          </span>
        )}
      </div>
    </div>
  );
}

export default DodgeField;
