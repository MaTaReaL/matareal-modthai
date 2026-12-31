"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bell, CheckCheck, Sparkles } from "lucide-react";
import { MODS } from "@/data/mods";
import { getUpdatedModFeed } from "@/lib/updates";
import RubberSegment from "./reactbits/RubberSegment";
import GradientText from "./reactbits/GradientText";
import StarBorder from "./reactbits/StarBorder";

const SEEN_STORAGE_KEY = "mr_seen_mod_updates_v1";

export function UpdateBell() {
  const [open, setOpen] = useState(false);
  const [filterTab, setFilterTab] = useState<"all" | "unread">("all");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const feed = useMemo(() => getUpdatedModFeed(MODS), []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SEEN_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSeenIds(parsed.filter((x): x is string => typeof x === "string"));
        }
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!open) {
      setHoveredIdx(null);
      return;
    }

    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const seenSet = useMemo(() => new Set(seenIds), [seenIds]);

  const unreadItems = useMemo(
    () => feed.filter((item) => item.update.isActiveBadge && !seenSet.has(item.update.id)),
    [feed, seenSet]
  );

  const unreadCount = hydrated ? unreadItems.length : 0;

  const displayedItems = useMemo(() => {
    const base = filterTab === "unread" ? unreadItems : feed;
    return base.slice(0, 8);
  }, [filterTab, unreadItems, feed]);

  const persistSeen = (nextIds: string[]) => {
    const unique = Array.from(new Set(nextIds)).slice(-60);
    setSeenIds(unique);
    try {
      localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(unique));
    } catch {
      // ignore storage errors
    }
  };

  const markSingleRead = (id: string) => {
    persistSeen([...seenIds, id]);
    setOpen(false);
  };

  const markAllRead = () => {
    persistSeen([...seenIds, ...feed.map((item) => item.update.id)]);
  };

  if (feed.length === 0) return null;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="แจ้งเตือนอัปเดตม็อด"
        title="แจ้งเตือนอัปเดตม็อด"
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`relative inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border text-xs font-semibold transition-all duration-200 cursor-pointer ${
          open || unreadCount > 0
            ? "bg-gradient-to-r from-[#0e7ce8]/26 to-[#6d3ef8]/26 hover:from-[#0e7ce8]/38 hover:to-[#6d3ef8]/38 border-[#69beff]/55 text-white shadow-[0_0_24px_-8px_rgba(105,190,255,0.7)]"
            : "bg-white/[0.06] hover:bg-white/[0.12] border-white/[0.11] text-[#c5c9de] hover:text-white"
        }`}
      >
        <Bell
          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
            unreadCount > 0 ? "text-[#69beff]" : "text-[#a4aac4]"
          }`}
        />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[17px] h-[17px] px-1 rounded-full text-[9.5px] font-bold bg-gradient-to-tr from-[#0070d1] to-[#69beff] text-white tabular-nums shadow ring-2 ring-[#070914]">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#69beff] opacity-40" />
            <span className="relative">{unreadCount}</span>
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="รายการอัปเดตม็อดล่าสุด"
            initial={{ opacity: 0, y: 12, scale: 0.95, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 8, scale: 0.96, filter: "blur(6px)" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-3 right-3 top-[74px] sm:absolute sm:left-auto sm:top-auto sm:right-0 sm:mt-3 sm:w-[420px] rounded-[26px] bg-[#070b18]/92 border border-white/[0.15] shadow-[0_34px_90px_-18px_rgba(0,0,0,0.96),0_0_48px_-14px_rgba(105,190,255,0.32)] backdrop-blur-3xl overflow-hidden z-50"
          >
            {/* Prismatic top specular hairline + soft ambient glow */}
            <div
              aria-hidden="true"
              className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#69beff]/90 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-24 bg-[radial-gradient(ellipse_at_50%_0%,rgba(105,190,255,0.16),transparent_70%)]"
            />

            {/* Header */}
            <div className="relative px-4 pt-4 pb-3 border-b border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#69beff]/25 to-[#8b5cf6]/25 border border-[#69beff]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#7dd3fc]" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold leading-tight">
                      <GradientText colors={["#ffffff", "#7dd3fc", "#c4b5fd", "#ffffff"]}>
                        อัปเดตม็อดล่าสุด
                      </GradientText>
                    </p>
                    <p className="text-[10.5px] text-[#94a3b8]">
                      ติดตามเวอร์ชันใหม่และแก้บัคครบทุกเกม
                    </p>
                  </div>
                </div>

                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-[#69beff]/20 border border-white/[0.12] hover:border-[#69beff]/45 text-[10.5px] font-semibold text-[#bae6fd] hover:text-white transition cursor-pointer"
                  >
                    <CheckCheck className="w-3 h-3" />
                    <span>อ่านทั้งหมด</span>
                  </button>
                )}
              </div>

              <RubberSegment
                ariaLabel="กรองรายการแจ้งเตือน"
                value={filterTab}
                onChange={(next) => {
                  setFilterTab(next);
                  setHoveredIdx(null);
                }}
                size="sm"
                options={[
                  { value: "all" as const, label: "ทั้งหมด", badge: feed.length },
                  { value: "unread" as const, label: "ยังไม่อ่าน", badge: unreadCount },
                ]}
              />
            </div>

            {/* Notification List with Smooth Hover Blur-Focus */}
            <div
              onMouseLeave={() => setHoveredIdx(null)}
              className="max-h-[410px] overflow-y-auto p-2.5 space-y-1.5"
            >
              {displayedItems.length === 0 ? (
                <div className="py-12 text-center space-y-1.5">
                  <div className="w-10 h-10 mx-auto rounded-full bg-emerald-500/12 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                    <CheckCheck className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-white">อ่านครบทุกรายการแล้ว</p>
                  <p className="text-[11px] text-[#8f95b5]">ไม่มีอัปเดตใหม่ที่ยังไม่ได้เปิดดู</p>
                </div>
              ) : (
                displayedItems.map((item, idx) => {
                  const isUnread = item.update.isActiveBadge && !seenSet.has(item.update.id);
                  const isBlurred = hoveredIdx !== null && hoveredIdx !== idx;
                  const isFocused = hoveredIdx === idx;

                  return (
                    <motion.div
                      key={item.update.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{
                        opacity: isBlurred ? 0.42 : 1,
                        y: 0,
                        scale: isFocused ? 1.015 : isBlurred ? 0.985 : 1,
                        filter: isBlurred ? "blur(1.8px)" : "blur(0px)",
                      }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      onMouseEnter={() => setHoveredIdx(idx)}
                    >
                      <Link
                        href={`/mods/${item.slug}`}
                        onClick={() => markSingleRead(item.update.id)}
                        className={`relative flex items-start gap-3 p-2.5 rounded-2xl border transition-all overflow-hidden group ${
                          isUnread
                            ? "bg-gradient-to-r from-[#69beff]/[0.12] via-[#8b5cf6]/[0.06] to-white/[0.02] border-[#69beff]/35 hover:border-[#69beff]/65"
                            : "bg-white/[0.025] hover:bg-white/[0.07] border-white/[0.06] hover:border-white/[0.18]"
                        }`}
                      >
                        {/* Left glow bar for unread */}
                        {isUnread && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-gradient-to-b from-[#69beff] to-[#a78bfa] shadow-[0_0_10px_#69beff]"
                          />
                        )}

                        {/* Crisp 16:9 Cover with Glass Version Overlay */}
                        <div className="relative w-[88px] aspect-video rounded-xl overflow-hidden bg-black ring-1 ring-white/15 shrink-0 mt-0.5">
                          <Image
                            src={item.cover}
                            alt={item.gameTitle}
                            fill
                            sizes="88px"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                          <span className="absolute bottom-1 right-1 px-1.5 py-[1px] rounded-md bg-[#070b18]/85 backdrop-blur-md border border-[#69beff]/45 font-mono text-[9.5px] font-bold text-[#bae6fd] leading-tight">
                            {item.update.version}
                          </span>
                        </div>

                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-white group-hover:text-[#7dd3fc] transition truncate flex items-center gap-1.5">
                              {isUnread && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#69beff] shadow-[0_0_8px_#69beff] shrink-0" />
                              )}
                              <span className="truncate">{item.gameTitle}</span>
                            </span>
                            {item.update.previousVersion && (
                              <span className="font-mono text-[9.5px] font-semibold text-emerald-300 bg-emerald-500/14 border border-emerald-400/30 px-1.5 py-0.5 rounded-full shrink-0 tabular-nums">
                                {item.update.previousVersion} → {item.update.version}
                              </span>
                            )}
                          </div>

                          <p className="text-[11px] text-[#cbd5e1] line-clamp-2 leading-relaxed">
                            {item.update.summary}
                          </p>

                          <div className="flex items-center justify-between text-[10px] text-[#7e85a3] pt-0.5">
                            <span>{item.update.dateLabel}</span>
                            <span className="inline-flex items-center gap-0.5 text-[#7dd3fc] font-semibold group-hover:translate-x-0.5 transition-transform">
                              <span>เปิดดู</span>
                              <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer shortcut */}
            <div className="px-3.5 py-3 border-t border-white/[0.08] bg-white/[0.015]">
              <StarBorder
                as={Link}
                href="/mods?updated=1"
                onClick={() => setOpen(false)}
                color="#69beff"
                speed="5s"
                thickness={1.2}
                radiusClass="rounded-full"
                className="w-full"
                innerClassName="bg-white/[0.05] hover:bg-white/[0.11] text-[#d8e7ff] hover:text-white py-2 px-4 text-[11.5px] font-semibold gap-1.5 transition-colors"
              >
                <span>ดูม็อดอัปเดตทั้งหมดในคลัง</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#69beff]" />
              </StarBorder>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
