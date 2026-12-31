"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import type { SiteRatingSummary } from "@/data/types";
import { useUserAuth } from "../UserAuthProvider";
import { GoogleMark } from "../UserAuthMenu";

const MOODS = [
  { label: "ต้องปรับปรุง", emoji: "😣", color: "#fb7185" },
  { label: "พอใช้ได้", emoji: "🙂", color: "#fb923c" },
  { label: "ดีเลย", emoji: "😊", color: "#fbbf24" },
  { label: "ชอบมาก", emoji: "🤩", color: "#34d399" },
  { label: "สุดยอด!", emoji: "🏆", color: "#69beff" },
];

/**
 * React Bits <PeekRating /> — 5-star interactive rating micro-widget with peeking mood bubble.
 * Login-gated (Google users only) with live average score from /api/site-rating.
 */
export function PeekRating({ className = "" }: { className?: string }) {
  const { user, configured, signInWithGoogle } = useUserAuth();
  const [summary, setSummary] = useState<SiteRatingSummary>({
    average: 0,
    count: 0,
    userRating: null,
  });
  const [hoverStar, setHoverStar] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const [showAuthTip, setShowAuthTip] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/site-rating", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: (SiteRatingSummary & { ok?: boolean }) | null) => {
        if (active && d?.ok) {
          setSummary({ average: d.average, count: d.count, userRating: d.userRating });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [user?.id]);

  const activeStar = hoverStar || summary.userRating || 0;
  const mood = activeStar > 0 ? MOODS[activeStar - 1] : null;

  const handleRate = async (star: number) => {
    if (!user) {
      setShowAuthTip(true);
      window.setTimeout(() => setShowAuthTip(false), 3800);
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/site-rating", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stars: star }),
      });
      const data = (await res.json()) as SiteRatingSummary & { ok?: boolean };
      if (data.ok) {
        setSummary({
          average: data.average,
          count: data.count,
          userRating: data.userRating,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`relative inline-flex flex-col items-center gap-2 ${className}`}>
      {/* Peeking Mood Pill */}
      <div className="h-7 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {mood ? (
            <motion.div
              key={activeStar}
              initial={{ opacity: 0, y: 8, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.9 }}
              transition={{ duration: 0.16 }}
              className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/[0.08] border border-white/15 text-xs font-bold text-white"
            >
              <span>{mood.emoji}</span>
              <span style={{ color: mood.color }}>{mood.label}</span>
            </motion.div>
          ) : (
            <span className="text-[11px] font-semibold text-[#94a3b8]">ให้คะแนนเว็บไซต์</span>
          )}
        </AnimatePresence>
      </div>

      {/* 5 Star Row */}
      <div
        onMouseLeave={() => setHoverStar(0)}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/[0.11] backdrop-blur-xl"
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= activeStar;
          return (
            <motion.button
              key={star}
              type="button"
              disabled={submitting}
              onMouseEnter={() => setHoverStar(star)}
              onClick={() => void handleRate(star)}
              whileHover={{ scale: 1.24, y: -2 }}
              whileTap={{ scale: 0.92 }}
              aria-label={`ให้ ${star} ดาว`}
              className="p-0.5 cursor-pointer focus-visible:outline-none disabled:opacity-60"
            >
              <Star
                className={`w-5 h-5 transition-colors ${
                  filled
                    ? "text-amber-300 fill-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.7)]"
                    : "text-white/25 hover:text-amber-200/70"
                }`}
              />
            </motion.button>
          );
        })}

        {summary.count > 0 && (
          <span className="ml-1.5 pl-2 border-l border-white/15 font-mono text-[11px] text-[#cbd5e1] tabular-nums">
            <strong className="text-amber-200">{summary.average.toFixed(1)}</strong>
            <span className="text-[#7e85a3] ml-1">({summary.count})</span>
          </span>
        )}
      </div>

      <AnimatePresence>
        {showAuthTip && !user && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#090d1c]/95 border border-white/15 text-[11px] text-[#cbd5e1] shadow-xl"
          >
            <span>ล็อกอิน Google เพื่อร่วมให้คะแนน</span>
            {configured && (
              <button
                type="button"
                onClick={() => signInWithGoogle()}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white text-[#090b12] font-bold cursor-pointer"
              >
                <GoogleMark className="w-3 h-3" />
                <span>ล็อกอิน</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default PeekRating;
