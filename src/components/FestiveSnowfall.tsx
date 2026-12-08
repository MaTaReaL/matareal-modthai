"use client";

import { useEffect, useRef } from "react";
import { useSiteTheme } from "./ThemeProvider";

interface Snowflake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  alpha: number;
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

/**
 * Minimalist, GPU-light layered snowfall canvas.
 * Only mounts/animates when the seasonal festive theme is active and snow is enabled.
 * Automatically pauses when the tab is hidden and scales down on smaller viewports.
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

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let frame = 0;
    let paused = document.visibilityState === "hidden";

    const flakes: Snowflake[] = [];
    const sparkles: SparkleParticle[] = [];

    const targetCount = () => {
      if (width < 640) return 24;
      if (width < 1024) return 38;
      return 56;
    };

    const seedFlakes = () => {
      const count = targetCount();
      flakes.length = 0;
      for (let i = 0; i < count; i++) {
        const depth = Math.random();
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.9 + depth * 1.9,
          vy: 0.32 + depth * 0.78,
          vx: -0.18 + Math.random() * 0.36,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.16 + depth * 0.42,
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
      if (Math.abs(flakes.length - targetCount()) > 8 || flakes.length === 0) {
        seedFlakes();
      }
    };

    const spawnQuietSparkle = () => {
      const cx = width * (0.14 + Math.random() * 0.72);
      const cy = 68 + Math.random() * Math.min(180, height * 0.24);
      const palette = ["#fde68a", "#fbbf24", "#ff9ec2", "#e0f2fe"];
      const color = palette[Math.floor(Math.random() * palette.length)];
      const rays = 12;
      for (let i = 0; i < rays; i++) {
        const angle = (Math.PI * 2 * i) / rays + (Math.random() - 0.5) * 0.18;
        const speed = 0.55 + Math.random() * 1.25;
        sparkles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color,
        });
      }
    };

    const draw = () => {
      if (paused) return;
      frame++;
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx + Math.sin(frame * 0.012 + f.phase) * 0.28;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(241, 248, 255, ${f.alpha})`;
        ctx.fill();
      }

      if (withNewYearSparkles && frame % 160 === 0 && width >= 640) {
        spawnQuietSparkle();
      }

      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.018;
        sp.life -= 0.016;
        if (sp.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 1.4, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = sp.life * 0.65;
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
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("resize", resize);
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
