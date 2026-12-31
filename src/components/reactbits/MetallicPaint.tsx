"use client";

import { useId } from "react";

interface MetallicPaintProps {
  size?: number;
  className?: string;
  speed?: number;
  accent?: "crimson-gold" | "sapphire-chrome";
}

/**
 * 2027 MaTaReaL Clear Acrylic Crystal Medallion (Zero-WebGL, 100% crash-proof).
 * Preserves the signature Crimson × Royal Gold × Smoked Obsidian MaTaReaL Seal palette,
 * crafted as thick translucent cast acrylic with Fresnel glass rim highlights,
 * curved dome reflections, internal ruby-gold edge caustics, and a suspended 3D gold "M".
 */
export function MetallicPaint({
  size = 44,
  className = "",
  speed = 1,
  accent = "crimson-gold",
}: MetallicPaintProps) {
  const uid = useId().replace(/:/g, "");
  const isSapphire = accent === "sapphire-chrome";
  const showWordmark = size >= 56;
  const sheenDuration = `${(4.4 / Math.max(0.3, speed)).toFixed(2)}s`;

  const acrylicCoreId = `mr-ac-core-${uid}`;
  const glassDomeId = `mr-ac-dome-${uid}`;
  const outerRimId = `mr-ac-rim-${uid}`;
  const innerRimId = `mr-ac-inrim-${uid}`;
  const causticId = `mr-ac-caustic-${uid}`;
  const letterGradId = `mr-ac-m-${uid}`;
  const letterDepthId = `mr-ac-depth-${uid}`;
  const softGlowId = `mr-ac-glow-${uid}`;
  const clipId = `mr-ac-clip-${uid}`;

  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 select-none backdrop-blur-md ${className}`}
      style={{
        width: size,
        height: size,
        background: isSapphire
          ? "radial-gradient(circle at 32% 24%, rgba(125,211,252,0.22), rgba(14,32,74,0.42) 62%, rgba(6,10,24,0.62) 100%)"
          : "radial-gradient(circle at 32% 24%, rgba(255,190,120,0.16), rgba(132,14,42,0.42) 58%, rgba(20,5,14,0.62) 100%)",
        boxShadow: isSapphire
          ? "inset 0 1px 1.5px rgba(255,255,255,0.55), inset 0 -2px 6px rgba(56,189,248,0.35), 0 8px 24px -6px rgba(56,189,248,0.45)"
          : "inset 0 1px 1.5px rgba(255,248,225,0.6), inset 0 -2px 6px rgba(236,158,52,0.35), 0 8px 24px -6px rgba(178,24,58,0.48)",
      }}
      aria-label="MaTaReaL Clear Acrylic Logo"
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="block w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Translucent Tinted Cast Acrylic Core (Ruby-Crimson or Sapphire Crystal) */}
          <radialGradient id={acrylicCoreId} cx="36%" cy="28%" r="74%">
            {isSapphire ? (
              <>
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.52" />
                <stop offset="46%" stopColor="#1e3a8a" stopOpacity="0.48" />
                <stop offset="82%" stopColor="#0f172a" stopOpacity="0.68" />
                <stop offset="100%" stopColor="#020617" stopOpacity="0.82" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#e11d48" stopOpacity="0.56" />
                <stop offset="44%" stopColor="#880e2b" stopOpacity="0.48" />
                <stop offset="80%" stopColor="#3b0514" stopOpacity="0.66" />
                <stop offset="100%" stopColor="#140209" stopOpacity="0.82" />
              </>
            )}
          </radialGradient>

          {/* Curved Acrylic Glass Specular Dome Highlight */}
          <linearGradient id={glassDomeId} x1="18%" y1="4%" x2="68%" y2="72%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.54" />
            <stop offset="32%" stopColor="#fff7e6" stopOpacity="0.22" />
            <stop offset="68%" stopColor="#ffffff" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Outer Clear-Acrylic Bevel Ring (White-Gold Fresnel Specular) */}
          <linearGradient id={outerRimId} x1="8%" y1="6%" x2="92%" y2="94%">
            {isSapphire ? (
              <>
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                <stop offset="28%" stopColor="#bae6fd" stopOpacity="0.72" />
                <stop offset="56%" stopColor="#38bdf8" stopOpacity="0.45" />
                <stop offset="82%" stopColor="#e0f2fe" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.65" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#fffdf4" stopOpacity="0.95" />
                <stop offset="24%" stopColor="#fde08d" stopOpacity="0.82" />
                <stop offset="52%" stopColor="#d9942a" stopOpacity="0.52" />
                <stop offset="78%" stopColor="#ffe8a8" stopOpacity="0.86" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.62" />
              </>
            )}
          </linearGradient>

          {/* Suspended Inner Hairline Glass Ring */}
          <linearGradient id={innerRimId} x1="0%" y1="0%" x2="100%" y2="100%">
            {isSapphire ? (
              <>
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
                <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.65" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.78" />
                <stop offset="48%" stopColor="#f5c35b" stopOpacity="0.36" />
                <stop offset="100%" stopColor="#fde68a" stopOpacity="0.72" />
              </>
            )}
          </linearGradient>

          {/* Bottom-Right Internal Acrylic Caustic Bounce Light */}
          <radialGradient id={causticId} cx="72%" cy="84%" r="48%">
            {isSapphire ? (
              <>
                <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.55" />
                <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#fcd34d" stopOpacity="0.52" />
                <stop offset="45%" stopColor="#fb7185" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#e11d48" stopOpacity="0" />
              </>
            )}
          </radialGradient>

          {/* Suspended Champagne-Gold / Crystal Chrome Serif "M" */}
          <linearGradient id={letterGradId} x1="12%" y1="0%" x2="88%" y2="100%">
            {isSapphire ? (
              <>
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="35%" stopColor="#e0f2fe" />
                <stop offset="70%" stopColor="#93c5fd" />
                <stop offset="100%" stopColor="#ffffff" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="28%" stopColor="#fff1c2" />
                <stop offset="64%" stopColor="#eab34a" />
                <stop offset="100%" stopColor="#fff8dc" />
              </>
            )}
          </linearGradient>

          {/* Floating Acrylic Depth Shadow (makes M feel encased inside thick clear acrylic) */}
          <filter id={letterDepthId} x="-22%" y="-22%" width="144%" height="144%">
            <feDropShadow
              dx="0"
              dy="3.4"
              stdDeviation="2.6"
              floodColor={isSapphire ? "#020617" : "#22020a"}
              floodOpacity="0.76"
            />
          </filter>

          {/* Subtle Specular Glint Glow */}
          <filter id={softGlowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>

          <clipPath id={clipId}>
            <circle cx="60" cy="60" r="54.5" />
          </clipPath>
        </defs>

        {/* 1. Translucent Tinted Acrylic Body */}
        <circle cx="60" cy="60" r="55" fill={`url(#${acrylicCoreId})`} />

        {/* 2. Internal Bottom-Right Acrylic Refraction Caustic */}
        <circle
          cx="60"
          cy="60"
          r="54.5"
          fill={`url(#${causticId})`}
          clipPath={`url(#${clipId})`}
        />

        {/* 3. Clear Acrylic Thick-Edge Rim Refraction (Double Glass Bevel) */}
        <circle
          cx="60"
          cy="60"
          r="56.4"
          fill="none"
          stroke={`url(#${outerRimId})`}
          strokeWidth="3.6"
        />
        <circle
          cx="60"
          cy="60"
          r="52.6"
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="60"
          r="48.8"
          fill="none"
          stroke={`url(#${innerRimId})`}
          strokeWidth="1.4"
        />

        {/* 4. Frosted Smoked-Acrylic Bottom Plaque (only on >= 56px) */}
        {showWordmark && (
          <g clipPath={`url(#${clipId})`}>
            <rect
              x="4"
              y="79.5"
              width="112"
              height="20.5"
              fill="#0a0610"
              fillOpacity="0.56"
            />
            {/* Crisp frosted glass top edge highlight */}
            <line
              x1="6"
              y1="79.5"
              x2="114"
              y2="79.5"
              stroke="rgba(255,248,225,0.58)"
              strokeWidth="1.2"
            />
            <line
              x1="12"
              y1="99.5"
              x2="108"
              y2="99.5"
              stroke={`url(#${innerRimId})`}
              strokeWidth="1"
              opacity="0.72"
            />
            <text
              x="60"
              y="93.8"
              textAnchor="middle"
              fill={`url(#${letterGradId})`}
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="700"
              fontSize="13.2"
              letterSpacing="0.9"
            >
              MaTaReaL
            </text>
          </g>
        )}

        {/* 5. Twin Encased Crystal 4-Point Sparkle Stars (✦) */}
        <path
          d="M21 52 L23.3 57.7 L29 60 L23.3 62.3 L21 68 L18.7 62.3 L13 60 L18.7 57.7 Z"
          fill={`url(#${letterGradId})`}
          transform={
            showWordmark
              ? "translate(0 -7) scale(0.86) translate(3.5 4.5)"
              : "translate(-2 0) scale(0.92)"
          }
          filter={`url(#${letterDepthId})`}
        />
        <path
          d="M99 52 L101.3 57.7 L107 60 L101.3 62.3 L99 68 L96.7 62.3 L91 60 L96.7 57.7 Z"
          fill={`url(#${letterGradId})`}
          transform={
            showWordmark
              ? "translate(0 -7) scale(0.86) translate(12.5 4.5)"
              : "translate(2 0) scale(0.92)"
          }
          filter={`url(#${letterDepthId})`}
        />

        {/* 6. Floating Sculpted Champagne-Gold Serif "M" Encased in Clear Acrylic */}
        <g
          filter={`url(#${letterDepthId})`}
          transform={
            showWordmark
              ? "translate(0 -7) scale(0.83) translate(12.2 6.5)"
              : "translate(0 1)"
          }
        >
          <path
            d="M28 84 V80.5 L33.5 78.5 V41.5 L28 39.5 V36 H44.5 L60 64.5 L75.5 36 H92 V39.5 L86.5 41.5 V78.5 L92 80.5 V84 H71.5 V80.5 L76.5 78.5 V48.5 L61 77 H59 L43.5 48.5 V78.5 L48.5 80.5 V84 H28 Z"
            fill={`url(#${letterGradId})`}
            stroke="rgba(255,255,255,0.62)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </g>

        {/* 7. Curved Acrylic Dome Top-Left Glass Reflection Overlay (over the encased M!) */}
        <path
          d="M 10 54 C 14 20, 44 6, 80 12 C 94 14, 104 22, 108 32 C 88 26, 62 28, 40 42 C 26 50, 17 58, 10 54 Z"
          fill={`url(#${glassDomeId})`}
          clipPath={`url(#${clipId})`}
          style={{ pointerEvents: "none" }}
        />

        {/* 8. Sharp Pinpoint Crystal Catchlight Glint (Top-Left Bevel) */}
        <ellipse
          cx="32"
          cy="25"
          rx="9"
          ry="4"
          transform="rotate(-28 32 25)"
          fill="#ffffff"
          fillOpacity="0.45"
          filter={`url(#${softGlowId})`}
          clipPath={`url(#${clipId})`}
        />

        {/* 9. Subtle Bottom-Right Edge Specular Crescent */}
        <path
          d="M 96 86 A 46 46 0 0 1 64 106"
          fill="none"
          stroke={isSapphire ? "rgba(186,230,253,0.65)" : "rgba(254,240,185,0.68)"}
          strokeWidth="2.2"
          strokeLinecap="round"
          filter={`url(#${softGlowId})`}
        />
      </svg>

      {/* Smooth Animated Clear-Acrylic Glass Glare Sweep */}
      <span
        aria-hidden="true"
        className="metallic-sheen-bar pointer-events-none absolute inset-0"
        style={{
          animationDuration: sheenDuration,
          background:
            "linear-gradient(115deg, transparent 22%, rgba(255,255,255,0.08) 41%, rgba(255,255,255,0.52) 50%, rgba(255,244,214,0.14) 59%, transparent 78%)",
        }}
      />
    </span>
  );
}

export default MetallicPaint;
