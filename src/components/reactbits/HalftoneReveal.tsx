"use client";

import { useEffect, useRef, useState } from "react";

interface HalftoneRevealProps {
  src: string;
  alt: string;
  className?: string;
  dotColor?: string;
  dotSpacing?: number;
  revealRadius?: number;
  autoRevealOnView?: boolean;
}

/**
 * React Bits <HalftoneReveal />:
 * Renders transparent character .png (or game artwork) through an interactive halftone dot matrix
 * that resolves smoothly into full crisp color on scroll reveal and around the user's cursor.
 */
export function HalftoneReveal({
  src,
  alt,
  className = "",
  dotColor = "#69beff",
  dotSpacing = 7,
  revealRadius = 150,
  autoRevealOnView = true,
}: HalftoneRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, inside: false });
  const progressRef = useRef(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let alive = true;
    let raf = 0;
    let inView = false;
    let imgData: ImageData | null = null;
    let imgW = 0;
    let imgH = 0;

    const img = new Image();
    img.crossOrigin = "anonymous";

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });

    const prepare = () => {
      if (!img.naturalWidth || !offCtx) return;
      const cw = Math.max(1, container.clientWidth);
      const ch = Math.max(1, container.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fit image inside container preserving aspect ratio (ideal for transparent character PNGs!)
      const scale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
      imgW = Math.max(1, Math.round(img.naturalWidth * scale));
      imgH = Math.max(1, Math.round(img.naturalHeight * scale));
      offscreen.width = imgW;
      offscreen.height = imgH;
      offCtx.clearRect(0, 0, imgW, imgH);
      offCtx.drawImage(img, 0, 0, imgW, imgH);
      try {
        imgData = offCtx.getImageData(0, 0, imgW, imgH);
      } catch {
        imgData = null;
      }
      setLoaded(true);
    };

    const draw = () => {
      raf = 0;
      if (!alive || !img.naturalWidth) return;
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      ctx.clearRect(0, 0, cw, ch);

      const targetP = inView && autoRevealOnView ? 1 : 0;
      progressRef.current += (targetP - progressRef.current) * 0.065;
      const p = progressRef.current;

      const ox = (cw - imgW) / 2;
      const oy = (ch - imgH) / 2;

      // Draw crisp base image revealed by scroll progress + pointer spotlight
      ctx.save();
      ctx.globalAlpha = Math.max(0.18, p);
      ctx.drawImage(img, ox, oy, imgW, imgH);
      ctx.restore();

      // Overlay halftone dots over unrevealed / edge zones + stylized comic accent around pointer
      if (imgData && (p < 0.995 || pointerRef.current.inside)) {
        const data = imgData.data;
        const step = Math.max(4, dotSpacing);
        const mx = pointerRef.current.x * cw;
        const my = pointerRef.current.y * ch;

        ctx.fillStyle = dotColor;
        for (let y = 0; y < imgH; y += step) {
          for (let x = 0; x < imgW; x += step) {
            const idx = (y * imgW + x) * 4;
            const alpha = data[idx + 3] / 255;
            if (alpha < 0.15) continue;
            const lum = (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255;
            const sx = ox + x;
            const sy = oy + y;
            const dist = Math.hypot(sx - mx, sy - my);
            const hoverBoost = pointerRef.current.inside
              ? Math.max(0, 1 - dist / revealRadius)
              : 0;
            const waveReveal = (1 - p) * 0.85 + hoverBoost * 0.32;
            const r = (step * 0.44) * (0.25 + lum * 0.75) * waveReveal * alpha;
            if (r > 0.45) {
              ctx.globalAlpha = Math.min(0.82, alpha * waveReveal);
              ctx.beginPath();
              ctx.arc(sx, sy, r, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      if (Math.abs(targetP - p) > 0.004 || pointerRef.current.inside) {
        raf = requestAnimationFrame(draw);
      }
    };

    const wake = () => {
      if (!raf && alive) raf = requestAnimationFrame(draw);
    };

    img.onload = () => {
      if (!alive) return;
      prepare();
      wake();
    };
    img.src = src;

    const ro = new ResizeObserver(() => {
      prepare();
      wake();
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        wake();
      },
      { threshold: 0.2 }
    );
    io.observe(container);

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerRef.current = {
        x: (e.clientX - rect.left) / Math.max(1, rect.width),
        y: (e.clientY - rect.top) / Math.max(1, rect.height),
        inside: true,
      };
      wake();
    };
    const onLeave = () => {
      pointerRef.current.inside = false;
      wake();
    };

    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
    };
  }, [src, dotColor, dotSpacing, revealRadius, autoRevealOnView]);

  return (
    <div
      ref={containerRef}
      aria-label={alt}
      role="img"
      className={`relative overflow-hidden select-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        className={`w-full h-full block transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

export default HalftoneReveal;
