"use client";

import { useEffect, useRef, useState } from "react";
import { useSiteTheme } from "./ThemeProvider";

interface PhysicsBulb {
  /** Anchor X on the wire */
  x: number;
  /** Anchor Y on the catenary wire */
  anchorY: number;
  /** Vertical rope displacement for wave coupling */
  wireDy: number;
  wireVy: number;
  /** Pendulum angle in radians (0 = straight down) */
  angle: number;
  /** Angular velocity */
  angVel: number;
  /** String/cord length from wire to bulb center */
  cordLen: number;
  /** Color theme for this glass bulb */
  color: string;
  glow: string;
  core: string;
  /** Twinkle phase & speed */
  phase: number;
  twinkleSpeed: number;
  /** Extra brightness flash when swished by cursor */
  excitement: number;
}

const BULB_PALETTE = [
  { color: "#f59e0b", glow: "rgba(251, 191, 36, 0.72)", core: "#fffbeb" }, // Warm Champagne Gold
  { color: "#ff4d8d", glow: "rgba(255, 77, 141, 0.72)", core: "#fff1f5" }, // MaTaReaL Rose
  { color: "#38bdf8", glow: "rgba(125, 211, 252, 0.68)", core: "#f0f9ff" }, // Arctic Ice Blue
  { color: "#10b981", glow: "rgba(52, 211, 153, 0.65)", core: "#ecfdf5" }, // Emerald Pine
  { color: "#ef4444", glow: "rgba(248, 113, 113, 0.72)", core: "#fef2f2" }, // Crimson Ruby
];

/**
 * Realistic, interactive physics-driven Christmas fairy lights draped beneath the Navbar.
 * Moving the mouse across the lights swishes individual glass bulbs with real pendulum
 * gravity, air damping, and neighbor wave coupling along the cord — zero pointer blocking.
 */
export function FestiveNavLights() {
  const { theme } = useSiteTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!theme.isFestive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const HEIGHT = 56;
    let width = window.innerWidth;
    let rafId = 0;
    let paused = document.visibilityState === "hidden";
    let bulbs: PhysicsBulb[] = [];

    let prevMouseX = -9999;
    let prevMouseY = -9999;
    let lastTime = performance.now();

    const buildBulbs = (w: number) => {
      const spacing = w < 640 ? 44 : 52;
      const count = Math.max(6, Math.floor(w / spacing));
      const spanLen = w < 640 ? 5 : 6; // Bulbs per graceful catenary swag
      const list: PhysicsBulb[] = [];

      for (let i = 0; i < count; i++) {
        const x = ((i + 0.5) / count) * w;
        // Graceful catenary droop per swag segment
        const segPos = (i % spanLen) / (spanLen - 1); // 0..1
        const droop = Math.sin(segPos * Math.PI) * 11;
        const anchorY = 3 + droop;
        const pal = BULB_PALETTE[i % BULB_PALETTE.length];

        list.push({
          x,
          anchorY,
          wireDy: 0,
          wireVy: 0,
          angle: 0,
          angVel: 0,
          cordLen: 10 + (i % 2) * 2,
          color: pal.color,
          glow: pal.glow,
          core: pal.core,
          phase: i * 0.9 + Math.random() * 2,
          twinkleSpeed: 1.4 + (i % 4) * 0.35,
          excitement: 0,
        });
      }
      bulbs = list;
    };

    const resize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(HEIGHT * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${HEIGHT}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildBulbs(width);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      // Only interact when cursor is near the hanging lights strip
      if (my >= -18 && my <= HEIGHT + 24) {
        const vx = prevMouseX > -9000 ? mx - prevMouseX : 0;
        const vy = prevMouseY > -9000 ? my - prevMouseY : 0;
        const clampedVx = Math.max(-42, Math.min(42, vx));
        const clampedVy = Math.max(-28, Math.min(28, vy));

        for (let i = 0; i < bulbs.length; i++) {
          const b = bulbs[i];
          const bulbX = b.x + Math.sin(b.angle) * (b.cordLen + 8);
          const bulbY = b.anchorY + b.wireDy + Math.cos(b.angle) * (b.cordLen + 8);
          const dx = mx - bulbX;
          const dy = my - bulbY;
          const dist = Math.hypot(dx, dy);

          if (dist < 46) {
            const influence = 1 - dist / 46;
            // Pendulum angular impulse proportional to horizontal cursor velocity
            const impulse = (clampedVx * 0.0115 - (dx * 0.0025)) * influence;
            b.angVel += impulse;
            b.angVel = Math.max(-0.55, Math.min(0.55, b.angVel));
            // Subtle vertical bounce on the wire itself
            b.wireVy += clampedVy * 0.055 * influence;
            b.excitement = Math.min(1, b.excitement + 0.55 * influence);
          }
        }
      }

      prevMouseX = mx;
      prevMouseY = my;
    };

    const drawGlassBulb = (b: PhysicsBulb, tSec: number) => {
      const ay = b.anchorY + b.wireDy;
      const twinkle = 0.72 + 0.28 * Math.sin(tSec * b.twinkleSpeed + b.phase);
      const intensity = Math.min(1.25, twinkle + b.excitement * 0.45);

      ctx.save();
      ctx.translate(b.x, ay);
      ctx.rotate(b.angle);

      // Thin dark lead wire down to socket
      ctx.strokeStyle = "rgba(42, 46, 54, 0.95)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, b.cordLen - 3);
      ctx.stroke();

      // Metallic dark-olive/gold bulb socket cap
      const sockY = b.cordLen - 3;
      ctx.fillStyle = "#262b28";
      ctx.beginPath();
      ctx.roundRect(-2.6, sockY, 5.2, 4.2, 1.2);
      ctx.fill();
      ctx.fillStyle = "rgba(253, 230, 138, 0.35)";
      ctx.fillRect(-1.8, sockY + 0.8, 1.4, 2.4);

      // Soft warm radial bloom around bulb
      const bulbCy = sockY + 10;
      const bloomR = 13 + intensity * 6;
      const grad = ctx.createRadialGradient(0, bulbCy, 1, 0, bulbCy, bloomR);
      grad.addColorStop(0, b.glow);
      grad.addColorStop(0.45, b.glow.replace(/[\d.]+\)$/, `${(0.24 * intensity).toFixed(2)})`));
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.globalAlpha = Math.min(1, 0.72 * intensity);
      ctx.beginPath();
      ctx.arc(0, bulbCy, bloomR, 0, Math.PI * 2);
      ctx.fill();

      // Realistic C7 teardrop glass bulb body
      ctx.globalAlpha = 0.96;
      const bodyGrad = ctx.createRadialGradient(-1.2, bulbCy - 1.5, 0.5, 0, bulbCy, 6.5);
      bodyGrad.addColorStop(0, b.core);
      bodyGrad.addColorStop(0.42, b.color);
      bodyGrad.addColorStop(1, b.color);

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(-2.1, sockY + 4);
      ctx.bezierCurveTo(-4.8, sockY + 7.5, -4.4, sockY + 13.5, 0, sockY + 15.2);
      ctx.bezierCurveTo(4.4, sockY + 13.5, 4.8, sockY + 7.5, 2.1, sockY + 4);
      ctx.closePath();
      ctx.fill();

      // Inner filament glow highlight
      ctx.fillStyle = `rgba(255, 255, 255, ${(0.55 * intensity).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(0, bulbCy - 0.6, 1.35, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Crisp specular glass reflection arc on left curve
      ctx.strokeStyle = "rgba(255, 255, 255, 0.52)";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.arc(-0.9, bulbCy - 0.8, 2.6, Math.PI * 0.88, Math.PI * 1.32);
      ctx.stroke();

      ctx.restore();
    };

    const tick = (now: number) => {
      if (paused) return;
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;
      const tSec = now / 1000;

      // 1. Update pendulum & coupled wire physics
      if (!prefersReduced) {
        const gravity = 28; // Responsive snappy Christmas ornament swing
        const damping = Math.pow(0.955, dt * 60);
        const wireSpring = 42;
        const wireDamp = Math.pow(0.9, dt * 60);

        for (let i = 0; i < bulbs.length; i++) {
          const b = bulbs[i];
          // Pendulum restoring torque + gentle ambient breeze
          const breeze = Math.sin(tSec * 0.9 + b.phase) * 0.015;
          const acc = -gravity * Math.sin(b.angle) + breeze;
          b.angVel = (b.angVel + acc * dt) * damping;

          // Subtle neighbor coupling along the shared cord
          if (i > 0) {
            const left = bulbs[i - 1];
            b.angVel += (left.angle - b.angle) * 0.9 * dt;
            b.wireVy += (left.wireDy - b.wireDy) * 14 * dt;
          }
          if (i < bulbs.length - 1) {
            const right = bulbs[i + 1];
            b.angVel += (right.angle - b.angle) * 0.9 * dt;
            b.wireVy += (right.wireDy - b.wireDy) * 14 * dt;
          }

          b.angle += b.angVel * dt * 16;
          // Clamp max swing angle to realistic +-72 deg
          if (b.angle > 1.25) {
            b.angle = 1.25;
            b.angVel *= -0.4;
          } else if (b.angle < -1.25) {
            b.angle = -1.25;
            b.angVel *= -0.4;
          }

          // Wire vertical spring
          b.wireVy = (b.wireVy - wireSpring * b.wireDy * dt) * wireDamp;
          b.wireDy += b.wireVy * dt * 14;
          b.wireDy = Math.max(-7, Math.min(9, b.wireDy));

          // Decay cursor excitement
          b.excitement = Math.max(0, b.excitement - dt * 1.1);
        }
      }

      // 2. Render draped cord + realistic bulbs
      ctx.clearRect(0, 0, width, HEIGHT);

      if (bulbs.length > 1) {
        // Main dark woven cord
        ctx.save();
        ctx.strokeStyle = "rgba(38, 46, 44, 0.92)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, 2);
        for (let i = 0; i < bulbs.length; i++) {
          const b = bulbs[i];
          const py = b.anchorY + b.wireDy;
          if (i === 0) {
            ctx.quadraticCurveTo(b.x * 0.5, py + 2, b.x, py);
          } else {
            const prev = bulbs[i - 1];
            const prevY = prev.anchorY + prev.wireDy;
            const midX = (prev.x + b.x) * 0.5;
            const midY = (prevY + py) * 0.5 + 1.8;
            ctx.quadraticCurveTo(midX, midY, b.x, py);
          }
        }
        const last = bulbs[bulbs.length - 1];
        ctx.quadraticCurveTo((last.x + width) * 0.5, last.anchorY + last.wireDy + 2, width, 2);
        ctx.stroke();

        // Subtle champagne metallic thread highlight on cord
        ctx.strokeStyle = "rgba(253, 230, 138, 0.16)";
        ctx.lineWidth = 0.7;
        ctx.stroke();
        ctx.restore();
      }

      for (let i = 0; i < bulbs.length; i++) {
        drawGlassBulb(bulbs[i], tSec);
      }

      rafId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      paused = document.visibilityState === "hidden";
      if (!paused && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      } else if (paused && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();
    if (!paused) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [theme.isFestive]);

  if (!theme.isFestive) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 right-0 top-full h-[56px] overflow-visible z-30"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}

/**
 * Properly seated curved Santa hat that hugs the top rim of the circular MaTaReaL logo.
 */
export function FestiveLogoAccent() {
  const { theme } = useSiteTheme();
  if (!theme.isFestive) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 28"
      className="pointer-events-none absolute -top-[10px] left-1/2 -translate-x-1/2 w-[34px] h-[24px] sm:w-[38px] sm:h-[26px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)] z-20"
    >
      <defs>
        <linearGradient id="mrSantaVelvet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="55%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
      </defs>
      {/* Crimson velvet crown draping gently to the right */}
      <path
        d="M7 18 C9 6, 22 2, 32 10 C34 11.8, 35 14, 34 16 C31.5 14.5, 29.5 14.5, 28.5 16.8 C22 14.2, 13.5 14.8, 7 18 Z"
        fill="url(#mrSantaVelvet)"
      />
      {/* Subtle fold highlight */}
      <path
        d="M12 13 C15 8, 22 6.5, 28 9.5"
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Curved plush white trim hugging the circular logo crown */}
      <path
        d="M5.5 19.5 Q18 13.5 30.5 18.8"
        fill="none"
        stroke="#f8fafc"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M6.5 20.1 Q18 14.6 29.5 19.4"
        fill="none"
        stroke="rgba(203, 213, 225, 0.45)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Fluffy hanging pom-pom */}
      <circle cx="34.2" cy="15.2" r="3.4" fill="#ffffff" />
      <circle cx="33.4" cy="14.4" r="1.2" fill="rgba(255,255,255,0.9)" />
    </svg>
  );
}

interface BannerFlake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
}

interface BannerSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

interface BannerStar {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

/**
 * AAA Panoramic Winter-Night Holiday Banner (compact height, zero clutter).
 * Features a real HiDPI interactive Canvas winter landscape:
 * - Undulating crimson-gold-arctic aurora silk
 * - Subtle 3D mouse-parallax snowy pine ridges & glowing winter moon
 * - Drifting bokeh snow & click-anywhere champagne-gold firework sparks
 * - Frosted glass countdown tiles with Christmas / New Year toggle
 */
export function FestiveHolidayRibbon() {
  const { theme } = useSiteTheme();
  const shellRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spawnBurstRef = useRef<((x: number, y: number) => void) | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  const { isFestive, holidayPhase, targetNewYear, currentYear } = theme;
  const [countdownTarget, setCountdownTarget] = useState<"xmas" | "newyear">(
    holidayPhase === "xmas" ? "xmas" : "newyear"
  );
  const [liveClock, setLiveClock] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    setCountdownTarget(holidayPhase === "xmas" ? "xmas" : "newyear");
  }, [holidayPhase]);

  useEffect(() => {
    if (!isFestive || holidayPhase === "newyear") {
      setLiveClock(null);
      return;
    }

    const targetIso =
      countdownTarget === "xmas"
        ? `${currentYear}-12-25T00:00:00+07:00`
        : `${targetNewYear}-01-01T00:00:00+07:00`;
    const targetMs = Date.parse(targetIso);

    const update = () => {
      const diff = Math.max(0, targetMs - Date.now());
      const totalSec = Math.floor(diff / 1000);
      setLiveClock({
        days: Math.floor(totalSec / 86400),
        hours: Math.floor((totalSec % 86400) / 3600),
        minutes: Math.floor((totalSec % 3600) / 60),
        seconds: totalSec % 60,
      });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [isFestive, holidayPhase, countdownTarget, currentYear, targetNewYear]);

  // Interactive Panoramic Winter Landscape Canvas
  useEffect(() => {
    if (!isFestive) return;
    const canvas = canvasRef.current;
    const shell = shellRef.current;
    if (!canvas || !shell) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = shell.clientWidth || 800;
    let height = shell.clientHeight || 104;
    let rafId = 0;
    let paused = document.visibilityState === "hidden";
    let smoothPx = 0.5;
    let smoothPy = 0.5;

    const stars: BannerStar[] = [];
    const flakes: BannerFlake[] = [];
    const sparks: BannerSpark[] = [];

    const seedScene = (w: number, h: number) => {
      stars.length = 0;
      const starCount = Math.max(18, Math.floor(w / 34));
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * w,
          y: 6 + Math.random() * (h * 0.58),
          r: 0.6 + Math.random() * 1.15,
          phase: Math.random() * Math.PI * 2,
          speed: 1.2 + Math.random() * 2.2,
        });
      }

      flakes.length = 0;
      const flakeCount = w < 640 ? 22 : 42;
      for (let i = 0; i < flakeCount; i++) {
        const depth = Math.random();
        flakes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.8 + depth * 1.9,
          vy: 0.2 + depth * 0.55,
          vx: -0.15 + Math.random() * 0.35,
          alpha: 0.2 + depth * 0.55,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      width = shell.clientWidth || 800;
      height = shell.clientHeight || 104;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedScene(width, height);
    };

    const spawnBurst = (cx: number, cy: number) => {
      const palette = ["#fde68a", "#fbbf24", "#ff77a9", "#bae6fd", "#ffffff"];
      const count = 20;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 0.8 + Math.random() * 2.2;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          life: 1,
          color: palette[i % palette.length],
          size: 1.1 + Math.random() * 1.3,
        });
      }
    };
    spawnBurstRef.current = spawnBurst;

    const drawPineSilhouette = (
      x: number,
      baseY: number,
      h: number,
      w: number,
      fill: string,
      snowRim: string
    ) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      // Tier 1 (top)
      ctx.moveTo(x, baseY - h);
      ctx.lineTo(x - w * 0.34, baseY - h * 0.58);
      ctx.lineTo(x - w * 0.16, baseY - h * 0.58);
      // Tier 2 (mid)
      ctx.lineTo(x - w * 0.44, baseY - h * 0.28);
      ctx.lineTo(x - w * 0.24, baseY - h * 0.28);
      // Tier 3 (base)
      ctx.lineTo(x - w * 0.52, baseY);
      ctx.lineTo(x + w * 0.52, baseY);
      ctx.lineTo(x + w * 0.24, baseY - h * 0.28);
      ctx.lineTo(x + w * 0.44, baseY - h * 0.28);
      ctx.lineTo(x + w * 0.16, baseY - h * 0.58);
      ctx.lineTo(x + w * 0.34, baseY - h * 0.58);
      ctx.closePath();
      ctx.fill();

      // Delicate frosty rim on top crown
      ctx.strokeStyle = snowRim;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(x - w * 0.28, baseY - h * 0.62);
      ctx.lineTo(x, baseY - h);
      ctx.lineTo(x + w * 0.28, baseY - h * 0.62);
      ctx.stroke();
    };

    const draw = (now: number) => {
      if (paused) return;
      const t = now / 1000;

      // Smooth cursor parallax
      const targetPx = pointerRef.current.active ? pointerRef.current.x : 0.5 + Math.sin(t * 0.25) * 0.08;
      const targetPy = pointerRef.current.active ? pointerRef.current.y : 0.5;
      smoothPx += (targetPx - smoothPx) * 0.06;
      smoothPy += (targetPy - smoothPy) * 0.06;
      const shiftX = (smoothPx - 0.5) * 18;

      ctx.clearRect(0, 0, width, height);

      // 1. Deep Midnight Winter Sky Gradient
      const sky = ctx.createLinearGradient(0, 0, width, height);
      sky.addColorStop(0, "#140916");
      sky.addColorStop(0.45, "#0d1120");
      sky.addColorStop(0.78, "#0a1826");
      sky.addColorStop(1, "#180c17");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // 2. Flowing Northern Aurora Silk Ribbons
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const auroraColors = [
        { yOff: 0.26, amp: 14, c1: "rgba(255, 77, 141, 0.22)", c2: "rgba(251, 191, 36, 0.16)" },
        { yOff: 0.42, amp: 18, c1: "rgba(56, 189, 248, 0.18)", c2: "rgba(16, 185, 129, 0.15)" },
      ];
      auroraColors.forEach((band, idx) => {
        const g = ctx.createLinearGradient(0, 0, width, 0);
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(0.24, band.c1);
        g.addColorStop(0.62, band.c2);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (let x = 0; x <= width; x += 36) {
          const wave =
            Math.sin(x * 0.0045 + t * (0.45 + idx * 0.18) + idx * 2) * band.amp +
            Math.cos(x * 0.008 - t * 0.32) * (band.amp * 0.45);
          ctx.lineTo(x, height * band.yOff + wave);
        }
        ctx.lineTo(width, height * (band.yOff + 0.36));
        ctx.lineTo(0, height * (band.yOff + 0.36));
        ctx.closePath();
        ctx.fill();
      });
      ctx.restore();

      // 3. Soft Glowing Winter Moon (positioned gracefully in center-right sky)
      const moonX = width * 0.56 - shiftX * 0.35;
      const moonY = height * 0.28;
      const moonHalo = ctx.createRadialGradient(moonX, moonY, 2, moonX, moonY, 44);
      moonHalo.addColorStop(0, "rgba(254, 243, 199, 0.45)");
      moonHalo.addColorStop(0.32, "rgba(253, 230, 138, 0.14)");
      moonHalo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = moonHalo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 44, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(255, 251, 235, 0.85)";
      ctx.beginPath();
      ctx.arc(moonX, moonY, 5.2, 0, Math.PI * 2);
      ctx.fill();

      // 4. Crisp Twinkling Stars
      for (const s of stars) {
        const a = 0.2 + 0.72 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = `rgba(241, 248, 255, ${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x - shiftX * 0.15, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Distant Snowy Mountain Ridge (Back Parallax Layer)
      ctx.fillStyle = "rgba(18, 28, 44, 0.72)";
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = -20; x <= width + 40; x += 65) {
        const ridgeY =
          height - 14 - Math.abs(Math.sin(x * 0.0055 + 0.8)) * 22 - Math.cos(x * 0.011) * 5;
        ctx.lineTo(x - shiftX * 0.45, ridgeY);
      }
      ctx.lineTo(width + 40, height);
      ctx.closePath();
      ctx.fill();

      // 6. Foreground Snowy Pine Forest Silhouette (Front Parallax Layer)
      const treeSpacing = width < 640 ? 46 : 40;
      const treeCount = Math.ceil(width / treeSpacing) + 2;
      for (let i = 0; i < treeCount; i++) {
        // Keep central focal gap airy while framing left, center-right, and edges organically
        const seed = Math.sin(i * 12.9898) * 43758.5453;
        const frac = seed - Math.floor(seed);
        const tx = i * treeSpacing - shiftX * 0.9;
        const th = 16 + frac * 24;
        const tw = 12 + frac * 14;
        drawPineSilhouette(
          tx,
          height + 2,
          th,
          tw,
          i % 2 === 0 ? "rgba(9, 17, 26, 0.92)" : "rgba(13, 24, 34, 0.85)",
          "rgba(224, 242, 254, 0.24)"
        );
      }

      // Soft snowy ground mist along very bottom edge
      const groundMist = ctx.createLinearGradient(0, height - 12, 0, height);
      groundMist.addColorStop(0, "rgba(224, 242, 254, 0)");
      groundMist.addColorStop(1, "rgba(224, 242, 254, 0.14)");
      ctx.fillStyle = groundMist;
      ctx.fillRect(0, height - 12, width, 12);

      // 7. Interactive Cursor Warm Lantern Glow
      if (pointerRef.current.active) {
        const gx = smoothPx * width;
        const gy = smoothPy * height;
        const lantern = ctx.createRadialGradient(gx, gy, 2, gx, gy, 150);
        lantern.addColorStop(0, "rgba(253, 230, 138, 0.18)");
        lantern.addColorStop(0.45, "rgba(255, 77, 141, 0.08)");
        lantern.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = lantern;
        ctx.fillRect(0, 0, width, height);
      }

      // 8. Drifting Bokeh Snowflakes inside the banner
      for (const f of flakes) {
        if (!prefersReduced) {
          f.y += f.vy;
          f.x += f.vx + Math.sin(t * 1.1 + f.phase) * 0.22 - shiftX * 0.015;
          if (f.y > height + 4) {
            f.y = -4;
            f.x = Math.random() * width;
          }
          if (f.x > width + 4) f.x = -4;
          if (f.x < -4) f.x = width + 4;
        }
        ctx.fillStyle = `rgba(248, 252, 255, ${f.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 9. Interactive Click / Ambient Celebration Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.045;
        sp.vx *= 0.985;
        sp.life -= 0.022;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = sp.life;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onVisibility = () => {
      paused = document.visibilityState === "hidden";
      if (!paused && !rafId && !prefersReduced) {
        rafId = requestAnimationFrame(draw);
      } else if (paused && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();
    if (!paused) {
      if (prefersReduced) {
        draw(performance.now());
      } else {
        rafId = requestAnimationFrame(draw);
      }
    }

    const ro = new ResizeObserver(resize);
    ro.observe(shell);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isFestive]);

  if (!isFestive) return null;

  const title =
    holidayPhase === "newyear"
      ? `สวัสดีปีใหม่ ${targetNewYear}`
      : holidayPhase === "countdown"
        ? `ส่งท้ายปีเก่า ต้อนรับปีใหม่ ${targetNewYear}`
        : `สุขสันต์เทศกาลคริสต์มาส & ปีใหม่ ${targetNewYear}`;

  const subtitle =
    holidayPhase === "newyear"
      ? "ขอให้เป็นปีแห่งเกมสนุกและม็อดไทยคุณภาพ ขอบคุณทุกการสนับสนุน แจกฟรี 100%"
      : "ขอบคุณทุกการสนับสนุนตลอดปี ขอให้เล่นเกมสนุกตลอดวันหยุดยาว แจกฟรี 100%";

  const pad2 = (n: number) => String(n).padStart(2, "0");

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = shellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pointerRef.current = {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handleBannerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const el = shellRef.current;
    if (!el || !spawnBurstRef.current) return;
    const rect = el.getBoundingClientRect();
    spawnBurstRef.current(e.clientX - rect.left, e.clientY - rect.top);
  };

  return (
    /* Luxury Metallic Champagne-Rose Hairline Frame */
    <div className="p-[1px] rounded-2xl bg-gradient-to-r from-amber-200/45 via-[#ff4d8d]/30 to-sky-300/45 shadow-[0_18px_48px_-24px_rgba(245,196,105,0.45)]">
      <div
        ref={shellRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleBannerClick}
        title="คลิกบนแถบเพื่อจุดประกายพลุฉลอง"
        className="relative rounded-[15px] overflow-hidden px-4 py-3.5 sm:px-6 sm:py-4 select-none cursor-pointer"
      >
        {/* Full-bleed Living Winter Panorama Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
        />

        {/* Top Crisp Frost Rim Reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/65 to-transparent z-10"
        />

        {/* Subtle Readability Scrim on Left & Right Edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,7,14,0.62) 0%, rgba(10,7,14,0.16) 48%, rgba(10,12,20,0.58) 100%)",
          }}
        />

        {/* Foreground Editorial Layout */}
        <div className="relative z-20 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          {/* Left: Clean Editorial Headline + Subtitle */}
          <div className="space-y-1 min-w-0 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-sm sm:text-base lg:text-[17px] font-bold tracking-tight text-[#fffbeb] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                {title}
              </h2>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-300/15 text-amber-200 border border-amber-200/35 backdrop-blur-sm">
                WINTER {targetNewYear}
              </span>
            </div>
            <p className="text-xs text-[#e3dce9] leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
              {subtitle}
            </p>
          </div>

          {/* Right: Sleek Frosted Glass Countdown Tiles + Milestone Switcher */}
          {holidayPhase !== "newyear" && liveClock ? (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {holidayPhase === "xmas" && (
                <div
                  role="group"
                  aria-label="เลือกวันนับถอยหลัง"
                  className="inline-flex p-0.5 rounded-xl bg-black/45 border border-white/12 backdrop-blur-md text-[11px] font-semibold"
                >
                  <button
                    type="button"
                    onClick={() => setCountdownTarget("xmas")}
                    className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                      countdownTarget === "xmas"
                        ? "bg-amber-300/22 text-amber-100 border border-amber-200/40"
                        : "text-[#b4acc0] hover:text-white border border-transparent"
                    }`}
                  >
                    คริสต์มาส
                  </button>
                  <button
                    type="button"
                    onClick={() => setCountdownTarget("newyear")}
                    className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                      countdownTarget === "newyear"
                        ? "bg-sky-400/22 text-sky-100 border border-sky-300/40"
                        : "text-[#b4acc0] hover:text-white border border-transparent"
                    }`}
                  >
                    ปีใหม่ {targetNewYear}
                  </button>
                </div>
              )}

              <div className="inline-flex items-center gap-1.5 tabular-nums">
                {(
                  [
                    { val: String(liveClock.days), unit: "วัน", accent: "text-amber-200" },
                    { val: pad2(liveClock.hours), unit: "ชม.", accent: "text-white" },
                    { val: pad2(liveClock.minutes), unit: "นาที", accent: "text-white" },
                    { val: pad2(liveClock.seconds), unit: "วิ", accent: "text-sky-200" },
                  ] as const
                ).map((cell) => (
                  <div
                    key={cell.unit}
                    className="min-w-[46px] sm:min-w-[50px] px-2 py-1.5 rounded-xl bg-black/50 border border-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md text-center"
                  >
                    <div className={`font-mono text-sm sm:text-[15px] font-extrabold leading-none ${cell.accent}`}>
                      {cell.val}
                    </div>
                    <div className="text-[9px] font-medium text-[#b4acc0] mt-1 leading-none">
                      {cell.unit}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="inline-flex items-center px-4 py-2 rounded-xl bg-black/45 border border-amber-200/40 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
              <span className="font-display text-sm font-bold text-amber-100 tracking-wide">
                Happy New Year {targetNewYear}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
