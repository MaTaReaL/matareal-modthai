"use client";

import Link from "next/link";
import {
  Bot,
  CalendarClock,
  Clock,
  Crown,
  Download,
  ExternalLink,
  Eye,
  Flame,
  Gamepad2,
  Globe2,
  Laptop,
  MessageSquarePlus,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
  X,
} from "lucide-react";
import { MODS } from "@/data/mods";
import type { AnonymousVisitorProfile } from "@/data/types";
import { deriveGuestPersona } from "@/lib/guestIdentity";

interface VisitorProfileModalProps {
  profile: AnonymousVisitorProfile | null;
  isThisBrowser: boolean;
  togglingOwn: boolean;
  onToggleOwn: (visitorTag: string, currentlyOwn: boolean) => void;
  onClose: () => void;
}

const MOD_TITLE_MAP = new Map(MODS.map((m) => [m.slug, m.gameTitle]));

const AVATAR_GRADIENTS = [
  "from-pink-500 to-rose-600",
  "from-sky-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-violet-500 to-purple-600",
  "from-cyan-500 to-blue-600",
];

export function getVisitorAvatarGradient(visitorTag: string): string {
  let hash = 0;
  for (let i = 0; i < visitorTag.length; i++) {
    hash = (hash * 31 + visitorTag.charCodeAt(i)) >>> 0;
  }
  return AVATAR_GRADIENTS[hash % AVATAR_GRADIENTS.length];
}

export function getVisitorFrequencyLabel(profile: AnonymousVisitorProfile): {
  label: string;
  tone: string;
} {
  if (profile.totalSessions >= 6 || profile.visitDaysCount >= 4) {
    return {
      label: "แฟนพันธุ์แท้ (เข้าบ่อยมาก)",
      tone: "bg-orange-500/20 border-orange-400/45 text-orange-200",
    };
  }
  if (profile.totalSessions >= 2 || profile.visitDaysCount >= 2) {
    return {
      label: "ขาประจำ (แวะกลับมาซ้ำ)",
      tone: "bg-emerald-500/20 border-emerald-400/45 text-emerald-200",
    };
  }
  return {
    label: "ผู้มาใหม่ (เพิ่งเคยเข้า)",
    tone: "bg-violet-500/20 border-violet-400/45 text-violet-200",
  };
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

export function VisitorProfileModal({
  profile,
  isThisBrowser,
  togglingOwn,
  onToggleOwn,
  onClose,
}: VisitorProfileModalProps) {
  if (!profile) return null;

  const isOwn = Boolean(profile.isOwnDevice);
  const freq = getVisitorFrequencyLabel(profile);
  const totalDownloads = profile.modsDownloaded.reduce((s, d) => s + d.count, 0);
  const avatarGrad = getVisitorAvatarGradient(profile.visitorTag);
  const guestPersona = deriveGuestPersona(profile.visitorTag);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#110d17] border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.8),0_0_40px_rgba(56,189,248,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Profile Header */}
        <div className="sticky top-0 z-10 px-5 py-4 bg-[#110d17]/95 backdrop-blur-xl border-b border-white/10 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative shrink-0">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${avatarGrad} flex items-center justify-center text-2xl shadow-lg`}
                title={`${guestPersona.name} (${profile.visitorTag})`}
              >
                {guestPersona.emoji}
              </div>
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[#110d17] ${
                  profile.isOnline
                    ? "bg-emerald-400 shadow-[0_0_10px_#34d399]"
                    : "bg-[#6f677a]"
                }`}
              />
            </div>

            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="text-base font-bold"
                  style={{ color: guestPersona.color }}
                >
                  {guestPersona.name}
                </span>
                <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-white/[0.07] border border-white/12 text-white/80">
                  {profile.visitorTag}
                </span>
                {profile.isOnline ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-emerald-200 text-[10px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    กำลังออนไลน์ตอนนี้
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[#94A3B8] text-[10px]">
                    ออฟไลน์ · เห็นล่าสุด {profile.lastSeenLabel}
                  </span>
                )}
                {isOwn && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/45 text-amber-200 text-[10px] font-bold">
                    <Crown className="w-3 h-3" />
                    {isThisBrowser ? "เครื่องนี้ (เรา)" : "เครื่องเราเอง"}
                  </span>
                )}
                {profile.isSuspectedBot && (
                  <span
                    title={profile.botReason || "น่าสงสัยบอทจากต่างประเทศ"}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/20 border border-orange-400/50 text-orange-200 text-[10px] font-bold"
                  >
                    <Bot className="w-3 h-3" />
                    น่าสงสัยบอท
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-bold ${freq.tone}`}
                >
                  {profile.totalSessions >= 2 ? (
                    <Flame className="w-3 h-3" />
                  ) : (
                    <Sparkles className="w-3 h-3" />
                  )}
                  {freq.label}
                </span>
                {totalDownloads > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-500/15 border border-sky-400/35 text-sky-200 text-[10px] font-bold">
                    <Download className="w-3 h-3" />
                    นักโหลดม็อด
                  </span>
                )}
                {profile.requestsSubmitted.length > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#38BDF8]/18 border border-[#38BDF8]/40 text-[#ff9ac0] text-[10px] font-bold">
                    <MessageSquarePlus className="w-3 h-3" />
                    เคยเสนอเกม ({profile.requestsSubmitted.length})
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/15 text-[#CBD5E1] hover:text-white transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {profile.isSuspectedBot && (
            <div className="rounded-2xl px-4 py-2.5 bg-orange-500/12 border border-orange-400/40 flex items-center gap-2.5 text-xs text-orange-200">
              <Bot className="w-4 h-4 text-orange-300 shrink-0" />
              <span>
                <strong>ติดแท็กน่าสงสัยบอท:</strong> {profile.botReason || "เข้าจากต่างประเทศและไม่มีการโต้ตอบ"}
              </span>
            </div>
          )}

          {/* Live Current Page Banner */}
          <div className="rounded-2xl p-3.5 bg-white/[0.035] border border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] text-[#64748B]">
                {profile.isOnline ? "กำลังเปิดดูหน้านี้แบบสดๆ" : "หน้าสุดท้ายที่เปิดดู"}
              </div>
              <Link
                href={profile.currentPath}
                target="_blank"
                className="font-mono text-xs sm:text-sm font-bold text-[#ff8cb6] hover:underline inline-flex items-center gap-1.5 mt-0.5"
              >
                {profile.currentPath}
                <ExternalLink className="w-3 h-3 shrink-0" />
              </Link>
            </div>

            <button
              type="button"
              disabled={togglingOwn}
              onClick={() => onToggleOwn(profile.visitorTag, isOwn)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50 ${
                isOwn
                  ? "bg-amber-400/18 border-amber-300/45 text-amber-200 hover:bg-rose-500/20 hover:border-rose-400/50 hover:text-rose-200"
                  : "bg-white/[0.06] border-white/15 text-[#CBD5E1] hover:bg-amber-400/18 hover:border-amber-300/45 hover:text-amber-200"
              }`}
            >
              <Laptop className="w-3.5 h-3.5" />
              {isOwn ? "ยกเลิกป้ายเครื่องเรา" : "จดจำรหัสนี้เป็นเครื่องเรา"}
            </button>
          </div>

          {/* 4 Key Engagement Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl p-3.5 bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-[#94A3B8]">ความถี่การเข้าเว็บ</div>
              <div className="font-display text-lg font-bold text-white mt-0.5">
                {profile.totalSessions} ครั้ง
              </div>
              <div className="text-[10px] text-emerald-300">{profile.visitDaysCount} วันที่เข้ามา</div>
            </div>
            <div className="rounded-xl p-3.5 bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-[#94A3B8]">เวลารวมทั้งหมด</div>
              <div className="font-display text-lg font-bold text-amber-200 mt-0.5">
                {formatDuration(profile.totalDurationSec)}
              </div>
              <div className="text-[10px] text-[#64748B]">เฉพาะเวลาเปิดแท็บจริง</div>
            </div>
            <div className="rounded-xl p-3.5 bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-[#94A3B8]">เปิดดูทั้งหมด</div>
              <div className="font-display text-lg font-bold text-[#ff8cb6] mt-0.5">
                {profile.totalPageviews} หน้า
              </div>
              <div className="text-[10px] text-[#64748B]">{profile.modsViewed.length} เกมที่สนใจ</div>
            </div>
            <div className="rounded-xl p-3.5 bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-[#94A3B8]">ยอดดาวน์โหลดม็อด</div>
              <div className="font-display text-lg font-bold text-sky-300 mt-0.5">
                {totalDownloads} ครั้ง
              </div>
              <div className="text-[10px] text-[#64748B]">
                {profile.modsDownloaded.length} เกมที่โหลด
              </div>
            </div>
          </div>

          {/* Device, Browser, Referrers & Timeline (Privacy-Safe) */}
          <div className="rounded-2xl p-4 bg-white/[0.025] border border-white/10 grid sm:grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 text-[#CBD5E1]">
              {profile.device === "Mobile" ? (
                <Smartphone className="w-4 h-4 text-sky-300 shrink-0" />
              ) : profile.device === "Tablet" ? (
                <Tablet className="w-4 h-4 text-violet-300 shrink-0" />
              ) : (
                <Monitor className="w-4 h-4 text-[#7DD3FC] shrink-0" />
              )}
              <span>
                <strong>อุปกรณ์:</strong> {profile.device} · {profile.os} ·{" "}
                <span className="text-white font-semibold">{profile.browser}</span>
              </span>
            </div>

            <div className="flex items-center gap-2 text-[#CBD5E1]">
              <Globe2 className="w-4 h-4 text-sky-300 shrink-0" />
              <span className="truncate">
                <strong>ประเทศ / ที่มา:</strong> {profile.country} ·{" "}
                {profile.referrers.slice(0, 2).join(", ") || "เข้าตรง (Direct)"}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[#CBD5E1]">
              <CalendarClock className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>
                <strong>เข้าครั้งแรก:</strong> {profile.firstSeenLabel}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[#CBD5E1]">
              <Clock className="w-4 h-4 text-amber-300 shrink-0" />
              <span>
                <strong>เห็นล่าสุด:</strong> {profile.lastSeenLabel}
              </span>
            </div>
          </div>

          {/* Mod Requests Submitted by This Anonymous User */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-white inline-flex items-center gap-1.5">
              <MessageSquarePlus className="w-4 h-4 text-[#7DD3FC]" />
              ประวัติการส่งคำขอทำม็อดเกม ({profile.requestsSubmitted.length} รายการ)
            </h4>
            {profile.requestsSubmitted.length === 0 ? (
              <div className="text-xs text-[#64748B] px-3.5 py-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                เครื่องนี้ยังไม่เคยส่งคำขอทำม็อดเกมในระบบ
              </div>
            ) : (
              <div className="space-y-2">
                {profile.requestsSubmitted.map((req) => (
                  <div
                    key={req.id}
                    className="px-3.5 py-2.5 rounded-xl bg-white/[0.035] border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-white truncate">{req.gameName}</div>
                      <div className="text-[10px] text-[#94A3B8]">
                        ส่งเมื่อ {req.createdAt} · {req.votes} โหวต
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#38BDF8]/18 border border-[#38BDF8]/40 text-[#ff9ac0] text-[10px] font-bold shrink-0">
                      {req.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Games Viewed & Downloaded */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-white inline-flex items-center gap-1.5">
                <Gamepad2 className="w-4 h-4 text-[#7DD3FC]" />
                เกมที่เคยเปิดดู ({profile.modsViewed.length})
              </h4>
              {profile.modsViewed.length === 0 ? (
                <div className="text-[11px] text-[#64748B] px-3 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  ยังไม่ได้กดเข้าไปดูหน้าเกม
                </div>
              ) : (
                <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                  {profile.modsViewed.map((m) => (
                    <Link
                      key={m.slug}
                      href={`/mods/${m.slug}`}
                      target="_blank"
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] text-[11px] transition"
                    >
                      <span className="text-white font-semibold truncate">
                        {MOD_TITLE_MAP.get(m.slug) || m.slug}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[#ff8cb6] shrink-0">
                        <Eye className="w-3 h-3" />
                        {m.count}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-white inline-flex items-center gap-1.5">
                <Download className="w-4 h-4 text-sky-300" />
                ม็อดที่เคยดาวน์โหลด ({profile.modsDownloaded.length})
              </h4>
              {profile.modsDownloaded.length === 0 ? (
                <div className="text-[11px] text-[#64748B] px-3 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  ยังไม่ได้กดดาวน์โหลดม็อด
                </div>
              ) : (
                <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                  {profile.modsDownloaded.map((m) => (
                    <Link
                      key={m.slug}
                      href={`/mods/${m.slug}`}
                      target="_blank"
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-sky-400/25 text-[11px] transition"
                    >
                      <div className="min-w-0">
                        <div className="text-white font-semibold truncate">
                          {MOD_TITLE_MAP.get(m.slug) || m.slug}
                        </div>
                        <div className="text-[9px] text-sky-200/80">ล่าสุด {m.lastAtLabel}</div>
                      </div>
                      <span className="font-mono text-sky-200 font-bold shrink-0">
                        ×{m.count}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Full Page Visit History */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white">
              หน้าเว็บที่เคยเปิดดูทั้งหมด ({profile.pagesHistory.length} หน้า)
            </h4>
            {profile.pagesHistory.length === 0 ? (
              <div className="text-[11px] text-[#64748B]">ยังไม่มีประวัติหน้าเว็บ</div>
            ) : (
              <div className="rounded-xl border border-white/10 divide-y divide-white/[0.06] max-h-48 overflow-y-auto bg-white/[0.02]">
                {profile.pagesHistory.map((p) => (
                  <div
                    key={p.path}
                    className="px-3.5 py-2 flex items-center justify-between gap-3 text-[11px]"
                  >
                    <span className="font-mono text-[#CBD5E1] truncate">{p.path}</span>
                    <div className="flex items-center gap-3 shrink-0 text-[10px]">
                      <span className="text-[#64748B]">{p.lastAtLabel}</span>
                      <span className="px-1.5 py-0.5 rounded bg-white/[0.08] font-mono text-white font-bold">
                        {p.count} ครั้ง
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
