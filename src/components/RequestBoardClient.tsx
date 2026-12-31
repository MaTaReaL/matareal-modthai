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
  Flame,
  Loader2,
  MessageSquarePlus,
  PenLine,
  Search,
  Send,
  Sparkles,
  ThumbsUp,
  Trash2,
  UserCheck,
  Wrench,
  X,
  XCircle,
} from "lucide-react";
import type { ModRequestItem, ModRequestStatus } from "@/data/types";
import type { SteamLookupResult } from "@/app/api/steam-lookup/route";
import { MODS } from "@/data/mods";
import { SteamLogo } from "./BrandIcons";
import SpotlightCard from "./reactbits/SpotlightCard";
import BorderGlow from "./reactbits/BorderGlow";
import StarBorder from "./reactbits/StarBorder";
import GooeyNav from "./reactbits/GooeyNav";
import RubberSegment from "./reactbits/RubberSegment";
import GradientText from "./reactbits/GradientText";
import ShinyText from "./reactbits/ShinyText";
import NeonLogo from "./reactbits/NeonLogo";
import SmartPromptBar from "./reactbits/SmartPromptBar";
import { UserProfileCardTrigger } from "./UserProfileCardTrigger";
import { NexusConfirmLink } from "./NexusConfirmLink";
import { useUserAuth } from "./UserAuthProvider";
import { GoogleMark } from "./UserAuthMenu";
import { getOrCreateGuestIdentity, type PersistentGuestIdentity } from "@/lib/guestIdentity";
import { playUiSound } from "@/lib/soundEffects";

interface RequestBoardClientProps {
  initialRequests: ModRequestItem[];
  initialVotedIds?: string[];
  isAdmin: boolean;
  /** When true, renders compactly inside /admin tab without duplicate page header */
  embedded?: boolean;
}

const STATUS_META: Record<
  ModRequestStatus,
  {
    badge: string;
    accentBar: string;
    spotlight: string;
    noteBox: string;
    description: string;
    icon: React.ReactNode;
    label: string;
  }
> = {
  รอพิจารณา: {
    badge: "bg-white/[0.10] text-white border-white/25",
    accentBar: "from-slate-300/70 via-slate-400/35 to-transparent",
    spotlight: "rgba(148, 163, 184, 0.16)",
    noteBox: "bg-white/[0.035] border-white/[0.09] text-[#cbd5e1]",
    description: "อยู่ระหว่างตรวจสอบข้อมูลตัวเกมและความเป็นไปได้ในการทำม็อดภาษาไทย",
    icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
    label: "รอพิจารณา",
  },
  กำลังทำ: {
    badge:
      "bg-gradient-to-br from-sky-400/95 via-blue-500/90 to-indigo-600/90 text-white border-sky-200/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_22px_-6px_rgba(14,165,233,0.72)]",
    accentBar: "from-sky-300 via-blue-500/70 to-transparent",
    spotlight: "rgba(56, 189, 248, 0.24)",
    noteBox:
      "bg-gradient-to-r from-sky-500/[0.11] via-blue-500/[0.06] to-transparent border-sky-300/28 text-sky-100 shadow-[inset_0_1px_0_rgba(186,230,253,0.14)]",
    description: "มีเกมแล้ว กำลังทำม็อดภาษาไทยอยู่",
    icon: <Wrench className="w-3.5 h-3.5 shrink-0" />,
    label: "กำลังทำม็อด",
  },
  ทำเสร็จแล้ว: {
    badge:
      "bg-gradient-to-br from-emerald-300 via-teal-400 to-cyan-500 text-[#021d15] border-emerald-100/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_8px_24px_-6px_rgba(16,185,129,0.78)]",
    accentBar: "from-emerald-300 via-teal-400/70 to-cyan-500/20",
    spotlight: "rgba(52, 211, 153, 0.22)",
    noteBox:
      "bg-gradient-to-r from-emerald-500/[0.11] via-teal-500/[0.06] to-transparent border-emerald-300/28 text-emerald-100 shadow-[inset_0_1px_0_rgba(167,243,208,0.14)]",
    description: "ทำเสร็จแล้ว ดาวน์โหลดไปใช้งานได้เลย",
    icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    label: "ทำเสร็จแล้ว",
  },
  มีคนทำแล้ว: {
    badge:
      "bg-gradient-to-br from-violet-400 via-purple-500 to-indigo-600 text-white border-violet-200/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_24px_-6px_rgba(139,92,246,0.75)]",
    accentBar: "from-violet-300 via-fuchsia-400/65 to-transparent",
    spotlight: "rgba(167, 139, 250, 0.24)",
    noteBox:
      "bg-gradient-to-r from-violet-500/[0.12] via-indigo-500/[0.06] to-transparent border-violet-300/28 text-violet-100 shadow-[inset_0_1px_0_rgba(221,214,254,0.14)]",
    description: "เกมนี้มีผู้พัฒนาท่านอื่นทำม็อดไทยไว้แล้ว",
    icon: <UserCheck className="w-3.5 h-3.5 shrink-0" />,
    label: "มีคนทำแล้ว",
  },
  ทำไม่ได้: {
    badge:
      "bg-gradient-to-br from-rose-400 via-pink-600 to-red-700 text-white border-rose-200/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_8px_24px_-6px_rgba(244,63,94,0.75)]",
    accentBar: "from-rose-400 via-pink-500/65 to-transparent",
    spotlight: "rgba(244, 63, 94, 0.20)",
    noteBox:
      "bg-gradient-to-r from-rose-500/[0.11] via-pink-600/[0.06] to-transparent border-rose-300/28 text-rose-100 shadow-[inset_0_1px_0_rgba(254,205,211,0.14)]",
    description: "ติดข้อจำกัดของตัวเกม ยังทำม็อดไม่ได้",
    icon: <XCircle className="w-3.5 h-3.5 shrink-0" />,
    label: "ทำไม่ได้",
  },
  ไม่มีเกม: {
    badge:
      "bg-gradient-to-br from-amber-300 via-orange-400 to-amber-600 text-[#1c1002] border-amber-100/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_8px_24px_-6px_rgba(245,158,11,0.72)]",
    accentBar: "from-amber-300 via-orange-400/70 to-transparent",
    spotlight: "rgba(251, 191, 36, 0.20)",
    noteBox:
      "bg-gradient-to-r from-amber-500/[0.11] via-orange-500/[0.06] to-transparent border-amber-300/28 text-amber-100 shadow-[inset_0_1px_0_rgba(253,230,138,0.14)]",
    description: "ยังไม่มีตัวเกมนี้ในคลัง",
    icon: <Ban className="w-3.5 h-3.5 shrink-0" />,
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
  embedded = false,
}: RequestBoardClientProps) {
  const { user, configured: googleAuthConfigured, signInWithGoogle } = useUserAuth();
  const [requests, setRequests] = useState<ModRequestItem[]>(initialRequests);
  const [filter, setFilter] = useState<"ทั้งหมด" | ModRequestStatus>("ทั้งหมด");
  const [sortBy, setSortBy] = useState<"latest" | "votes">("latest");
  const [boardSearch, setBoardSearch] = useState("");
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
  const [guest, setGuest] = useState<PersistentGuestIdentity | null>(null);
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [lookupResults, setLookupResults] = useState<SteamLookupResult[]>([]);
  const [selectedGame, setSelectedGame] = useState<SteamLookupResult | null>(null);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Owner inline edit state (logged-in OR persistent guest device!)
  const [editingReqId, setEditingReqId] = useState<string | null>(null);
  const [editGameName, setEditGameName] = useState("");
  const [editNote, setEditNote] = useState("");

  useEffect(() => {
    const g = getOrCreateGuestIdentity();
    setGuest(g);
    // Hydrate per-device ownership (canEdit/canDelete) & latest requests
    fetch(`/api/requests?guestId=${encodeURIComponent(g.guestId)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { requests?: ModRequestItem[]; votedIds?: string[] } | null) => {
        if (data?.requests) setRequests(data.requests);
        if (Array.isArray(data?.votedIds)) {
          setVotedIds((prev) => {
            const next = { ...prev };
            for (const id of data.votedIds!) next[id] = true;
            return next;
          });
        }
      })
      .catch(() => {});
  }, []);

  // Admin inline drawer state
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [completingId, setCompletingId] = useState<string | null>(null);
  const [completeSlug, setCompleteSlug] = useState("");
  const [existingModId, setExistingModId] = useState<string | null>(null);
  const [existingModUrl, setExistingModUrl] = useState("");
  const [existingModNote, setExistingModNote] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [justVotedId, setJustVotedId] = useState<string | null>(null);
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
          guestId: guest?.guestId || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        playUiSound("error_alert");
        showToast(data.error || "ส่งคำขอไม่สำเร็จ");
        return;
      }
      playUiSound("post_publish");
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
        if (data.alreadyVoted) markVotedLocally(id);
        showToast(data.error || "โหวตไม่สำเร็จ");
        return;
      }
      markVotedLocally(id);
      playUiSound("vote_up");
      setJustVotedId(id);
      window.setTimeout(() => setJustVotedId((prev) => (prev === id ? null : prev)), 950);
      setRequests((prev) => prev.map((r) => (r.id === id ? data.item : r)));
      showToast("บันทึกโหวตแล้ว");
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

  const handleOwnerEditSave = async (id: string) => {
    if (editGameName.trim().length < 2) {
      playUiSound("error_alert");
      showToast("กรุณาระบุชื่อเกมอย่างน้อย 2 ตัวอักษร");
      return;
    }
    setBusyId(id);
    try {
      const res = await fetch("/api/requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "owner_edit",
          id,
          gameName: editGameName.trim(),
          note: editNote.trim(),
          visitorId: visitorId || undefined,
          guestId: guest?.guestId || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.item) {
        playUiSound("error_alert");
        showToast(data.error || "แก้ไขรายการไม่สำเร็จ");
        return;
      }
      playUiSound("edit_save");
      setRequests((prev) => prev.map((r) => (r.id === id ? data.item : r)));
      setEditingReqId(null);
      showToast("บันทึกการแก้ไขเรียบร้อยแล้ว");
    } finally {
      setBusyId(null);
    }
  };

  const handleAdminDelete = async (id: string) => {
    setBusyId(id);
    try {
      const params = new URLSearchParams({ id });
      if (guest?.guestId) params.set("guestId", guest.guestId);
      if (visitorId) params.set("visitorId", visitorId);
      const res = await fetch(`/api/requests?${params.toString()}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        playUiSound("error_alert");
        showToast("ลบรายการไม่สำเร็จ");
        return;
      }
      playUiSound("delete_item");
      setRequests((prev) => prev.filter((r) => r.id !== id));
      showToast("ลบรายการเรียบร้อยแล้ว");
    } finally {
      setBusyId(null);
    }
  };

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ทั้งหมด: requests.length,
      รอพิจารณา: 0,
      กำลังทำ: 0,
      ทำเสร็จแล้ว: 0,
      มีคนทำแล้ว: 0,
      ทำไม่ได้: 0,
      ไม่มีเกม: 0,
    };
    for (const r of requests) {
      counts[r.status] = (counts[r.status] || 0) + 1;
    }
    return counts;
  }, [requests]);

  const visibleRequests = useMemo(() => {
    const q = boardSearch.trim().toLowerCase();
    const filtered = requests.filter((r) => {
      if (filter !== "ทั้งหมด" && r.status !== filter) return false;
      if (q) {
        const hit =
          r.gameName.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          (r.note || "").toLowerCase().includes(q) ||
          (r.adminReason || "").toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "votes") {
        const dv = (b.votes ?? 0) - (a.votes ?? 0);
        if (dv !== 0) return dv;
      }
      const ta = a.createdAtIso ? Date.parse(a.createdAtIso) : 0;
      const tb = b.createdAtIso ? Date.parse(b.createdAtIso) : 0;
      return tb - ta;
    });
  }, [requests, filter, sortBy, boardSearch]);

  return (
    <div
      className={
        embedded
          ? "space-y-6"
          : "max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-28 sm:pt-32 pb-24 space-y-8"
      }
    >
      {/* Standalone Page Header */}
      {!embedded && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Link
                href="/mods"
                className="pill-glass-cta inline-flex items-center gap-2 px-4 py-2 text-xs font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#69beff]" />
                <span>ไปคลังม็อด</span>
              </Link>
              <Link
                href="/"
                className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full text-xs text-[#a8adc7] hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] transition"
              >
                หน้าหลัก
              </Link>
            </div>

            {isAdmin && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-400/18 hover:bg-amber-400/28 text-amber-200 border border-amber-300/45 transition"
              >
                <Crown className="w-3.5 h-3.5" />
                <span>มุมมองแอดมิน · แผงควบคุม</span>
              </Link>
            )}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-5 pb-4 border-b border-white/[0.08]">
            <div className="space-y-1.5">
              <div className="w-[140px] h-[28px] -ml-1">
                <NeonLogo
                  text="MATAREAL"
                  fontFamily="Plus Jakarta Sans, Anuphan, sans-serif"
                  fontWeight={700}
                  scale={0.72}
                  baseColor="#d8e4ff"
                  colors={["#69beff", "#a78bfa", "#34d399", "#ffffff"]}
                  heat={0.75}
                  radius={0.35}
                  idle="drift"
                  speed={0.65}
                  interactive
                  className="w-full h-full"
                />
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em]">
                <GradientText colors={["#ffffff", "#69beff", "#a78bfa", "#79eac1", "#ffffff"]}>
                  บอร์ดเสนอทำม็อดภาษาไทย
                </GradientText>
              </h1>
              <p className="text-xs sm:text-sm">
                <ShinyText
                  text="วางลิงก์ Steam หรือพิมพ์ชื่อเกมเพื่อเสนอและโหวตเกมที่อยากให้แปลไทย"
                  speed={4.8}
                />
              </p>
            </div>

            {/* Live Compact Summary Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums">
              <span className="px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.11] text-[#d4d8ec]">
                ทั้งหมด <strong className="text-white ml-1">{statusCounts["ทั้งหมด"]}</strong>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-sky-500/12 border border-sky-400/30 text-sky-200">
                กำลังทำ <strong className="text-white ml-1">{statusCounts["กำลังทำ"]}</strong>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-emerald-500/12 border border-emerald-400/30 text-emerald-200">
                ทำเสร็จแล้ว <strong className="text-white ml-1">{statusCounts["ทำเสร็จแล้ว"]}</strong>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Admin Quick KPI Row (Shown for Admin both in /admin and /requests!) */}
      {isAdmin && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "รอแอดมินตรวจ", val: statusCounts["รอพิจารณา"], color: "text-amber-200", ring: "border-amber-300/35 bg-amber-500/[0.07]", filterTo: "รอพิจารณา" as const },
            { label: "กำลังทำม็อด", val: statusCounts["กำลังทำ"], color: "text-sky-200", ring: "border-sky-400/35 bg-sky-500/[0.07]", filterTo: "กำลังทำ" as const },
            { label: "ทำเสร็จแล้ว", val: statusCounts["ทำเสร็จแล้ว"], color: "text-emerald-200", ring: "border-emerald-400/35 bg-emerald-500/[0.07]", filterTo: "ทำเสร็จแล้ว" as const },
            { label: "คำขอทั้งหมด", val: statusCounts["ทั้งหมด"], color: "text-white", ring: "border-white/15 bg-white/[0.04]", filterTo: "ทั้งหมด" as const },
          ].map((kpi) => (
            <button
              key={kpi.label}
              type="button"
              onClick={() => setFilter(kpi.filterTo)}
              className={`rounded-2xl p-4 border text-left transition hover:-translate-y-0.5 cursor-pointer ${kpi.ring}`}
            >
              <div className="text-[11px] text-[#a8adc7]">{kpi.label}</div>
              <div className={`font-display text-2xl font-bold tabular-nums mt-0.5 ${kpi.color}`}>
                {kpi.val}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Submit Game Request Form with Live Steam Lookup (hidden in embedded admin-only mode) */}
      {!embedded && (
        <SpotlightCard
          spotlightColor="rgba(105, 190, 255, 0.16)"
          borderColor="rgba(255, 255, 255, 0.13)"
          className="p-5 sm:p-6"
        >
          <form onSubmit={handleSubmitRequest} className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <span className="w-7 h-7 rounded-full bg-[#69beff]/15 border border-[#69beff]/35 flex items-center justify-center">
                  <MessageSquarePlus className="w-3.5 h-3.5 text-[#69beff]" />
                </span>
                <span>เสนอเกมใหม่</span>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-[#9aa0bd]">
                <Sparkles className="w-3 h-3 text-[#69beff]" />
                ดึงภาพปกและราคาจาก Steam อัตโนมัติ
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="flex-1 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#070a14]/90 border border-white/[0.12] focus-within:border-[#69beff] transition">
                <SteamLogo className="w-4 h-4 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuery(val);
                    if (selectedGame && val !== selectedGame.name) setSelectedGame(null);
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
                  className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-[#70748a] outline-none"
                />
              </div>

              <StarBorder
                as="button"
                type="button"
                disabled={searching}
                onClick={() => void handleSteamLookup()}
                color="#66c0f4"
                speed="5s"
                thickness={1.2}
                className="shrink-0 cursor-pointer disabled:opacity-60"
                innerClassName="bg-[#122238] hover:bg-[#19304d] text-white px-5 py-2.5 text-xs font-semibold gap-2 transition-colors"
              >
                {searching ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#66c0f4]" />
                ) : (
                  <Search className="w-4 h-4 text-[#66c0f4]" />
                )}
                <span>ดึงข้อมูลจาก Steam</span>
              </StarBorder>
            </div>

            {/* Steam Search Picker Results */}
            {lookupResults.length > 0 && (
              <div className="space-y-2">
                <div className="text-[11px] text-[#a8adc7]">เลือกเกมที่ตรงจาก Steam:</div>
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
                      className="flex items-center gap-3 p-2 rounded-2xl bg-white/[0.04] hover:bg-[#69beff]/14 border border-white/10 hover:border-[#69beff]/50 text-left transition cursor-pointer"
                    >
                      <div className="relative w-20 aspect-[460/215] rounded-xl overflow-hidden bg-black shrink-0 ring-1 ring-white/10">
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
                        <div className="text-[11px] text-[#8f95b5] mt-0.5">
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
              <div className="rounded-2xl p-3 bg-sky-500/[0.08] border border-[#66c0f4]/40 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-28 aspect-[460/215] rounded-xl overflow-hidden bg-black shrink-0 ring-1 ring-white/20">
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
                    <div className="text-xs text-[#a8adc7] flex flex-wrap items-center gap-2 mt-0.5">
                      <span>AppID {selectedGame.appId}</span>
                      {selectedGame.priceLabel && (
                        <>
                          <span>·</span>
                          <span className="text-emerald-300 font-semibold">
                            {selectedGame.priceLabel}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedGame(null)}
                  className="px-3 py-1 rounded-full bg-white/[0.07] hover:bg-white/[0.15] text-xs text-white transition cursor-pointer"
                >
                  เปลี่ยนเกม
                </button>
              </div>
            )}

            <SmartPromptBar
              value={note}
              onChange={setNote}
              onSubmit={() => {
                const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
                void handleSubmitRequest(fakeEvent);
              }}
              placeholder="หมายเหตุเพิ่มเติม (ไม่บังคับ) — พิมพ์ @ เพื่ออ้างอิงเกม หรือกดไมค์พูดไทย..."
              submitLabel={submitting ? "กำลังส่ง..." : "ส่งเสนอเกม"}
              submitting={submitting}
              minRows={2}
              showSubmitButton={false}
              mentions={MODS.slice(0, 12).map((m) => ({
                id: m.slug,
                label: m.gameTitle,
                subtitle: m.specs.engine.split("(")[0].trim(),
              }))}
            />

            {/* Aligned Footer Row: Optional Google Identity (Left) + Submit Button (Right) */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="text-[11.5px] text-[#94A3B8]">
                {user ? (
                  <div className="inline-flex items-center gap-2 text-[#d8e7ff]">
                    {user.picture && (
                      <img
                        src={user.picture}
                        alt={user.name}
                        referrerPolicy="no-referrer"
                        className="w-5 h-5 rounded-full object-cover ring-1 ring-white/25"
                      />
                    )}
                    <span>
                      ส่งคำขอในชื่อ <strong className="text-white">{user.name}</strong>
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <span>ส่งได้ทันทีโดยไม่ต้องล็อกอิน</span>
                    {googleAuthConfigured && (
                      <button
                        type="button"
                        onClick={() => signInWithGoogle("/requests")}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-[#e2e8f0] hover:text-white transition cursor-pointer"
                      >
                        <GoogleMark className="w-3 h-3" />
                        <span>ล็อกอิน Google (ไม่บังคับ)</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              <BorderGlow
                as="button"
                type="submit"
                disabled={submitting}
                glowColor="#69beff"
                secondaryColor="#a78bfa"
                borderWidth={1.6}
                alwaysVisible
                className="shrink-0 cursor-pointer disabled:opacity-60"
                innerClassName="bg-gradient-to-r from-[#0e7ce8] via-[#2563eb] to-[#6d3ef8] hover:brightness-110 text-white px-6 py-2.5 text-xs font-bold gap-2 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? "กำลังส่ง..." : "ส่งเสนอเกม"}</span>
              </BorderGlow>
            </div>
          </form>
        </SpotlightCard>
      )}

      {/* Filter & Sort Command Bar: GooeyNav Status + RubberSegment Sort + Quick Search */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <GooeyNav
            ariaLabel="กรองสถานะคำขอเกม"
            activeId={filter}
            onSelect={(id) => setFilter(id as "ทั้งหมด" | ModRequestStatus)}
            items={[
              { id: "ทั้งหมด", label: "ทั้งหมด", badge: statusCounts["ทั้งหมด"] },
              { id: "รอพิจารณา", label: "รอพิจารณา", badge: statusCounts["รอพิจารณา"] },
              { id: "กำลังทำ", label: "กำลังทำ", badge: statusCounts["กำลังทำ"] },
              { id: "ทำเสร็จแล้ว", label: "ทำเสร็จแล้ว", badge: statusCounts["ทำเสร็จแล้ว"] },
              { id: "มีคนทำแล้ว", label: "มีคนทำแล้ว", badge: statusCounts["มีคนทำแล้ว"] },
              { id: "ทำไม่ได้", label: "ทำไม่ได้", badge: statusCounts["ทำไม่ได้"] },
              { id: "ไม่มีเกม", label: "ไม่มีเกม", badge: statusCounts["ไม่มีเกม"] },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-48 sm:w-56">
              <Search className="w-3.5 h-3.5 text-[#70748a] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={boardSearch}
                onChange={(e) => setBoardSearch(e.target.value)}
                placeholder="ค้นหาในบอร์ด..."
                className="w-full pl-9 pr-7 py-2 rounded-full text-xs bg-[#090c17] border border-white/[0.11] focus:border-[#69beff] text-white placeholder:text-[#70748a] outline-none transition"
              />
              {boardSearch && (
                <button
                  type="button"
                  onClick={() => setBoardSearch("")}
                  aria-label="ล้างคำค้น"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#70748a] hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <RubberSegment
              ariaLabel="เรียงลำดับคำขอ"
              value={sortBy}
              onChange={setSortBy}
              options={[
                { value: "latest" as const, label: "ล่าสุด", icon: <Clock className="w-3 h-3" /> },
                { value: "votes" as const, label: "โหวตสูงสุด", icon: <Flame className="w-3 h-3" /> },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Submitted Request Cards List (2027 Obsidian × Sapphire × SpotlightCard) */}
      <div className="space-y-4">
        {visibleRequests.length === 0 ? (
          <div className="rounded-[24px] border border-white/[0.09] bg-[#090c17]/75 p-12 text-center space-y-2">
            <p className="font-display text-sm font-semibold text-white">
              ไม่พบรายการเกมในหมวดนี้
            </p>
            <p className="text-xs text-[#8f95b5]">
              ลองสลับแท็บสถานะด้านบน หรือพิมพ์ชื่อเกมเพื่อเสนอเกมแรกได้เลยครับ
            </p>
          </div>
        ) : (
          visibleRequests.map((req) => {
            const meta = STATUS_META[req.status];
            const isAdminMenuOpen =
              adminMenuOverrides[req.id] ?? req.status === "รอพิจารณา";
            const hasVoted = Boolean(votedIds[req.id]);
            const voteCount = req.votes ?? 0;

            return (
              <SpotlightCard
                key={req.id}
                spotlightColor={meta.spotlight}
                borderColor="rgba(255, 255, 255, 0.11)"
                className="p-4 sm:p-5"
              >
                {/* Sleek Left Status Luminescent Accent Line */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b ${meta.accentBar}`}
                />

                <div className="pl-2 space-y-4">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    {/* Left + Center: Game Artwork & Rich Info */}
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4 min-w-0 flex-1">
                      {req.headerImage && !brokenImages[req.id] && (
                        <div className="relative w-full sm:w-52 md:w-56 aspect-[460/215] rounded-2xl overflow-hidden bg-black ring-1 ring-white/[0.15] shrink-0 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.9)] group">
                          <Image
                            src={req.headerImage}
                            alt={req.gameName}
                            fill
                            sizes="(max-width: 640px) 100vw, 224px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            onError={() =>
                              setBrokenImages((prev) => ({ ...prev, [req.id]: true }))
                            }
                          />
                        </div>
                      )}

                      <div className="space-y-2.5 min-w-0 flex-1">
                        {/* Status Pill + ID / Date Metadata */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border ${meta.badge}`}
                          >
                            {meta.icon}
                            <span>{meta.label}</span>
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10.5px] text-[#9aa0bd]">
                            {req.id} · {req.createdAt}
                          </span>
                          {req.requesterName ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.11] text-[10.5px] text-[#dce4f7]">
                              <UserProfileCardTrigger
                                userId={req.requesterUserId}
                                fallbackName={req.requesterName}
                                fallbackAvatar={req.requesterAvatar}
                              />
                            </span>
                          ) : req.requesterGuestName ? (
                            <span
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10.5px] font-medium"
                              style={{
                                backgroundColor: `${req.requesterGuestColor || "#38bdf8"}18`,
                                borderColor: `${req.requesterGuestColor || "#38bdf8"}42`,
                                color: req.requesterGuestColor || "#bae6fd",
                              }}
                            >
                              <span aria-hidden="true">{req.requesterGuestEmoji || "🦫"}</span>
                              <span>{req.requesterGuestName}</span>
                            </span>
                          ) : null}
                          {isAdmin && req.submitterTag && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-400/12 border border-amber-300/30 font-mono text-[10px] text-amber-200">
                              {req.submitterTag}
                            </span>
                          )}
                          {req.editedAt && (
                            <span className="text-[10px] text-white/40">(แก้ไขแล้ว)</span>
                          )}
                          {(req.canEdit || req.canDelete) && !isAdmin && (
                            <div className="inline-flex items-center gap-1 ml-auto">
                              {req.canEdit && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (editingReqId === req.id) {
                                      setEditingReqId(null);
                                    } else {
                                      setEditingReqId(req.id);
                                      setEditGameName(req.gameName);
                                      setEditNote(req.note || "");
                                    }
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] hover:bg-sky-500/20 border border-white/12 hover:border-sky-400/45 text-[10.5px] font-semibold text-white/80 hover:text-sky-200 transition cursor-pointer"
                                >
                                  <PenLine className="w-3 h-3" />
                                  <span>แก้ไข</span>
                                </button>
                              )}
                              {req.canDelete && (
                                <button
                                  type="button"
                                  data-sfx-mute="true"
                                  disabled={busyId === req.id}
                                  onClick={() => void handleAdminDelete(req.id)}
                                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] hover:bg-rose-500/20 border border-white/12 hover:border-rose-400/45 text-[10.5px] font-semibold text-white/75 hover:text-rose-200 transition cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>ลบ</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Owner Inline Edit Box */}
                        {editingReqId === req.id && (
                          <div className="rounded-2xl border border-sky-400/35 bg-black/45 p-3 space-y-2">
                            <input
                              type="text"
                              value={editGameName}
                              onChange={(e) => setEditGameName(e.target.value)}
                              maxLength={140}
                              placeholder="ชื่อเกม"
                              className="w-full rounded-xl border border-white/14 bg-black/40 px-3 py-2 text-xs sm:text-sm font-semibold text-white outline-none focus:border-sky-400/60"
                            />
                            <input
                              type="text"
                              value={editNote}
                              onChange={(e) => setEditNote(e.target.value)}
                              maxLength={400}
                              placeholder="หมายเหตุเพิ่มเติม (ไม่ใส่ก็ได้)"
                              className="w-full rounded-xl border border-white/14 bg-black/40 px-3 py-2 text-xs text-white outline-none focus:border-sky-400/60"
                            />
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingReqId(null)}
                                className="px-3 py-1 rounded-full bg-white/[0.07] text-xs font-semibold text-white/75 cursor-pointer"
                              >
                                ยกเลิก
                              </button>
                              <button
                                type="button"
                                disabled={busyId === req.id}
                                onClick={() => void handleOwnerEditSave(req.id)}
                                className="px-3.5 py-1 rounded-full bg-sky-500 hover:bg-sky-400 text-[#03101e] text-xs font-bold cursor-pointer disabled:opacity-50"
                              >
                                บันทึก
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Game Name + Steam Link */}
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                            {req.gameName}
                          </h2>
                          {req.steamUrl && (
                            <a
                              href={req.steamUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#66c0f4]/10 hover:bg-[#66c0f4]/20 border border-[#66c0f4]/30 text-[11px] text-[#7dd3fc] font-medium transition"
                            >
                              <SteamLogo className="w-3 h-3" />
                              <span>Steam</span>
                              <ExternalLink className="w-2.5 h-2.5 opacity-80" />
                            </a>
                          )}
                        </div>

                        {/* Requester Note */}
                        {req.note && (
                          <p className="text-xs sm:text-[13px] text-[#d2d7ec] leading-relaxed pl-3 border-l-2 border-white/15">
                            &ldquo;{req.note}&rdquo;
                          </p>
                        )}

                        {/* Status Explanation Callout + StarBorder Direct Mod CTA */}
                        <div
                          className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5 border ${meta.noteBox}`}
                        >
                          <p className="text-xs sm:text-[13px] leading-relaxed font-medium">
                            {req.status === "ทำไม่ได้" && req.adminReason
                              ? `สาเหตุ: ${req.adminReason}`
                              : req.status === "มีคนทำแล้ว" && req.adminReason
                                ? `${meta.description} (${req.adminReason})`
                                : req.adminReason || meta.description}
                          </p>

                          {req.status === "ทำเสร็จแล้ว" && req.modSlug && (
                            <StarBorder
                              as={Link}
                              href={`/mods/${req.modSlug}`}
                              color="#34d399"
                              speed="4.2s"
                              thickness={1.4}
                              className="shrink-0"
                              innerClassName="bg-gradient-to-r from-emerald-300 via-teal-400 to-cyan-400 hover:brightness-110 active:scale-95 text-[#021d15] px-4 py-1.5 text-xs font-extrabold gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_8px_22px_-6px_rgba(16,185,129,0.7)] transition"
                            >
                              <Download className="w-3.5 h-3.5 shrink-0" />
                              <span>โหลดม็อด</span>
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                            </StarBorder>
                          )}

                          {req.status === "มีคนทำแล้ว" && req.externalModUrl && (
                            req.externalModUrl.toLowerCase().includes("nexusmods.com") ? (
                              <NexusConfirmLink
                                href={req.externalModUrl}
                                title={`${req.gameName} — Nexus Mods`}
                                className="shrink-0 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 hover:brightness-110 active:scale-95 text-[#120726] text-xs font-extrabold gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_8px_22px_-6px_rgba(139,92,246,0.7)] transition"
                              >
                                <UserCheck className="w-3.5 h-3.5 shrink-0" />
                                <span>ดูม็อด</span>
                                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              </NexusConfirmLink>
                            ) : (
                              <StarBorder
                                as="a"
                                href={req.externalModUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                color="#a78bfa"
                                speed="4.5s"
                                thickness={1.4}
                                className="shrink-0"
                                innerClassName="bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 hover:brightness-110 active:scale-95 text-[#120726] px-4 py-1.5 text-xs font-extrabold gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_8px_22px_-6px_rgba(139,92,246,0.7)] transition"
                              >
                                <UserCheck className="w-3.5 h-3.5 shrink-0" />
                                <span>ดูม็อด</span>
                                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              </StarBorder>
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Interactive Dimensional Upvote Button with +1 Burst Animation */}
                    <motion.button
                      type="button"
                      whileHover={hasVoted ? undefined : { scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      disabled={busyId === req.id || hasVoted}
                      onClick={() => handleVote(req.id)}
                      className={`relative overflow-visible w-full lg:w-auto lg:min-w-[104px] shrink-0 flex lg:flex-col items-center justify-center gap-2 lg:gap-1 px-4 py-2.5 lg:py-3 rounded-2xl border transition-all ${
                        hasVoted
                          ? "bg-gradient-to-br from-[#0ea5e9]/32 via-[#2563eb]/26 to-[#7c3aed]/28 border-[#69beff]/65 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_28px_-8px_rgba(56,189,248,0.68)] cursor-default"
                          : "bg-gradient-to-br from-white/[0.06] to-white/[0.02] hover:from-[#0ea5e9]/25 hover:to-[#6d3ef8]/22 border-white/[0.14] hover:border-[#69beff]/60 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] cursor-pointer disabled:opacity-50"
                      }`}
                    >
                      {/* Floating +1 Spark Pop on Vote */}
                      <AnimatePresence>
                        {justVotedId === req.id && (
                          <>
                            <motion.span
                              initial={{ opacity: 1, y: 0, scale: 0.7 }}
                              animate={{ opacity: 0, y: -32, scale: 1.25 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#a78bfa] text-[11px] font-black text-white shadow-[0_0_18px_rgba(56,189,248,0.85)]"
                            >
                              +1
                            </motion.span>
                            <motion.span
                              initial={{ opacity: 0.9, scale: 0.6 }}
                              animate={{ opacity: 0, scale: 1.9 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.55, ease: "easeOut" }}
                              className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#69beff]"
                            />
                          </>
                        )}
                      </AnimatePresence>

                      <motion.span
                        animate={
                          justVotedId === req.id
                            ? { scale: [1, 1.45, 0.9, 1.1, 1], rotate: [0, -18, 12, 0] }
                            : { scale: 1, rotate: 0 }
                        }
                        transition={{ duration: 0.48, ease: "easeOut" }}
                        className="inline-flex"
                      >
                        <ThumbsUp
                          className={`w-4 h-4 ${
                            hasVoted
                              ? "text-[#7dd3fc] fill-[#69beff]/40 drop-shadow-[0_0_8px_rgba(105,190,255,0.7)]"
                              : "text-[#9ecfff]"
                          }`}
                        />
                      </motion.span>
                      <motion.span
                        key={voteCount}
                        initial={justVotedId === req.id ? { scale: 1.35, y: -3 } : false}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 420, damping: 18 }}
                        className="font-display text-base lg:text-lg font-bold leading-none tabular-nums"
                      >
                        {voteCount}
                      </motion.span>
                      <span className="text-[11px] font-medium text-[#c0c8eb]">
                        {hasVoted ? "โหวตแล้ว" : "โหวต"}
                      </span>
                    </motion.button>
                  </div>

                  {/* ADMIN-ONLY MANAGEMENT TOOLBAR (Sleek Obsidian-Gold Drawer) */}
                  {isAdmin && (
                    <div className="pt-3 border-t border-amber-300/15">
                      {!isAdminMenuOpen ? (
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setAdminMenuOverrides((prev) => ({ ...prev, [req.id]: true }))
                            }
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-semibold bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 border border-amber-300/30 transition cursor-pointer"
                          >
                            <Crown className="w-3.5 h-3.5" />
                            <span>จัดการสถานะ (แอดมิน)</span>
                            <ChevronDown className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            disabled={busyId === req.id}
                            onClick={() => handleAdminDelete(req.id)}
                            aria-label="ลบรายการ"
                            title="ลบรายการนี้"
                            className="p-2 rounded-full bg-white/[0.04] hover:bg-rose-500/25 border border-white/[0.08] hover:border-rose-400/45 text-[#9aa0bd] hover:text-rose-200 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="rounded-2xl p-3.5 bg-[#060913]/85 border border-amber-300/22 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2.5">
                            <span className="text-[11.5px] font-bold text-amber-200 inline-flex items-center gap-1.5">
                              <Crown className="w-3.5 h-3.5" />
                              อัปเดตสถานะด่วน:
                            </span>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                disabled={busyId === req.id}
                                onClick={() => {
                                  setCompletingId(completingId === req.id ? null : req.id);
                                  setCompleteSlug(req.modSlug || "");
                                  setRejectingId(null);
                                  setExistingModId(null);
                                }}
                                className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/45 text-emerald-100 inline-flex items-center gap-1.5 transition cursor-pointer ${
                                  req.status === "ทำเสร็จแล้ว" ? "ring-2 ring-emerald-300/70" : ""
                                }`}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                                ทำเสร็จแล้ว
                              </button>

                              <button
                                type="button"
                                disabled={busyId === req.id}
                                onClick={() => handleAdminStatus(req.id, "กำลังทำ", "", "", "")}
                                className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/45 text-sky-100 inline-flex items-center gap-1.5 transition cursor-pointer ${
                                  req.status === "กำลังทำ" ? "ring-2 ring-sky-300/70" : ""
                                }`}
                              >
                                <Wrench className="w-3.5 h-3.5 text-sky-300" />
                                กำลังทำ
                              </button>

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
                                className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold bg-violet-500/20 hover:bg-violet-500/35 border border-violet-400/45 text-violet-100 inline-flex items-center gap-1.5 transition cursor-pointer ${
                                  req.status === "มีคนทำแล้ว" ? "ring-2 ring-violet-300/70" : ""
                                }`}
                              >
                                <UserCheck className="w-3.5 h-3.5 text-violet-300" />
                                มีคนทำแล้ว
                              </button>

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
                                className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/45 text-rose-100 inline-flex items-center gap-1.5 transition cursor-pointer ${
                                  req.status === "ทำไม่ได้" ? "ring-2 ring-rose-300/70" : ""
                                }`}
                              >
                                <XCircle className="w-3.5 h-3.5 text-rose-300" />
                                ทำไม่ได้
                              </button>

                              <button
                                type="button"
                                disabled={busyId === req.id}
                                onClick={() => handleAdminStatus(req.id, "ไม่มีเกม", "", "", "")}
                                className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/45 text-amber-100 inline-flex items-center gap-1.5 transition cursor-pointer ${
                                  req.status === "ไม่มีเกม" ? "ring-2 ring-amber-200/75" : ""
                                }`}
                              >
                                <Ban className="w-3.5 h-3.5 text-amber-300" />
                                ไม่มีเกม
                              </button>

                              {req.status !== "รอพิจารณา" && (
                                <button
                                  type="button"
                                  disabled={busyId === req.id}
                                  onClick={() =>
                                    handleAdminStatus(req.id, "รอพิจารณา", "", "", "")
                                  }
                                  className="px-2.5 py-1.5 rounded-full text-[11px] font-semibold bg-white/[0.06] hover:bg-white/[0.14] text-white/90 transition cursor-pointer"
                                >
                                  รีเซ็ต
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => {
                                  setAdminMenuOverrides((prev) => ({ ...prev, [req.id]: false }));
                                  setCompletingId((cur) => (cur === req.id ? null : cur));
                                  setRejectingId((cur) => (cur === req.id ? null : cur));
                                  setExistingModId((cur) => (cur === req.id ? null : cur));
                                }}
                                className="px-2.5 py-1.5 rounded-full text-[11px] font-semibold bg-white/[0.05] hover:bg-white/[0.12] text-[#cbd5e1] hover:text-white inline-flex items-center gap-1 transition cursor-pointer"
                              >
                                <ChevronUp className="w-3.5 h-3.5" />
                                <span>ซ่อน</span>
                              </button>

                              <button
                                type="button"
                                disabled={busyId === req.id}
                                onClick={() => handleAdminDelete(req.id)}
                                aria-label="ลบรายการ"
                                className="p-1.5 rounded-full bg-white/[0.05] hover:bg-rose-600 text-white/80 hover:text-white transition cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Smooth Sub-Drawers */}
                          <AnimatePresence initial={false}>
                            {completingId === req.id && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/30">
                                  <select
                                    value={completeSlug}
                                    onChange={(e) => setCompleteSlug(e.target.value)}
                                    className="flex-1 min-w-[200px] px-3 py-2 rounded-full text-xs bg-[#0b1222] border border-white/15 text-white outline-none"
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
                                    className="px-4 py-2 rounded-full text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-[#031a12] cursor-pointer"
                                  >
                                    ยืนยัน “ทำเสร็จแล้ว”
                                  </button>
                                </div>
                              </motion.div>
                            )}

                            {existingModId === req.id && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                              >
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
                                      className="flex-1 min-w-[230px] px-3.5 py-2 rounded-full text-xs bg-[#0b1222] border border-white/15 text-white placeholder:text-[#64748B] outline-none focus:border-violet-400"
                                    />
                                    <input
                                      type="text"
                                      value={existingModNote}
                                      onChange={(e) => setExistingModNote(e.target.value)}
                                      placeholder="คำอธิบาย / เครดิตผู้ทำ (ไม่บังคับ)"
                                      className="w-full sm:w-56 px-3.5 py-2 rounded-full text-xs bg-[#0b1222] border border-white/15 text-white placeholder:text-[#64748B] outline-none focus:border-violet-400"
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
                                      className="px-4 py-2 rounded-full text-xs font-bold bg-violet-500 hover:bg-violet-400 text-white cursor-pointer disabled:opacity-50"
                                    >
                                      ยืนยัน “มีคนทำแล้ว”
                                    </button>
                                  </div>
                                </div>
                              </motion.div>
                            )}

                            {rejectingId === req.id && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                              >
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
                                          className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                                            selected
                                              ? "bg-rose-500 text-white border-rose-300 shadow-sm"
                                              : "bg-[#0b1222] border-white/15 text-[#E2E8F0] hover:border-rose-400/50 hover:text-white"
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
                                        document.getElementById(`reject-input-${req.id}`)?.focus();
                                      }}
                                      className="px-2.5 py-1.5 rounded-full text-[11px] font-semibold border bg-white/[0.06] border-white/15 text-[#CBD5E1] hover:text-white inline-flex items-center gap-1 transition cursor-pointer"
                                    >
                                      <PenLine className="w-3 h-3" />
                                      <span>พิมพ์เอง</span>
                                    </button>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <input
                                      id={`reject-input-${req.id}`}
                                      type="text"
                                      value={rejectReason}
                                      onChange={(e) => setRejectReason(e.target.value)}
                                      placeholder="พิมพ์เหตุผลเอง หรือเลือกจากปุ่มด้านบน"
                                      className="flex-1 min-w-[220px] px-3.5 py-2 rounded-full text-xs bg-[#0b1222] border border-white/15 text-white placeholder:text-[#64748B] outline-none focus:border-rose-400"
                                    />
                                    <button
                                      type="button"
                                      disabled={busyId === req.id}
                                      onClick={() =>
                                        handleAdminStatus(req.id, "ทำไม่ได้", rejectReason, "", "")
                                      }
                                      className="px-4 py-2 rounded-full text-xs font-bold bg-rose-500 hover:bg-rose-400 text-white cursor-pointer disabled:opacity-50"
                                    >
                                      ยืนยัน “ทำไม่ได้”
                                    </button>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </SpotlightCard>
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
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[70] px-5 py-2.5 rounded-full bg-[#090c17]/95 border border-[#69beff]/45 text-white text-xs font-medium shadow-2xl backdrop-blur-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
