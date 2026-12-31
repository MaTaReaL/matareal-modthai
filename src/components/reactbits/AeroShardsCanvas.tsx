"use client";

import { useEffect, useRef } from "react";

interface AeroShardsCanvasProps {
  shardColor?: string;
  accentColor?: string;
  className?: string;
}

interface Shard {
  ribbon: number;
  t: number;
  speed: number;
  offsetY: number;
  size: number;
  angle: number;
  spin: number;
  flipPhase: number;
  flipSpeed: number;
  depth: number; // 0 (near) .. 1 (far)
  sides: number;
  vx: number;
  vy: number;
}

interface Marker {
  x: number;
  y: number;
  phase: number;
  depth: number;
}

interface PulseRing {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

/**
 * Lightweight 60fps Canvas2D AeroShards Glass-Shard Ribbon Renderer.
 * Used automatically on desktop browsers where WebGPU (vgpu) is disabled or unavailable
 * so /requests ALWAYS showcases flowing faceted sapphire/cyan glass shards + survey markers.
 */
export function AeroShardsCanvas({
  shardColor = "#4f7cff",
  accentColor = "#38bdf8",
  className = "",
}: AeroShardsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const SHARD_COUNT = 165;
    const shards: Shard[] = Array.from({ length: SHARD_COUNT }, (_, i) => {
      const ribbon = i % 4;
      const depth = ribbon / 3.4 + (i % 7) * 0.04;
      return {
        ribbon,
        t: Math.random(),
        speed: 0.014 + (1 - Math.min(1, depth)) * 0.022 + Math.random() * 0.008,
        offsetY: (Math.random() - 0.5) * 145,
        size: 11 + (1 - Math.min(1, depth)) * 18 + Math.random() * 8,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.9,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.7 + Math.random() * 1.1,
        depth: Math.min(1, depth),
        sides: i % 3 === 0 ? 3 : 4,
        vx: 0,
        vy: 0,
      };
    });

    const markers: Marker[] = Array.from({ length: 22 }, () => ({
      x: 0.08 + Math.random() * 0.84,
      y: 0.1 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      depth: Math.random(),
    }));

    const rings: PulseRing[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if (
        e.target instanceof Element &&
        e.target.closest('a, button, input, textarea, select, label, [role="button"]')
      ) {
        return;
      }
      rings.push({ x: e.clientX, y: e.clientY, r: 10, alpha: 0.9 });
      if (rings.length > 4) rings.shift();
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    let rafId = 0;
    let last = performance.now();

    const drawRibbonY = (ribbon: number, t: number, time: number) => {
      const base = height * (0.22 + ribbon * 0.2);
      const slope = (ribbon % 2 === 0 ? -1 : 1) * (t - 0.5) * height * 0.28;
      const wave =
        Math.sin(t * Math.PI * 2.4 + time * 0.55 + ribbon * 1.4) * 58 +
        Math.cos(t * Math.PI * 4.2 - time * 0.38 + ribbon) * 22;
      return base + slope + wave;
    };

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.004, (now - last) / 1000));
      last = now;
      const time = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      // Soft studio top/side sapphire backlight glow
      const bg = ctx.createRadialGradient(
        width * 0.52,
        height * 0.28,
        20,
        width * 0.52,
        height * 0.45,
        Math.max(width, height) * 0.72
      );
      bg.addColorStop(0, "rgba(56, 189, 248, 0.14)");
      bg.addColorStop(0.45, "rgba(79, 124, 255, 0.08)");
      bg.addColorStop(1, "rgba(5, 6, 11, 0)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Update & draw pulse rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.r += 540 * dt;
        ring.alpha -= 0.72 * dt;
        if (ring.alpha <= 0.01) {
          rings.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(125, 211, 252, ${(ring.alpha * 0.42).toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      // Draw floating '+' survey markers + nearest reticle
      let nearestIdx = -1;
      let nearestDist = 180;
      for (let i = 0; i < markers.length; i++) {
        const m = markers[i];
        const mx = m.x * width;
        const my = m.y * height + Math.sin(time * 0.6 + m.phase) * 8;
        if (pointer.active) {
          const d = Math.hypot(mx - pointer.x, my - pointer.y);
          if (d < nearestDist) {
            nearestDist = d;
            nearestIdx = i;
          }
        }
        const blink = 0.22 + 0.35 * (0.5 + 0.5 * Math.sin(time * 1.9 + m.phase));
        ctx.strokeStyle = `rgba(125, 211, 252, ${blink.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(mx - 4, my);
        ctx.lineTo(mx + 4, my);
        ctx.moveTo(mx, my - 4);
        ctx.lineTo(mx, my + 4);
        ctx.stroke();
      }

      if (nearestIdx >= 0) {
        const m = markers[nearestIdx];
        const mx = m.x * width;
        const my = m.y * height + Math.sin(time * 0.6 + m.phase) * 8;
        ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
        ctx.lineWidth = 1.25;
        const s = 11;
        ctx.strokeRect(mx - s, my - s, s * 2, s * 2);
      }

      // Draw faceted 3D glass shards sorted far -> near
      for (let i = 0; i < shards.length; i++) {
        const sh = shards[i];
        if (!prefersReduced) {
          sh.t = (sh.t + sh.speed * dt) % 1;
          sh.angle += sh.spin * dt;
          sh.flipPhase += sh.flipSpeed * dt;
        }

        const baseX = -80 + sh.t * (width + 160);
        const baseY = drawRibbonY(sh.ribbon, sh.t, time) + sh.offsetY;

        // Cursor parting force
        if (pointer.active) {
          const dx = baseX + sh.vx - pointer.x;
          const dy = baseY + sh.vy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 190 && dist > 1) {
            const push = Math.pow(1 - dist / 190, 2) * 340 * dt;
            sh.vx += (dx / dist) * push;
            sh.vy += (dy / dist) * push;
          }
        }

        // Click ring ripple impulse
        for (const ring of rings) {
          const dx = baseX + sh.vx - ring.x;
          const dy = baseY + sh.vy - ring.y;
          const dist = Math.hypot(dx, dy);
          if (Math.abs(dist - ring.r) < 55) {
            sh.flipPhase += 2.6 * dt;
            sh.angle += 2.2 * dt;
          }
        }

        const damp = Math.exp(-3.2 * dt);
        sh.vx *= damp;
        sh.vy *= damp;

        const x = baseX + sh.vx;
        const y = baseY + sh.vy;
        const tiltScale = 0.35 + 0.65 * Math.abs(Math.cos(sh.flipPhase));
        const glint = Math.pow(Math.max(0, Math.sin(sh.flipPhase)), 4);
        const alpha = (1 - sh.depth * 0.62) * (0.38 + glint * 0.45);
        const r = sh.size * (1 - sh.depth * 0.35);

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(sh.angle);
        ctx.scale(1, tiltScale);

        ctx.beginPath();
        if (sh.sides === 3) {
          ctx.moveTo(0, -r * 1.15);
          ctx.lineTo(r * 0.88, r * 0.72);
          ctx.lineTo(-r * 0.74, r * 0.52);
        } else {
          ctx.moveTo(0, -r * 1.1);
          ctx.lineTo(r * 0.78, -r * 0.12);
          ctx.lineTo(r * 0.18, r * 1.05);
          ctx.lineTo(-r * 0.82, r * 0.24);
        }
        ctx.closePath();

        // Translucent sapphire-glass interior fill
        const grad = ctx.createLinearGradient(-r, -r, r, r);
        grad.addColorStop(0, `${accentColor}${Math.round(alpha * 110).toString(16).padStart(2, "0")}`);
        grad.addColorStop(0.55, `${shardColor}${Math.round(alpha * 85).toString(16).padStart(2, "0")}`);
        grad.addColorStop(1, "rgba(15, 23, 56, 0.24)");
        ctx.fillStyle = grad;
        ctx.fill();

        // Crisp specular glass rim edge
        ctx.strokeStyle =
          glint > 0.45
            ? `rgba(224, 242, 254, ${(alpha * 0.95).toFixed(3)})`
            : `rgba(125, 211, 252, ${(alpha * 0.62).toFixed(3)})`;
        ctx.lineWidth = glint > 0.45 ? 1.4 : 0.9;
        ctx.stroke();

        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [shardColor, accentColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block w-full h-full ${className}`}
    />
  );
}

export default AeroShardsCanvas;
