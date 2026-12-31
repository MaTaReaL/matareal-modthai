"use client";

import { useEffect, useRef } from "react";

interface Plume {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  hue: "sapphire" | "violet" | "ice";
}

/**
 * Interactive Volumetric Indigo-Sapphire Smoke Cursor Trail
 * Inspired by React Bits Pro Chroma Halo (smoke mode on dark obsidian with gentle idle drift).
 * Runs smoothly on desktop fine pointers only and auto-pauses when hidden or reduced-motion.
 */
export function ChromaHaloCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const plumes: Plume[] = [];
    let lastX = window.innerWidth * 0.5;
    let lastY = window.innerHeight * 0.4;
    let lastMoveAt = performance.now();
    let raf = 0;

    const resize = () => {
      const scale = 0.55;
      canvas.width = Math.max(2, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(2, Math.floor(window.innerHeight * scale));
    };

    const spawn = (x: number, y: number, vx: number, vy: number, boost = 1) => {
      if (plumes.length > 36) plumes.shift();
      const hues: Plume["hue"][] = ["sapphire", "violet", "ice"];
      plumes.push({
        x,
        y,
        vx: vx * 0.14,
        vy: vy * 0.14 - 0.2,
        radius: (56 + Math.random() * 44) * boost,
        life: 0,
        maxLife: 48 + Math.random() * 26,
        hue: hues[Math.floor(Math.random() * hues.length)],
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const scale = canvas.width / Math.max(1, window.innerWidth);
      const x = e.clientX * scale;
      const y = e.clientY * scale;
      const dx = x - lastX;
      const dy = y - lastY;
      const speed = Math.hypot(dx, dy);
      if (speed > 4) {
        spawn(x, y, dx, dy, Math.min(1.4, 0.75 + speed * 0.015));
        lastX = x;
        lastY = y;
        lastMoveAt = performance.now();
      }
    };

    const render = (now: number) => {
      if (document.hidden) {
        raf = 0;
        return;
      }

      // Gentle autonomous ambient drift when cursor is idle > 2.2s
      if (now - lastMoveAt > 2200 && Math.random() < 0.08) {
        const t = now * 0.0005;
        const ax = (0.5 + Math.sin(t) * 0.28) * canvas.width;
        const ay = (0.42 + Math.cos(t * 0.8) * 0.22) * canvas.height;
        spawn(ax, ay, Math.cos(t) * 2, Math.sin(t) * 2, 0.85);
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";

      for (let i = plumes.length - 1; i >= 0; i--) {
        const p = plumes[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          plumes.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.radius += 0.85;

        const progress = p.life / p.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.095;
        const rgb =
          p.hue === "violet"
            ? "109, 62, 248"
            : p.hue === "ice"
            ? "105, 190, 255"
            : "38, 96, 224";

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, `rgba(${rgb}, ${alpha})`);
        grad.addColorStop(0.55, `rgba(${rgb}, ${alpha * 0.35})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };

    const onVis = () => {
      if (!document.hidden && !raf) raf = requestAnimationFrame(render);
    };

    resize();
    raf = requestAnimationFrame(render);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
      style={{ filter: "blur(10px)" }}
    />
  );
}
