"use client";

import { useEffect, useRef } from "react";
import { useSiteTheme } from "./ThemeProvider";

interface Snowflake {
  x: number;
  y: number;
  r: number;
  depth: number; // 0 = far, 1 = close foreground
  vy: number;
  vx: number;
  windVx: number;
  windVy: number;
  phase: number;
  alpha: number;
}

interface BokehOrb {
  x: number;
  y: number;
  r: number;
  depth: number;
  vy: number;
  vx: number;
  phase: number;
  color: string;
  alpha: number;
}

interface ClickSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

interface ClickRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
}

const BOKEH_COLORS = [
  "rgba(253, 230, 138, 1)", // Champagne Gold
  "rgba(255, 119, 169, 1)", // Rose Pink
  "rgba(125, 211, 252, 1)", // Arctic Ice
  "rgba(52, 211, 153, 1)",  // Soft Emerald
];

/**
 * Dimensional 3D-depth snowfall + soft floating holiday bokeh orbs.
 * Interactive with mouse movement (gentle wind swirl + 3D parallax)
 * and click-anywhere champagne/ice crystal sparkle ripples (zero click blocking).
 */
export function FestiveSnowfall() {
  const { theme, snowEnabled } = useSiteTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const active = theme.isFestive && snowEnabled;
  const withNewYearSparkles =
    theme.holidayPhase === "countdown" || theme.holidayPhase === "newyear";

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let frame = 0;
    let paused = document.visibilityState === "hidden";

    // Mouse state for interactive wind turbulence & 3D parallax
    let mouseX = width * 0.5;
    let mouseY = height * 0.35;
    let prevMouseX = mouseX;
    let prevMouseY = mouseY;
    let mouseVx = 0;
    let mouseVy = 0;
    let smoothNx = 0;
    let smoothNy = 0;

    const flakes: Snowflake[] = [];
    const bokehs: BokehOrb[] = [];
    const sparkles: ClickSpark[] = [];
    const rings: ClickRing[] = [];

    const targetFlakeCount = () => {
      if (width < 640) return 26;
      if (width < 1024) return 44;
      return 64;
    };

    const seedParticles = () => {
      const count = targetFlakeCount();
      flakes.length = 0;
      for (let i = 0; i < count; i++) {
        const depth = Math.random();
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.9 + depth * 2.2,
          depth,
          vy: 0.3 + depth * 0.82,
          vx: -0.18 + Math.random() * 0.36,
          windVx: 0,
          windVy: 0,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.18 + depth * 0.48,
        });
      }

      bokehs.length = 0;
      const bokehCount = width < 640 ? 6 : 12;
      for (let i = 0; i < bokehCount; i++) {
        const depth = 0.25 + Math.random() * 0.75;
        bokehs.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 18 + depth * 36,
          depth,
          vy: -0.08 - Math.random() * 0.14,
          vx: (Math.random() - 0.5) * 0.16,
          phase: Math.random() * Math.PI * 2,
          color: BOKEH_COLORS[i % BOKEH_COLORS.length],
          alpha: 0.035 + depth * 0.045,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (Math.abs(flakes.length - targetFlakeCount()) > 8 || flakes.length === 0) {
        seedParticles();
      }
    };

    const spawnBurst = (cx: number, cy: number, count = 14) => {
      const palette = ["#fef3c7", "#fde68a", "#ff85b2", "#bae6fd", "#ffffff"];
      rings.push({ x: cx, y: cy, r: 4, maxR: 46, life: 1 });
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
        const speed = 0.9 + Math.random() * 2.1;
        sparkles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.35,
          life: 1,
          color: palette[i % palette.length],
          size: 1.1 + Math.random() * 1.4,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || prefersReduced) return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      mouseVx = Math.max(-26, Math.min(26, mouseX - prevMouseX));
      mouseVy = Math.max(-26, Math.min(26, mouseY - prevMouseY));
      prevMouseX = mouseX;
      prevMouseY = mouseY;

      // Apply subtle air-swirl turbulence to nearby snowflakes
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const dx = f.x - mouseX;
        const dy = f.y - mouseY;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          const factor = (1 - dist / 110) * (0.45 + f.depth * 0.75);
          f.windVx += (mouseVx * 0.085 + (dx / dist) * 0.38) * factor;
          f.windVy += (mouseVy * 0.065 + (dy / dist) * 0.28) * factor;
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      spawnBurst(e.clientX, e.clientY, 12);
    };

    const draw = () => {
      if (paused) return;
      frame++;
      ctx.clearRect(0, 0, width, height);

      const targetNx = mouseX / Math.max(1, width) - 0.5;
      const targetNy = mouseY / Math.max(1, height) - 0.5;
      smoothNx += (targetNx - smoothNx) * 0.05;
      smoothNy += (targetNy - smoothNy) * 0.05;

      // 1. Soft Dimensional Floating Bokeh Light Orbs (Background Depth)
      for (const b of bokehs) {
        if (!prefersReduced) {
          b.y += b.vy;
          b.x += b.vx + Math.sin(frame * 0.008 + b.phase) * 0.12;
          if (b.y < -b.r * 2) {
            b.y = height + b.r * 2;
            b.x = Math.random() * width;
          }
          if (b.x > width + b.r * 2) b.x = -b.r * 2;
          if (b.x < -b.r * 2) b.x = width + b.r * 2;
        }

        const px = b.x - smoothNx * (18 + b.depth * 26);
        const py = b.y - smoothNy * (12 + b.depth * 18);
        const pulse = 0.78 + 0.22 * Math.sin(frame * 0.018 + b.phase);
        const grad = ctx.createRadialGradient(px, py, 0, px, py, b.r);
        grad.addColorStop(0, b.color.replace("1)", `${(b.alpha * pulse).toFixed(3)})`));
        grad.addColorStop(0.55, b.color.replace("1)", `${(b.alpha * 0.38 * pulse).toFixed(3)})`));
        grad.addColorStop(1, b.color.replace("1)", "0)"));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Dimensional Snowflakes with Mouse Wind Swirl & Depth Halo
      for (const f of flakes) {
        if (!prefersReduced) {
          f.windVx *= 0.94;
          f.windVy *= 0.94;
          f.y += f.vy + f.windVy;
          f.x += f.vx + f.windVx + Math.sin(frame * 0.013 + f.phase) * 0.28;

          if (f.y > height + 10) {
            f.y = -10;
            f.x = Math.random() * width;
            f.windVx = 0;
            f.windVy = 0;
          }
          if (f.x > width + 10) f.x = -10;
          if (f.x < -10) f.x = width + 10;
        }

        const fx = f.x - smoothNx * (6 + f.depth * 18);
        const fy = f.y - smoothNy * (4 + f.depth * 12);

        // Foreground flakes get a delicate radial frost halo for 3D depth
        if (f.depth > 0.62) {
          const haloR = f.r * 2.6;
          const halo = ctx.createRadialGradient(fx, fy, 0, fx, fy, haloR);
          halo.addColorStop(0, `rgba(248, 252, 255, ${f.alpha.toFixed(2)})`);
          halo.addColorStop(0.45, `rgba(224, 242, 254, ${(f.alpha * 0.32).toFixed(2)})`);
          halo.addColorStop(1, "rgba(224, 242, 254, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(fx, fy, haloR, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(fx, fy, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(241, 248, 255, ${f.alpha.toFixed(2)})`;
          ctx.fill();
        }
      }

      // Ambient New Year celebration sparkles
      if (withNewYearSparkles && frame % 160 === 0 && width >= 640 && !prefersReduced) {
        spawnBurst(width * (0.15 + Math.random() * 0.7), 80 + Math.random() * 180, 12);
      }

      // 3. Interactive Expanding Frost Rings on Click
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.r += (ring.maxR - ring.r) * 0.14;
        ring.life -= 0.032;
        if (ring.life <= 0) {
          rings.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(253, 230, 138, ${(ring.life * 0.35).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 4. Interactive Click & Celebration Sparkles
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.035;
        sp.vx *= 0.98;
        sp.life -= 0.022;
        if (sp.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = sp.life * 0.82;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      paused = document.visibilityState === "hidden";
      if (!paused && !rafId) {
        rafId = requestAnimationFrame(draw);
      } else if (paused && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();
    if (!paused) {
      rafId = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, withNewYearSparkles]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 w-full h-full"
    />
  );
}
