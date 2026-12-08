"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bell, CheckCheck, RefreshCw } from "lucide-react";
import { MODS } from "@/data/mods";
import { getUpdatedModFeed } from "@/lib/updates";

const SEEN_STORAGE_KEY = "mr_seen_mod_updates_v1";

export function UpdateBell() {
  const [open, setOpen] = useState(false);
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
    if (!open) return;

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
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`relative inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl border text-xs font-semibold transition cursor-pointer ${
          open || unreadCount > 0
            ? "bg-[#ff4d8d]/15 hover:bg-[#ff4d8d]/24 border-[#ff4d8d]/45 text-white"
            : "bg-white/[0.05] hover:bg-white/[0.09] border-white/12 text-[#d5cedc] hover:text-white"
        }`}
      >
        <Bell className={`w-4 h-4 shrink-0 ${unreadCount > 0 ? "text-[#ff85b2]" : "text-[#b4acc0]"}`} />
        <span className="hidden md:inline">อัปเดต</span>
        {unreadCount > 0 && (
          <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold bg-[#ff4d8d] text-white tabular-nums">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="รายการอัปเดตม็อดล่าสุด"
          className="fixed left-3 right-3 top-[60px] sm:absolute sm:left-auto sm:top-auto sm:right-0 sm:mt-2 sm:w-[380px] rounded-2xl bg-[#110e16]/98 border border-white/15 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.88)] backdrop-blur-xl overflow-hidden z-50"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 text-[#ff77a9]" />
              <span className="text-xs font-bold text-white">อัปเดตม็อดล่าสุด</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.07] text-[#cbc5d0] tabular-nums">
                {feed.length}
              </span>
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#ff9ec2] hover:text-white transition cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                อ่านทั้งหมด
              </button>
            )}
          </div>

          {/* List */}
          <div className="max-h-[380px] overflow-y-auto divide-y divide-white/[0.06]">
            {feed.slice(0, 8).map((item) => {
              const isUnread = item.update.isActiveBadge && !seenSet.has(item.update.id);
              return (
                <Link
                  key={item.update.id}
                  href={`/mods/${item.slug}`}
                  onClick={() => markSingleRead(item.update.id)}
                  className={`flex items-start gap-3 p-3.5 hover:bg-white/[0.05] transition group ${
                    isUnread ? "bg-[#ff4d8d]/[0.05]" : ""
                  }`}
                >
                  <div className="relative w-16 aspect-video rounded-lg overflow-hidden bg-black border border-white/10 shrink-0 mt-0.5">
                    <Image
                      src={item.cover}
                      alt={item.gameTitle}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white group-hover:text-[#ff77a9] transition truncate flex items-center gap-1.5">
                        {isUnread && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d8d] shrink-0" />
                        )}
                        <span className="truncate">{item.gameTitle}</span>
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-400/15 text-amber-200 border border-amber-300/35 shrink-0 tabular-nums">
                        {item.update.previousVersion
                          ? `${item.update.previousVersion} → ${item.update.version}`
                          : item.update.version}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#cbc5d0] line-clamp-2 leading-relaxed">
                      {item.update.summary}
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-[#8a8293] pt-0.5">
                      <span>อัปเดต {item.update.dateLabel}</span>
                      <span className="inline-flex items-center gap-0.5 text-[#ff9ec2] font-semibold group-hover:translate-x-0.5 transition-transform">
                        ดูรายละเอียด
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
