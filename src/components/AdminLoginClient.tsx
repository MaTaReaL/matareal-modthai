"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Crown,
  Film,
  KeyRound,
  Layers,
  LayoutGrid,
  Lock,
  LogOut,
  MessageCircle,
  MessageSquarePlus,
  Music2,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Sun,
} from "lucide-react";
import { MODS } from "@/data/mods";
import type {
  AnalyticsDashboardData,
  AuditLogEntry,
  DevChatThread,
  HeroDisplayMode,
  ModRequestItem,
  MusicPlaylistSettings,
  SeasonalThemeMode,
  SiteThemeSettings,
} from "@/data/types";
import type { SiteStats } from "@/lib/store";
import type { ResolvedThemeState } from "@/lib/theme";
import { AdminAnalyticsPanel } from "./AdminAnalyticsPanel";
import { AdminAuditLogPanel } from "./AdminAuditLogPanel";
import { AdminChatPanel } from "./AdminChatPanel";
import { AdminMusicPanel } from "./AdminMusicPanel";
import { RequestBoardClient } from "./RequestBoardClient";
import { useSiteTheme } from "./ThemeProvider";
import SpotlightCard from "./reactbits/SpotlightCard";
import MetallicPaint from "./reactbits/MetallicPaint";
import NeonLogo from "./reactbits/NeonLogo";
import GradientText from "./reactbits/GradientText";
import ShinyText from "./reactbits/ShinyText";
import RubberSegment from "./reactbits/RubberSegment";
import BorderGlow from "./reactbits/BorderGlow";
import HoldButton from "./reactbits/HoldButton";

interface AdminLoginClientProps {
  initialIsAdmin: boolean;
  adminConfigured?: boolean;
  stats: SiteStats;
  pendingRequestsCount: number;
  initialRequests?: ModRequestItem[];
  initialThemeSettings: SiteThemeSettings;
  initialMusicSettings: MusicPlaylistSettings;
  initialAnalytics: AnalyticsDashboardData | null;
  initialChatThreads?: DevChatThread[];
  initialAuditLogs?: AuditLogEntry[];
}

type AdminTab = "analytics" | "chat" | "requests" | "audit" | "music" | "controls";

export function AdminLoginClient({
  initialIsAdmin,
  adminConfigured = true,
  stats,
  pendingRequestsCount,
  initialRequests = [],
  initialThemeSettings,
  initialMusicSettings,
  initialAnalytics,
  initialChatThreads = [],
  initialAuditLogs = [],
}: AdminLoginClientProps) {
  const [isAdmin, setIsAdmin] = useState(initialIsAdmin);
  const [activeTab, setActiveTab] = useState<AdminTab>("analytics");
  const [unreadChatCount, setUnreadChatCount] = useState<number>(() =>
    initialChatThreads.reduce((sum, t) => sum + (t.unreadByAdmin || 0), 0)
  );
  const [key, setKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [themeMode, setThemeMode] = useState<SeasonalThemeMode>(initialThemeSettings.mode);
  const [heroMode, setHeroMode] = useState<HeroDisplayMode>(
    initialThemeSettings.heroMode ?? "ps-stage"
  );
  const [autoStart, setAutoStart] = useState(initialThemeSettings.autoStart);
  const [autoEnd, setAutoEnd] = useState(initialThemeSettings.autoEnd);
  const [themeSaving, setThemeSaving] = useState(false);
  const [heroMessage, setHeroMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );
  const [themeMessage, setThemeMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );
  const router = useRouter();
  const { theme, applyServerTheme } = useSiteTheme();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "เข้าสู่ระบบไม่สำเร็จ");
        return;
      }
      setIsAdmin(true);
      setKey("");
      router.refresh();
      window.location.reload();
    } catch {
      setError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setIsAdmin(false);
    router.refresh();
    window.location.reload();
  };

  const saveThemeSettings = async (patch: {
    mode?: SeasonalThemeMode;
    autoStart?: string;
    autoEnd?: string;
    heroMode?: HeroDisplayMode;
  }) => {
    setThemeSaving(true);
    if (patch.heroMode !== undefined) setHeroMessage(null);
    else setThemeMessage(null);

    try {
      const res = await fetch("/api/theme", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        settings?: SiteThemeSettings;
        resolved?: ResolvedThemeState;
      };
      if (!res.ok || !data.settings) {
        const errObj = { type: "err" as const, text: data.error || "บันทึกการตั้งค่าไม่สำเร็จ" };
        if (patch.heroMode !== undefined) setHeroMessage(errObj);
        else setThemeMessage(errObj);
        return;
      }
      setThemeMode(data.settings.mode);
      setHeroMode(data.settings.heroMode ?? "ps-stage");
      setAutoStart(data.settings.autoStart);
      setAutoEnd(data.settings.autoEnd);
      applyServerTheme(data.settings, data.resolved);
      if (patch.heroMode !== undefined) {
        const label =
          data.settings.heroMode === "ps-stage"
            ? "2027 Collector Holo Deck (แนะนำ)"
            : data.settings.heroMode === "veo-video"
              ? "วิดีโอ Veo 3.1"
              : data.settings.heroMode === "classic"
                ? "หน้าแรกแบบเดิม (Classic)"
                : "3D Parallax 4K";
        setHeroMessage({
          type: "ok",
          text: `สลับโหมดหน้าแรกเป็น "${label}" เรียบร้อยแล้ว`,
        });
      } else {
        setThemeMessage({
          type: "ok",
          text: data.resolved?.isFestive
            ? "บันทึกเรียบร้อย — หน้าเว็บแสดงผลเป็นธีมเทศกาลสิ้นปีแล้ว"
            : "บันทึกเรียบร้อย — หน้าเว็บกลับเป็นโหมดปกติแล้ว",
        });
      }
      router.refresh();
    } catch {
      const errObj = { type: "err" as const, text: "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้" };
      if (patch.heroMode !== undefined) setHeroMessage(errObj);
      else setThemeMessage(errObj);
    } finally {
      setThemeSaving(false);
    }
  };

  /* ==================== 2027 SPOTLIGHT ADMIN LOGIN SCREEN ==================== */
  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 pt-32 pb-28">
        <SpotlightCard
          spotlightColor="rgba(105, 190, 255, 0.22)"
          borderColor="rgba(255, 255, 255, 0.16)"
          className="p-7 sm:p-8"
        >
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-[74px] h-[74px] rounded-full bg-white/[0.04] backdrop-blur-md ring-1 ring-white/25 flex items-center justify-center shadow-[0_0_34px_-6px_rgba(225,29,72,0.52)]">
                <MetallicPaint size={68} accent="crimson-gold" speed={0.9} />
              </div>
              <div className="w-[155px] h-[30px]">
                <NeonLogo
                  text="MATAREAL"
                  fontFamily="Plus Jakarta Sans, Anuphan, sans-serif"
                  fontWeight={700}
                  scale={0.74}
                  baseColor="#d8e4ff"
                  colors={["#f59e0b", "#69beff", "#a78bfa", "#ffffff"]}
                  heat={0.78}
                  radius={0.35}
                  idle="drift"
                  speed={0.65}
                  className="w-full h-full"
                />
              </div>
              <div className="space-y-1">
                <h1 className="font-display text-xl font-bold">
                  <GradientText colors={["#ffffff", "#69beff", "#a78bfa", "#ffffff"]}>
                    Admin Command Center
                  </GradientText>
                </h1>
                <p className="text-xs">
                  <ShinyText text="พื้นที่จัดการระบบสำหรับผู้พัฒนาเท่านั้น" speed={4.5} />
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#cbd5e1] inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#69beff]" />
                Admin Access Key
              </label>
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#060914] border border-white/[0.14] focus-within:border-[#69beff] transition">
                <KeyRound className="w-4 h-4 text-[#69beff] shrink-0" />
                <input
                  type="password"
                  required
                  autoFocus
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  placeholder="กรอกรหัสลับแอดมิน..."
                  className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-[#64748B] outline-none font-mono"
                />
              </div>
            </div>

            {!adminConfigured && (
              <div className="text-[11.5px] text-amber-200/95 bg-amber-500/12 border border-amber-400/35 rounded-2xl px-4 py-3 leading-relaxed space-y-1">
                <p className="font-semibold text-amber-100">
                  ยังไม่ได้ตั้งค่า ADMIN_SECRET ในโฟลเดอร์พรีวิวนี้
                </p>
                <p className="text-amber-200/80">
                  เพิ่ม <code className="font-mono text-white">ADMIN_SECRET</code> (ยาวอย่างน้อย 16 ตัวอักษร) ใน{" "}
                  <code className="font-mono text-white">matareal-modthai-2027/.env.local</code> แล้วรีสตาร์ตเซิร์ฟเวอร์เพื่อเข้าสู่แผงควบคุมแอดมิน
                </p>
              </div>
            )}

            {error && (
              <div className="text-xs text-rose-200 bg-rose-500/14 border border-rose-400/35 rounded-2xl px-4 py-2.5 text-center">
                {error}
              </div>
            )}

            <BorderGlow
              as="button"
              type="submit"
              disabled={loading}
              glowColor="#69beff"
              secondaryColor="#a78bfa"
              borderWidth={1.6}
              alwaysVisible
              className="w-full cursor-pointer disabled:opacity-60"
              innerClassName="bg-gradient-to-r from-[#0e7ce8] via-[#2563eb] to-[#6d3ef8] hover:brightness-110 text-white py-3 text-sm font-bold transition-all"
            >
              {loading ? "กำลังตรวจสอบ..." : "เข้าสู่โหมดแอดมิน"}
            </BorderGlow>
          </form>
        </SpotlightCard>
      </div>
    );
  }

  /* ==================== 2027 ADMIN COMMAND CENTER ==================== */
  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-28 space-y-6">
      {/* Flagship Command Header */}
      <SpotlightCard
        spotlightColor="rgba(251, 191, 36, 0.16)"
        borderColor="rgba(251, 191, 36, 0.25)"
        className="p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/[0.04] backdrop-blur-md ring-1 ring-white/25 flex items-center justify-center shrink-0 shadow-[0_0_26px_-6px_rgba(225,29,72,0.5)]">
              <MetallicPaint size={50} accent="crimson-gold" speed={0.85} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-xl sm:text-2xl font-bold">
                  <GradientText colors={["#ffffff", "#fde68a", "#69beff", "#ffffff"]}>
                    MaTaReaL Command Center
                  </GradientText>
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-amber-400/18 border border-amber-300/40 text-amber-200">
                  <Crown className="w-3 h-3" /> ADMIN
                </span>
              </div>
              <p className="text-xs text-emerald-300 inline-flex flex-wrap items-center gap-2 mt-1">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  เซสชันเข้ารหัสปลอดภัย
                </span>
                <span className="text-white/25">·</span>
                <span>ออนไลน์ {stats.onlineNow} คน</span>
                <span className="text-white/25">·</span>
                <span className="text-amber-200">
                  คำขอเกมรอตรวจ {pendingRequestsCount} เกม
                </span>
              </p>
            </div>
          </div>

          <HoldButton
            onConfirm={handleLogout}
            durationMs={1000}
            holdLabel="กดค้างเพื่อออกจากแอดมิน..."
            fillColor="linear-gradient(90deg, rgba(244,63,94,0.5), rgba(225,29,72,0.85))"
            className="px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.06] hover:bg-rose-500/20 border border-white/14 text-white"
          >
            <LogOut className="w-3.5 h-3.5" />
            กดค้างเพื่อออกจากโหมดแอดมิน
          </HoldButton>
        </div>
      </SpotlightCard>

      {/* Elastic React Bits RubberSegment Navigation Tabs */}
      <div className="flex items-center overflow-x-auto no-scrollbar pb-1">
        <RubberSegment
          ariaLabel="เมนูแผงควบคุมแอดมิน"
          value={activeTab}
          onChange={setActiveTab}
          size="md"
          options={[
            {
              value: "analytics" as const,
              label: "สถิติ & วิเคราะห์",
              icon: <BarChart3 className="w-3.5 h-3.5" />,
            },
            {
              value: "chat" as const,
              label: "แชทจากผู้ใช้",
              icon: <MessageCircle className="w-3.5 h-3.5" />,
              badge: unreadChatCount > 0 ? unreadChatCount : undefined,
            },
            {
              value: "requests" as const,
              label: "บอร์ดเสนอเกม",
              icon: <MessageSquarePlus className="w-3.5 h-3.5" />,
              badge: pendingRequestsCount > 0 ? pendingRequestsCount : undefined,
            },
            {
              value: "audit" as const,
              label: "บันทึกกิจกรรม",
              icon: <ClipboardList className="w-3.5 h-3.5" />,
              badge: initialAuditLogs.length > 0 ? initialAuditLogs.length : undefined,
            },
            {
              value: "music" as const,
              label: "เพลงประกอบ",
              icon: <Music2 className="w-3.5 h-3.5" />,
              badge: `${initialMusicSettings.playlist.filter((p) => p.enabled).length}/${initialMusicSettings.library.length}`,
            },
            {
              value: "controls" as const,
              label: "ตั้งค่า & ธีม",
              icon: <Snowflake className="w-3.5 h-3.5" />,
            },
          ]}
        />
      </div>

      {/* Smooth Blur Cross-Dissolve Tab Body */}
      <AnimatePresence mode="wait" initial={false}>
        {activeTab === "analytics" && initialAnalytics && (
          <motion.div
            key="admin-analytics"
            initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(5px)" }}
            transition={{ duration: 0.22 }}
          >
            <AdminAnalyticsPanel
              initialData={initialAnalytics}
              pendingRequestsCount={pendingRequestsCount}
            />
          </motion.div>
        )}

        {activeTab === "chat" && (
          <motion.div
            key="admin-chat"
            initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(5px)" }}
            transition={{ duration: 0.22 }}
          >
            <AdminChatPanel
              initialThreads={initialChatThreads}
              onUnreadChange={setUnreadChatCount}
            />
          </motion.div>
        )}

        {activeTab === "requests" && (
          <motion.div
            key="admin-requests"
            initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(5px)" }}
            transition={{ duration: 0.22 }}
          >
            <RequestBoardClient
              initialRequests={initialRequests}
              isAdmin
              embedded
            />
          </motion.div>
        )}

        {activeTab === "audit" && (
          <motion.div
            key="admin-audit"
            initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(5px)" }}
            transition={{ duration: 0.22 }}
          >
            <AdminAuditLogPanel initialLogs={initialAuditLogs} />
          </motion.div>
        )}

        {activeTab === "music" && (
          <motion.div
            key="admin-music"
            initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(5px)" }}
            transition={{ duration: 0.22 }}
          >
            <AdminMusicPanel initialSettings={initialMusicSettings} />
          </motion.div>
        )}

        {activeTab === "controls" && (
          <motion.div
            key="admin-controls"
            initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(5px)" }}
            transition={{ duration: 0.22 }}
            className="space-y-6"
          >
            {/* Homepage Hero Mode Switcher */}
            <SpotlightCard
              spotlightColor="rgba(105, 190, 255, 0.16)"
              borderColor="rgba(255, 255, 255, 0.13)"
              className="p-5 sm:p-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h2 className="font-display text-base font-bold text-white inline-flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#69beff]" />
                      โหมดแอนิเมชันหน้าแรก (Hero Display Mode)
                    </h2>
                    <p className="text-xs text-[#9aa0bd]">
                      สลับรูปแบบหน้าแรกได้ทันทีโดยไม่ต้อง Deploy ใหม่
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border bg-[#69beff]/15 text-[#bae6fd] border-[#69beff]/40">
                    กำลังแสดง: {heroMode}
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {(
                    [
                      {
                        id: "ps-stage" as const,
                        title: "2027 Holo Deck (แนะนำ)",
                        desc: "หน้าแรกโฉมใหม่พร้อมเด็คการ์ด Holo สะสม, แนะนำ 3D, แฟ้มเบลอ Pro",
                        icon: <Sparkles className="w-4 h-4 text-[#69beff]" />,
                      },
                      {
                        id: "3d-parallax" as const,
                        title: "3D Parallax 4K",
                        desc: "ภาพนิ่ง 10 เลเยอร์โปร่งใส + วงแหวน Vector ลื่น 120fps",
                        icon: <Layers className="w-4 h-4 text-[#f5c469]" />,
                      },
                      {
                        id: "veo-video" as const,
                        title: "วิดีโอ Veo 3.1",
                        desc: "คลิปสโครลสายฟ้าทองประกอบดาวเคราะห์เต็มจอ",
                        icon: <Film className="w-4 h-4 text-[#7DD3FC]" />,
                      },
                      {
                        id: "classic" as const,
                        title: "Classic เดิม",
                        desc: "แสดงสถิติและโซนแนะนำโดยตรงแบบเรียบง่าย",
                        icon: <LayoutGrid className="w-4 h-4 text-sky-300" />,
                      },
                    ] as const
                  ).map((opt) => {
                    const active = heroMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={themeSaving}
                        onClick={() => saveThemeSettings({ heroMode: opt.id })}
                        className={`text-left rounded-2xl p-3.5 border transition cursor-pointer disabled:opacity-60 ${
                          active
                            ? "bg-[#69beff]/16 border-[#69beff]/55 text-white shadow-[0_0_24px_-10px_rgba(105,190,255,0.65)]"
                            : "bg-white/[0.03] border-white/10 text-[#CBD5E1] hover:border-white/25 hover:bg-white/[0.06]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                            {opt.icon}
                            {opt.title}
                          </span>
                          {active && <CheckCircle2 className="w-4 h-4 text-[#69beff] shrink-0" />}
                        </div>
                        <p className="text-[11px] text-[#9aa0bd] mt-1.5 leading-relaxed">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>

                {heroMessage && (
                  <div
                    className={`text-xs font-medium ${
                      heroMessage.type === "ok" ? "text-emerald-300" : "text-rose-300"
                    }`}
                  >
                    {heroMessage.text}
                  </div>
                )}
              </div>
            </SpotlightCard>

            {/* Seasonal Theme Switcher */}
            <SpotlightCard
              spotlightColor="rgba(56, 189, 248, 0.14)"
              borderColor="rgba(255, 255, 255, 0.13)"
              className="p-5 sm:p-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h2 className="font-display text-base font-bold text-white inline-flex items-center gap-2">
                      <Snowflake className="w-4 h-4 text-sky-300" />
                      ธีมหน้าเว็บตามเทศกาล (คริสต์มาส &amp; ปีใหม่)
                    </h2>
                    <p className="text-xs text-[#9aa0bd]">
                      สลับได้ทันทีหรือปล่อยให้อัตโนมัติตามช่วงวันที่กำหนด
                    </p>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                      theme.isFestive
                        ? "bg-amber-400/15 text-amber-200 border-amber-300/40"
                        : "bg-white/[0.06] text-[#CBD5E1] border-white/15"
                    }`}
                  >
                    {theme.isFestive ? (
                      <>
                        <Snowflake className="w-3.5 h-3.5 text-sky-300" />
                        กำลังแสดง: เทศกาลสิ้นปี
                      </>
                    ) : (
                      <>
                        <Sun className="w-3.5 h-3.5 text-[#7DD3FC]" />
                        กำลังแสดง: โหมดปกติ
                      </>
                    )}
                  </span>
                </div>

                <div className="grid sm:grid-cols-3 gap-2.5">
                  {(
                    [
                      {
                        id: "auto" as const,
                        title: "อัตโนมัติตามช่วงวัน",
                        desc: `เปิดเฉพาะ ${autoStart} ถึง ${autoEnd} แล้วกลับปกติเอง`,
                        icon: <CalendarClock className="w-4 h-4 text-amber-300" />,
                      },
                      {
                        id: "festive" as const,
                        title: "เปิดธีมเทศกาลทันที",
                        desc: "แสดงหิมะตก ไฟประดับ และแบนเนอร์อวยพรตลอดเวลา",
                        icon: <Snowflake className="w-4 h-4 text-sky-300" />,
                      },
                      {
                        id: "normal" as const,
                        title: "โหมดปกติ (ปิดเทศกาล)",
                        desc: "กลับเป็นหน้าเว็บ MaTaReaL แบบปกติ 100%",
                        icon: <Sun className="w-4 h-4 text-[#7DD3FC]" />,
                      },
                    ] as const
                  ).map((opt) => {
                    const active = themeMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={themeSaving}
                        onClick={() => saveThemeSettings({ mode: opt.id })}
                        className={`text-left rounded-2xl p-3.5 border transition cursor-pointer disabled:opacity-60 ${
                          active
                            ? "bg-[#69beff]/16 border-[#69beff]/55 text-white"
                            : "bg-white/[0.03] border-white/10 text-[#CBD5E1] hover:border-white/25 hover:bg-white/[0.05]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                            {opt.icon}
                            {opt.title}
                          </span>
                          {active && <CheckCircle2 className="w-4 h-4 text-[#69beff] shrink-0" />}
                        </div>
                        <p className="text-[11px] text-[#9aa0bd] mt-1.5 leading-relaxed">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    saveThemeSettings({ mode: themeMode, autoStart, autoEnd });
                  }}
                  className="pt-3 border-t border-white/[0.08] flex flex-wrap items-end gap-3"
                >
                  <label className="space-y-1">
                    <span className="block text-[11px] font-semibold text-[#9aa0bd]">
                      วันเริ่มอัตโนมัติ (MM-DD)
                    </span>
                    <input
                      type="text"
                      value={autoStart}
                      onChange={(e) => setAutoStart(e.target.value)}
                      placeholder="12-01"
                      className="w-28 px-3.5 py-1.5 rounded-full bg-[#060914] border border-white/14 text-xs font-mono text-white outline-none focus:border-[#69beff]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="block text-[11px] font-semibold text-[#9aa0bd]">
                      วันสิ้นสุดอัตโนมัติ (MM-DD)
                    </span>
                    <input
                      type="text"
                      value={autoEnd}
                      onChange={(e) => setAutoEnd(e.target.value)}
                      placeholder="01-07"
                      className="w-28 px-3.5 py-1.5 rounded-full bg-[#060914] border border-white/14 text-xs font-mono text-white outline-none focus:border-[#69beff]"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={themeSaving}
                    className="px-4 py-1.5 rounded-full text-xs font-bold bg-white/[0.08] hover:bg-[#69beff]/25 border border-white/15 hover:border-[#69beff]/45 text-white transition cursor-pointer disabled:opacity-60"
                  >
                    {themeSaving ? "กำลังบันทึก..." : "บันทึกช่วงวันที่"}
                  </button>

                  {themeMessage && (
                    <span
                      className={`text-xs font-medium ${
                        themeMessage.type === "ok" ? "text-emerald-300" : "text-rose-300"
                      }`}
                    >
                      {themeMessage.text}
                    </span>
                  )}
                </form>
              </div>
            </SpotlightCard>

            {/* Quick Admin Shortcuts */}
            <div className="grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setActiveTab("requests")}
                className="glass-panel spot-card rounded-[24px] p-5 flex items-center justify-between gap-4 border border-amber-300/25 hover:border-amber-300/60 text-left cursor-pointer"
              >
                <div className="relative z-10 space-y-1">
                  <div className="text-sm font-bold text-white inline-flex items-center gap-2">
                    <MessageSquarePlus className="w-4 h-4 text-[#69beff]" />
                    จัดการบอร์ดเสนอทำม็อด ({pendingRequestsCount} รอตรวจ)
                  </div>
                  <p className="text-xs text-[#9aa0bd]">
                    จัดการสถานะทุกเกมได้ในแท็บ “บอร์ดเสนอเกม” ด้านบน หรือเปิดหน้าสาธารณะ
                  </p>
                </div>
                <ArrowRight className="relative z-10 w-5 h-5 text-amber-300 shrink-0" />
              </button>

              <div className="glass-panel rounded-[24px] p-5 space-y-3 border border-white/[0.10]">
                <div className="text-sm font-bold text-white">ทางลัดหน้าแจ้งบัคแต่ละเกม</div>
                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                  {MODS.map((m) => (
                    <Link
                      key={m.slug}
                      href={`/mods/${m.slug}`}
                      className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/[0.05] hover:bg-[#69beff]/20 border border-white/10 text-white transition"
                    >
                      {m.gameTitle} →
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
