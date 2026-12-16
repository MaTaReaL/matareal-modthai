"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Crown,
  Film,
  KeyRound,
  Layers,
  LayoutGrid,
  Lock,
  LogOut,
  MessageSquarePlus,
  Music2,
  ShieldCheck,
  Snowflake,
  Sun,
} from "lucide-react";
import { MODS } from "@/data/mods";
import type {
  AnalyticsDashboardData,
  HeroDisplayMode,
  MusicPlaylistSettings,
  SeasonalThemeMode,
  SiteThemeSettings,
} from "@/data/types";
import type { SiteStats } from "@/lib/store";
import type { ResolvedThemeState } from "@/lib/theme";
import { AdminAnalyticsPanel } from "./AdminAnalyticsPanel";
import { AdminMusicPanel } from "./AdminMusicPanel";
import { useSiteTheme } from "./ThemeProvider";

interface AdminLoginClientProps {
  initialIsAdmin: boolean;
  stats: SiteStats;
  pendingRequestsCount: number;
  initialThemeSettings: SiteThemeSettings;
  initialMusicSettings: MusicPlaylistSettings;
  initialAnalytics: AnalyticsDashboardData | null;
}

type AdminTab = "analytics" | "music" | "controls";

export function AdminLoginClient({
  initialIsAdmin,
  stats,
  pendingRequestsCount,
  initialThemeSettings,
  initialMusicSettings,
  initialAnalytics,
}: AdminLoginClientProps) {
  const [isAdmin, setIsAdmin] = useState(initialIsAdmin);
  const [activeTab, setActiveTab] = useState<AdminTab>("analytics");
  const [key, setKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [themeMode, setThemeMode] = useState<SeasonalThemeMode>(initialThemeSettings.mode);
  const [heroMode, setHeroMode] = useState<HeroDisplayMode>(
    initialThemeSettings.heroMode ?? "3d-parallax"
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
    if (patch.heroMode !== undefined) {
      setHeroMessage(null);
    } else {
      setThemeMessage(null);
    }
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
      setHeroMode(data.settings.heroMode ?? "3d-parallax");
      setAutoStart(data.settings.autoStart);
      setAutoEnd(data.settings.autoEnd);
      applyServerTheme(data.settings, data.resolved);
      if (patch.heroMode !== undefined) {
        const label =
          data.settings.heroMode === "veo-video"
            ? "วิดีโอ Veo 3.1 (เวอร์ชันเดิม)"
            : data.settings.heroMode === "classic"
              ? "หน้าแรกแบบเดิม (Classic)"
              : "3D Parallax 4K (ภาพนิ่ง 10 เลเยอร์)";
        setHeroMessage({
          type: "ok",
          text: `สลับโหมดหน้าแรกเป็น "${label}" เรียบร้อยแล้ว`,
        });
      } else {
        setThemeMessage({
          type: "ok",
          text:
            data.resolved?.isFestive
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

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 pt-20 pb-24">
        <form
          onSubmit={handleLogin}
          className="glass-panel rounded-2xl p-6 sm:p-7 space-y-5 border border-white/12"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#ff4d8d]/15 border border-[#ff4d8d]/35 flex items-center justify-center text-[#ff77a9]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-white">
                MaTaReaL Admin Access
              </h1>
              <p className="text-xs text-[#8a8293]">สำหรับผู้ดูแลระบบเท่านั้น</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#cbc5d0]">
              Admin Access Key
            </label>
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#17131c] border border-white/12 focus-within:border-[#ff4d8d]">
              <KeyRound className="w-4 h-4 text-[#ff77a9] shrink-0" />
              <input
                type="password"
                required
                autoFocus
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="กรอกรหัสลับแอดมิน..."
                className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-[#7c7486] outline-none font-mono"
              />
            </div>
          </div>

          {error && (
            <div className="text-xs text-rose-300 bg-rose-500/12 border border-rose-400/30 rounded-xl px-3.5 py-2.5">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-pink-primary w-full py-3 rounded-xl text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-60"
          >
            {loading ? "กำลังตรวจสอบ..." : "เข้าสู่โหมดแอดมิน"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-8 pb-24 space-y-6">
      {/* Header */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 border border-amber-300/30">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-amber-400/15 border border-amber-300/40 flex items-center justify-center text-amber-300">
            <Crown className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-white">
              แผงควบคุมแอดมิน — MaTaReaL Command Center
            </h1>
            <p className="text-xs text-emerald-300 inline-flex items-center gap-1.5 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              เชื่อมต่อเซสชันเข้ารหัส HttpOnly เรียบร้อย · ออนไลน์ {stats.onlineNow} คน
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/[0.06] hover:bg-rose-600/80 border border-white/12 text-white inline-flex items-center gap-1.5 transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          ออกจากโหมดแอดมิน
        </button>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10">
        {(
          [
            {
              id: "analytics",
              label: "สถิติ & วิเคราะห์ผู้เข้าชมละเอียด",
              icon: <BarChart3 className="w-4 h-4" />,
            },
            {
              id: "music",
              label: `จัดการเพลง & เพลย์ลิสต์ (${initialMusicSettings.playlist.filter((p) => p.enabled).length}/${initialMusicSettings.library.length})`,
              icon: <Music2 className="w-4 h-4" />,
            },
            {
              id: "controls",
              label: "ธีมเทศกาล & เครื่องมือแอดมิน",
              icon: <Snowflake className="w-4 h-4" />,
            },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                active
                  ? "bg-gradient-to-r from-[#ff4d8d] to-[#d91e36] text-white shadow-[0_0_20px_rgba(255,77,141,0.35)]"
                  : "text-[#cbc5d0] hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Deep Analytics Dashboard */}
      {activeTab === "analytics" && initialAnalytics && (
        <AdminAnalyticsPanel
          initialData={initialAnalytics}
          pendingRequestsCount={pendingRequestsCount}
        />
      )}

      {/* Tab 2: Background Music & Playlist Manager */}
      {activeTab === "music" && (
        <AdminMusicPanel initialSettings={initialMusicSettings} />
      )}

      {/* Tab 3: Seasonal Theme & Admin Shortcuts */}
      {activeTab === "controls" && (
        <div className="space-y-6">
          {/* Homepage Hero Animation Switcher (3D Parallax 4K vs Veo 3.1 Video vs Classic) */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4 border border-[#f5c469]/25">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-display text-base font-bold text-white inline-flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#f5c469]" />
                  โหมดแอนิเมชันหน้าแรก (Hero Display Mode)
                </h2>
                <p className="text-xs text-[#9c94a6]">
                  สลับระหว่างเวอร์ชัน 3D Parallax 4K, เวอร์ชันวิดีโอ Veo 3.1 เดิม หรือหน้าแรกแบบคลาสสิกได้ทันทีโดยไม่ต้อง Deploy ใหม่
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border bg-[#ff4d8d]/15 text-[#ff9ec2] border-[#ff4d8d]/40">
                {heroMode === "veo-video"
                  ? "กำลังแสดง: วิดีโอ Veo 3.1"
                  : heroMode === "classic"
                    ? "กำลังแสดง: หน้าแรกแบบเดิม"
                    : "กำลังแสดง: 3D Parallax 4K"}
              </span>
            </div>

            <div className="grid sm:grid-cols-3 gap-2.5">
              {(
                [
                  {
                    id: "3d-parallax",
                    title: "3D Parallax 4K (แนะนำ)",
                    desc: "ภาพนิ่ง Nano Banana 10 เลเยอร์โปร่งใส + วงแหวน Vector 4K ลื่น 120fps เบา 170 KB",
                    icon: <Layers className="w-4 h-4 text-[#f5c469]" />,
                  },
                  {
                    id: "veo-video",
                    title: "วิดีโอ Veo 3.1 (เวอร์ชันเดิม)",
                    desc: "คลิปสโครลสายฟ้าทองประกอบดาวเคราะห์จาก Veo 3.1 เต็มจอแบบ Full-Bleed",
                    icon: <Film className="w-4 h-4 text-[#ff77a9]" />,
                  },
                  {
                    id: "classic",
                    title: "หน้าแรกแบบเดิม (Classic)",
                    desc: "ปิด Hero สโครลด้านบน แสดงคลังม็อดและสไลด์เกมทันทีเหมือนต้นฉบับ",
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
                    className={`text-left rounded-xl p-3.5 border transition cursor-pointer disabled:opacity-60 ${
                      active
                        ? "bg-[#ff4d8d]/16 border-[#ff4d8d]/55 text-white"
                        : "bg-white/[0.03] border-white/10 text-[#cbc5d0] hover:border-white/25 hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                        {opt.icon}
                        {opt.title}
                      </span>
                      {active && <CheckCircle2 className="w-4 h-4 text-[#ff77a9] shrink-0" />}
                    </div>
                    <p className="text-[11px] text-[#9c94a6] mt-1.5 leading-relaxed">{opt.desc}</p>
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

          {/* Seasonal Theme Switcher (Live Redis Control + Auto Date Window) */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4 border border-white/12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-display text-base font-bold text-white inline-flex items-center gap-2">
                  <Snowflake className="w-4 h-4 text-sky-300" />
                  ธีมหน้าเว็บตามเทศกาล (คริสต์มาส &amp; ปีใหม่)
                </h2>
                <p className="text-xs text-[#9c94a6]">
                  สลับได้ทันทีโดยไม่ต้อง Deploy ใหม่ หรือปล่อยให้อัตโนมัติตามช่วงวันที่กำหนด
                </p>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                  theme.isFestive
                    ? "bg-amber-400/15 text-amber-200 border-amber-300/40"
                    : "bg-white/[0.06] text-[#d5cedc] border-white/15"
                }`}
              >
                {theme.isFestive ? (
                  <>
                    <Snowflake className="w-3.5 h-3.5 text-sky-300" />
                    กำลังแสดง: เทศกาลสิ้นปี
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#ff77a9]" />
                    กำลังแสดง: โหมดปกติ
                  </>
                )}
              </span>
            </div>

            <div className="grid sm:grid-cols-3 gap-2.5">
              {(
                [
                  {
                    id: "auto",
                    title: "อัตโนมัติตามช่วงวัน",
                    desc: `เปิดเฉพาะ ${autoStart} ถึง ${autoEnd} แล้วกลับปกติเอง`,
                    icon: <CalendarClock className="w-4 h-4 text-amber-300" />,
                  },
                  {
                    id: "festive",
                    title: "เปิดธีมเทศกาลทันที",
                    desc: "แสดงหิมะตก ไฟประดับ และแบนเนอร์อวยพรตลอดเวลา",
                    icon: <Snowflake className="w-4 h-4 text-sky-300" />,
                  },
                  {
                    id: "normal",
                    title: "โหมดปกติ (ปิดเทศกาล)",
                    desc: "กลับเป็นหน้าเว็บ MaTaReaL แบบปกติ 100%",
                    icon: <Sun className="w-4 h-4 text-[#ff77a9]" />,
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
                    className={`text-left rounded-xl p-3.5 border transition cursor-pointer disabled:opacity-60 ${
                      active
                        ? "bg-[#ff4d8d]/16 border-[#ff4d8d]/55 text-white"
                        : "bg-white/[0.03] border-white/10 text-[#cbc5d0] hover:border-white/25 hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                        {opt.icon}
                        {opt.title}
                      </span>
                      {active && <CheckCircle2 className="w-4 h-4 text-[#ff77a9] shrink-0" />}
                    </div>
                    <p className="text-[11px] text-[#9c94a6] mt-1.5 leading-relaxed">{opt.desc}</p>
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
                <span className="block text-[11px] font-semibold text-[#9c94a6]">
                  วันเริ่มอัตโนมัติ (MM-DD)
                </span>
                <input
                  type="text"
                  value={autoStart}
                  onChange={(e) => setAutoStart(e.target.value)}
                  placeholder="12-01"
                  className="w-28 px-3 py-1.5 rounded-lg bg-[#17131c] border border-white/12 text-xs font-mono text-white outline-none focus:border-[#ff4d8d]"
                />
              </label>
              <label className="space-y-1">
                <span className="block text-[11px] font-semibold text-[#9c94a6]">
                  วันสิ้นสุดอัตโนมัติ (MM-DD)
                </span>
                <input
                  type="text"
                  value={autoEnd}
                  onChange={(e) => setAutoEnd(e.target.value)}
                  placeholder="01-07"
                  className="w-28 px-3 py-1.5 rounded-lg bg-[#17131c] border border-white/12 text-xs font-mono text-white outline-none focus:border-[#ff4d8d]"
                />
              </label>
              <button
                type="submit"
                disabled={themeSaving}
                className="px-4 py-1.5 rounded-lg text-xs font-bold bg-white/[0.08] hover:bg-[#ff4d8d]/25 border border-white/15 hover:border-[#ff4d8d]/45 text-white transition cursor-pointer disabled:opacity-60"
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

          {/* Quick Admin Actions */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Link
              href="/requests"
              className="glass-panel spot-card rounded-2xl p-5 flex items-center justify-between gap-4 border border-amber-300/25 hover:border-amber-300/60"
            >
              <div className="relative z-10 space-y-1">
                <div className="text-sm font-bold text-white inline-flex items-center gap-2">
                  <MessageSquarePlus className="w-4 h-4 text-[#ff77a9]" />
                  จัดการบอร์ดเสนอทำม็อดภาษาไทย ({pendingRequestsCount} รอตรวจ)
                </div>
                <p className="text-xs text-[#9c94a6]">
                  กดปุ่มเขียว (ทำเสร็จแล้ว) / ปุ่มฟ้า (กำลังทำ) / ปุ่มแดง (ทำไม่ได้) หรือลบสแปม
                </p>
              </div>
              <ArrowRight className="relative z-10 w-5 h-5 text-amber-300 shrink-0" />
            </Link>

            <div className="glass-panel rounded-2xl p-5 space-y-2.5">
              <div className="text-sm font-bold text-white">จัดการแท็บแจ้งบัคของแต่ละเกม</div>
              <div className="flex flex-wrap gap-2">
                {MODS.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/mods/${m.slug}`}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.05] hover:bg-[#ff4d8d]/20 border border-white/10 text-white transition"
                  >
                    {m.gameTitle} →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
