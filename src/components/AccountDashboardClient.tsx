"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bell,
  BellRing,
  Bug,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Fingerprint,
  Headphones,
  History,
  Layers,
  ListMusic,
  LogOut,
  MessageSquarePlus,
  Music2,
  Palette,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Settings2,
  ShieldCheck,
  Sparkles,
  Sun,
  ThumbsUp,
  Trash2,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { BugReportItem, MemberCardAccent, ModRequestItem, MusicTrack } from "@/data/types";
import { MODS } from "@/data/mods";
import { getModUpdateInfo, getUpdatedModFeed } from "@/lib/updates";
import { useUserAuth } from "./UserAuthProvider";
import { GoogleMark } from "./UserAuthMenu";
import FollowButton from "./FollowButton";
import AgeVerifyModal from "./AgeVerifyModal";
import SpotlightCard from "./reactbits/SpotlightCard";
import ReflectiveCard from "./reactbits/ReflectiveCard";
import MetallicPaint from "./reactbits/MetallicPaint";
import GradientText from "./reactbits/GradientText";
import BorderGlow from "./reactbits/BorderGlow";
import StarBorder from "./reactbits/StarBorder";
import GlassIcons, { type GlassIconItem } from "./reactbits/GlassIcons";
import BellToggle from "./reactbits/BellToggle";
import HoldButton from "./reactbits/HoldButton";
import PeekRating from "./reactbits/PeekRating";

type AccountTab = "following" | "submissions" | "playlist" | "history" | "notifications" | "settings";

const COLLECTION_META: Record<
  string,
  { id: string; title: string; filter: (m: (typeof MODS)[number]) => boolean }
> = {
  "ddlc-proofs": {
    id: "ddlc-proofs",
    title: "Doki Doki",
    filter: (m) => m.series?.id === "doki-doki-literature-club",
  },
  "fears-to-fathom": {
    id: "fears-to-fathom",
    title: "Fears to Fathom",
    filter: (m) => m.series?.id === "fears-to-fathom",
  },
  "popular-vault": {
    id: "popular-vault",
    title: "ยอดนิยมตลอดกาล",
    filter: (m) => Boolean(m.featured),
  },
  "night-reels": {
    id: "night-reels",
    title: "สยองขวัญยามดึก",
    filter: (m) => m.genres.includes("สยองขวัญ"),
  },
};

const CARD_ACCENTS: Record<
  MemberCardAccent,
  { label: string; primary: string; secondary: string; swatch: string }
> = {
  sapphire: { label: "Sapphire", primary: "#69beff", secondary: "#818cf8", swatch: "#38bdf8" },
  violet: { label: "Violet", primary: "#c084fc", secondary: "#6366f1", swatch: "#a855f7" },
  emerald: { label: "Emerald", primary: "#34d399", secondary: "#38bdf8", swatch: "#10b981" },
  crimson: { label: "Crimson", primary: "#fb7185", secondary: "#fbbf24", swatch: "#e11d48" },
  rose: { label: "Rose Gold", primary: "#f472b6", secondary: "#fde68a", swatch: "#ec4899" },
};

function formatDateShort(iso?: string): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("th-TH", {
      day: "numeric",
      month: "short",
    });
  } catch {
    return "";
  }
}

function deriveMemberCode(userId: string): string {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash = (hash * 31 + userId.charCodeAt(i)) >>> 0;
  }
  const part1 = String(hash % 10000).padStart(4, "0");
  const part2 = String((hash >>> 12) % 10000).padStart(4, "0");
  return `MR-${part1}-${part2}`;
}

async function resizeAvatarFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read error"));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("invalid image"));
      img.onload = () => {
        const size = 256;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("canvas unavailable"));
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.84));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function getRequestStatusColor(status: ModRequestItem["status"]) {
  switch (status) {
    case "ทำเสร็จแล้ว":
      return "bg-emerald-500/20 border-emerald-400/50 text-emerald-200";
    case "กำลังทำ":
      return "bg-sky-500/20 border-sky-400/50 text-sky-200";
    case "มีคนทำแล้ว":
      return "bg-violet-500/20 border-violet-400/50 text-violet-200";
    case "ทำไม่ได้":
    case "ไม่มีเกม":
      return "bg-rose-500/20 border-rose-400/50 text-rose-200";
    default:
      return "bg-amber-500/20 border-amber-400/50 text-amber-200";
  }
}

function getBugStatusColor(status: BugReportItem["status"]) {
  switch (status) {
    case "แก้ไขแล้ว":
      return "bg-emerald-500/20 border-emerald-400/50 text-emerald-200";
    case "กำลังแก้ไข":
      return "bg-sky-500/20 border-sky-400/50 text-sky-200";
    default:
      return "bg-amber-500/20 border-amber-400/50 text-amber-200";
  }
}

export function AccountDashboardClient() {
  const {
    user,
    displayName,
    displayAvatar,
    profile,
    ageVerified18,
    configured,
    loading,
    signInWithGoogle,
    signOut,
    resetAgeVerified18,
    updateProfileSettings,
    requestBrowserNotificationPermission,
  } = useUserAuth();
  const [activeTab, setActiveTab] = useState<AccountTab>("following");
  const [notifPerm, setNotifPerm] = useState<NotificationPermission | "unsupported">("default");
  const [notifToast, setNotifToast] = useState<string | null>(null);
  const [ageModalOpen, setAgeModalOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetch("/api/admin/auth", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { isAdmin?: boolean } | null) => {
        if (d?.isAdmin) setIsAdmin(true);
      })
      .catch(() => {});
  }, []);

  // My Requests & Bug Reports
  const [myRequests, setMyRequests] = useState<ModRequestItem[]>([]);
  const [myBugs, setMyBugs] = useState<BugReportItem[]>([]);
  const [subsLoading, setSubsLoading] = useState(false);

  // Personal Playlist Manager state
  const [ytInput, setYtInput] = useState("");
  const [addingTrack, setAddingTrack] = useState(false);
  const [playlistFeedback, setPlaylistFeedback] = useState<string | null>(null);

  // Profile customization state
  const [nameInput, setNameInput] = useState("");
  const [bioInput, setBioInput] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setNameInput(profile.displayName || user?.name || "");
    setBioInput(profile.bio || "");
  }, [profile.displayName, profile.bio, user?.name]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get("tab") as AccountTab | null;
    if (
      tabParam &&
      ["following", "submissions", "playlist", "history", "notifications", "settings"].includes(
        tabParam
      )
    ) {
      setActiveTab(tabParam);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      setNotifPerm("unsupported");
      return;
    }
    setNotifPerm(Notification.permission);
  }, [profile.browserNotifications]);

  // Fetch user's own submitted Mod Requests & Bug Reports
  useEffect(() => {
    if (!user) return;
    let active = true;
    setSubsLoading(true);
    fetch("/api/user/submissions", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { ok?: boolean; requests?: ModRequestItem[]; bugs?: BugReportItem[] } | null) => {
        if (!active || !d?.ok) return;
        setMyRequests(d.requests || []);
        setMyBugs(d.bugs || []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setSubsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const modBySlug = useMemo(() => new Map(MODS.map((m) => [m.slug, m])), []);

  const followedModEntries = useMemo(
    () =>
      profile.followedMods
        .map((slug) => modBySlug.get(slug))
        .filter((m): m is NonNullable<typeof m> => Boolean(m)),
    [profile.followedMods, modBySlug]
  );

  const followedCollectionEntries = useMemo(
    () =>
      profile.followedCollections
        .map((cid) => COLLECTION_META[cid])
        .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    [profile.followedCollections]
  );

  const downloadedEntries = useMemo(
    () =>
      profile.downloadedMods
        .map((entry) => ({ entry, mod: modBySlug.get(entry.slug) }))
        .filter((x): x is { entry: { slug: string; at: string }; mod: (typeof MODS)[number] } =>
          Boolean(x.mod)
        ),
    [profile.downloadedMods, modBySlug]
  );

  const usedEntries = useMemo(
    () =>
      profile.usedMods
        .map((entry) => ({ entry, mod: modBySlug.get(entry.slug) }))
        .filter((x): x is { entry: { slug: string; at: string }; mod: (typeof MODS)[number] } =>
          Boolean(x.mod)
        ),
    [profile.usedMods, modBySlug]
  );

  const followedUpdates = useMemo(() => {
    const feed = getUpdatedModFeed(MODS);
    return feed.filter((item) => {
      if (profile.followedMods.includes(item.slug)) return true;
      const mod = modBySlug.get(item.slug);
      if (!mod) return false;
      return profile.followedCollections.some((cid) => COLLECTION_META[cid]?.filter(mod));
    });
  }, [profile.followedMods, profile.followedCollections, modBySlug]);

  const handleEnableBrowserNotif = async () => {
    const perm = await requestBrowserNotificationPermission();
    setNotifPerm(perm);
    if (perm === "granted") setNotifToast("เปิดแจ้งเตือนแล้ว");
    else if (perm === "denied") setNotifToast("กรุณาอนุญาตแจ้งเตือนที่แถบ URL");
    else setNotifToast("เบราว์เซอร์ไม่รองรับ");
    setTimeout(() => setNotifToast(null), 3500);
  };

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const cleaned = nameInput.trim();
      await updateProfileSettings({
        displayName: cleaned === user?.name ? "" : cleaned,
        bio: bioInput.trim(),
      });
      setSaveFeedback("บันทึกโปรไฟล์และ Bio เรียบร้อย");
      setTimeout(() => setSaveFeedback(null), 2600);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAddUserTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = ytInput.trim();
    if (!url || addingTrack) return;
    setAddingTrack(true);
    setPlaylistFeedback(null);
    try {
      const res = await fetch("/api/user/music-resolve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = (await res.json()) as { ok?: boolean; track?: MusicTrack; error?: string };
      if (!res.ok || !data.ok || !data.track) {
        setPlaylistFeedback(data.error || "ลิงก์ YouTube ไม่ถูกต้อง");
        return;
      }
      const existing = profile.userPlaylist || [];
      if (existing.some((t) => t.youtubeId && t.youtubeId === data.track?.youtubeId)) {
        setPlaylistFeedback("เพลงนี้อยู่ในเพลย์ลิสต์แล้ว");
        return;
      }
      const nextList = [...existing, data.track].slice(0, 20);
      await updateProfileSettings({ userPlaylist: nextList, musicSource: "user" });
      setYtInput("");
      setPlaylistFeedback(`เพิ่ม "${data.track.title}" แล้ว`);
      setTimeout(() => setPlaylistFeedback(null), 3000);
    } catch {
      setPlaylistFeedback("เพิ่มเพลงไม่สำเร็จ กรุณาลองใหม่");
    } finally {
      setAddingTrack(false);
    }
  };

  const handleRemoveUserTrack = async (trackId: string) => {
    const nextList = (profile.userPlaylist || []).filter((t) => t.id !== trackId);
    await updateProfileSettings({
      userPlaylist: nextList,
      musicSource: nextList.length === 0 ? "admin" : profile.musicSource,
    });
  };

  const handleUploadAvatar = async (file?: File | null) => {
    if (!file || !file.type.startsWith("image/")) return;
    setSavingProfile(true);
    try {
      const dataUrl = await resizeAvatarFile(file);
      await updateProfileSettings({ customAvatar: dataUrl });
      setSaveFeedback("เปลี่ยนภาพโปรไฟล์แล้ว");
      setTimeout(() => setSaveFeedback(null), 2600);
    } catch {
      setSaveFeedback("อ่านไฟล์ภาพไม่สำเร็จ");
      setTimeout(() => setSaveFeedback(null), 2600);
    } finally {
      setSavingProfile(false);
      if (avatarInputRef.current) avatarInputRef.current.value = "";
    }
  };

  if (!user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 pt-28 pb-24">
        <SpotlightCard
          spotlightColor="rgba(105, 190, 255, 0.24)"
          borderColor="rgba(255, 255, 255, 0.14)"
          className="w-full max-w-md p-8 text-center space-y-6"
        >
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#0e7ce8]/25 to-[#6d3ef8]/25 border border-[#69beff]/45 flex items-center justify-center shadow-[0_0_40px_-8px_rgba(105,190,255,0.55)]">
            <User className="w-9 h-9 text-[#7dd3fc]" />
          </div>

          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[11px] font-bold text-emerald-200">
              <Sparkles className="w-3 h-3" />
              ไม่บังคับ
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              <GradientText colors={["#ffffff", "#69beff", "#a78bfa", "#ffffff"]}>
                บัตรสมาชิก MaTaReaL
              </GradientText>
            </h1>
          </div>

          {configured ? (
            <BorderGlow
              as="button"
              type="button"
              onClick={() => signInWithGoogle("/account")}
              glowColor="#69beff"
              secondaryColor="#a78bfa"
              borderWidth={1.6}
              alwaysVisible
              className="w-full cursor-pointer"
              innerClassName="bg-white hover:bg-[#eef5ff] text-[#090b12] py-3.5 px-6 text-sm font-bold gap-2.5 transition"
            >
              <GoogleMark className="w-4 h-4 shrink-0" />
              <span>เข้าสู่ระบบด้วย Google</span>
            </BorderGlow>
          ) : (
            <p className="text-xs text-amber-200 bg-amber-500/12 border border-amber-400/30 rounded-xl p-3">
              ยังไม่ได้ตั้งค่า Google OAuth
            </p>
          )}
        </SpotlightCard>
      </div>
    );
  }

  const effectiveName = displayName || user.name;
  const effectiveAvatar = displayAvatar || user.picture;
  const memberCode = deriveMemberCode(user.id);
  const totalFollows = followedModEntries.length + followedCollectionEntries.length;
  const totalSubmissions = myRequests.length + myBugs.length;
  const totalActivity = downloadedEntries.length + usedEntries.length;
  const accentTheme = CARD_ACCENTS[profile.cardAccent || "sapphire"] || CARD_ACCENTS.sapphire;
  const tierLabel =
    downloadedEntries.length >= 10 || totalFollows >= 8
      ? "VIP COLLECTOR"
      : downloadedEntries.length >= 3 || totalFollows >= 3
        ? "MOD HUNTER"
        : "MEMBER PASS";

  const glassMenuItems: GlassIconItem[] = [
    {
      id: "following",
      label: "ติดตาม",
      color: "emerald",
      badge: totalFollows,
      active: activeTab === "following",
      icon: <BellRing className="w-6 h-6" />,
      onClick: () => setActiveTab("following"),
    },
    {
      id: "submissions",
      label: "คำขอ & บัค",
      color: "rose",
      badge: totalSubmissions,
      active: activeTab === "submissions",
      icon: <MessageSquarePlus className="w-6 h-6" />,
      onClick: () => setActiveTab("submissions"),
    },
    {
      id: "playlist",
      label: "เพลย์ลิสต์",
      color: "orange",
      badge: profile.userPlaylist?.length || 0,
      active: activeTab === "playlist",
      icon: <ListMusic className="w-6 h-6" />,
      onClick: () => setActiveTab("playlist"),
    },
    {
      id: "history",
      label: "ประวัติ",
      color: "purple",
      badge: totalActivity,
      active: activeTab === "history",
      icon: <History className="w-6 h-6" />,
      onClick: () => setActiveTab("history"),
    },
    {
      id: "notifications",
      label: "แจ้งเตือน",
      color: "blue",
      badge: followedUpdates.length,
      active: activeTab === "notifications",
      icon: <Bell className="w-6 h-6" />,
      onClick: () => setActiveTab("notifications"),
    },
    {
      id: "settings",
      label: "ตั้งค่า",
      color: "amber",
      active: activeTab === "settings",
      icon: <Settings2 className="w-6 h-6" />,
      onClick: () => setActiveTab("settings"),
    },
  ];

  return (
    <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-28 space-y-8">
      {/* TOP STAGE: React Bits <ReflectiveCard /> Member ID Pass + Large Bento Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT: Reflective Brushed-Metallic Member ID Card */}
        <div className="lg:col-span-5 flex justify-center">
          <ReflectiveCard
            accentColor={accentTheme.primary}
            secondaryColor={accentTheme.secondary}
            metalness={0.92}
            roughness={0.22}
            tiltMax={11}
            className="w-full max-w-[440px] min-h-[272px]"
          >
            <div className="h-full p-6 flex flex-col justify-between gap-5">
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <MetallicPaint size={34} accent="crimson-gold" speed={0.85} />
                  <div>
                    <div className="font-display text-xs font-extrabold tracking-[0.18em] text-white/95">
                      MATAREAL ID
                    </div>
                    <div
                      className="font-mono text-[9.5px] tracking-[0.14em] font-semibold"
                      style={{ color: accentTheme.primary }}
                    >
                      {tierLabel}
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/20 backdrop-blur-md text-[10px] font-bold text-emerald-200">
                  <ShieldCheck className="w-3 h-3 text-emerald-300" />
                  <span>VERIFIED</span>
                </span>
              </div>

              {/* Center Avatar + Name */}
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  {effectiveAvatar ? (
                    <img
                      src={effectiveAvatar}
                      alt={effectiveName}
                      referrerPolicy="no-referrer"
                      className="w-[74px] h-[74px] rounded-2xl object-cover ring-2 ring-white/40 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.85)]"
                    />
                  ) : (
                    <span className="w-[74px] h-[74px] rounded-2xl bg-gradient-to-br from-[#69beff] to-[#8b5cf6] text-[#05070e] font-bold text-2xl flex items-center justify-center">
                      {effectiveName.slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#090d1c] border border-white/25 flex items-center justify-center shadow">
                    <GoogleMark className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <h1 className="font-display text-xl sm:text-2xl font-bold text-white truncate leading-tight">
                    {effectiveName}
                  </h1>
                  <p className="font-mono text-[11px] text-[#b4bdd8] truncate">{user.email}</p>
                  {profile.bio && (
                    <p className="text-xs text-white/80 line-clamp-2 pt-0.5 leading-relaxed">
                      {profile.bio}
                    </p>
                  )}
                  <div className="flex items-center gap-2.5 pt-1 font-mono text-[11px] tabular-nums">
                    <span className="text-emerald-300 font-bold">{totalFollows} ติดตาม</span>
                    <span className="text-white/25">·</span>
                    <span className="text-[#7dd3fc] font-bold">{downloadedEntries.length} โหลด</span>
                    <span className="text-white/25">·</span>
                    <span className="text-rose-300 font-bold">{totalSubmissions} ส่ง</span>
                  </div>
                </div>
              </div>

              {/* Footer Serial */}
              <div className="pt-3.5 border-t border-white/[0.14] flex items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="font-mono text-[9px] tracking-[0.2em] text-white/45 uppercase">
                    MEMBER SERIAL
                  </div>
                  <div className="font-mono text-xs font-bold tracking-[0.14em] text-white/90">
                    {memberCode}
                  </div>
                </div>

                <Fingerprint className="w-6 h-6" style={{ color: `${accentTheme.primary}bb` }} />
              </div>
            </div>
          </ReflectiveCard>
        </div>

        {/* RIGHT: React Bits <GlassIcons /> Hub Menu + PeekRating + Hold-to-Logout */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-[28px] bg-[#080c19]/82 border border-white/[0.1] backdrop-blur-xl p-6">
          <div className="py-2">
            <GlassIcons items={glassMenuItems} size="md" />
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <PeekRating />

            <HoldButton
              onConfirm={() => void signOut()}
              disabled={loading}
              durationMs={1050}
              holdLabel="กดค้างเพื่อออกจากระบบ..."
              fillColor="linear-gradient(90deg, rgba(244,63,94,0.45), rgba(225,29,72,0.85))"
              className="px-5 py-2.5 rounded-full border border-rose-400/35 bg-rose-500/12 hover:bg-rose-500/20 text-xs font-bold text-rose-100"
            >
              <LogOut className="w-4 h-4 text-rose-300" />
              <span>กดค้างเพื่อออกจากระบบ</span>
            </HoldButton>
          </div>
        </div>
      </div>

      {/* TAB CONTENT */}
      <AnimatePresence mode="wait" initial={false}>
        {/* 1. FOLLOWING */}
        {activeTab === "following" && (
          <motion.div
            key="acc-following"
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
            transition={{ duration: 0.22 }}
            className="space-y-6"
          >
            {totalFollows === 0 ? (
              <div className="rounded-[26px] bg-[#080c19]/82 border border-white/[0.09] py-14 px-6 text-center space-y-4">
                <BellRing className="w-9 h-9 text-emerald-300/45 mx-auto" />
                <p className="font-display text-base font-bold text-white/90">
                  ยังไม่มีรายการที่ติดตาม
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <StarBorder
                    as={Link}
                    href="/mods"
                    color="#69beff"
                    speed="4.8s"
                    thickness={1.4}
                    innerClassName="bg-white text-[#070b17] px-5 py-2 text-xs font-bold gap-1.5"
                  >
                    <span>คลังม็อด</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </StarBorder>
                  <Link
                    href="/#vellum-collections"
                    className="px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-xs font-semibold text-white transition"
                  >
                    คอลเล็กชัน
                  </Link>
                </div>
              </div>
            ) : (
              <>
                {followedCollectionEntries.length > 0 && (
                  <section className="space-y-3.5">
                    <h2 className="font-display text-lg font-bold text-white inline-flex items-center gap-2">
                      <Layers className="w-5 h-5 text-[#69beff]" />
                      <span>คอลเล็กชัน ({followedCollectionEntries.length})</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {followedCollectionEntries.map((col) => {
                        const colMods = MODS.filter(col.filter);
                        const cover = colMods[0]?.media.cover || "/brand/icon-192.png";
                        return (
                          <div
                            key={col.id}
                            className="group rounded-[22px] overflow-hidden bg-[#090e1d] border border-white/[0.11] hover:border-[#69beff]/55 transition"
                          >
                            <div className="relative aspect-video w-full overflow-hidden bg-black">
                              <Image
                                src={cover}
                                alt={col.title}
                                fill
                                sizes="320px"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/65 font-mono text-[10px] font-bold text-white">
                                {colMods.length} เกม
                              </span>
                            </div>
                            <div className="p-3.5 flex items-center justify-between gap-2">
                              <p className="font-display text-sm font-bold text-white truncate">
                                {col.title}
                              </p>
                              <FollowButton kind="collection" targetId={col.id} compact />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {followedModEntries.length > 0 && (
                  <section className="space-y-3.5">
                    <h2 className="font-display text-lg font-bold text-white inline-flex items-center gap-2">
                      <BellRing className="w-5 h-5 text-emerald-400" />
                      <span>ม็อด ({followedModEntries.length})</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {followedModEntries.map((mod) => {
                        const upd = getModUpdateInfo(mod);
                        return (
                          <div
                            key={mod.slug}
                            className="group rounded-[22px] overflow-hidden bg-[#090e1d] border border-white/[0.11] hover:border-emerald-400/55 transition"
                          >
                            <Link
                              href={`/mods/${mod.slug}`}
                              className="block relative aspect-video w-full overflow-hidden bg-black"
                            >
                              <Image
                                src={mod.media.cover}
                                alt={mod.gameTitle}
                                fill
                                sizes="320px"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/65 font-mono text-[10px] font-bold text-[#bae6fd]">
                                {mod.specs.version}
                              </span>
                              {upd && (
                                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-500/85 text-white text-[10px] font-bold">
                                  <RefreshCw className="w-2.5 h-2.5" />
                                  อัปเดต
                                </span>
                              )}
                            </Link>
                            <div className="p-3.5 flex items-center justify-between gap-2">
                              <Link
                                href={`/mods/${mod.slug}`}
                                className="font-display text-sm font-bold text-white hover:text-[#7dd3fc] truncate transition"
                              >
                                {mod.gameTitle}
                              </Link>
                              <FollowButton kind="mod" targetId={mod.slug} compact />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}
              </>
            )}
          </motion.div>
        )}

        {/* 2. MY SUBMISSIONS PROGRESS TRACKER (Mod Requests & Bug Reports) */}
        {activeTab === "submissions" && (
          <motion.div
            key="acc-submissions"
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {/* My Mod Requests */}
            <section className="rounded-[26px] bg-[#080c19]/86 border border-white/[0.1] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-white inline-flex items-center gap-2">
                  <MessageSquarePlus className="w-5 h-5 text-[#69beff]" />
                  <span>เกมที่เสนอ ({myRequests.length})</span>
                </h2>
                <Link
                  href="/requests"
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-xs font-semibold text-[#bae6fd] transition"
                >
                  <span>เสนอเกม</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {subsLoading ? (
                <p className="text-xs text-[#94a3b8] py-8 text-center">กำลังโหลด...</p>
              ) : myRequests.length === 0 ? (
                <div className="py-10 text-center space-y-3">
                  <MessageSquarePlus className="w-8 h-8 text-[#69beff]/40 mx-auto" />
                  <p className="text-xs text-[#94a3b8]">ยังไม่มีเกมที่เสนอไว้</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {myRequests.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-2xl bg-white/[0.03] border border-white/[0.09] p-3.5 space-y-2.5"
                    >
                      <div className="flex items-center gap-3">
                        {req.headerImage && (
                          <div className="relative w-20 aspect-video rounded-xl overflow-hidden bg-black shrink-0 ring-1 ring-white/15">
                            <img
                              src={req.headerImage}
                              alt={req.gameName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-bold ${getRequestStatusColor(
                                req.status
                              )}`}
                            >
                              {req.status}
                            </span>
                            <span className="font-mono text-[10px] text-[#94a3b8]">
                              {req.id} · {req.createdAt}
                            </span>
                          </div>
                          <p className="font-display text-sm font-bold text-white truncate">
                            {req.gameName}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.09] font-mono text-xs text-[#bae6fd] shrink-0">
                          <ThumbsUp className="w-3 h-3" />
                          {req.votes}
                        </span>
                      </div>

                      {req.adminReason && (
                        <p className="text-[11px] text-rose-200 bg-rose-500/12 border border-rose-400/30 rounded-xl px-3 py-1.5">
                          {req.adminReason}
                        </p>
                      )}

                      {req.modSlug && (
                        <Link
                          href={`/mods/${req.modSlug}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/45 text-[11px] font-bold text-emerald-100 transition"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>ไปหน้าดาวน์โหลดม็อดไทย</span>
                        </Link>
                      )}

                      {req.externalModUrl && !req.modSlug && (
                        <a
                          href={req.externalModUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/45 text-[11px] font-bold text-violet-100 transition"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>เปิดลิงก์ม็อด</span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* My Bug Reports */}
            <section className="rounded-[26px] bg-[#080c19]/86 border border-white/[0.1] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-white inline-flex items-center gap-2">
                  <Bug className="w-5 h-5 text-rose-300" />
                  <span>แจ้งบัค ({myBugs.length})</span>
                </h2>
                <Link
                  href="/mods"
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-xs font-semibold text-[#cbd5e1] transition"
                >
                  <span>คลังม็อด</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {subsLoading ? (
                <p className="text-xs text-[#94a3b8] py-8 text-center">กำลังโหลด...</p>
              ) : myBugs.length === 0 ? (
                <div className="py-10 text-center space-y-3">
                  <Bug className="w-8 h-8 text-rose-300/40 mx-auto" />
                  <p className="text-xs text-[#94a3b8]">ยังไม่มีรายการแจ้งบัค</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {myBugs.map((bug) => {
                    const mod = modBySlug.get(bug.slug);
                    return (
                      <Link
                        key={bug.id}
                        href={`/mods/${bug.slug}`}
                        className="block rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.09] p-3.5 space-y-2 transition"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-white truncate">
                            {mod?.gameTitle || bug.slug}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-bold shrink-0 ${getBugStatusColor(
                              bug.status
                            )}`}
                          >
                            {bug.status}
                          </span>
                        </div>
                        {bug.message && (
                          <p className="text-xs text-[#cbd5e1] line-clamp-2">{bug.message}</p>
                        )}
                        <div className="font-mono text-[10px] text-[#94a3b8]">
                          {bug.id} · {bug.version} · {bug.createdAt}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          </motion.div>
        )}

        {/* 2.5 PERSONAL MUSIC PLAYLIST MANAGER */}
        {activeTab === "playlist" && (
          <motion.div
            key="acc-playlist"
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
            transition={{ duration: 0.22 }}
            className="space-y-5"
          >
            {/* Source Switcher Banner */}
            <div className="rounded-[26px] bg-[#080c19]/88 border border-white/[0.11] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 rounded-2xl bg-orange-500/15 border border-orange-400/35 flex items-center justify-center text-orange-300">
                  <Headphones className="w-6 h-6" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">เพลย์ลิสต์เพลงส่วนตัว</h2>
                  <p className="text-xs text-[#94a3b8]">
                    เพิ่มลิงก์ YouTube ของคุณเอง หรือสลับไปฟังเพลย์ลิสต์ที่แอดมินคัดไว้ได้ทุกเมื่อ
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.05] border border-white/12">
                <button
                  type="button"
                  onClick={() => void updateProfileSettings({ musicSource: "admin" })}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    profile.musicSource !== "user"
                      ? "bg-white text-[#080d1a] shadow"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  เพลงของเว็บ (แอดมิน)
                </button>
                <button
                  type="button"
                  disabled={(profile.userPlaylist?.length || 0) === 0}
                  onClick={() => void updateProfileSettings({ musicSource: "user" })}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer disabled:opacity-45 ${
                    profile.musicSource === "user" && (profile.userPlaylist?.length || 0) > 0
                      ? "bg-gradient-to-r from-[#38bdf8] to-[#818cf8] text-white shadow"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  เพลย์ลิสต์ของฉัน ({profile.userPlaylist?.length || 0})
                </button>
              </div>
            </div>

            {/* Add YouTube Track Form */}
            <form
              onSubmit={handleAddUserTrack}
              className="rounded-[24px] bg-[#080c19]/84 border border-white/[0.1] p-5 space-y-3"
            >
              <label className="text-xs font-semibold text-[#cbd5e1] block">
                วางลิงก์เพลง YouTube (สูงสุด 20 เพลง)
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="url"
                  value={ytInput}
                  onChange={(e) => setYtInput(e.target.value)}
                  placeholder="https://youtu.be/... หรือ https://www.youtube.com/watch?v=..."
                  className="flex-1 px-4 py-2.5 rounded-full bg-[#060914] border border-white/[0.14] focus:border-[#69beff] text-sm text-white outline-none transition"
                />
                <button
                  type="submit"
                  disabled={addingTrack || !ytInput.trim()}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#2c88e6] to-[#6d3ef8] text-white text-xs font-bold hover:brightness-110 transition cursor-pointer disabled:opacity-50 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>{addingTrack ? "กำลังดึงข้อมูลเพลง..." : "เพิ่มเข้าเพลย์ลิสต์"}</span>
                </button>
              </div>
              {playlistFeedback && (
                <p className="text-xs text-[#7fd2ff] font-medium">{playlistFeedback}</p>
              )}
            </form>

            {/* User Playlist Tracks */}
            <div className="rounded-[24px] bg-[#080c19]/84 border border-white/[0.1] p-5 space-y-3">
              {(profile.userPlaylist?.length || 0) === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <ListMusic className="w-8 h-8 text-orange-300/40 mx-auto" />
                  <p className="text-xs text-[#94a3b8]">
                    ยังไม่มีเพลงในเพลย์ลิสต์ส่วนตัว — วางลิงก์ YouTube ด้านบนเพื่อเพิ่มได้เลย
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(profile.userPlaylist || []).map((track, idx) => (
                    <div
                      key={track.id}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.09] hover:border-white/20 transition"
                    >
                      <span className="font-mono text-xs text-white/40 w-5 text-center shrink-0">
                        {idx + 1}
                      </span>
                      {track.thumbnail ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={track.thumbnail}
                          alt={track.title}
                          className="w-12 h-12 rounded-xl object-cover border border-white/15 shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-white/[0.06] flex items-center justify-center shrink-0">
                          <Music2 className="w-5 h-5 text-[#7fd2ff]" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-white truncate">{track.title}</p>
                        <p className="text-[11px] text-white/55 truncate">{track.artist}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleRemoveUserTrack(track.id)}
                        aria-label="ลบเพลง"
                        className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-rose-500/20 text-white/60 hover:text-rose-200 flex items-center justify-center transition cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* 3. HISTORY */}
        {activeTab === "history" && (
          <motion.div
            key="acc-history"
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
            transition={{ duration: 0.22 }}
            className="space-y-6"
          >
            {totalActivity === 0 ? (
              <div className="rounded-[26px] bg-[#080c19]/82 border border-white/[0.09] py-14 px-6 text-center space-y-4">
                <History className="w-9 h-9 text-violet-300/45 mx-auto" />
                <p className="font-display text-base font-bold text-white/90">ยังไม่มีประวัติ</p>
                <StarBorder
                  as={Link}
                  href="/mods"
                  color="#69beff"
                  speed="4.8s"
                  thickness={1.4}
                  innerClassName="bg-white text-[#070b17] px-5 py-2 text-xs font-bold gap-1.5"
                >
                  <span>คลังม็อด</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </StarBorder>
              </div>
            ) : (
              <>
                {downloadedEntries.length > 0 && (
                  <section className="space-y-3.5">
                    <h2 className="font-display text-lg font-bold text-white inline-flex items-center gap-2">
                      <Download className="w-5 h-5 text-[#69beff]" />
                      <span>ดาวน์โหลด ({downloadedEntries.length})</span>
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                      {downloadedEntries.map(({ entry, mod }) => (
                        <Link
                          key={mod.slug}
                          href={`/mods/${mod.slug}`}
                          className="group rounded-[20px] overflow-hidden bg-[#090e1d] border border-white/[0.1] hover:border-[#69beff]/65 transition"
                        >
                          <div className="relative aspect-video bg-black overflow-hidden">
                            <Image
                              src={mod.media.cover}
                              alt={mod.gameTitle}
                              fill
                              sizes="300px"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/75 font-mono text-[10px] text-[#bae6fd]">
                              {formatDateShort(entry.at)}
                            </span>
                          </div>
                          <div className="p-3">
                            <p className="font-display text-sm font-bold text-white truncate">
                              {mod.gameTitle}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                {usedEntries.length > 0 && (
                  <section className="space-y-3.5">
                    <h2 className="font-display text-lg font-bold text-white inline-flex items-center gap-2">
                      <Clock className="w-5 h-5 text-violet-300" />
                      <span>เปิดดูล่าสุด ({usedEntries.length})</span>
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                      {usedEntries.map(({ entry, mod }) => (
                        <Link
                          key={mod.slug}
                          href={`/mods/${mod.slug}`}
                          className="group rounded-[20px] overflow-hidden bg-[#090e1d] border border-white/[0.1] hover:border-violet-400/65 transition"
                        >
                          <div className="relative aspect-video bg-black overflow-hidden">
                            <Image
                              src={mod.media.cover}
                              alt={mod.gameTitle}
                              fill
                              sizes="300px"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/75 font-mono text-[10px] text-violet-200">
                              {formatDateShort(entry.at)}
                            </span>
                          </div>
                          <div className="p-3">
                            <p className="font-display text-sm font-bold text-white truncate">
                              {mod.gameTitle}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </motion.div>
        )}

        {/* 4. NOTIFICATIONS (All Notification Switches Live Here!) */}
        {activeTab === "notifications" && (
          <motion.div
            key="acc-notifs"
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
            transition={{ duration: 0.22 }}
            className="space-y-5"
          >
            {/* Master Browser Permission Banner */}
            <div className="rounded-[24px] bg-[#080c19]/88 border border-white/[0.11] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 rounded-2xl bg-[#69beff]/15 border border-[#69beff]/40 flex items-center justify-center text-[#7dd3fc]">
                  <Bell className="w-6 h-6" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">แจ้งเตือนเบราว์เซอร์</h2>
                  {notifToast && <p className="text-xs text-emerald-300 mt-0.5">{notifToast}</p>}
                </div>
              </div>

              <BellToggle
                checked={notifPerm === "granted" && profile.browserNotifications}
                label={
                  notifPerm === "granted" && profile.browserNotifications
                    ? "เปิดแจ้งเตือนอยู่"
                    : "เปิดแจ้งเตือนเบราว์เซอร์"
                }
                onChange={() => {
                  if (notifPerm === "granted" && profile.browserNotifications) {
                    void updateProfileSettings({ browserNotifications: false });
                  } else {
                    void handleEnableBrowserNotif();
                  }
                }}
              />
            </div>

            {/* Granular Per-Category Notification Switches with BellToggle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                {
                  label: "อัปเดตม็อด",
                  icon: <RefreshCw className="w-4 h-4" />,
                  checked: profile.notifyOnModUpdate,
                  onToggle: () =>
                    void updateProfileSettings({ notifyOnModUpdate: !profile.notifyOnModUpdate }),
                },
                {
                  label: "อัปเดตคอลเล็กชัน",
                  icon: <Layers className="w-4 h-4" />,
                  checked: profile.notifyOnCollectionUpdate,
                  onToggle: () =>
                    void updateProfileSettings({
                      notifyOnCollectionUpdate: !profile.notifyOnCollectionUpdate,
                    }),
                },
                {
                  label: "ความคืบหน้าเสนอม็อด",
                  icon: <MessageSquarePlus className="w-4 h-4" />,
                  checked: profile.notifyOnRequestStatus,
                  onToggle: () =>
                    void updateProfileSettings({
                      notifyOnRequestStatus: !profile.notifyOnRequestStatus,
                    }),
                },
                {
                  label: "ความคืบหน้าแจ้งบัค",
                  icon: <Bug className="w-4 h-4" />,
                  checked: profile.notifyOnBugStatus,
                  onToggle: () =>
                    void updateProfileSettings({
                      notifyOnBugStatus: !profile.notifyOnBugStatus,
                    }),
                },
              ].map((sw) => (
                <div
                  key={sw.label}
                  className={`rounded-2xl p-4 border transition flex flex-col justify-between gap-3 ${
                    sw.checked
                      ? "bg-emerald-500/10 border-emerald-400/45"
                      : "bg-[#090d1b]/85 border-white/[0.1]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
                        sw.checked
                          ? "bg-emerald-400/20 border-emerald-300/45 text-emerald-200"
                          : "bg-white/[0.04] border-white/[0.1] text-[#94a3b8]"
                      }`}
                    >
                      {sw.icon}
                    </span>
                    <span className="font-display text-xs sm:text-sm font-bold text-white truncate">
                      {sw.label}
                    </span>
                  </div>
                  <BellToggle
                    size="sm"
                    checked={sw.checked}
                    label={sw.checked ? "เปิดแจ้งเตือน" : "ปิดแจ้งเตือน"}
                    onChange={() => void sw.onToggle()}
                    className="w-full justify-between"
                  />
                </div>
              ))}
            </div>

            {followedUpdates.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
                {followedUpdates.map((item) => (
                  <Link
                    key={item.update.id}
                    href={`/mods/${item.slug}`}
                    className="group rounded-[22px] overflow-hidden bg-[#090e1d] border border-white/[0.1] hover:border-[#69beff]/65 transition"
                  >
                    <div className="relative aspect-video bg-black overflow-hidden">
                      <Image
                        src={item.cover}
                        alt={item.gameTitle}
                        fill
                        sizes="360px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-sky-500/90 text-white font-mono text-[10.5px] font-bold">
                        {item.update.version}
                      </span>
                    </div>
                    <div className="p-3.5">
                      <p className="font-display text-sm font-bold text-white truncate">
                        {item.gameTitle}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* 5. REAL ACCOUNT, DISPLAY/AUDIO & PRIVACY SETTINGS */}
        {activeTab === "settings" && (
          <motion.div
            key="acc-settings"
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5"
          >
            {/* Card A: Account Identity & Reflective ID Card Customization */}
            <section className="lg:col-span-7 rounded-[26px] bg-[#080c19]/88 border border-white/[0.11] p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base sm:text-lg font-bold text-white inline-flex items-center gap-2">
                  <User className="w-5 h-5 text-[#69beff]" />
                  <span>ข้อมูลบัญชี &amp; บัตรสมาชิก</span>
                </h2>
                {saveFeedback && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/18 border border-emerald-400/40 text-[11px] font-bold text-emerald-200">
                    <Check className="w-3 h-3" />
                    {saveFeedback}
                  </span>
                )}
              </div>

              {/* Avatar Upload / Reset */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="relative">
                  {effectiveAvatar ? (
                    <img
                      src={effectiveAvatar}
                      alt={effectiveName}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-2xl object-cover ring-2 ring-white/25"
                    />
                  ) : (
                    <span className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#69beff] to-[#8b5cf6] text-[#05070e] font-bold text-xl flex items-center justify-center">
                      {effectiveName.slice(0, 1).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleUploadAvatar(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    disabled={savingProfile}
                    onClick={() => avatarInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/[0.16] text-xs font-bold text-white transition cursor-pointer disabled:opacity-60"
                  >
                    <Camera className="w-3.5 h-3.5 text-[#7dd3fc]" />
                    <span>เปลี่ยนภาพโปรไฟล์</span>
                  </button>

                  {profile.customAvatar && (
                    <button
                      type="button"
                      disabled={savingProfile}
                      onClick={async () => {
                        await updateProfileSettings({ customAvatar: "" });
                        setSaveFeedback("ใช้รูป Google เดิมแล้ว");
                        setTimeout(() => setSaveFeedback(null), 2400);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.1] text-xs text-[#cbd5e1] transition cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>ใช้รูป Google</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Display Name & Bio Form */}
              <form onSubmit={handleSaveName} className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#94a3b8]">ชื่อที่แสดงบนบัตรสมาชิก</label>
                  <input
                    type="text"
                    maxLength={48}
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder={user.name}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#060914] border border-white/[0.14] focus:border-[#69beff] text-sm text-white outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#94a3b8]">
                      Bio แนะนำตัว (แสดงบนบัตรสมาชิกเมื่อคนอื่นเอาเมาส์ชี้)
                    </label>
                    <span className="text-[10px] font-mono text-white/40">{bioInput.length}/160</span>
                  </div>
                  <textarea
                    rows={2}
                    maxLength={160}
                    value={bioInput}
                    onChange={(e) => setBioInput(e.target.value)}
                    placeholder="เช่น สายเกมเนื้อเรื่อง RPG & Visual Novel ชอบเล่นม็อดไทย..."
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#060914] border border-white/[0.14] focus:border-[#69beff] text-sm text-white outline-none transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white hover:bg-[#eef5ff] text-[#070b17] text-xs font-bold transition cursor-pointer disabled:opacity-60"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>บันทึกชื่อและ Bio</span>
                </button>
              </form>

              {/* ReflectiveCard Accent Color Picker */}
              <div className="space-y-2.5 pt-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#94a3b8]">
                  <Palette className="w-3.5 h-3.5 text-[#a78bfa]" />
                  <span>สีแสงบัตรสมาชิก</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {(Object.keys(CARD_ACCENTS) as MemberCardAccent[]).map((key) => {
                    const item = CARD_ACCENTS[key];
                    const selected = (profile.cardAccent || "sapphire") === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => void updateProfileSettings({ cardAccent: key })}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-semibold transition cursor-pointer ${
                          selected
                            ? "bg-white/[0.14] border-white/60 text-white shadow"
                            : "bg-white/[0.04] border-white/[0.1] text-[#cbd5e1] hover:border-white/30"
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full ring-1 ring-white/40"
                          style={{ backgroundColor: item.swatch }}
                        />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Card B: Display, Audio & Request/Bug Preferences */}
            <section className="lg:col-span-5 rounded-[26px] bg-[#080c19]/88 border border-white/[0.11] p-5 sm:p-6 space-y-3.5">
              <h2 className="font-display text-base sm:text-lg font-bold text-white inline-flex items-center gap-2">
                <Music2 className="w-5 h-5 text-amber-200" />
                <span>การแสดงผล &amp; ระบบ</span>
              </h2>

              {[
                {
                  label: "เปิดเพลงอัตโนมัติ",
                  icon: profile.autoPlayMusic ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  ),
                  checked: profile.autoPlayMusic,
                  onToggle: () =>
                    void updateProfileSettings({ autoPlayMusic: !profile.autoPlayMusic }),
                },
                {
                  label: "แสดงชื่อตอนเสนอม็อด",
                  icon: <MessageSquarePlus className="w-4 h-4" />,
                  checked: profile.showNameOnRequests,
                  onToggle: () =>
                    void updateProfileSettings({
                      showNameOnRequests: !profile.showNameOnRequests,
                    }),
                },
                {
                  label: "แสดงชื่อตอนแจ้งบัค",
                  icon: <Bug className="w-4 h-4" />,
                  checked: profile.showNameOnBugs,
                  onToggle: () =>
                    void updateProfileSettings({ showNameOnBugs: !profile.showNameOnBugs }),
                },
              ].map((pref) => (
                <button
                  key={pref.label}
                  type="button"
                  role="switch"
                  aria-checked={pref.checked}
                  onClick={() => void pref.onToggle()}
                  className={`w-full rounded-2xl p-4 border text-left transition cursor-pointer flex items-center justify-between gap-3 ${
                    pref.checked
                      ? "bg-[#69beff]/12 border-[#69beff]/45"
                      : "bg-white/[0.03] border-white/[0.09] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
                        pref.checked
                          ? "bg-[#69beff]/20 border-[#69beff]/45 text-[#bae6fd]"
                          : "bg-white/[0.04] border-white/[0.1] text-[#94a3b8]"
                      }`}
                    >
                      {pref.icon}
                    </span>
                    <span className="font-display text-sm font-bold text-white truncate">
                      {pref.label}
                    </span>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                      pref.checked
                        ? "bg-[#69beff] text-[#05101f]"
                        : "bg-white/[0.08] text-[#94a3b8]"
                    }`}
                  >
                    {pref.checked ? "เปิด" : "ปิด"}
                  </span>
                </button>
              ))}

              {/* NSFW Censor Toggle (Admin Preview button shown for Admin ONLY) */}
              <div className="rounded-2xl p-4 border border-rose-400/28 bg-gradient-to-br from-rose-500/10 via-[#120914]/90 to-[#080c19] space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-rose-500/18 border border-rose-400/45 flex items-center justify-center font-mono text-[10px] font-extrabold text-rose-200 shrink-0">
                      NSFW
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-display text-sm font-bold text-white truncate">
                          เซนเซอร์เนื้อหา NSFW
                        </p>
                      </div>
                      <p className="text-[11px] text-white/65">
                        {ageVerified18
                          ? "ปิดเซนเซอร์อยู่ — แสดงภาพและเนื้อหา NSFW ชัดเจนทั้งหมด"
                          : "เปิดเซนเซอร์อยู่ — เบลอภาพเนื้อหา NSFW ไว้ก่อน"}
                      </p>
                    </div>
                  </div>

                  {/* Direct Toggle Switch for Censor ON / OFF */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={!ageVerified18}
                    onClick={() => {
                      if (ageVerified18) {
                        void resetAgeVerified18();
                      } else {
                        setAgeModalOpen(true);
                      }
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition cursor-pointer ${
                      !ageVerified18
                        ? "bg-rose-500 text-white shadow-[0_0_18px_rgba(244,63,94,0.45)]"
                        : "bg-emerald-500/22 border border-emerald-400/50 text-emerald-200 hover:bg-rose-500/25 hover:border-rose-400/50 hover:text-rose-200"
                    }`}
                  >
                    {!ageVerified18 ? "เปิดเซนเซอร์อยู่" : "ปิดเซนเซอร์อยู่"}
                  </button>
                </div>

                {/* Admin-Only Preview Button to inspect the NSFW censor unlock modal anytime */}
                {isAdmin && (
                  <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10.5px] font-mono text-rose-200/70">
                      ADMIN PREVIEW
                    </span>
                    <button
                      type="button"
                      onClick={() => setAgeModalOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-500/18 hover:bg-rose-500/28 border border-rose-400/40 text-[11px] font-bold text-rose-100 transition cursor-pointer"
                    >
                      <span>ดูหน้าปิดเซนเซอร์ NSFW</span>
                    </button>
                  </div>
                )}
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      <AgeVerifyModal open={ageModalOpen} onClose={() => setAgeModalOpen(false)} />
    </div>
  );
}

export default AccountDashboardClient;
