"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  Clock,
  Crown,
  Download,
  ExternalLink,
  Eye,
  Flame,
  Gamepad2,
  Globe2,
  HardDriveDownload,
  Heart,
  Laptop,
  MessageSquarePlus,
  Monitor,
  Radio,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Tablet,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import type {
  AnalyticsDashboardData,
  AnalyticsKeyCount,
  AnonymousVisitorProfile,
} from "@/data/types";
import {
  getVisitorAvatarGradient,
  getVisitorFrequencyLabel,
  VisitorProfileModal,
} from "./VisitorProfileModal";
import { deriveGuestPersona } from "@/lib/guestIdentity";
import RubberSegment from "./reactbits/RubberSegment";
import GooeyNav from "./reactbits/GooeyNav";

interface AdminAnalyticsPanelProps {
  initialData: AnalyticsDashboardData;
  pendingRequestsCount: number;
}

function formatDuration(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return "0 วิ";
  if (sec < 60) return `${Math.round(sec)} วิ`;
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  if (m < 60) return s > 0 ? `${m} น. ${s} วิ` : `${m} นาที`;
  const h = Math.floor(m / 60);
  const remM = m % 60;
  return `${h} ชม. ${remM} น.`;
}

const DONUT_COLORS = [
  "#38BDF8",
  "#38bdf8",
  "#fbbf24",
  "#34d399",
  "#a78bfa",
  "#fb7185",
];

function MiniDonutChart({
  title,
  items,
  emptyLabel = "ยังไม่มีข้อมูล",
}: {
  title: string;
  items: AnalyticsKeyCount[];
  emptyLabel?: string;
}) {
  const total = items.reduce((s, i) => s + i.count, 0);
  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  let accOffset = 0;
  const segments = items.slice(0, 6).map((item, idx) => {
    const frac = total > 0 ? item.count / total : 0;
    const dash = frac * circumference;
    const seg = {
      ...item,
      color: DONUT_COLORS[idx % DONUT_COLORS.length],
      dash,
      offset: accOffset,
    };
    accOffset += dash;
    return seg;
  });

  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5 border border-white/10 space-y-3.5">
      <div className="text-xs font-bold text-white">{title}</div>
      {total === 0 ? (
        <div className="text-[11px] text-[#64748B] py-6 text-center">{emptyLabel}</div>
      ) : (
        <div className="flex items-center gap-4">
          <div className="relative w-24 h-24 shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="12"
              />
              {segments.map((seg) => (
                <circle
                  key={seg.key}
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="12"
                  strokeDasharray={`${seg.dash} ${circumference}`}
                  strokeDashoffset={-seg.offset}
                  strokeLinecap="butt"
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-sm font-bold text-white">{total}</span>
              <span className="text-[9px] text-[#64748B]">ครั้ง</span>
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-1.5">
            {segments.map((seg) => (
              <div key={seg.key} className="flex items-center justify-between gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 min-w-0 text-[#CBD5E1]">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: seg.color }}
                  />
                  <span className="truncate">{seg.key}</span>
                </span>
                <span className="font-mono text-[#94A3B8] shrink-0">
                  {seg.count} ({seg.percent}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminAnalyticsPanel({
  initialData,
  pendingRequestsCount,
}: AdminAnalyticsPanelProps) {
  const [data, setData] = useState<AnalyticsDashboardData>(initialData);
  const [rangeDays, setRangeDays] = useState<7 | 14 | 30>(14);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [autoLiveRefresh, setAutoLiveRefresh] = useState(true);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>(() =>
    new Date(initialData.generatedAtIso).toLocaleTimeString("th-TH", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  );
  const [myDeviceTag, setMyDeviceTag] = useState<string | null>(null);
  const [togglingTag, setTogglingTag] = useState<string | null>(null);
  const [selectedProfileTag, setSelectedProfileTag] = useState<string | null>(null);
  const [hideOwnOnline, setHideOwnOnline] = useState(false);
  const [hideBotsOnline, setHideBotsOnline] = useState(false);
  const [profileFilter, setProfileFilter] = useState<
    "all" | "others" | "thai" | "bots" | "returning" | "downloaders" | "requesters"
  >("all");
  const [sessionFilter, setSessionFilter] = useState<
    "all" | "others" | "thai" | "bots" | "own" | "downloads" | "mods"
  >("all");

  // Real-time 5-second auto-refresh while admin tab is visible
  useEffect(() => {
    if (!autoLiveRefresh) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      fetch("/api/admin/analytics", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((next: AnalyticsDashboardData | null) => {
          if (next) {
            setData(next);
            setLastSyncedAt(
              new Date().toLocaleTimeString("th-TH", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })
            );
          }
        })
        .catch(() => {});
    }, 5_000);
    return () => window.clearInterval(id);
  }, [autoLiveRefresh]);

  // Automatically remember the current admin browser as "เครื่องเราเอง"
  useEffect(() => {
    let active = true;
    fetch("/api/admin/analytics/mark-device", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ markCurrent: true, isOwn: true }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((res: { ok?: boolean; visitorTag?: string; adminTags?: string[] } | null) => {
        if (!active || !res?.ok || !res.visitorTag) return;
        setMyDeviceTag(res.visitorTag);
        const tagSet = new Set(res.adminTags || [res.visitorTag]);
        setData((prev) => ({
          ...prev,
          adminTags: Array.from(tagSet),
          recentSessions: prev.recentSessions.map((s) => ({
            ...s,
            isOwnDevice: Boolean(s.isOwnDevice || tagSet.has(s.visitorTag)),
          })),
          onlineProfiles: (prev.onlineProfiles || []).map((p) => ({
            ...p,
            isOwnDevice: Boolean(p.isOwnDevice || tagSet.has(p.visitorTag)),
          })),
          visitorProfiles: (prev.visitorProfiles || []).map((p) => ({
            ...p,
            isOwnDevice: Boolean(p.isOwnDevice || tagSet.has(p.visitorTag)),
          })),
        }));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleToggleOwnDevice = async (visitorTag: string, currentlyOwn: boolean) => {
    setTogglingTag(visitorTag);
    const nextOwn = !currentlyOwn;

    // Optimistic UI update so the badge & highlight appear immediately
    setData((prev) => {
      const nextSet = new Set(prev.adminTags || []);
      if (nextOwn) nextSet.add(visitorTag);
      else nextSet.delete(visitorTag);
      return {
        ...prev,
        adminTags: Array.from(nextSet),
        recentSessions: prev.recentSessions.map((s) =>
          s.visitorTag === visitorTag ? { ...s, isOwnDevice: nextOwn } : s
        ),
        onlineProfiles: (prev.onlineProfiles || []).map((p) =>
          p.visitorTag === visitorTag ? { ...p, isOwnDevice: nextOwn } : p
        ),
        visitorProfiles: (prev.visitorProfiles || []).map((p) =>
          p.visitorTag === visitorTag ? { ...p, isOwnDevice: nextOwn } : p
        ),
      };
    });

    try {
      const res = await fetch("/api/admin/analytics/mark-device", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorTag, isOwn: nextOwn }),
      });
      if (!res.ok) return;
      const json = (await res.json()) as { ok?: boolean; adminTags?: string[] };
      if (json.ok && Array.isArray(json.adminTags)) {
        const tagSet = new Set(json.adminTags);
        setData((prev) => ({
          ...prev,
          adminTags: Array.from(tagSet),
          recentSessions: prev.recentSessions.map((s) => ({
            ...s,
            isOwnDevice: tagSet.has(s.visitorTag),
          })),
          onlineProfiles: (prev.onlineProfiles || []).map((p) => ({
            ...p,
            isOwnDevice: tagSet.has(p.visitorTag),
          })),
          visitorProfiles: (prev.visitorProfiles || []).map((p) => ({
            ...p,
            isOwnDevice: tagSet.has(p.visitorTag),
          })),
        }));
      }
    } finally {
      setTogglingTag(null);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/analytics", { cache: "no-store" });
      if (res.ok) {
        const next = (await res.json()) as AnalyticsDashboardData;
        setData(next);
        setLastSyncedAt(
          new Date().toLocaleTimeString("th-TH", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })
        );
      }
    } finally {
      setRefreshing(false);
    }
  };

  const dailySlice = useMemo(() => data.daily.slice(-rangeDays), [data.daily, rangeDays]);

  const maxDailyVal = useMemo(() => {
    const peak = Math.max(
      1,
      ...dailySlice.map((d) => Math.max(d.visits, d.pageviews, d.downloads))
    );
    return peak;
  }, [dailySlice]);

  const maxHourlyVal = useMemo(
    () => Math.max(1, ...data.hourly.map((h) => h.count)),
    [data.hourly]
  );

  const maxWeekdayVal = useMemo(
    () => Math.max(1, ...data.weekdays.map((w) => w.count)),
    [data.weekdays]
  );

  const maxModMetric = useMemo(
    () => Math.max(1, ...data.topMods.map((m) => Math.max(m.views, m.downloads))),
    [data.topMods]
  );

  const visibleOnlineProfiles = useMemo(() => {
    let list = data.onlineProfiles || [];
    if (hideOwnOnline) list = list.filter((p) => !p.isOwnDevice);
    if (hideBotsOnline) list = list.filter((p) => !p.isSuspectedBot);
    return list;
  }, [data.onlineProfiles, hideOwnOnline, hideBotsOnline]);

  const filteredVisitorProfiles = useMemo(() => {
    const list = data.visitorProfiles || [];
    if (profileFilter === "others") return list.filter((p) => !p.isOwnDevice && !p.isSuspectedBot);
    if (profileFilter === "thai") return list.filter((p) => p.country === "TH");
    if (profileFilter === "bots") return list.filter((p) => Boolean(p.isSuspectedBot));
    if (profileFilter === "returning") {
      return list.filter((p) => p.totalSessions >= 2 || p.visitDaysCount >= 2);
    }
    if (profileFilter === "downloaders") {
      return list.filter((p) => p.modsDownloaded.length > 0);
    }
    if (profileFilter === "requesters") {
      return list.filter((p) => p.requestsSubmitted.length > 0);
    }
    return list;
  }, [data.visitorProfiles, profileFilter]);

  const selectedProfile: AnonymousVisitorProfile | null = useMemo(() => {
    if (!selectedProfileTag) return null;
    return (
      (data.visitorProfiles || []).find((p) => p.visitorTag === selectedProfileTag) ||
      (data.onlineProfiles || []).find((p) => p.visitorTag === selectedProfileTag) ||
      null
    );
  }, [data.visitorProfiles, data.onlineProfiles, selectedProfileTag]);

  const filteredSessions = useMemo(() => {
    if (sessionFilter === "others") {
      return data.recentSessions.filter((s) => !s.isOwnDevice && !s.isSuspectedBot);
    }
    if (sessionFilter === "thai") {
      return data.recentSessions.filter((s) => s.country === "TH");
    }
    if (sessionFilter === "bots") {
      return data.recentSessions.filter((s) => Boolean(s.isSuspectedBot));
    }
    if (sessionFilter === "own") {
      return data.recentSessions.filter((s) => Boolean(s.isOwnDevice));
    }
    if (sessionFilter === "downloads") {
      return data.recentSessions.filter((s) => s.downloadedSlugs.length > 0);
    }
    if (sessionFilter === "mods") {
      return data.recentSessions.filter((s) => s.modSlugsVisited.length > 0);
    }
    return data.recentSessions;
  }, [data.recentSessions, sessionFilter]);

  // Build SVG Area Chart coordinates
  const chartW = 720;
  const chartH = 210;
  const padX = 28;
  const padY = 20;
  const innerW = chartW - padX * 2;
  const innerH = chartH - padY * 2;

  const pointsVisits = dailySlice.map((d, i) => {
    const x =
      dailySlice.length > 1
        ? padX + (i / (dailySlice.length - 1)) * innerW
        : padX + innerW / 2;
    const y = padY + innerH - (d.visits / maxDailyVal) * innerH;
    return { x, y, d };
  });

  const pointsDownloads = dailySlice.map((d, i) => {
    const x =
      dailySlice.length > 1
        ? padX + (i / (dailySlice.length - 1)) * innerW
        : padX + innerW / 2;
    const y = padY + innerH - (d.downloads / maxDailyVal) * innerH;
    return { x, y, d };
  });

  const visitsLinePath = pointsVisits
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const visitsAreaPath =
    pointsVisits.length > 0
      ? `${visitsLinePath} L ${pointsVisits[pointsVisits.length - 1].x.toFixed(1)} ${(
          padY + innerH
        ).toFixed(1)} L ${pointsVisits[0].x.toFixed(1)} ${(padY + innerH).toFixed(1)} Z`
      : "";

  const downloadsLinePath = pointsDownloads
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const activeHover =
    hoveredIdx !== null && dailySlice[hoveredIdx]
      ? dailySlice[hoveredIdx]
      : dailySlice[dailySlice.length - 1];

  const mirrorTotal =
    data.summary.mirrorPrimaryCount + data.summary.mirrorBackupCount;
  const mirrorPrimaryPct =
    mirrorTotal > 0
      ? Math.round((data.summary.mirrorPrimaryCount / mirrorTotal) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Live Redis Quota / Connection Alert */}
      {data.redisError && (
        <div className="rounded-2xl p-4 bg-rose-500/15 border border-rose-400/50 text-rose-100 flex items-start gap-3 text-xs">
          <AlertTriangle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-sm text-white">
              ฐานข้อมูล Upstash Redis ติดข้อจำกัด (บันทึกข้อมูลใหม่ชั่วคราวไม่ได้)
            </div>
            <p className="text-rose-200/90 font-mono text-[11px] break-all">
              {data.redisError}
            </p>
            <p className="text-rose-100/85">
              ข้อมูลเดิมปลอดภัยทั้งหมด แต่จะต้องเพิ่มโควต้า/เปลี่ยนฐานข้อมูล Redis ใน Vercel Storage เพื่อให้เริ่มนับยอดใหม่ต่อได้ทันที
            </p>
          </div>
        </div>
      )}

      {/* Privacy & Live Refresh Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-emerald-500/[0.07] border border-emerald-400/25">
        <div className="flex items-center gap-2.5 text-xs text-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            <strong>Privacy-First Analytics:</strong> เก็บเฉพาะรหัสเซสชันไม่ระบุตัวตน (
            <code className="font-mono text-emerald-100">USR-xxxx</code>) ไม่เก็บ IP ดิบ
            ไม่ติดตามข้ามเว็บ · ฐานข้อมูล:{" "}
            <span className="font-mono text-white">
              {data.storageMode === "neon-postgres"
                ? "Neon Postgres (Singapore · Live)"
                : data.storageMode === "upstash-redis"
                  ? "Upstash Redis (Live)"
                  : "Local JSON"}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-[#38BDF8]/30 border border-white/15 text-white transition cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
          {refreshing ? "กำลังอัปเดต..." : "รีเฟรชข้อมูลสด"}
        </button>
      </div>

      {/* 8 KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="glass-panel rounded-2xl p-4 border border-emerald-400/25">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span>ออนไลน์ตอนนี้</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">
            {data.summary.onlineNow}{" "}
            <span className="text-xs font-normal text-emerald-300">คน</span>
          </div>
          <div className="text-[10px] text-[#64748B] mt-1">
            คำขอเกมรอตรวจ: <strong className="text-amber-300">{pendingRequestsCount}</strong> เกม
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-[#38BDF8]/25">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span>เข้าชมวันนี้ (Unique)</span>
            <Users className="w-3.5 h-3.5 text-[#7DD3FC]" />
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">
            {data.summary.todayVisits}{" "}
            <span className="text-xs font-normal text-[#7DD3FC]">
              ({data.summary.todayUnique} คน)
            </span>
          </div>
          <div className="text-[10px] text-[#64748B] mt-1">
            เปิดดู {data.summary.todayPageviews} หน้า · 7 วัน: {data.summary.last7DaysVisits} ครั้ง
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-sky-400/25">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span>ดาวน์โหลดวันนี้ / รวม</span>
            <Download className="w-3.5 h-3.5 text-sky-300" />
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">
            {data.summary.todayDownloads}{" "}
            <span className="text-xs font-normal text-sky-300">
              / {data.summary.totalDownloadsAllTime}
            </span>
          </div>
          <div className="text-[10px] text-[#64748B] mt-1 flex items-center justify-between gap-2">
            <span>7 วัน: {data.summary.last7DaysDownloads} · 30 วัน: {data.summary.last30DaysDownloads}</span>
            <span className="inline-flex items-center gap-1 text-rose-300 font-semibold">
              <Heart className="w-2.5 h-2.5 fill-rose-400 text-rose-400" />
              {(data.summary.totalLikesAllTime || 0).toLocaleString("en-US")}
            </span>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-amber-400/25">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span>เวลาเฉลี่ยต่อคน</span>
            <Clock className="w-3.5 h-3.5 text-amber-300" />
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">
            {formatDuration(data.summary.avgSessionDurationSec)}
          </div>
          <div className="text-[10px] text-[#64748B] mt-1">
            ออกเร็ว (&lt;15วิ): {data.summary.bounceRatePercent}%
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-white/10">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span>ช่วงเวลาพีคที่สุด</span>
            <Flame className="w-3.5 h-3.5 text-orange-400" />
          </div>
          <div className="font-display text-xl font-bold text-white mt-1">
            {String(data.summary.peakHour).padStart(2, "0")}:00 –{" "}
            {String((data.summary.peakHour + 1) % 24).padStart(2, "0")}:00 น.
          </div>
          <div className="text-[10px] text-[#64748B] mt-1">
            สะสม {data.summary.peakHourCount} เซสชันในช่วงนี้
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-white/10">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span>ผู้เข้าชมใหม่ vs ขาประจำ</span>
            <UserCheck className="w-3.5 h-3.5 text-violet-300" />
          </div>
          <div className="font-display text-xl font-bold text-white mt-1">
            {data.summary.newVisitorPercent}%{" "}
            <span className="text-xs font-normal text-[#94A3B8]">/</span>{" "}
            <span className="text-emerald-300">{data.summary.returningVisitorPercent}%</span>
          </div>
          <div className="text-[10px] text-[#64748B] mt-1">
            ใหม่ {data.summary.newVisitorPercent}% · กลับมาซ้ำ {data.summary.returningVisitorPercent}%
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-white/10">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span>เข้าชมรวม 30 วัน / ทั้งหมด</span>
            <TrendingUp className="w-3.5 h-3.5 text-[#7DD3FC]" />
          </div>
          <div className="font-display text-xl font-bold text-white mt-1">
            {data.summary.last30DaysVisits}{" "}
            <span className="text-xs font-normal text-[#94A3B8]">
              / {data.summary.totalVisitsAllTime}
            </span>
          </div>
          <div className="text-[10px] text-[#64748B] mt-1">
            เฉพาะข้อมูล 30 วันล่าสุด vs สะสมตั้งแต่เปิดเว็บ
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-white/10">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span>สัดส่วนเซิร์ฟเวอร์โหลด</span>
            <HardDriveDownload className="w-3.5 h-3.5 text-sky-300" />
          </div>
          <div className="font-display text-xl font-bold text-white mt-1">
            {mirrorTotal > 0 ? `${mirrorPrimaryPct}% หลัก` : "ยังไม่มีข้อมูล"}
          </div>
          <div className="text-[10px] text-[#64748B] mt-1">
            GitHub: {data.summary.mirrorPrimaryCount} · Drive สำรอง:{" "}
            {data.summary.mirrorBackupCount}
          </div>
        </div>
      </div>

      {/* Live Online Now — Real-Time Anonymous Visitor Cards */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-emerald-400/30 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-white inline-flex items-center gap-2">
              <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
              กำลังออนไลน์อยู่ตอนนี้ ({visibleOnlineProfiles.length} โปรไฟล์สด)
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 text-[10px] font-mono font-semibold">
                LIVE · {lastSyncedAt}
              </span>
            </h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              อัปเดตสดอัตโนมัติทุก 5 วินาที · กดที่การ์ดเพื่อดูประวัติเชิงลึก (หน้าใหม่/ขาประจำ, หน้าที่เปิด, เกมที่โหลด, คำขอเกม)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHideBotsOnline((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center gap-1 transition cursor-pointer ${
                hideBotsOnline
                  ? "bg-orange-500/20 border-orange-400/50 text-orange-200"
                  : "bg-white/[0.05] border-white/12 text-[#CBD5E1] hover:text-white"
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              {hideBotsOnline ? "กำลังซ่อนบอท" : "ซ่อนบอท/ต่างชาติ"}
            </button>
            <button
              type="button"
              onClick={() => setHideOwnOnline((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
                hideOwnOnline
                  ? "bg-amber-400/20 border-amber-300/50 text-amber-200"
                  : "bg-white/[0.05] border-white/12 text-[#CBD5E1] hover:text-white"
              }`}
            >
              {hideOwnOnline ? "กำลังซ่อนเครื่องเรา" : "ซ่อนเครื่องเรา"}
            </button>
            <button
              type="button"
              onClick={() => setAutoLiveRefresh((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
                autoLiveRefresh
                  ? "bg-emerald-500/20 border-emerald-400/45 text-emerald-200"
                  : "bg-white/[0.05] border-white/12 text-[#94A3B8]"
              }`}
            >
              {autoLiveRefresh ? "เรียลไทม์ทุก 5 วิ: เปิด" : "เรียลไทม์ทุก 5 วิ: ปิด"}
            </button>
          </div>
        </div>

        {visibleOnlineProfiles.length === 0 ? (
          <div className="text-xs text-[#64748B] py-6 text-center rounded-xl bg-white/[0.02] border border-dashed border-white/10">
            ยังไม่มีผู้เข้าชมเปิดหน้าเว็บอยู่ในช่วง 3 นาทีนี้ (ผู้เข้าชมจะปรากฏทันทีที่เปิดหน้าเว็บ)
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {visibleOnlineProfiles.map((p) => {
              const grad = getVisitorAvatarGradient(p.visitorTag);
              const persona = deriveGuestPersona(p.visitorTag);
              const freq = getVisitorFrequencyLabel(p);
              const dlCount = p.modsDownloaded.reduce((s, m) => s + m.count, 0);
              return (
                <button
                  key={p.visitorTag}
                  type="button"
                  onClick={() => setSelectedProfileTag(p.visitorTag)}
                  className={`text-left rounded-2xl p-3.5 border transition hover:scale-[1.01] cursor-pointer space-y-2.5 ${
                    p.isOwnDevice
                      ? "bg-amber-400/[0.08] border-amber-300/40 hover:border-amber-300/75"
                      : "bg-white/[0.035] border-emerald-400/25 hover:border-[#38BDF8]/60 hover:bg-white/[0.055]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative shrink-0">
                        <div
                          className={`w-9 h-9 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center text-lg`}
                        >
                          {persona.emoji}
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#110d17] animate-pulse" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="text-xs font-bold truncate"
                            style={{ color: persona.color }}
                          >
                            {persona.name}
                          </span>
                          <span className="font-mono text-[10px] text-white/55 shrink-0">
                            {p.visitorTag}
                          </span>
                          {p.isOwnDevice && (
                            <Crown className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          )}
                          {p.isSuspectedBot && (
                            <span
                              title={p.botReason || "น่าสงสัยบอท"}
                              className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-orange-500/20 border border-orange-400/45 text-orange-200 text-[9px] font-bold shrink-0"
                            >
                              <Bot className="w-2.5 h-2.5" />
                              บอท
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-[#94A3B8] truncate">
                          {p.os} · {p.browser} · {p.country}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-[#ff8cb6] shrink-0">
                      ดูโปรไฟล์ →
                    </span>
                  </div>

                  <div className="px-2.5 py-1.5 rounded-lg bg-black/25 border border-white/[0.06] font-mono text-[11px] text-[#CBD5E1] truncate">
                    กำลังดู: <span className="text-white">{p.currentPath}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                    <span className={`px-2 py-0.5 rounded-md border font-bold ${freq.tone}`}>
                      {p.totalSessions <= 1
                        ? "✨ หน้าใหม่ · ครั้งที่ 1"
                        : p.totalSessions >= 5
                          ? `🔥 ขาประจำ · มาแล้ว ${p.totalSessions} ครั้ง`
                          : `⚡ เคยมาแล้ว ${p.totalSessions} ครั้ง`}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-white/[0.06] text-[#CBD5E1]">
                      {formatDuration(p.totalDurationSec)}
                    </span>
                    {dlCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-200 font-bold">
                        โหลด {dlCount}
                      </span>
                    )}
                    {p.requestsSubmitted.length > 0 && (
                      <span className="px-1.5 py-0.5 rounded bg-[#38BDF8]/20 text-[#ff9ac0] font-bold inline-flex items-center gap-0.5">
                        <MessageSquarePlus className="w-2.5 h-2.5" />
                        ขอเกม {p.requestsSubmitted.length}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Chart: Daily Visits & Downloads Trend (Interactive SVG Area Chart) */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-white/12 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-white inline-flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#7DD3FC]" />
              แนวโน้มยอดเข้าชม &amp; ยอดดาวน์โหลดรายวัน
            </h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              ชี้เมาส์บนกราฟเพื่อดูรายละเอียดแต่ละวัน (เวลาประเทศไทย)
            </p>
          </div>

          <RubberSegment
            ariaLabel="เลือกช่วงเวลาของกราฟ"
            value={rangeDays}
            onChange={(r) => {
              setRangeDays(r);
              setHoveredIdx(null);
            }}
            options={[
              { value: 7 as const, label: "7 วัน" },
              { value: 14 as const, label: "14 วัน" },
              { value: 30 as const, label: "30 วัน" },
            ]}
          />
        </div>

        {/* Selected / Hovered Day Readout Bar */}
        {activeHover && (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs">
            <span className="font-bold text-white">{activeHover.label}</span>
            <span className="text-[#ff8cb6]">
              เข้าชม: <strong>{activeHover.visits}</strong>
            </span>
            <span className="text-violet-300">
              ไม่ซ้ำ: <strong>{activeHover.uniqueVisitors}</strong> คน
            </span>
            <span className="text-amber-300">
              เปิดหน้า: <strong>{activeHover.pageviews}</strong>
            </span>
            <span className="text-sky-300">
              ดาวน์โหลด: <strong>{activeHover.downloads}</strong>
            </span>
            <span className="text-emerald-300">
              เฉลี่ย: <strong>{formatDuration(activeHover.avgDurationSec)}</strong>
            </span>
          </div>
        )}

        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${chartW} ${chartH + 24}`}
            className="w-full min-w-[520px] h-56 select-none"
          >
            <defs>
              <linearGradient id="visitsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal gridlines */}
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
              const y = padY + innerH - frac * innerH;
              const val = Math.round(maxDailyVal * frac);
              return (
                <g key={frac}>
                  <line
                    x1={padX}
                    y1={y}
                    x2={chartW - padX}
                    y2={y}
                    stroke="rgba(255,255,255,0.07)"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={padX - 6}
                    y={y + 3}
                    textAnchor="end"
                    className="fill-[#64748B] text-[9px] font-mono"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Area & Line for Visits */}
            {visitsAreaPath && <path d={visitsAreaPath} fill="url(#visitsGrad)" />}
            {visitsLinePath && (
              <path
                d={visitsLinePath}
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            )}

            {/* Line for Downloads */}
            {downloadsLinePath && (
              <path
                d={downloadsLinePath}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.2"
                strokeDasharray="5 3"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            )}

            {/* Interactive Hover Columns & Dots */}
            {pointsVisits.map((p, idx) => {
              const dlP = pointsDownloads[idx];
              const isHovered = hoveredIdx === idx;
              const showLabel =
                rangeDays <= 14 ||
                idx % 3 === 0 ||
                idx === pointsVisits.length - 1;
              return (
                <g
                  key={p.d.date}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={() => setHoveredIdx(idx)}
                  className="cursor-pointer"
                >
                  <rect
                    x={p.x - innerW / (dailySlice.length * 2)}
                    y={padY}
                    width={Math.max(16, innerW / dailySlice.length)}
                    height={innerH}
                    fill="transparent"
                  />
                  {isHovered && (
                    <line
                      x1={p.x}
                      y1={padY}
                      x2={p.x}
                      y2={padY + innerH}
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1"
                    />
                  )}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isHovered ? 5 : 3}
                    fill="#38BDF8"
                    stroke="#0b0811"
                    strokeWidth="1.5"
                  />
                  {dlP && (
                    <circle
                      cx={dlP.x}
                      cy={dlP.y}
                      r={isHovered ? 4.5 : 2.5}
                      fill="#38bdf8"
                      stroke="#0b0811"
                      strokeWidth="1.5"
                    />
                  )}
                  {showLabel && (
                    <text
                      x={p.x}
                      y={chartH + 12}
                      textAnchor="middle"
                      className="fill-[#64748B] text-[9px]"
                    >
                      {p.d.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex items-center gap-5 text-[11px] text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-1 rounded-full bg-[#38BDF8]" />
            ยอดเข้าชม (เซสชัน)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-1 rounded-full bg-sky-400" />
            ยอดดาวน์โหลดม็อด
          </span>
        </div>
      </div>

      {/* 24-Hour Peak Heatmap + Day of Week */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass-panel rounded-2xl p-5 border border-white/12 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-bold text-white inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-300" />
                ช่วงเวลาที่คนเข้าเว็บเยอะที่สุด (24 ชั่วโมง · เวลาไทย)
              </h3>
              <p className="text-[11px] text-[#94A3B8]">
                ช่วยเลือกเวลาปล่อยม็อดใหม่หรือประกาศอัปเดตให้ตรงช่วงพีค
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-400/15 text-amber-200 border border-amber-300/35">
              พีคสุด {String(data.summary.peakHour).padStart(2, "0")}:00 น.
            </span>
          </div>

          <div className="grid grid-cols-12 sm:grid-cols-24 gap-1 items-end h-36 pt-3">
            {data.hourly.map((h) => {
              const pct = Math.max(6, Math.round((h.count / maxHourlyVal) * 100));
              const isPeak = h.hour === data.summary.peakHour && h.count > 0;
              return (
                <div
                  key={h.hour}
                  title={`${h.label} น. — ${h.count} ครั้ง`}
                  className="flex flex-col items-center justify-end h-full gap-1 group"
                >
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t-md transition-all ${
                        isPeak
                          ? "bg-gradient-to-t from-[#38BDF8] to-amber-300 shadow-[0_0_12px_rgba(56,189,248,0.5)]"
                          : h.count > 0
                            ? "bg-[#38BDF8]/55 group-hover:bg-[#7DD3FC]"
                            : "bg-white/[0.06]"
                      }`}
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[9px] font-mono text-[#64748B]">
                    {h.hour % 3 === 0 ? String(h.hour).padStart(2, "0") : ""}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Day of Week */}
        <div className="glass-panel rounded-2xl p-5 border border-white/12 space-y-3.5">
          <h3 className="font-display text-sm font-bold text-white">
            ยอดเข้าชมแยกตามวันในสัปดาห์
          </h3>
          <div className="space-y-2.5">
            {data.weekdays.map((w) => {
              const pct = Math.round((w.count / maxWeekdayVal) * 100);
              return (
                <div key={w.day} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#CBD5E1] font-semibold">วัน{w.label}</span>
                    <span className="font-mono text-[#94A3B8]">{w.count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-violet-400"
                      style={{ width: `${Math.max(w.count > 0 ? 6 : 0, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Games Engagement & Conversion */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-white/12 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-white inline-flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-[#7DD3FC]" />
              เกมที่ผู้เข้าชมเปิดดู &amp; ดาวน์โหลดเยอะที่สุด
            </h3>
            <p className="text-xs text-[#94A3B8]">
              เทียบยอดเข้าชมหน้าเกม vs ยอดดาวน์โหลดจริง พร้อมอัตราการกดโหลด (Conversion %) และเวลาเฉลี่ยที่อ่านหน้าเกม
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {data.topMods.slice(0, 10).map((m, idx) => {
            const viewW = Math.round((m.views / maxModMetric) * 100);
            const dlW = Math.round((m.downloads / maxModMetric) * 100);
            return (
              <div
                key={m.slug}
                className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-white/15 transition space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-[#38BDF8]/18 text-[#ff8cb6] text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <Link
                      href={`/mods/${m.slug}`}
                      className="text-xs sm:text-sm font-bold text-white hover:text-[#7DD3FC] truncate inline-flex items-center gap-1"
                    >
                      {m.gameTitle}
                      <ExternalLink className="w-3 h-3 opacity-60 shrink-0" />
                    </Link>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="px-2 py-0.5 rounded-md bg-white/[0.06] text-[#CBD5E1] inline-flex items-center gap-1">
                      <Eye className="w-3 h-3 text-[#7DD3FC]" />
                      {m.views} ดู
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-200 inline-flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      {m.downloads} โหลด
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-200 inline-flex items-center gap-1">
                      <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
                      {m.likes || 0} ไลก์
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 font-mono">
                      Conv. {m.conversionRate}%
                    </span>
                    {m.avgDurationSec > 0 && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-400/15 text-amber-200 font-mono">
                        ~{formatDuration(m.avgDurationSec)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#38BDF8]"
                      style={{ width: `${Math.max(m.views > 0 ? 3 : 0, viewW)}%` }}
                    />
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-400"
                      style={{ width: `${Math.max(m.downloads > 0 ? 3 : 0, dlW)}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Audience Breakdown Grid (Donuts + Duration + Referrers + Pages) */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <MiniDonutChart title="อุปกรณ์ที่ใช้เข้าชม (Device)" items={data.devices} />
        <MiniDonutChart title="ระบบปฏิบัติการ (OS)" items={data.oses} />
        <MiniDonutChart title="เบราว์เซอร์ (Browser)" items={data.browsers} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Session Duration Distribution */}
        <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-3">
          <div className="text-xs font-bold text-white inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            ระยะเวลาที่เปิดเว็บต่อคน
          </div>
          <div className="space-y-2.5">
            {data.durationBuckets.map((b) => (
              <div key={b.key} className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#CBD5E1]">{b.key}</span>
                  <span className="font-mono text-[#94A3B8]">
                    {b.count} ({b.percent}%)
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 to-[#38BDF8]"
                    style={{ width: `${Math.max(b.count > 0 ? 4 : 0, b.percent)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources / Referrers */}
        <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-3">
          <div className="text-xs font-bold text-white inline-flex items-center gap-1.5">
            <Globe2 className="w-3.5 h-3.5 text-sky-300" />
            ช่องทางที่มาของผู้เข้าชม (Referrers)
          </div>
          {data.referrers.length === 0 ? (
            <div className="text-[11px] text-[#64748B] py-6 text-center">ยังไม่มีข้อมูล</div>
          ) : (
            <div className="space-y-2">
              {data.referrers.slice(0, 7).map((r) => (
                <div key={r.key} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#CBD5E1] truncate">{r.key}</span>
                    <span className="font-mono text-[#94A3B8] shrink-0">
                      {r.count} ({r.percent}%)
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-400"
                      style={{ width: `${Math.max(4, r.percent)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Pages & Countries */}
        <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-4">
          <div className="space-y-2.5">
            <div className="text-xs font-bold text-white">หน้าเว็บยอดนิยม</div>
            {data.topPages.length === 0 ? (
              <div className="text-[11px] text-[#64748B]">ยังไม่มีข้อมูล</div>
            ) : (
              <div className="space-y-1.5">
                {data.topPages.slice(0, 6).map((p) => (
                  <div
                    key={p.key}
                    className="flex items-center justify-between gap-2 text-[11px]"
                  >
                    <span className="font-mono text-[#CBD5E1] truncate">{p.key}</span>
                    <span className="font-mono text-[#ff8cb6] shrink-0">{p.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {data.countries.length > 0 && (
            <div className="pt-3 border-t border-white/[0.08] space-y-2">
              <div className="text-xs font-bold text-white">ประเทศ / ภูมิภาค</div>
              <div className="flex flex-wrap gap-1.5">
                {data.countries.slice(0, 8).map((c) => (
                  <span
                    key={c.key}
                    className="px-2 py-0.5 rounded-lg bg-white/[0.06] border border-white/10 text-[11px] text-[#CBD5E1] font-mono"
                  >
                    {c.key}: {c.count}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Anonymous Visitor Profiles Directory (Click any card for deep insights) */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-white/12 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-white inline-flex items-center gap-2">
              <Users className="w-4 h-4 text-[#7DD3FC]" />
              โปรไฟล์ผู้เข้าชมแบบไม่ระบุตัวตน ({filteredVisitorProfiles.length} เครื่อง)
            </h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              รวมประวัติสะสมแยกตามเครื่อง (<code className="font-mono text-[#CBD5E1]">USR-xxxx</code>) กดดูได้ว่าเครื่องนี้เข้าบ่อยแค่ไหน เปิดหน้าอะไร เคยส่งคำขอเกมมั้ย
            </p>
          </div>

          <GooeyNav
            ariaLabel="กรองโปรไฟล์ผู้เข้าชม"
            activeId={profileFilter}
            onSelect={(id) =>
              setProfileFilter(
                id as "all" | "others" | "thai" | "bots" | "returning" | "downloaders" | "requesters"
              )
            }
            items={[
              { id: "all", label: "ทั้งหมด" },
              { id: "others", label: "คนไทยทั่วไป" },
              { id: "thai", label: "🇹🇭 คนไทย" },
              { id: "bots", label: "🤖 บอท" },
              { id: "returning", label: "ขาประจำ" },
              { id: "downloaders", label: "เคยโหลด" },
              { id: "requesters", label: "เคยขอเกม" },
            ]}
          />
        </div>

        {filteredVisitorProfiles.length === 0 ? (
          <div className="text-xs text-[#64748B] py-6 text-center">
            ยังไม่มีโปรไฟล์ผู้เข้าชมในหมวดนี้
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
            {filteredVisitorProfiles.slice(0, 30).map((p) => {
              const grad = getVisitorAvatarGradient(p.visitorTag);
              const persona = deriveGuestPersona(p.visitorTag);
              const freq = getVisitorFrequencyLabel(p);
              const dlCount = p.modsDownloaded.reduce((s, m) => s + m.count, 0);
              return (
                <button
                  key={p.visitorTag}
                  type="button"
                  onClick={() => setSelectedProfileTag(p.visitorTag)}
                  className={`text-left rounded-xl p-3 border transition cursor-pointer space-y-2 ${
                    p.isOwnDevice
                      ? "bg-amber-400/[0.06] border-amber-300/35 hover:border-amber-300/70"
                      : "bg-white/[0.03] border-white/10 hover:border-[#38BDF8]/55 hover:bg-white/[0.055]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative shrink-0">
                        <div
                          className={`w-8 h-8 rounded-lg bg-gradient-to-br ${grad} flex items-center justify-center text-base`}
                        >
                          {persona.emoji}
                        </div>
                        {p.isOnline && (
                          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#110d17] animate-pulse" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="text-xs font-bold truncate"
                            style={{ color: persona.color }}
                          >
                            {persona.name}
                          </span>
                          <span className="font-mono text-[10px] text-white/50 shrink-0">
                            {p.visitorTag}
                          </span>
                          {p.isOwnDevice && (
                            <Crown className="w-3 h-3 text-amber-300 shrink-0" />
                          )}
                          {p.isSuspectedBot && (
                            <span
                              title={p.botReason || "น่าสงสัยบอท"}
                              className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-orange-500/20 border border-orange-400/45 text-orange-200 text-[9px] font-bold shrink-0"
                            >
                              <Bot className="w-2.5 h-2.5" />
                              บอท
                            </span>
                          )}
                          {p.isOnline && (
                            <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold">
                              ออนไลน์
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-[#94A3B8] truncate">
                          {p.os} · {p.browser} · {p.country}
                        </div>
                      </div>
                    </div>

                    <div className="text-[10px] font-mono text-[#94A3B8] shrink-0">
                      {p.lastSeenLabel}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                    <span className={`px-2 py-0.5 rounded-md border font-bold ${freq.tone}`}>
                      {p.totalSessions <= 1
                        ? "✨ หน้าใหม่ · 1 ครั้ง"
                        : p.totalSessions >= 5
                          ? `🔥 ขาประจำ · ${p.totalSessions} ครั้ง (${p.visitDaysCount} วัน)`
                          : `⚡ เคยมาแล้ว ${p.totalSessions} ครั้ง`}
                    </span>
                    {dlCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-200 font-bold">
                        โหลด {dlCount}
                      </span>
                    )}
                    {p.requestsSubmitted.length > 0 && (
                      <span className="px-1.5 py-0.5 rounded bg-[#38BDF8]/20 text-[#ff9ac0] font-bold">
                        ขอเกม {p.requestsSubmitted.length}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent Anonymous Visitor Activity Feed */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-white/12 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-white inline-flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              บันทึกผู้เข้าชมล่าสุด (ใครเข้ามา เวลาไหน เปิดเกมอะไร นานแค่ไหน)
            </h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              แสดงล่าสุดสูงสุด 60 เซสชัน ·{" "}
              <span className="text-amber-300 font-semibold">
                จดจำเครื่องเราแล้ว {data.adminTags?.length || 0} เครื่อง
              </span>
              {myDeviceTag && (
                <>
                  {" "}
                  (เครื่องนี้:{" "}
                  <code className="font-mono text-amber-200">{myDeviceTag}</code>)
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/10">
            {(
              [
                ["all", "ทั้งหมด"],
                ["others", "คนจริง (ไม่รวมเรา/บอท)"],
                ["thai", "🇹🇭 คนไทย (TH)"],
                ["bots", "🤖 น่าสงสัยบอท"],
                ["own", "👑 เฉพาะเครื่องเราเอง"],
                ["mods", "เข้าดูหน้าเกม"],
                ["downloads", "มีการดาวน์โหลด"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setSessionFilter(id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                  sessionFilter === id
                    ? "bg-[#38BDF8] text-white"
                    : "text-[#b6aec0] hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filteredSessions.length === 0 ? (
          <div className="text-xs text-[#64748B] py-8 text-center">
            ยังไม่มีบันทึกเซสชันในหมวดนี้ — ข้อมูลจะเริ่มบันทึกทันทีที่มีผู้เข้าชมเปิดหน้าเว็บ
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs min-w-[740px]">
              <thead>
                <tr className="border-b border-white/10 text-[11px] text-[#64748B]">
                  <th className="py-2 pr-3 font-semibold">ผู้เข้าชม (ไม่ระบุตัวตน)</th>
                  <th className="py-2 pr-3 font-semibold">เวลาเข้า (ไทย)</th>
                  <th className="py-2 pr-3 font-semibold">หน้า / เกมที่เปิด</th>
                  <th className="py-2 pr-3 font-semibold">ระยะเวลา</th>
                  <th className="py-2 pr-3 font-semibold">อุปกรณ์ &amp; ที่มา</th>
                  <th className="py-2 font-semibold">สถานะโหลด</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filteredSessions.map((s) => {
                  const isOwn = Boolean(s.isOwnDevice);
                  const isThisBrowser = Boolean(myDeviceTag && s.visitorTag === myDeviceTag);
                  const sPersona = deriveGuestPersona(s.visitorTag);
                  return (
                    <tr
                      key={s.sessionId}
                      className={`transition ${
                        isOwn
                          ? "bg-amber-400/[0.06] hover:bg-amber-400/[0.11] border-l-2 border-amber-400"
                          : "hover:bg-white/[0.025]"
                      }`}
                    >
                      <td className="py-2.5 pr-3 pl-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedProfileTag(s.visitorTag)}
                            title={`คลิกดูโปรไฟล์เชิงลึกของ ${sPersona.name} (${s.visitorTag})`}
                            className="inline-flex items-center gap-1.5 text-left hover:underline decoration-white/25 cursor-pointer transition"
                          >
                            <span>{sPersona.emoji}</span>
                            <span className="font-bold" style={{ color: sPersona.color }}>
                              {sPersona.name}
                            </span>
                            <span className="font-mono text-[10.5px] text-white/60">
                              ({s.visitorTag})
                            </span>
                          </button>
                          {isOwn && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-amber-400/20 border border-amber-300/45 text-amber-200 text-[9px] font-bold">
                              <Crown className="w-2.5 h-2.5" />
                              {isThisBrowser ? "เครื่องนี้ (เรา)" : "เครื่องเราเอง"}
                            </span>
                          )}
                          {s.isSuspectedBot && (
                            <span
                              title={s.botReason || "น่าสงสัยบอท"}
                              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-orange-500/20 border border-orange-400/45 text-orange-200 text-[9px] font-bold"
                            >
                              <Bot className="w-2.5 h-2.5" />
                              น่าสงสัยบอท
                            </span>
                          )}
                          <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                              s.isReturning
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-violet-500/15 text-violet-200"
                            }`}
                          >
                            {s.isReturning ? "ขาประจำ" : "ใหม่"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-[#64748B] mt-0.5">
                          <span>
                            {s.pageviews} หน้า · {s.country}
                          </span>
                          <button
                            type="button"
                            disabled={togglingTag === s.visitorTag}
                            onClick={() => handleToggleOwnDevice(s.visitorTag, isOwn)}
                            title={
                              isOwn
                                ? "คลิกเพื่อเอาป้ายเครื่องเราเองออก"
                                : "คลิกเพื่อจดจำรหัสนี้เป็นเครื่องเราเอง"
                            }
                            className={`inline-flex items-center gap-0.5 underline decoration-dotted transition cursor-pointer disabled:opacity-50 ${
                              isOwn
                                ? "text-amber-300/80 hover:text-rose-300"
                                : "text-[#64748B] hover:text-amber-300"
                            }`}
                          >
                            <Laptop className="w-2.5 h-2.5" />
                            {isOwn ? "ยกเลิกเครื่องเรา" : "จดจำเครื่องเรา"}
                          </button>
                        </div>
                      </td>

                    <td className="py-2.5 pr-3 font-mono text-[#CBD5E1] whitespace-nowrap">
                      {s.startedAtLabel}
                    </td>

                    <td className="py-2.5 pr-3 max-w-[240px]">
                      <div className="font-mono text-[11px] text-[#CBD5E1] truncate">
                        {s.lastPath}
                      </div>
                      {s.modSlugsVisited.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {s.modSlugsVisited.slice(0, 3).map((slug) => (
                            <span
                              key={slug}
                              className="px-1.5 py-0.5 rounded bg-[#38BDF8]/15 text-[#ff8cb6] text-[10px]"
                            >
                              {slug}
                            </span>
                          ))}
                          {s.modSlugsVisited.length > 3 && (
                            <span className="text-[10px] text-[#64748B]">
                              +{s.modSlugsVisited.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </td>

                    <td className="py-2.5 pr-3 font-mono text-amber-200 whitespace-nowrap">
                      {formatDuration(s.durationSec)}
                    </td>

                    <td className="py-2.5 pr-3">
                      <div className="inline-flex items-center gap-1 text-[#CBD5E1]">
                        {s.device === "Mobile" ? (
                          <Smartphone className="w-3.5 h-3.5 text-sky-300" />
                        ) : s.device === "Tablet" ? (
                          <Tablet className="w-3.5 h-3.5 text-violet-300" />
                        ) : (
                          <Monitor className="w-3.5 h-3.5 text-[#7DD3FC]" />
                        )}
                        <span>
                          {s.os} · {s.browser}
                        </span>
                      </div>
                      <div className="text-[10px] text-[#64748B] truncate max-w-[160px]">
                        จาก: {s.referrer}
                      </div>
                    </td>

                    <td className="py-2.5">
                      {s.downloadedSlugs.length > 0 ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/35 text-sky-200 text-[10px] font-bold">
                          <Download className="w-3 h-3" />
                          โหลด {s.downloadedSlugs.length} ม็อด
                        </span>
                      ) : (
                        <span className="text-[10px] text-[#64748B]">เยี่ยมชม</span>
                      )}
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Deep Anonymous Visitor Profile Modal */}
      <VisitorProfileModal
        profile={selectedProfile}
        isThisBrowser={Boolean(myDeviceTag && selectedProfile?.visitorTag === myDeviceTag)}
        togglingOwn={Boolean(selectedProfile && togglingTag === selectedProfile.visitorTag)}
        onToggleOwn={handleToggleOwnDevice}
        onClose={() => setSelectedProfileTag(null)}
      />
    </div>
  );
}
