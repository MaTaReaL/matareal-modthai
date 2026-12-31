"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface CipherRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span" | "p";
  durationMs?: number;
  lockColor?: string;
  hoverTrail?: boolean;
}

const LATIN_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+";
const THAI_SAFE_GLYPHS = "กขคงจชซดตถทธนบปผพฟภมยรลวศษสหอ";

/** Split text into grapheme clusters so Thai combining vowels/tone marks NEVER detach! */
function splitGraphemes(str: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter("th", { granularity: "grapheme" });
    return Array.from(seg.segment(str), (s) => s.segment);
  }
  return Array.from(str);
}

function randomGlyphFor(cluster: string): string {
  if (/^\s+$/.test(cluster)) return cluster;
  if (/[\u0E00-\u0E7F]/.test(cluster)) {
    return THAI_SAFE_GLYPHS[Math.floor(Math.random() * THAI_SAFE_GLYPHS.length)];
  }
  return LATIN_GLYPHS[Math.floor(Math.random() * LATIN_GLYPHS.length)];
}

/**
 * Kinetic Glyph Decode & Pointer Inspection Trail
 * Inspired by React Bits Pro Cipher Reveal (violet-ice lock flash + hover character wave),
 * engineered with Intl.Segmenter so Thai vowels & tone marks stay 100% intact.
 */
export function CipherReveal({
  text,
  className = "",
  as = "span",
  durationMs = 820,
  lockColor = "#BFA6FF",
  hoverTrail = true,
}: CipherRevealProps) {
  const clusters = useMemo(() => splitGraphemes(text), [text]);
  const [rendered, setRendered] = useState<string[]>(clusters);
  const [lockedCount, setLockedCount] = useState<number>(clusters.length);
  const [trailTimers, setTrailTimers] = useState<Record<number, string>>({});
  const hostRef = useRef<HTMLElement>(null);
  const hasPlayedRef = useRef<string>("");

  useEffect(() => {
    setRendered(clusters);
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLockedCount(clusters.length);
      return;
    }

    let raf = 0;
    let lastSwap = 0;
    let started = false;
    let startAt = 0;

    const run = () => {
      if (started) return;
      started = true;
      hasPlayedRef.current = text;
      startAt = performance.now();
      setLockedCount(0);

      const step = (now: number) => {
        const elapsed = now - startAt;
        const progress = Math.min(1, elapsed / Math.max(200, durationMs));
        const locked = Math.floor(progress * clusters.length);
        setLockedCount(locked);

        if (now - lastSwap >= 55 || progress >= 1) {
          lastSwap = now;
          setRendered(
            clusters.map((c, idx) => {
              if (idx < locked || /^\s+$/.test(c)) return c;
              // Only scramble a tight frontier of 4 glyphs ahead of lock for clean readability
              if (idx <= locked + 4) return randomGlyphFor(c);
              return c;
            })
          );
        }

        if (progress < 1) {
          raf = requestAnimationFrame(step);
        } else {
          setRendered(clusters);
          setLockedCount(clusters.length);
        }
      };
      raf = requestAnimationFrame(step);
    };

    const el = hostRef.current;
    if (!el) {
      run();
      return () => {
        if (raf) cancelAnimationFrame(raf);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [clusters, durationMs, text]);

  const pulseIndex = (idx: number) => {
    if (!hoverTrail) return;
    const orig = clusters[idx];
    if (!orig || /^\s+$/.test(orig)) return;
    setTrailTimers((prev) => ({ ...prev, [idx]: randomGlyphFor(orig) }));
    window.setTimeout(() => {
      setTrailTimers((prev) => ({ ...prev, [idx]: randomGlyphFor(orig) }));
    }, 90);
    window.setTimeout(() => {
      setTrailTimers((prev) => {
        const next = { ...prev };
        delete next[idx];
        return next;
      });
    }, 260);
  };

  const Tag = as;

  return (
    <Tag ref={hostRef as never} className={className}>
      {clusters.map((orig, idx) => {
        const trailGlyph = trailTimers[idx];
        const isTrailing = Boolean(trailGlyph);
        const isFrontier = idx >= lockedCount && idx <= lockedCount + 2;
        const isJustLocked = idx === lockedCount - 1 && lockedCount < clusters.length;
        const display = trailGlyph ?? rendered[idx] ?? orig;

        return (
          <span
            key={idx}
            onPointerEnter={hoverTrail ? () => pulseIndex(idx) : undefined}
            style={
              isTrailing || isJustLocked
                ? { color: lockColor, transition: "color 220ms ease" }
                : isFrontier
                ? { opacity: 0.55 }
                : undefined
            }
          >
            {display}
          </span>
        );
      })}
    </Tag>
  );
}
