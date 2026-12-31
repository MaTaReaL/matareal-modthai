"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, Sparkles, Sun, X } from "lucide-react";
import type { GalleryImage } from "@/data/types";

interface MorphSliderProps {
  images: GalleryImage[];
  initialIndex?: number;
  /** When true, blurs gallery screenshots with golden "ทางสว่าง" 18+ unlock overlay */
  censored?: boolean;
  onRequestAgeVerify?: () => void;
}

/**
 * React Bits <MorphSlider /> — Smooth morphing gallery slider controlled strictly by mouse wheel
 * & touch swipe (zero prev/next arrow buttons).
 */
export function MorphSlider({
  images,
  initialIndex = 0,
  censored = false,
  onRequestAgeVerify,
}: MorphSliderProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef<number>(0);
  const touchStartX = useRef<number | null>(null);

  const count = images.length;
  const safeIndex = count > 0 ? ((activeIndex % count) + count) % count : 0;
  const current = images[safeIndex];

  const step = useCallback(
    (dir: number) => {
      if (count <= 1) return;
      setDirection(dir >= 0 ? 1 : -1);
      setActiveIndex((prev) => (prev + (dir >= 0 ? 1 : -1) + count) % count);
    },
    [count]
  );

  // Wheel-only navigation when hovering the MorphSlider stage
  useEffect(() => {
    const el = stageRef.current;
    if (!el || count <= 1) return;

    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 6) return;
      e.preventDefault();
      e.stopPropagation();
      const now = performance.now();
      if (now - wheelLockRef.current < 240) return;
      wheelLockRef.current = now;
      step(delta > 0 ? 1 : -1);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [count, step]);

  // Wheel-only navigation inside fullscreen lightbox too
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    const el = lightboxRef.current;
    const onWheel = (e: WheelEvent) => {
      if (count <= 1) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 6) return;
      e.preventDefault();
      const now = performance.now();
      if (now - wheelLockRef.current < 240) return;
      wheelLockRef.current = now;
      step(delta > 0 ? 1 : -1);
    };

    window.addEventListener("keydown", onKey);
    el?.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKey);
      el?.removeEventListener("wheel", onWheel);
    };
  }, [lightboxOpen, count, step]);

  if (!count || !current) {
    return (
      <div className="glass-panel rounded-2xl p-8 text-center text-xs text-[#64748B]">
        ไม่มีรูปภาพเพิ่มเติม
      </div>
    );
  }

  return (
    <>
      <div className="glass-panel rounded-2xl p-2 sm:p-3 space-y-3 border border-white/10">
        {/* Main Morphing 16:9 Stage (Scroll-wheel & swipe only, ZERO arrow buttons) */}
        <div
          ref={stageRef}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const start = touchStartX.current;
            const end = e.changedTouches[0]?.clientX ?? null;
            touchStartX.current = null;
            if (start !== null && end !== null && Math.abs(end - start) > 36 && count > 1) {
              step(end < start ? 1 : -1);
            }
          }}
          className="relative aspect-video w-full rounded-xl overflow-hidden bg-black group select-none"
        >
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.div
              key={`${current.src}-${safeIndex}`}
              custom={direction}
              initial={{
                opacity: 0,
                scale: 1.07,
                filter: "blur(10px)",
                x: direction > 0 ? 36 : -36,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
                x: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.94,
                filter: "blur(10px)",
                x: direction > 0 ? -36 : 36,
              }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-0 ${censored ? "cursor-default" : "cursor-zoom-in"}`}
              onClick={() => {
                if (!censored) setLightboxOpen(true);
              }}
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 860px"
                className={`object-cover transition-all duration-500 ${
                  censored ? "blur-2xl scale-110 brightness-[0.38] saturate-75" : ""
                }`}
                priority={safeIndex === 0}
              />
            </motion.div>
          </AnimatePresence>

          {/* Clean NSFW Censor Overlay */}
          {censored && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-5 text-center bg-[#090611]/75 backdrop-blur-md">
              <span className="px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-400/50 font-mono text-xs font-extrabold text-rose-200 mb-3 shadow-[0_0_28px_rgba(244,63,94,0.4)]">
                NSFW
              </span>
              <p className="font-display text-sm sm:text-base font-bold text-white">
                ภาพถูกเซนเซอร์ไว้
              </p>
              <p className="mt-1 text-xs text-[#b4acc4] max-w-xs">
                ปิดเซนเซอร์ NSFW เพื่อดูภาพชัดเจนทั้งหมด
              </p>
              {onRequestAgeVerify && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRequestAgeVerify();
                  }}
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 text-white font-display text-xs sm:text-sm font-bold shadow-[0_0_28px_rgba(244,63,94,0.5)] hover:brightness-110 active:scale-95 transition cursor-pointer"
                >
                  <span>ปิดเซนเซอร์ NSFW</span>
                </button>
              )}
            </div>
          )}

          {/* Fullscreen zoom button (hidden while censored) */}
          {!censored && (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="ขยายเต็มจอ"
              className="absolute top-3 right-3 z-20 w-8 h-8 rounded-xl bg-black/65 hover:bg-[#38BDF8] text-white border border-white/15 flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Compact counter badge */}
          <div className="absolute bottom-3 right-3 z-20 pointer-events-none flex items-center gap-2">
            {current.showCaption && current.caption && !censored && (
              <span className="hidden sm:inline-block max-w-md truncate px-2.5 py-1 rounded-lg bg-black/72 border border-white/10 text-[11px] text-white/90">
                {current.caption}
              </span>
            )}
            <span className="shrink-0 font-mono text-[11px] px-2.5 py-1 rounded-lg bg-black/78 border border-white/12 text-white/95">
              {safeIndex + 1} / {count}
            </span>
          </div>
        </div>

        {/* Morphing progress strip + clickable thumbnail strip (NO prev/next arrow buttons) */}
        {count > 1 && (
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-1.5 px-1">
              {images.map((img, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={`dot-${img.src}-${idx}`}
                    type="button"
                    onClick={() => {
                      setDirection(idx > safeIndex ? 1 : -1);
                      setActiveIndex(idx);
                    }}
                    aria-label={`ภาพที่ ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "w-7 bg-gradient-to-r from-[#69beff] to-[#a78bfa]"
                        : "w-1.5 bg-white/22 hover:bg-white/45"
                    }`}
                  />
                );
              })}
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {images.map((img, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={`thumb-${img.src}-${idx}`}
                    type="button"
                    onClick={() => {
                      setDirection(idx > safeIndex ? 1 : -1);
                      setActiveIndex(idx);
                    }}
                    className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer focus:outline-none ${
                      isSelected
                        ? "border-[#69beff] opacity-100 scale-[1.02]"
                        : "border-white/10 opacity-55 hover:opacity-95"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="150px"
                      className={`object-cover ${censored ? "blur-md brightness-50 scale-110" : ""}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Wheel-only Fullscreen Lightbox (ZERO arrow buttons) */}
      <AnimatePresence>
        {lightboxOpen && !censored && (
          <motion.div
            ref={lightboxRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="ปิด"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={`lb-${current.src}-${safeIndex}`}
                initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                transition={{ duration: 0.24 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-6xl aspect-video rounded-2xl overflow-hidden border border-white/15 bg-black"
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-3 flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs text-white/90 max-w-4xl text-center"
            >
              <span className="font-mono opacity-85">
                {safeIndex + 1} / {count}
              </span>
              {current.showCaption && current.caption && (
                <>
                  <span className="opacity-45">•</span>
                  <span>{current.caption}</span>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default MorphSlider;
