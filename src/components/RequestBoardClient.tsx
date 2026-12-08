"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Crown,
  Download,
  ExternalLink,
  Loader2,
  MessageSquarePlus,
  PenLine,
  Search,
  Send,
  ThumbsUp,
  Trash2,
  UserCheck,
  Wrench,
  XCircle,
} from "lucide-react";
import type { ModRequestItem, ModRequestStatus } from "@/data/types";
import type { SteamLookupResult } from "@/app/api/steam-lookup/route";
import { MODS } from "@/data/mods";
import { SteamLogo } from "./BrandIcons";

interface RequestBoardClientProps {
  initialRequests: ModRequestItem[];
  initialVotedIds?: string[];
  isAdmin: boolean;
}

const STATUS_META: Record<
  ModRequestStatus,
  {
    badge: string;
    card: string;
    noteBox: string;
    description: string;
    icon: React.ReactNode;
    label: string;
  }
> = {
  รอพิจารณา: {
    badge:
      "bg-white/14 text-white border-white/30 shadow-[0_2px_12px_rgba(255,255,255,0.08)]",
    card: "border-l-4 border-l-white/30",
    noteBox: "bg-white/[0.04] border-white/10 text-[#cbc5d0]",
    description: "อยู่ระหว่างตรวจสอบข้อมูลตัวเกมและความเป็นไปได้ในการทำม็อดภาษาไทย",
    icon: <Clock className="w-4 h-4 shrink-0" />,
    label: "รอพิจารณา",
  },
  กำลังทำ: {
    badge:
      "bg-gradient-to-r from-sky-500 to-blue-600 text-white border-sky-300/60 shadow-[0_4px_18px_-2px_rgba(14,165,233,0.55)]",
    card: "border-sky-400/35 border-l-4 border-l-sky-400 bg-gradient-to-r from-sky-500/[0.07] via-transparent to-transparent",
    noteBox: "bg-sky-500/10 border-sky-400/25 text-sky-200",
    description: "มีเกมแล้ว และกำลังดำเนินการทำม็อดภาษาไทยอยู่ครับ",
    icon: <Wrench className="w-4 h-4 shrink-0" />,
    label: "กำลังทำม็อด",
  },
  ทำเสร็จแล้ว: {
    badge:
      "bg-gradient-to-r from-emerald-500 to-green-600 text-white border-emerald-300/60 shadow-[0_4px_18px_-2px_rgba(16,185,129,0.55)]",
    card: "border-emerald-400/40 border-l-4 border-l-emerald-400 bg-gradient-to-r from-emerald-500/[0.08] via-transparent to-transparent",
    noteBox: "bg-emerald-500/10 border-emerald-400/30 text-emerald-200",
    description: "จัดทำม็อดภาษาไทยเสร็จเรียบร้อยแล้ว พร้อมให้ดาวน์โหลดไปใช้งานครับ",
    icon: <CheckCircle2 className="w-4 h-4 shrink-0" />,
    label: "ทำเสร็จแล้ว",
  },
  มีคนทำแล้ว: {
    badge:
      "bg-gradient-to-r from-violet-500 to-purple-600 text-white border-violet-300/60 shadow-[0_4px_18px_-2px_rgba(139,92,246,0.55)]",
    card: "border-violet-400/40 border-l-4 border-l-violet-400 bg-gradient-to-r from-violet-500/[0.08] via-transparent to-transparent",
    noteBox: "bg-violet-500/10 border-violet-400/30 text-violet-200",
    description: "เกมนี้มีผู้พัฒนาท่านอื่นทำม็อดภาษาไทยไว้แล้วครับ สามารถกดปุ่มด้านข้างเพื่อไปยังม็อดที่มีอยู่ได้เลย",
    icon: <UserCheck className="w-4 h-4 shrink-0" />,
    label: "มีคนทำแล้ว",
  },
  ทำไม่ได้: {
    badge:
      "bg-gradient-to-r from-rose-500 to-red-600 text-white border-rose-300/60 shadow-[0_4px_18px_-2px_rgba(244,63,94,0.55)]",
    card: "border-rose-400/35 border-l-4 border-l-rose-500 bg-gradient-to-r from-rose-500/[0.07] via-transparent to-transparent",
    noteBox: "bg-rose-500/10 border-rose-400/30 text-rose-200",
    description: "ติดข้อจำกัดของตัวเกม จึงไม่สามารถทำม็อดภาษาไทยได้อย่างปลอดภัยครับ",
    icon: <XCircle className="w-4 h-4 shrink-0" />,
    label: "ทำไม่ได้",
  },
  ไม่มีเกม: {
    badge:
      "bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 border-amber-200/80 shadow-[0_4px_18px_-2px_rgba(245,158,11,0.55)]",
    card: "border-amber-400/35 border-l-4 border-l-amber-400 bg-gradient-to-r from-amber-500/[0.07] via-transparent to-transparent",
    noteBox: "bg-amber-500/10 border-amber-400/25 text-amber-200",
    description: "ผมไม่มีเกมนี้ครับ ยังไม่สามารถเข้าถึงตัวเกมเพื่อนำมาทำม็อดได้",
    icon: <Ban className="w-4 h-4 shrink-0" />,
    label: "ไม่มีเกม",
  },
};

const CANNOT_DO_PRESETS: { id: string; label: string; reason: string }[] = [
  {
    id: "anticheat",
    label: "ติด Anti-Cheat / กันแก้ไฟล์",
    reason: "ติดระบบ Anti-Cheat หรือระบบป้องกันการแก้ไขไฟล์ ไม่สามารถทำม็อดได้อย่างปลอดภัย",
  },
  {
    id: "encrypted",
    label: "เกมเข้ารหัสไฟล์หนาแน่น",
    reason: "ไฟล์เกมถูกเข้ารหัส/บีบอัดเฉพาะทาง ไม่สามารถแตกหรือแพ็กไฟล์กลับได้อย่างปลอดภัย",
  },
  {
    id: "drm",
    label: "ติด DRM / Denuvo",
    reason: "ติดระบบป้องกัน DRM / Denuvo ทำให้เข้าถึงไฟล์หรือฮุกข้อความในเกมไม่ได้",
  },
  {
    id: "structure",
    label: "โครงสร้าง / ฟอนต์ไม่รองรับ",
    reason: "โครงสร้างเอ็นจินหรือระบบฟอนต์ของเกมไม่รองรับการแสดงผลภาษาไทยได้อย่างสมบูรณ์",
  },
  {
    id: "online",
    label: "เกมออนไลน์ตรวจไฟล์ตลอด",
    reason: "เกมบังคับออนไลน์และตรวจสอบไฟล์กับเซิร์ฟเวอร์ตลอดเวลา ทำม็อดอย่างปลอดภัยไม่ได้",
  },
  {
    id: "hardcoded",
    label: "ข้อความฝังภาพ / ฮาร์ดโค้ดลึก",
    reason: "ข้อความส่วนใหญ่เป็นไฟล์รูปภาพหรือฮาร์ดโค้ดลึกในโค้ดเกม ทำให้แปลทั้งหมดไม่ได้",
  },
];

export function RequestBoardClient({
  initialRequests,
  initialVotedIds = [],
  isAdmin,
}: RequestBoardClientProps) {
  const [requests, setRequests] = useState<ModRequestItem[]>(initialRequests);
  const [filter, setFilter] = useState<"ทั้งหมด" | ModRequestStatus>("ทั้งหมด");
  const [visitorId, setVisitorId] = useState<string>("");
  const [votedIds, setVotedIds] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    for (const id of initialVotedIds) map[id] = true;
    return map;
  });

  useEffect(() => {
    try {
      let vid = localStorage.getItem("mt_voter_id") || "";
      if (!/^[A-Za-z0-9_-]{8,40}$/.test(vid)) {
        const bytes = new Uint8Array(10);
        crypto.getRandomValues(bytes);
        vid = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
        localStorage.setItem("mt_voter_id", vid);
      }
      setVisitorId(vid);

      const rawVoted = localStorage.getItem("mt_voted_requests");
      if (rawVoted) {
        const parsed = JSON.parse(rawVoted);
        if (Array.isArray(parsed)) {
          setVotedIds((prev) => {
            const next = { ...prev };
            for (const id of parsed) {
              if (typeof id === "string") next[id] = true;
            }
            return next;
          });
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const markVotedLocally = (id: string) => {
    setVotedIds((prev) => {
      const next = { ...prev, [id]: true };
      try {
        localStorage.setItem(
          "mt_voted_requests",
          JSON.stringify(Object.keys(next).filter((k) => next[k]))
        );
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  };

  // Steam lookup & submission state
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [lookupResults, setLookupResults] = useState<SteamLookupResult[]>([]);
  const [selectedGame, setSelectedGame] = useState<SteamLookupResult | null>(null);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Admin inline modal/reason state
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [completingId, setCompletingId] = useState<string | null>(null);
  const [completeSlug, setCompleteSlug] = useState("");
  const [existingModId, setExistingModId] = useState<string | null>(null);
  const [existingModUrl, setExistingModUrl] = useState("");
  const [existingModNote, setExistingModNote] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [adminMenuOverrides, setAdminMenuOverrides] = useState<Record<string, boolean>>({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const autoLookupTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 3500);
  };

  const isSteamUrlInput = (val: string) =>
    /(?:store\.steampowered\.com|steamcommunity\.com)\/app\/\d+/i.test(val);

  const handleSteamLookup = async (overrideQuery?: string) => {
    const q = (overrideQuery ?? query).trim();
    if (q.length < 2) {
      showToast("กรุณาพิมพ์ชื่อเกมหรือวางลิงก์ Steam");
      return null;
    }
    setSearching(true);
    setLookupResults([]);
    try {
      const res = await fetch(`/api/steam-lookup?q=${encodeURIComponent(q)}`);
      const data = (await res.json()) as {
        results?: SteamLookupResult[];
        exact?: boolean;
        error?: string;
      };
      const items = data.results || [];
      if (items.length === 1 && data.exact) {
        setSelectedGame(items[0]);
        setLookupResults([]);
        return items[0];
      } else if (items.length > 0) {
        setLookupResults(items);
        setSelectedGame(null);
        return null;
      } else {
        showToast(data.error || "ไม่พบเกมบน Steam สามารถกดส่งชื่อเกมเองได้เลยครับ");
        return null;
      }
    } catch {
      showToast("เชื่อมต่อ Steam ไม่สำเร็จ");
      return null;
    } finally {
      setSearching(false);
    }
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (autoLookupTimerRef.current) {
      clearTimeout(autoLookupTimerRef.current);
      autoLookupTimerRef.current = null;
    }
    const rawInput = query.trim();
    let resolvedGame = selectedGame;

    // Auto-resolve if user pasted a Steam URL and pressed submit without clicking lookup first
    if (!resolvedGame && isSteamUrlInput(rawInput)) {
      resolvedGame = await handleSteamLookup(rawInput);
    }

    const gameName = resolvedGame?.name || rawInput;
    if (gameName.length < 2) {
      showToast("กรุณาระบุชื่อเกมหรือดึงข้อมูลจากลิงก์ Steam ก่อนส่ง");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gameName,
          steamAppId: resolvedGame?.appId,
          steamUrl: resolvedGame?.steamUrl,
          headerImage: resolvedGame?.headerImage,
          priceLabel: resolvedGame?.priceLabel,
          releaseDate: resolvedGame?.releaseDate,
          note: note.trim() || undefined,
          visitorId: visitorId || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "ส่งคำขอไม่สำเร็จ");
        return;
      }
      setRequests((prev) => [data.item, ...prev]);
      setQuery("");
      setNote("");
      setSelectedGame(null);
      setLookupResults([]);
      showToast(`เสนอเกม "${data.item.gameName}" เรียบร้อยแล้ว`);
    } catch {
      showToast("เกิดข้อผิดพลาดระหว่างส่งคำขอ");
    } finally {
      setSubmitting(false);
    }
  };

  const handleVote = async (id: string) => {
    if (votedIds[id]) {
      showToast("คุณโหวตเกมนี้ไปแล้วครับ");
      return;
    }
    setBusyId(id);
    try {
      const res = await fetch("/api/requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "vote",
          id,
          visitorId: visitorId || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.alreadyVoted) {
          markVotedLocally(id);
        }
        showToast(data.error || "โหวตไม่สำเร็จ");
        return;
      }
      markVotedLocally(id);
      setRequests((prev) => prev.map((r) => (r.id === id ? data.item : r)));
      showToast("บันทึกโหวตสนับสนุนแล้ว");
    } finally {
      setBusyId(null);
    }
  };

  const handleAdminStatus = async (
    id: string,
    status: ModRequestStatus,
    adminReason?: string,
    modSlug?: string,
    externalModUrl?: string
  ) => {
    setBusyId(id);
    try {
      const res = await fetch("/api/requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "admin_status",
          id,
          status,
          adminReason,
          modSlug,
          externalModUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "อัปเดตสถานะไม่สำเร็จ");
        return;
      }
      setRequests((prev) => prev.map((r) => (r.id === id ? data.item : r)));
      setRejectingId(null);
      setRejectReason("");
      setCompletingId(null);
      setCompleteSlug("");
      setExistingModId(null);
      setExistingModUrl("");
      setExistingModNote("");
      setAdminMenuOverrides((prev) => ({
        ...prev,
        [id]: status === "รอพิจารณา",
      }));
      showToast(`เปลี่ยนสถานะเป็น "${status}" แล้ว`);
    } finally {
      setBusyId(null);
    }
  };

  const handleAdminDelete = async (id: string) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/requests?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        showToast("ลบรายการไม่สำเร็จ");
        return;
      }
      setRequests((prev) => prev.filter((r) => r.id !== id));
      showToast("ลบรายการเรียบร้อยแล้ว");
    } finally {
      setBusyId(null);
    }
  };

  const visibleRequests = useMemo(() => {
    const filtered =
      filter === "ทั้งหมด" ? requests : requests.filter((r) => r.status === filter);
    return [...filtered].sort((a, b) => {
      const ta = a.createdAtIso ? Date.parse(a.createdAtIso) : 0;
      const tb = b.createdAtIso ? Date.parse(b.createdAtIso) : 0;
      if (ta !== tb) return tb - ta;
      return 0;
    });
  }, [requests, filter]);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-7 pb-16 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-[#ff4d8d]/18 border border-white/12 hover:border-[#ff4d8d]/45 text-xs font-semibold text-white transition shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#ff77a9]" />
            <span>กลับหน้าหลัก</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                บอร์ดเสนอทำม็อดภาษาไทย
              </h1>
              {isAdmin && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400/20 text-amber-200 border border-amber-300/40">
                  <Crown className="w-3.5 h-3.5" />
                  มุมมองแอดมิน
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#9c94a6]">
              พิมพ์ชื่อเกมหรือวางลิงก์ Steam เพื่อดึงข้อมูลเกมและเสนอให้ทำม็อดภาษาไทย
            </p>
          </div>
        </div>
      </div>

      {/* Submit Game Request Form with Live Steam Lookup */}
      <form
        onSubmit={handleSubmitRequest}
        className="glass-panel spot-card rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="relative z-10 flex items-center gap-2 text-sm font-bold text-white">
          <MessageSquarePlus className="w-4 h-4 text-[#ff4d8d]" />
          <span>เสนอเกมใหม่</span>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row gap-2.5">
          <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#17131c] border border-white/12 focus-within:border-[#ff4d8d]">
            <SteamLogo className="w-4 h-4 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                const val = e.target.value;
                setQuery(val);
                if (selectedGame && val !== selectedGame.name) {
                  setSelectedGame(null);
                }
                if (autoLookupTimerRef.current) {
                  clearTimeout(autoLookupTimerRef.current);
                  autoLookupTimerRef.current = null;
                }
                if (isSteamUrlInput(val)) {
                  autoLookupTimerRef.current = setTimeout(() => {
                    void handleSteamLookup(val);
                  }, 250);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !selectedGame) {
                  e.preventDefault();
                  void handleSteamLookup();
                }
              }}
              placeholder="พิมพ์ชื่อเกมให้ตรง หรือวางลิงก์ Steam (เช่น https://store.steampowered.com/app/...)"
              className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-[#7c7486] outline-none"
            />
          </div>

          <button
            type="button"
            disabled={searching}
            onClick={() => void handleSteamLookup()}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-[#1b2838] hover:bg-[#23354a] border border-[#66c0f4]/40 text-white inline-flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60 shrink-0"
          >
            {searching ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#66c0f4]" />
            ) : (
              <Search className="w-4 h-4 text-[#66c0f4]" />
            )}
            <span>ดึงข้อมูลจาก Steam</span>
          </button>
        </div>

        {/* Steam Search Picker Results */}
        {lookupResults.length > 0 && (
          <div className="relative z-10 space-y-2">
            <div className="text-[11px] text-[#9c94a6]">เลือกเกมที่ตรงจาก Steam:</div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {lookupResults.map((item) => (
                <button
                  key={item.appId}
                  type="button"
                  onClick={() => {
                    setSelectedGame(item);
                    setQuery(item.name);
                    setLookupResults([]);
                  }}
                  className="flex items-center gap-3 p-2 rounded-xl bg-white/[0.04] hover:bg-[#ff4d8d]/15 border border-white/10 hover:border-[#ff4d8d]/50 text-left transition cursor-pointer"
                >
                  <div className="relative w-20 aspect-[460/215] rounded-lg overflow-hidden bg-black shrink-0">
                    <Image
                      src={item.headerImage}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-white truncate">{item.name}</div>
                    <div className="text-[11px] text-[#8a8293] mt-0.5">
                      {item.priceLabel || `AppID ${item.appId}`}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Selected Steam Game Live Preview Card */}
        {selectedGame && (
          <div className="relative z-10 rounded-xl p-3 bg-white/[0.04] border border-[#66c0f4]/40 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-28 aspect-[460/215] rounded-lg overflow-hidden bg-black shrink-0 border border-white/15">
                <Image
                  src={selectedGame.headerImage}
                  alt={selectedGame.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-white truncate">
                  {selectedGame.name}
                </div>
                <div className="text-xs text-[#9c94a6] flex flex-wrap items-center gap-2 mt-0.5">
                  <span>AppID {selectedGame.appId}</span>
                  {selectedGame.priceLabel && (
                    <>
                      <span>•</span>
                      <span className="text-white font-semibold">{selectedGame.priceLabel}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedGame(null)}
              className="text-xs text-[#9c94a6] hover:text-white cursor-pointer"
            >
              เปลี่ยนเกม
            </button>
          </div>
        )}

        <div className="relative z-10 flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="หมายเหตุเพิ่มเติม (ไม่บังคับ เช่น อยากให้แปลภาคไหน / DLC ไหน)"
            className="flex-1 px-3.5 py-2.5 rounded-xl text-xs bg-[#17131c] border border-white/12 text-white placeholder:text-[#7c7486] outline-none focus:border-[#ff4d8d]"
          />
          <button
            type="submit"
            disabled={submitting}
            className="btn-pink-primary px-6 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{submitting ? "กำลังส่ง..." : "ส่งเสนอเกม"}</span>
          </button>
        </div>
      </form>

      {/* Filter Bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar sm:flex-wrap pb-1 sm:pb-0 w-full">
          {(["ทั้งหมด", "รอพิจารณา", "กำลังทำ", "ทำเสร็จแล้ว", "มีคนทำแล้ว", "ทำไม่ได้", "ไม่มีเกม"] as const).map(
            (st) => {
              const count =
                st === "ทั้งหมด"
                  ? requests.length
                  : requests.filter((r) => r.status === st).length;
              const active = filter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFilter(st)}
                  className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? "bg-[#ff4d8d]/22 border-[#ff4d8d]/50 text-white"
                      : "bg-white/[0.03] border-white/[0.08] text-[#9c94a6] hover:text-white"
                  }`}
                >
                  {st} <span className="font-mono opacity-75 ml-1">{count}</span>
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Request Cards List */}
      <div className="space-y-3.5">
        {visibleRequests.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-xs text-[#8a8293]">
            ยังไม่มีรายการเกมในหมวดนี้ — พิมพ์ชื่อเกมหรือวางลิงก์ Steam ด้านบนเพื่อเสนอเกมแรกได้เลยครับ
          </div>
        ) : (
          visibleRequests.map((req) => {
            const meta = STATUS_META[req.status];
            const isAdminMenuOpen =
              adminMenuOverrides[req.id] ?? req.status === "รอพิจารณา";
            return (
              <div
                key={req.id}
                className={`glass-panel spot-card rounded-2xl p-4 sm:p-5 space-y-4 ${meta.card}`}
              >
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
                    {req.headerImage && !brokenImages[req.id] && (
                      <div className="relative w-full sm:w-48 aspect-[460/215] rounded-xl overflow-hidden bg-black border border-white/15 shrink-0 shadow-md">
                        <Image
                          src={req.headerImage}
                          alt={req.gameName}
                          fill
                          sizes="(max-width: 640px) 100vw, 192px"
                          className="object-cover"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [req.id]: true }))
                          }
                        />
                      </div>
                    )}

                    <div className="space-y-2.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center justify-center gap-2 px-3.5 py-2 leading-none rounded-xl text-xs sm:text-sm font-extrabold tracking-wide border ${meta.badge}`}
                        >
                          {meta.icon}
                          <span className="relative top-[2px]">{meta.label}</span>
                        </span>
                        <span className="text-[11px] sm:text-xs text-[#9c94a6] font-mono">
                          {req.id} • {req.createdAt}
                          {isAdmin && req.submitterTag ? ` • ผู้ส่ง ${req.submitterTag}` : ""}
                        </span>
                      </div>

                      <h2 className="font-display text-base sm:text-lg font-bold text-white">
                        {req.gameName}
                      </h2>

                      {req.note && (
                        <p className="text-xs text-[#cbc5d0] leading-relaxed">{req.note}</p>
                      )}

                      {/* Status Explanation Callout + Direct Mod CTA (Own mod OR existing mod by another author) */}
                      <div
                        className={`flex flex-wrap items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 border ${meta.noteBox}`}
                      >
                        <p className="text-xs sm:text-[13px] leading-relaxed font-medium">
                          {req.status === "ทำไม่ได้" && req.adminReason
                            ? `สาเหตุ: ${req.adminReason}`
                            : req.status === "มีคนทำแล้ว" && req.adminReason
                              ? `${meta.description} (${req.adminReason})`
                              : req.adminReason || meta.description}
                        </p>

                        {req.status === "ทำเสร็จแล้ว" && req.modSlug && (
                          <Link
                            href={`/mods/${req.modSlug}`}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 leading-none rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow-[0_3px_14px_rgba(16,185,129,0.4)] transition shrink-0"
                          >
                            <Download className="w-3.5 h-3.5 shrink-0" />
                            <span className="relative top-[1px]">ไปหน้าดาวน์โหลดม็อดไทย</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </Link>
                        )}

                        {req.status === "มีคนทำแล้ว" && req.externalModUrl && (
                          <a
                            href={req.externalModUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 leading-none rounded-lg bg-violet-400 hover:bg-violet-300 text-slate-950 text-xs font-extrabold shadow-[0_3px_14px_rgba(167,139,250,0.4)] transition shrink-0"
                          >
                            <UserCheck className="w-3.5 h-3.5 shrink-0" />
                            <span className="relative top-[1px]">ไปหน้าม็อดที่มีอยู่แล้ว</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          </a>
                        )}
                      </div>

                      {req.steamUrl && (
                        <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs">
                          <a
                            href={req.steamUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[#66c0f4] hover:underline font-medium"
                          >
                            <SteamLogo className="w-3.5 h-3.5" />
                            <span>ดูบน Steam</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Public Upvote Button */}
                  {(() => {
                    const hasVoted = Boolean(votedIds[req.id]);
                    const voteCount = req.votes ?? 0;
                    return (
                      <button
                        type="button"
                        disabled={busyId === req.id || hasVoted}
                        onClick={() => handleVote(req.id)}
                        className={`w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition ${
                          hasVoted
                            ? "bg-[#ff4d8d]/20 border-[#ff4d8d]/55 text-white cursor-default"
                            : "bg-white/[0.05] hover:bg-[#ff4d8d]/20 border-white/12 hover:border-[#ff4d8d]/50 text-white cursor-pointer disabled:opacity-50"
                        }`}
                      >
                        <ThumbsUp
                          className={`w-4 h-4 ${hasVoted ? "text-[#ff4d8d] fill-[#ff4d8d]/30" : "text-[#ff77a9]"}`}
                        />
                        <span className="tabular-nums">{voteCount}</span>
                        <span className="text-[#9c94a6] font-normal">
                          {hasVoted ? "โหวตแล้ว" : "โหวต"}
                        </span>
                      </button>
                    );
                  })()}
                </div>

                {/* ADMIN-ONLY ACTION BAR (Hidden completely for normal users; auto-collapses once status is assigned!) */}
                {isAdmin && (
                  <div className="relative z-10 pt-3 border-t border-amber-300/20">
                    {!isAdminMenuOpen ? (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setAdminMenuOverrides((prev) => ({ ...prev, [req.id]: true }))
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-300/25 transition cursor-pointer"
                        >
                          <Crown className="w-3 h-3" />
                          <span>
                            {req.status === "รอพิจารณา"
                              ? "เปิดแถบจัดการสถานะ"
                              : "เปลี่ยนสถานะ (แอดมิน)"}
                          </span>
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-amber-200 inline-flex items-center gap-1.5">
                            <Crown className="w-3.5 h-3.5" />
                            จัดการสถานะ (แอดมิน):
                          </span>

                          <div className="flex flex-wrap items-center gap-2">
                            {/* GREEN BUTTON: Done */}
                            <button
                              type="button"
                              disabled={busyId === req.id}
                              onClick={() => {
                                setCompletingId(completingId === req.id ? null : req.id);
                                setCompleteSlug(req.modSlug || "");
                                setRejectingId(null);
                                setExistingModId(null);
                              }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white inline-flex items-center gap-1.5 transition cursor-pointer ${
                                req.status === "ทำเสร็จแล้ว" ? "ring-2 ring-emerald-300/60" : ""
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              ทำเสร็จแล้ว
                            </button>

                            {/* VIOLET BUTTON: Already Made by Another Author */}
                            <button
                              type="button"
                              disabled={busyId === req.id}
                              onClick={() => {
                                setExistingModId(existingModId === req.id ? null : req.id);
                                setExistingModUrl(req.externalModUrl || "");
                                setExistingModNote(
                                  req.status === "มีคนทำแล้ว" ? req.adminReason || "" : ""
                                );
                                setCompletingId(null);
                                setRejectingId(null);
                              }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold bg-violet-600 hover:bg-violet-500 text-white inline-flex items-center gap-1.5 transition cursor-pointer ${
                                req.status === "มีคนทำแล้ว" ? "ring-2 ring-violet-300/60" : ""
                              }`}
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              มีคนทำแล้ว
                            </button>

                            {/* BLUE BUTTON: In Progress */}
                            <button
                              type="button"
                              disabled={busyId === req.id}
                              onClick={() => handleAdminStatus(req.id, "กำลังทำ", "", "", "")}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white inline-flex items-center gap-1.5 transition cursor-pointer ${
                                req.status === "กำลังทำ" ? "ring-2 ring-sky-300/60" : ""
                              }`}
                            >
                              <Wrench className="w-3.5 h-3.5" />
                              กำลังทำ
                            </button>

                            {/* RED BUTTON: Cannot Do */}
                            <button
                              type="button"
                              disabled={busyId === req.id}
                              onClick={() => {
                                setRejectingId(rejectingId === req.id ? null : req.id);
                                setRejectReason(
                                  req.status === "ทำไม่ได้" ? req.adminReason || "" : ""
                                );
                                setCompletingId(null);
                                setExistingModId(null);
                              }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white inline-flex items-center gap-1.5 transition cursor-pointer ${
                                req.status === "ทำไม่ได้" ? "ring-2 ring-rose-300/60" : ""
                              }`}
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              ทำไม่ได้
                            </button>

                            {/* AMBER BUTTON: No Game */}
                            <button
                              type="button"
                              disabled={busyId === req.id}
                              onClick={() => handleAdminStatus(req.id, "ไม่มีเกม", "", "", "")}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white inline-flex items-center gap-1.5 transition cursor-pointer ${
                                req.status === "ไม่มีเกม" ? "ring-2 ring-amber-200/70" : ""
                              }`}
                            >
                              <Ban className="w-3.5 h-3.5" />
                              ไม่มีเกม
                            </button>

                            {/* Reset to Pending */}
                            {req.status !== "รอพิจารณา" && (
                              <button
                                type="button"
                                disabled={busyId === req.id}
                                onClick={() =>
                                  handleAdminStatus(req.id, "รอพิจารณา", "", "", "")
                                }
                                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.07] hover:bg-white/[0.14] text-white/90 transition cursor-pointer"
                              >
                                รีเซ็ต
                              </button>
                            )}

                            {/* Collapse / Hide Bar */}
                            <button
                              type="button"
                              onClick={() => {
                                setAdminMenuOverrides((prev) => ({ ...prev, [req.id]: false }));
                                setCompletingId((cur) => (cur === req.id ? null : cur));
                                setRejectingId((cur) => (cur === req.id ? null : cur));
                                setExistingModId((cur) => (cur === req.id ? null : cur));
                              }}
                              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.06] hover:bg-white/[0.12] text-[#cbc5d0] hover:text-white inline-flex items-center gap-1 transition cursor-pointer"
                            >
                              <ChevronUp className="w-3.5 h-3.5" />
                              <span>ซ่อน</span>
                            </button>

                            {/* Delete */}
                            <button
                              type="button"
                              disabled={busyId === req.id}
                              onClick={() => handleAdminDelete(req.id)}
                              aria-label="ลบรายการ"
                              className="p-1.5 rounded-lg bg-white/[0.06] hover:bg-rose-600 text-white/80 hover:text-white transition cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Inline Green Confirmation (Optional link to finished mod page) */}
                        {completingId === req.id && (
                          <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/30">
                            <select
                              value={completeSlug}
                              onChange={(e) => setCompleteSlug(e.target.value)}
                              className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg text-xs bg-[#17131c] border border-white/15 text-white outline-none"
                            >
                              <option value="">ไม่แนบลิงก์หน้าม็อด (แค่ขึ้นสถานะทำเสร็จแล้ว)</option>
                              {MODS.map((m) => (
                                <option key={m.slug} value={m.slug}>
                                  เชื่อมไปหน้าม็อด: {m.gameTitle}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() =>
                                handleAdminStatus(req.id, "ทำเสร็จแล้ว", "", completeSlug, "")
                              }
                              className="px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                            >
                              ยืนยัน “ทำเสร็จแล้ว”
                            </button>
                          </div>
                        )}

                        {/* Inline Violet Confirmation (Paste link to existing mod by another author) */}
                        {existingModId === req.id && (
                          <div className="p-3.5 rounded-xl bg-violet-500/10 border border-violet-400/30 space-y-2.5">
                            <div className="text-[11px] font-bold text-violet-200">
                              แนบลิงก์ม็อดภาษาไทยของผู้อื่นที่มีอยู่แล้ว (ถ้ามี):
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <input
                                type="url"
                                value={existingModUrl}
                                onChange={(e) => setExistingModUrl(e.target.value)}
                                placeholder="วางลิงก์ม็อดที่มีอยู่แล้ว (เช่น https://www.nexusmods.com/...)"
                                className="flex-1 min-w-[230px] px-3 py-2 rounded-lg text-xs bg-[#17131c] border border-white/15 text-white placeholder:text-[#7c7486] outline-none focus:border-violet-400"
                              />
                              <input
                                type="text"
                                value={existingModNote}
                                onChange={(e) => setExistingModNote(e.target.value)}
                                placeholder="คำอธิบาย / เครดิตผู้ทำ (ไม่บังคับ)"
                                className="w-full sm:w-56 px-3 py-2 rounded-lg text-xs bg-[#17131c] border border-white/15 text-white placeholder:text-[#7c7486] outline-none focus:border-violet-400"
                              />
                              <button
                                type="button"
                                disabled={busyId === req.id}
                                onClick={() =>
                                  handleAdminStatus(
                                    req.id,
                                    "มีคนทำแล้ว",
                                    existingModNote,
                                    "",
                                    existingModUrl
                                  )
                                }
                                className="px-4 py-2 rounded-lg text-xs font-bold bg-violet-600 hover:bg-violet-500 text-white cursor-pointer disabled:opacity-50"
                              >
                                ยืนยัน “มีคนทำแล้ว”
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Inline Red Confirmation (Preset technical reasons + Custom free-text input) */}
                        {rejectingId === req.id && (
                          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-400/30 space-y-2.5">
                            <div className="text-[11px] font-bold text-rose-200">
                              เลือกสาเหตุที่ทำม็อดไม่ได้ (หรือพิมพ์เหตุผลเอง):
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              {CANNOT_DO_PRESETS.map((preset) => {
                                const selected = rejectReason === preset.reason;
                                return (
                                  <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => setRejectReason(preset.reason)}
                                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                                      selected
                                        ? "bg-rose-500 text-white border-rose-300 shadow-sm"
                                        : "bg-[#17131c] border-white/15 text-[#e2dce8] hover:border-rose-400/50 hover:text-white"
                                    }`}
                                  >
                                    {preset.label}
                                  </button>
                                );
                              })}
                              <button
                                type="button"
                                onClick={() => {
                                  setRejectReason("");
                                  document
                                    .getElementById(`reject-input-${req.id}`)
                                    ?.focus();
                                }}
                                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border inline-flex items-center gap-1 transition cursor-pointer ${
                                  rejectReason !== "" &&
                                  !CANNOT_DO_PRESETS.some((p) => p.reason === rejectReason)
                                    ? "bg-rose-500/30 text-white border-rose-300/60"
                                    : "bg-white/[0.06] border-white/15 text-[#cbc5d0] hover:text-white"
                                }`}
                              >
                                <PenLine className="w-3 h-3" />
                                <span>พิมพ์เหตุผลเอง</span>
                              </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <input
                                id={`reject-input-${req.id}`}
                                type="text"
                                value={rejectReason}
                                onChange={(e) => setRejectReason(e.target.value)}
                                placeholder="พิมพ์เหตุผลเอง หรือเลือกจากปุ่มด้านบน (เช่น ติดระบบป้องกัน / Anti-Cheat)"
                                className="flex-1 min-w-[220px] px-3 py-2 rounded-lg text-xs bg-[#17131c] border border-white/15 text-white placeholder:text-[#7c7486] outline-none focus:border-rose-400"
                              />
                              <button
                                type="button"
                                disabled={busyId === req.id}
                                onClick={() =>
                                  handleAdminStatus(req.id, "ทำไม่ได้", rejectReason, "", "")
                                }
                                className="px-4 py-2 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white cursor-pointer disabled:opacity-50"
                              >
                                ยืนยัน “ทำไม่ได้”
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#140f19]/95 border border-[#ff4d8d]/40 text-white text-xs font-medium shadow-2xl backdrop-blur-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
