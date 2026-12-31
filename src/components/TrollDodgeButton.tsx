"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { playUiSound } from "@/lib/soundEffects";

const SESSION_KEY = "mt_btn_prank_count_v1";
const MAX_PRANKS_PER_SESSION = 3;

/**
 * In-memory per-page-load tracker: persists across slide changes & client re-mounts,
 * and resets ONLY when the user refreshes/reloads the page!
 */
const PAGE_LOAD_EXHAUSTED_KEYS = new Set<string>();

const BUTTON_TAUNTS = [
  "ไม่ให้กด~",
  "ช้าไปนะ!",
  "เกือบโดน!",
  "อ่ะ ยอมให้กดก็ได้",
];

function readSessionPrankCount(): number {
  try {
    const n = Number(sessionStorage.getItem(SESSION_KEY) || "0");
    return Number.isFinite(n) && n >= 0 ? n : 0;
  } catch {
    return 0;
  }
}

function incrementSessionPrankCount(): number {
  try {
    const next = readSessionPrankCount() + 1;
    sessionStorage.setItem(SESSION_KEY, String(next));
    return next;
  } catch {
    return MAX_PRANKS_PER_SESSION;
  }
}

export interface DodgeBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

interface TrollDodgeButtonProps {
  children: ReactNode;
  /** Probability [0..1] that this button becomes mischievous on mount (default 0.25 = 25%) */
  chance?: number;
  /** If true, this button ALWAYS dodges `patience` times on every visit without consuming random session quota */
  alwaysDodge?: boolean;
  /** Optional key so once exhausted, it stays unlocked across slide changes until the user refreshes the page */
  persistKey?: string;
  /** Custom safe bounds so the dodging button NEVER overlaps neighboring buttons */
  dodgeBounds?: DodgeBounds;
  /** How many dodges before the button relents and lets the user click normally (default 3) */
  patience?: number;
  className?: string;
}

const DEFAULT_BOUNDS: DodgeBounds = {
  minX: -105,
  maxX: 105,
  minY: -54,
  maxY: 54,
};

/**
 * Authentic React Bits DodgeField applied to REAL site buttons!
 * - `alwaysDodge` + `persistKey`: dodges `patience` times per page load; never resets on slide change, only on page refresh
 * - Regular buttons: 25% random chance, strictly capped at MAX 3 random button pranks per user session
 */
export function TrollDodgeButton({
  children,
  chance = 0.25,
  alwaysDodge = false,
  persistKey,
  dodgeBounds = DEFAULT_BOUNDS,
  patience = 3,
  className = "",
}: TrollDodgeButtonProps) {
  const alreadyExhausted = Boolean(persistKey && PAGE_LOAD_EXHAUSTED_KEYS.has(persistKey));
  const wrapRef = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dodges, setDodges] = useState(0);
  const [taunt, setTaunt] = useState<string | null>(null);
  const [fleeing, setFleeing] = useState(false);

  const armedRef = useRef(false);
  const dodgesRef = useRef(0);
  const claimedSlotRef = useRef(false);
  const lastDodgeTsRef = useRef(0);
  const offsetRef = useRef({ x: 0, y: 0 });
  const resetTimerRef = useRef<number | null>(null);
  offsetRef.current = offset;

  useEffect(() => {
    // Only arm button-dodging on desktop mouse devices so mobile touch taps work cleanly on the first tap
    const hasFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      window.innerWidth >= 768;
    if (!hasFinePointer) {
      armedRef.current = false;
      setArmed(false);
      return;
    }

    if (alreadyExhausted || (persistKey && PAGE_LOAD_EXHAUSTED_KEYS.has(persistKey))) {
      armedRef.current = false;
      setArmed(false);
      return;
    }
    if (alwaysDodge) {
      armedRef.current = true;
      setArmed(true);
      return;
    }
    const used = readSessionPrankCount();
    if (used >= MAX_PRANKS_PER_SESSION) return;

    if (Math.random() < chance) {
      armedRef.current = true;
      setArmed(true);
    }
  }, [alreadyExhausted, alwaysDodge, chance, persistKey]);

  const glideHome = useCallback(() => {
    setOffset({ x: 0, y: 0 });
    setFleeing(false);
  }, []);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const computeSafeNextOffset = useCallback(
    (stepIndex: number, dx: number, dy: number, dist: number) => {
      const { minX, maxX, minY, maxY } = dodgeBounds;

      // If constrained to rightward-only zone (e.g. Hero "ดูม็อดนี้" avoiding left button),
      // alternate clean high-right, far-right, and low-right spots so it NEVER overlaps the left CTA!
      if (minX >= 0) {
        const patterns = [
          { x: Math.min(maxX, Math.max(minX + 55, 95)), y: Math.max(minY, -44) },
          { x: Math.min(maxX, Math.max(minX + 80, 145)), y: Math.min(maxY, 42) },
          { x: Math.min(maxX, Math.max(minX + 60, 110)), y: Math.max(minY, -38) },
        ];
        return patterns[(stepIndex - 1) % patterns.length];
      }

      const nx = dist > 1 ? dx / dist : stepIndex % 2 === 0 ? 1 : -1;
      const ny = dist > 1 ? dy / dist : -0.45;
      const swerve = (stepIndex % 2 === 0 ? 1 : -1) * 0.35;
      const rx = nx * Math.cos(swerve) - ny * Math.sin(swerve);
      const ry = nx * Math.sin(swerve) + ny * Math.cos(swerve);

      return {
        x: Math.max(minX, Math.min(maxX, offsetRef.current.x * 0.25 + rx * 92)),
        y: Math.max(minY, Math.min(maxY, offsetRef.current.y * 0.25 + ry * 48)),
      };
    },
    [dodgeBounds]
  );

  useEffect(() => {
    if (!armed) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !armedRef.current) return;
      const el = wrapRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = cx - e.clientX;
      const dy = cy - e.clientY;
      const dist = Math.hypot(dx, dy);
      const triggerRadius = Math.max(rect.width * 0.62, 74);

      if (dist >= triggerRadius) return;

      const now = performance.now();
      if (now - lastDodgeTsRef.current < 360) return;

      if (!alwaysDodge && !claimedSlotRef.current) {
        if (readSessionPrankCount() >= MAX_PRANKS_PER_SESSION) {
          armedRef.current = false;
          setArmed(false);
          return;
        }
        claimedSlotRef.current = true;
        incrementSessionPrankCount();
      }

      lastDodgeTsRef.current = now;
      const nextCount = dodgesRef.current + 1;
      dodgesRef.current = nextCount;
      setDodges(nextCount);

      if (nextCount > patience) {
        if (persistKey) PAGE_LOAD_EXHAUSTED_KEYS.add(persistKey);
        armedRef.current = false;
        setArmed(false);
        setTaunt(BUTTON_TAUNTS[BUTTON_TAUNTS.length - 1]);
        playUiSound("dodge_yield");
        glideHome();
        if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
        resetTimerRef.current = window.setTimeout(() => setTaunt(null), 1800);
        return;
      }

      const nextPos = computeSafeNextOffset(nextCount, dx, dy, dist);
      setOffset(nextPos);
      setFleeing(true);
      playUiSound("dodge_prank");
      setTaunt(BUTTON_TAUNTS[Math.min(nextCount - 1, BUTTON_TAUNTS.length - 2)]);

      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(() => {
        if (armedRef.current && dodgesRef.current >= patience) {
          // After 3 dodges, glide back home cleanly and unlock click until page refresh!
          if (persistKey) PAGE_LOAD_EXHAUSTED_KEYS.add(persistKey);
          armedRef.current = false;
          setArmed(false);
          setTaunt(BUTTON_TAUNTS[BUTTON_TAUNTS.length - 1]);
          playUiSound("dodge_yield");
          glideHome();
          resetTimerRef.current = window.setTimeout(() => setTaunt(null), 1600);
        }
      }, 950);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [alwaysDodge, armed, computeSafeNextOffset, glideHome, patience, persistKey]);

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!armedRef.current || dodgesRef.current >= patience) return;
    if (!alwaysDodge && !claimedSlotRef.current) {
      if (readSessionPrankCount() >= MAX_PRANKS_PER_SESSION) {
        armedRef.current = false;
        setArmed(false);
        return;
      }
      claimedSlotRef.current = true;
      incrementSessionPrankCount();
    }
    e.preventDefault();
    e.stopPropagation();
    const nextCount = dodgesRef.current + 1;
    dodgesRef.current = nextCount;
    setDodges(nextCount);
    setOffset(computeSafeNextOffset(nextCount, 1, -0.3, 1));
    setFleeing(true);
    setTaunt(BUTTON_TAUNTS[Math.min(nextCount - 1, BUTTON_TAUNTS.length - 2)]);
    if (nextCount >= patience) {
      window.setTimeout(() => {
        if (persistKey) PAGE_LOAD_EXHAUSTED_KEYS.add(persistKey);
        armedRef.current = false;
        setArmed(false);
        setTaunt(BUTTON_TAUNTS[BUTTON_TAUNTS.length - 1]);
        glideHome();
        window.setTimeout(() => setTaunt(null), 1600);
      }, 450);
    }
  };

  return (
    <div
      ref={wrapRef}
      onClickCapture={handleClickCapture}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: fleeing
          ? "transform 165ms cubic-bezier(0.22, 1, 0.36, 1)"
          : "transform 620ms cubic-bezier(0.34, 1.42, 0.64, 1)",
      }}
      className={`relative inline-flex ${dodges > 0 ? "z-30" : ""} ${className}`}
    >
      <AnimatePresence>
        {taunt && (
          <motion.span
            key={taunt}
            initial={{ opacity: 0, y: 6, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.9 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full bg-[#090d1a]/95 border border-[#69beff]/55 text-[11px] font-bold text-[#bae6fd] shadow-xl z-40"
          >
            {taunt}
          </motion.span>
        )}
      </AnimatePresence>
      {children}
    </div>
  );
}

export default TrollDodgeButton;
