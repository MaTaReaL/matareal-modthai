"use client";

import { useMemo, useState } from "react";
import {
  Bug,
  ClipboardList,
  MessageSquarePlus,
  MessagesSquare,
  Pencil,
  PlusCircle,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import type { AuditLogAction, AuditLogArea, AuditLogEntry } from "@/data/types";
import { deriveGuestPersona } from "@/lib/guestIdentity";
import SpotlightCard from "./reactbits/SpotlightCard";

interface AdminAuditLogPanelProps {
  initialLogs: AuditLogEntry[];
}

const AREA_META: Record<AuditLogArea, { label: string; badge: string; icon: React.ReactNode }> = {
  request: {
    label: "เสนอม็อด",
    badge: "bg-sky-500/15 border-sky-400/35 text-sky-200",
    icon: <MessageSquarePlus className="w-3 h-3" />,
  },
  board_post: {
    label: "โพสต์บอร์ด",
    badge: "bg-violet-500/15 border-violet-400/35 text-violet-200",
    icon: <MessagesSquare className="w-3 h-3" />,
  },
  board_comment: {
    label: "คอมเมนต์บอร์ด",
    badge: "bg-indigo-500/15 border-indigo-400/35 text-indigo-200",
    icon: <MessagesSquare className="w-3 h-3" />,
  },
  bug: {
    label: "แจ้งบั๊ก",
    badge: "bg-amber-500/15 border-amber-400/35 text-amber-200",
    icon: <Bug className="w-3 h-3" />,
  },
};

const ACTION_META: Record<AuditLogAction, { label: string; badge: string; icon: React.ReactNode }> = {
  create: {
    label: "สร้างใหม่",
    badge: "bg-emerald-500/18 border-emerald-400/40 text-emerald-200",
    icon: <PlusCircle className="w-3 h-3" />,
  },
  edit: {
    label: "แก้ไข",
    badge: "bg-sky-500/18 border-sky-400/40 text-sky-200",
    icon: <Pencil className="w-3 h-3" />,
  },
  delete: {
    label: "ลบรายการ",
    badge: "bg-rose-500/20 border-rose-400/45 text-rose-200",
    icon: <Trash2 className="w-3 h-3" />,
  },
};

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString("th-TH", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function AdminAuditLogPanel({ initialLogs }: AdminAuditLogPanelProps) {
  const [logs, setLogs] = useState<AuditLogEntry[]>(initialLogs);
  const [areaFilter, setAreaFilter] = useState<"all" | AuditLogArea>("all");
  const [actionFilter, setActionFilter] = useState<"all" | AuditLogAction>("all");
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/audit", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { ok?: boolean; logs?: AuditLogEntry[] };
      if (data.ok && Array.isArray(data.logs)) setLogs(data.logs);
    } finally {
      setRefreshing(false);
    }
  };

  const filtered = useMemo(() => {
    return logs.filter((entry) => {
      if (areaFilter !== "all" && entry.area !== areaFilter) return false;
      if (actionFilter !== "all" && entry.action !== actionFilter) return false;
      return true;
    });
  }, [logs, areaFilter, actionFilter]);

  return (
    <SpotlightCard
      spotlightColor="rgba(105, 190, 255, 0.14)"
      borderColor="rgba(255, 255, 255, 0.14)"
      className="p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-400/35 flex items-center justify-center text-sky-300">
            <ClipboardList className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-white">
              บันทึกกิจกรรมผู้ใช้ &amp; แอดมิน ({logs.length})
            </h2>
            <p className="text-[11.5px] text-[#94a3b8]">
              ตรวจสอบประวัติการสร้าง แก้ไข และลบ (รวมถึงรายการเสนอเกมที่ผู้ใช้ลบเอง) แสดงทั้งรหัสและชื่อสัตว์นิรนาม
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handleRefresh()}
          disabled={refreshing}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-xs font-semibold text-white transition cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#69beff] ${refreshing ? "animate-spin" : ""}`} />
          <span>รีเฟรช Log</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ["all", "ทุกหมวด"],
              ["request", "เสนอม็อด"],
              ["board_post", "โพสต์บอร์ด"],
              ["board_comment", "คอมเมนต์"],
              ["bug", "แจ้งบั๊ก"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setAreaFilter(id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition cursor-pointer ${
                areaFilter === id
                  ? "bg-white text-slate-950 border-white"
                  : "bg-white/[0.04] text-white/70 border-white/10 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ["all", "ทุกการกระทำ"],
              ["create", "สร้างใหม่"],
              ["edit", "แก้ไข"],
              ["delete", "ลบรายการ"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActionFilter(id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition cursor-pointer ${
                actionFilter === id
                  ? "bg-indigo-500 text-white border-indigo-400"
                  : "bg-white/[0.04] text-white/70 border-white/10 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center text-xs text-[#7c85a6]">
          ยังไม่มีบันทึกกิจกรรมในหมวดที่เลือก
        </div>
      ) : (
        <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
          {filtered.map((entry) => {
            const area = AREA_META[entry.area] || AREA_META.request;
            const act = ACTION_META[entry.action] || ACTION_META.create;
            const fallbackPersona = deriveGuestPersona(entry.actorCode || entry.id);
            const emoji = entry.actorEmoji || (entry.actorType === "guest" ? fallbackPersona.emoji : undefined);
            const color = entry.actorColor || fallbackPersona.color;

            return (
              <div
                key={entry.id}
                className="rounded-2xl border border-white/[0.08] bg-black/35 p-3.5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10.5px] font-bold ${act.badge}`}
                    >
                      {act.icon}
                      <span>{act.label}</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10.5px] font-semibold ${area.badge}`}
                    >
                      {area.icon}
                      <span>{area.label}</span>
                    </span>
                    <span className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-white/[0.05] text-white/65">
                      {entry.targetId}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-white/45">
                    {formatDateTime(entry.createdAt)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-white/50">ผู้ทำรายการ:</span>
                  {entry.actorType === "admin" ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200 font-bold text-[11px]">
                      <ShieldCheck className="w-3 h-3" />
                      <span>{entry.actorName} (ADMIN)</span>
                    </span>
                  ) : entry.actorType === "google" ? (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.08] border border-white/15 text-white font-semibold text-[11px]">
                      <span>{entry.actorName}</span>
                      <span className="font-mono text-[10px] text-white/50">({entry.actorCode})</span>
                    </span>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold"
                      style={{
                        backgroundColor: `${color}1a`,
                        borderColor: `${color}48`,
                        color,
                      }}
                    >
                      <span>{emoji}</span>
                      <span>{entry.actorName}</span>
                      <span className="font-mono text-[10px] text-white/60">({entry.actorCode})</span>
                    </span>
                  )}
                </div>

                <div className="text-xs sm:text-[13px] font-semibold text-white">
                  {entry.targetLabel}
                </div>
                {entry.summary && (
                  <p className="text-xs text-white/72 leading-relaxed whitespace-pre-wrap">
                    {entry.summary}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </SpotlightCard>
  );
}
