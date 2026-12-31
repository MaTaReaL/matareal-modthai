"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, Sparkles, Sun, X } from "lucide-react";
import type { GalleryImage } from "@/data/types";
import { MorphSlider } from "@/components/reactbits/MorphSlider";

interface MediaStageProps {
  images: GalleryImage[];
  initialIndex?: number;
  /** "carousel" = wheel-only MorphSlider (Overview), "showcase" = full-width vertical stack */
  variant?: "carousel" | "showcase";
  /** When true, blurs gallery screenshots (18+) until age verified */
  censored?: boolean;
  onRequestAgeVerify?: () => void;
}

export function MediaStage({
  images,
  initialIndex = 0,
  variant = "carousel",
  censored = false,
  onRequestAgeVerify,
}: MediaStageProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef<number>(0);

  const safeIndex = Math.min(activeIndex, Math.max(0, images.length - 1));
  const current = images[safeIndex];

  const openAt = (idx: number) => {
    if (censored) {
      onRequestAgeVerify?.();
      return;
    }
    setActiveIndex(idx);
    setLightboxOpen(true);
  };

  const step = useCallback(
    (dir: number) => {
      if (images.length <= 1) return;
      setActiveIndex((prev) => (prev + dir + images.length) % images.length);
    },
    [images.length]
  );

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    const el = lightboxRef.current;
    const onWheel = (e: WheelEvent) => {
      if (images.length <= 1) return;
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
  }, [lightboxOpen, images.length, step]);

  if (!images.length) {
    return (
      <div className="glass-panel rounded-2xl p-8 text-center text-xs text-[#64748B]">
        ไม่มีรูปภาพเพิ่มเติม
      </div>
    );
  }

  // Overview carousel uses pure wheel-only React Bits MorphSlider (zero arrow buttons)
  if (variant === "carousel") {
    return (
      <MorphSlider
        images={images}
        initialIndex={initialIndex}
        censored={censored}
        onRequestAgeVerify={onRequestAgeVerify}
      />
    );
  }

  return (
    <>
      {censored && (
        <div className="mb-6 rounded-3xl border border-rose-400/35 bg-gradient-to-r from-rose-500/14 via-[#120914]/92 to-[#0b0d18] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="px-2.5 h-10 rounded-xl bg-rose-500/20 border border-rose-400/50 flex items-center justify-center font-mono text-xs font-extrabold text-rose-200 shrink-0">
              NSFW
            </span>
            <div>
              <p className="font-display text-sm sm:text-base font-bold text-white">
                ภาพถูกเซนเซอร์ไว้ (NSFW)
              </p>
              <p className="text-xs text-[#b4acc4]">
                ปิดเซนเซอร์ NSFW เพื่อดูภาพชัดเจนทั้งหมด
              </p>
            </div>
          </div>
          {onRequestAgeVerify && (
            <button
              type="button"
              onClick={onRequestAgeVerify}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 text-white font-display text-xs font-bold shadow-[0_0_24px_rgba(244,63,94,0.45)] hover:brightness-110 active:scale-95 transition cursor-pointer"
            >
              <span>ปิดเซนเซอร์ NSFW</span>
            </button>
          )}
        </div>
      )}

      <div className="space-y-6 sm:space-y-8">
        {images.map((img, idx) => (
          <figure
            key={`${img.src}-${idx}`}
            className="glass-panel rounded-2xl overflow-hidden border border-white/10 group"
          >
            <div
              onClick={() => openAt(idx)}
              className={`relative w-full bg-black overflow-hidden ${
                censored ? "cursor-pointer" : "cursor-zoom-in"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={1920}
                height={1080}
                sizes="(max-width: 1260px) 100vw, 1260px"
                style={{ width: "100%", height: "auto" }}
                className={`block transition-all duration-300 ${
                  censored
                    ? "blur-2xl scale-105 brightness-[0.38]"
                    : "group-hover:scale-[1.008]"
                }`}
                priority={idx === 0}
              />
              {!censored && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openAt(idx);
                  }}
                  aria-label="เปิดดูภาพเต็มหน้าจอ"
                  className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg bg-black/70 hover:bg-[#38BDF8] text-white border border-white/15 inline-flex items-center gap-1.5 text-[11px] font-semibold opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>ขยายเต็มจอ</span>
                </button>
              )}
            </div>
            {img.showCaption && img.caption && !censored && (
              <figcaption className="px-4 py-3 bg-[#100d15] border-t border-white/[0.08] flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-[#e6e0ec]">
                {img.tag && (
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#38BDF8]/18 text-[#7fd2ff] border border-[#38BDF8]/35 shrink-0">
                    {img.tag}
                  </span>
                )}
                <span>{img.caption}</span>
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {/* Wheel-only Fullscreen Lightbox (ZERO arrow buttons) */}
      <AnimatePresence>
        {lightboxOpen && !censored && current && (
          <motion.div
            ref={lightboxRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-3 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="ปิด"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-[#38BDF8] text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl aspect-video rounded-xl overflow-hidden border border-white/15 bg-black"
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </motion.div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-3 flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs text-white/90 max-w-4xl text-center"
            >
              <span className="font-mono opacity-85">
                {safeIndex + 1}/{images.length}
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
