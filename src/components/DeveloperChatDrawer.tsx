"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  FileText,
  Lock,
  MessageCircle,
  Paperclip,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { DevChatAttachment, DevChatThread } from "@/data/types";
import { MODS } from "@/data/mods";
import { SITE_CONFIG } from "@/data/site";
import { getOrCreateGuestIdentity, type PersistentGuestIdentity } from "@/lib/guestIdentity";
import { formatFileSize, prepareChatAttachment } from "@/lib/chatAttachments";
import { playUiSound } from "@/lib/soundEffects";
import { useUserAuth } from "./UserAuthProvider";
import GradientASCII from "./reactbits/GradientASCII";

interface OpenChatDetail {
  modSlug?: string;
}

function formatChatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString("th-TH", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

/**
 * Spacious Private Developer Chat Modal powered by React Bits <GradientASCII /> WebGL2 Backdrop
 * - Supports text + image + file attachments (click, drag-and-drop, or Ctrl+V screenshot paste)
 * - Balanced single-row composer proportions
 * - Closes cleanly on outside click or Escape
 */
export function DeveloperChatDrawer() {
  const { user, profile, configured } = useUserAuth();
  const [open, setOpen] = useState(false);
  const [contextModSlug, setContextModSlug] = useState<string | null>(null);
  const [guest, setGuest] = useState<PersistentGuestIdentity | null>(null);
  const [thread, setThread] = useState<DevChatThread | null>(null);
  const [input, setInput] = useState("");
  const [pendingAttachment, setPendingAttachment] = useState<DevChatAttachment | null>(null);
  const [zoomImg, setZoomImg] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [draggingOver, setDraggingOver] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const listEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setGuest(getOrCreateGuestIdentity());
  }, []);

  const fetchThread = useCallback(
    async (silent = false) => {
      const g = guest || getOrCreateGuestIdentity();
      if (!silent) setLoading(true);
      try {
        const qs = user ? "" : `?guestId=${encodeURIComponent(g.guestId)}`;
        const res = await fetch(`/api/chat${qs}`, { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { ok?: boolean; thread?: DevChatThread | null };
        if (data.ok) {
          setThread(data.thread || null);
          if (data.thread && data.thread.unreadByUser > 0) {
            void fetch("/api/chat", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                action: "mark_read",
                reader: "user",
                guestId: g.guestId,
              }),
            });
          }
        }
      } catch {
        // ignore network hiccup
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [guest, user]
  );

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<OpenChatDetail | undefined>).detail;
      if (detail?.modSlug) {
        setContextModSlug(detail.modSlug);
      }
      setOpen(true);
      playUiSound("drawer_open");
      setError(null);
    };
    window.addEventListener("matareal-open-chat", onOpen);
    return () => window.removeEventListener("matareal-open-chat", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    void fetchThread(false);
    const id = window.setInterval(() => {
      void fetchThread(true);
    }, 4500);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 160);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(focusTimer);
    };
  }, [open, fetchThread]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomImg) setZoomImg(null);
        else setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, zoomImg]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (!open) return;
    listEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [open, thread?.messages.length]);

  const handleFileSelect = async (file: File | null | undefined) => {
    if (!file) return;
    setError(null);
    try {
      const prepared = await prepareChatAttachment(file);
      playUiSound("file_drop");
      setPendingAttachment(prepared);
    } catch (err) {
      playUiSound("error_alert");
      setError(err instanceof Error ? err.message : "ไม่สามารถอ่านไฟล์นี้ได้");
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of Array.from(items)) {
      if (item.kind === "file") {
        const f = item.getAsFile();
        if (f) {
          e.preventDefault();
          void handleFileSelect(f);
          break;
        }
      }
    }
  };

  const handleSend = async () => {
    const text = input.trim();
    if ((!text && !pendingAttachment) || sending) return;
    setSending(true);
    setError(null);

    const g = guest || getOrCreateGuestIdentity();
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "user_send",
          text,
          attachment: pendingAttachment || undefined,
          guestId: g.guestId,
          modSlug: contextModSlug || undefined,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        thread?: DevChatThread;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || "ส่งข้อความไม่สำเร็จ");
        return;
      }
      if (data.thread) setThread(data.thread);
      playUiSound("chat_send");
      setInput("");
      setPendingAttachment(null);
      setContextModSlug(null);
    } catch {
      setError("เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง");
    } finally {
      setSending(false);
    }
  };

  const activeMod = contextModSlug ? MODS.find((m) => m.slug === contextModSlug) : null;
  const userDisplayName = user ? profile.displayName || user.name : guest?.name || "ผู้เยี่ยมชม";
  const userAvatar = user ? profile.customAvatar || user.picture : undefined;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onPointerDown={(e) => {
            if (zoomImg) return;
            if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
              setOpen(false);
            }
          }}
          className="fixed inset-0 z-50 bg-[#04030c]/72 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <motion.section
            ref={panelRef}
            role="dialog"
            aria-label="แชทส่วนตัวถึงผู้พัฒนา MaTaReaL"
            onPaste={handlePaste}
            onDragOver={(e) => {
              e.preventDefault();
              if (!draggingOver) setDraggingOver(true);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setDraggingOver(false);
              }
            }}
            onDrop={(e) => {
              e.preventDefault();
              setDraggingOver(false);
              void handleFileSelect(e.dataTransfer.files?.[0]);
            }}
            initial={{ opacity: 0, y: 26, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 330, damping: 28 }}
            className="relative w-full max-w-[780px] h-[min(85vh,700px)] rounded-[30px] border border-[#efa5ff]/28 bg-[#090617] shadow-[0_40px_120px_rgba(0,0,0,0.92),0_0_90px_-24px_rgba(120,72,222,0.55),inset_0_1px_0_rgba(246,248,255,0.22)] flex flex-col overflow-hidden"
          >
            {/* Full-Bleed React Bits <GradientASCII /> Live WebGL2 Horizon Backdrop */}
            <div className="pointer-events-none absolute inset-0 z-0">
              <GradientASCII
                colors={["#4022b4", "#f6f8ff", "#efa5ff", "#7848de"]}
                shape="horizon"
                characters=" =+xX0S8#@"
                cellSize={18}
                density={0.8}
                glow={0.85}
                speed={0.3}
                className="w-full h-full opacity-85"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,7,26,0.72) 0%, rgba(10,7,26,0.52) 48%, rgba(8,6,20,0.84) 100%)",
                }}
              />
            </div>

            {/* Foreground Chat UI */}
            <div className="relative z-10 flex flex-col h-full">
              {/* Top Header */}
              <div className="px-5 sm:px-6 py-4 border-b border-white/[0.12] bg-[#0b0720]/55 backdrop-blur-xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative w-12 h-12 shrink-0">
                    <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-[#efa5ff]/70 shadow-[0_0_24px_rgba(120,72,222,0.65)]">
                      <Image
                        src={SITE_CONFIG.logoPath}
                        alt="MaTaReaL"
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <span
                      title="ออนไลน์"
                      className="pointer-events-none absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-2 ring-[#0b0720] shadow-[0_0_10px_#34d399]"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-base sm:text-lg font-bold text-white truncate">
                        แชทส่วนตัวถึง MaTaReaL
                      </h2>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">
                        <Lock className="w-2.5 h-2.5" />
                        ส่วนตัว 1:1
                      </span>
                    </div>
                    <p className="text-xs text-[#d6d0f2]/80 truncate">
                      ส่งข้อความ แนบรูปภาพ หรือไฟล์ถึงผู้พัฒนาได้โดยตรง
                    </p>
                  </div>
                </div>

                <span className="text-[11px] text-white/45 hidden sm:inline shrink-0">
                  คลิกพื้นที่ว่างเพื่อปิด
                </span>
              </div>

              {/* Active Sender Identity Strip */}
              <div className="px-5 sm:px-6 py-2.5 border-b border-white/[0.09] bg-[#0b0720]/40 backdrop-blur-md flex items-center justify-between gap-3 text-xs">
                {user ? (
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative w-6 h-6 shrink-0">
                      {userAvatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={userAvatar}
                          alt={userDisplayName}
                          className="w-6 h-6 rounded-full object-cover ring-1 ring-[#efa5ff]/60"
                        />
                      ) : (
                        <span className="w-6 h-6 rounded-full bg-[#7848de]/40 text-white text-[11px] font-bold flex items-center justify-center">
                          {userDisplayName.slice(0, 1).toUpperCase()}
                        </span>
                      )}
                      <span className="pointer-events-none absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-[1.5px] ring-[#0b0720]" />
                    </div>
                    <span className="text-white/65 shrink-0">คุยในชื่อ</span>
                    <span className="font-bold text-white truncate">{userDisplayName}</span>
                    <span className="hidden sm:inline text-[11px] text-[#d8b4fe]/80 truncate">
                      ({user.email})
                    </span>
                  </div>
                ) : guest ? (
                  <div className="flex items-center justify-between gap-2 w-full min-w-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-semibold truncate backdrop-blur-md"
                        style={{
                          backgroundColor: `${guest.color}22`,
                          borderColor: `${guest.color}60`,
                          color: guest.color,
                        }}
                      >
                        <span aria-hidden="true">{guest.emoji}</span>
                        <span className="truncate">{guest.name}</span>
                      </span>
                      <span className="text-[11px] text-white/55 shrink-0">ชื่อประจำเครื่องนี้</span>
                    </div>
                    {configured && (
                      <Link
                        href="/account"
                        onClick={() => setOpen(false)}
                        className="text-xs font-semibold text-[#efa5ff] hover:text-white hover:underline shrink-0 transition"
                      >
                        ล็อกอินด้วย Google
                      </Link>
                    )}
                  </div>
                ) : null}
              </div>

              {/* Optional Game Context Chip */}
              {activeMod && (
                <div className="px-5 sm:px-6 py-2 bg-[#4022b4]/35 border-b border-[#efa5ff]/25 backdrop-blur-md flex items-center justify-between gap-2 text-xs text-[#f3e8ff]">
                  <span className="truncate">
                    หัวข้อเกม: <strong className="text-white">{activeMod.gameTitle}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setContextModSlug(null)}
                    className="text-[11px] text-white/65 hover:text-white cursor-pointer shrink-0"
                  >
                    ล้างหัวข้อ
                  </button>
                </div>
              )}

              {/* Messages Feed */}
              <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-4">
                {loading && !thread ? (
                  <div className="h-full flex items-center justify-center text-sm text-[#ddd6fe]">
                    กำลังโหลดบทสนทนา...
                  </div>
                ) : !thread || thread.messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center px-6 space-y-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-[#7848de]/30 border border-[#efa5ff]/45 backdrop-blur-xl flex items-center justify-center text-[#f6f8ff] shadow-[0_0_32px_rgba(120,72,222,0.5)]">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5 max-w-sm">
                      <p className="text-base font-bold text-white drop-shadow">
                        ทักหา MaTaReaL ได้เลย
                      </p>
                      <p className="text-xs sm:text-sm text-[#e9e4ff]/80 leading-relaxed">
                        พิมพ์ข้อความ แนบรูปภาพ (กด Ctrl+V วางได้) หรือส่งไฟล์ถึงผู้พัฒนาได้ทันที
                      </p>
                    </div>
                  </div>
                ) : (
                  thread.messages.map((msg) => {
                    const isMine = msg.sender === "user";
                    const relatedMod = msg.modSlug
                      ? MODS.find((m) => m.slug === msg.modSlug)
                      : null;
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.16 }}
                        className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}
                      >
                        <div className="flex items-center gap-1.5 mb-1 px-1.5 text-[11px] text-[#e2dbfa]/75">
                          {!isMine && (
                            <span className="inline-flex items-center gap-1 font-bold text-[#efa5ff]">
                              <Sparkles className="w-3 h-3" />
                              MaTaReaL
                            </span>
                          )}
                          {isMine && <span className="font-medium">{msg.senderName}</span>}
                          <span>·</span>
                          <span>{formatChatTime(msg.createdAt)}</span>
                        </div>

                        <div
                          className={`max-w-[82%] sm:max-w-[74%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words backdrop-blur-xl space-y-2 ${
                            isMine
                              ? "rounded-br-md bg-gradient-to-br from-[#4022b4]/92 via-[#6c3ae0]/92 to-[#8b5cf6]/92 border border-[#efa5ff]/40 text-white shadow-[0_14px_34px_-10px_rgba(120,72,222,0.75)]"
                              : "rounded-bl-md bg-[#0e0a24]/82 border border-white/18 text-[#f6f8ff] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.65)]"
                          }`}
                        >
                          {relatedMod && (
                            <div className="pb-1.5 border-b border-white/20 text-[11px] font-semibold text-[#f5d0fe]">
                              เกม: {relatedMod.gameTitle}
                            </div>
                          )}

                          {msg.attachment &&
                            (msg.attachment.kind === "image" ? (
                              <button
                                type="button"
                                onClick={() => setZoomImg(msg.attachment!.dataUrl)}
                                className="block rounded-xl overflow-hidden border border-white/20 bg-black/40 cursor-zoom-in"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={msg.attachment.dataUrl}
                                  alt={msg.attachment.name}
                                  className="max-h-60 max-w-full w-auto object-contain"
                                />
                              </button>
                            ) : (
                              <a
                                href={msg.attachment.dataUrl}
                                download={msg.attachment.name}
                                className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-black/30 hover:bg-black/45 border border-white/18 transition"
                              >
                                <FileText className="w-4 h-4 text-[#efa5ff] shrink-0" />
                                <div className="min-w-0 flex-1 text-left">
                                  <div className="text-xs font-semibold text-white truncate">
                                    {msg.attachment.name}
                                  </div>
                                  <div className="text-[10px] text-white/60 font-mono">
                                    {formatFileSize(msg.attachment.size)}
                                  </div>
                                </div>
                                <Download className="w-3.5 h-3.5 text-white/80 shrink-0" />
                              </a>
                            ))}

                          {msg.text && <div>{msg.text}</div>}
                        </div>
                      </motion.div>
                    );
                  })
                )}
                <div ref={listEndRef} />
              </div>

              {error && (
                <div className="mx-5 sm:mx-6 mb-2 px-3.5 py-2 rounded-xl bg-rose-500/20 border border-rose-400/45 backdrop-blur-md text-xs text-rose-100">
                  {error}
                </div>
              )}

              {/* Pending Attachment Preview Bar */}
              {pendingAttachment && (
                <div className="mx-4 sm:mx-5 mb-2 px-3 py-2 rounded-2xl bg-[#160f30]/90 border border-[#efa5ff]/35 backdrop-blur-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {pendingAttachment.kind === "image" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={pendingAttachment.dataUrl}
                        alt={pendingAttachment.name}
                        className="w-10 h-10 rounded-lg object-cover border border-white/20 shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-[#7848de]/30 border border-[#efa5ff]/40 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4 text-[#efa5ff]" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">
                        {pendingAttachment.name}
                      </p>
                      <p className="text-[10.5px] text-white/55 font-mono">
                        {formatFileSize(pendingAttachment.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingAttachment(null)}
                    aria-label="ลบไฟล์แนบ"
                    className="p-1.5 rounded-lg bg-white/[0.06] hover:bg-rose-500/25 text-white/75 hover:text-rose-200 transition cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Balanced Single-Row Composer with Image & File Attach */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void handleSend();
                }}
                className="px-4 sm:px-5 py-3.5 border-t border-white/[0.12] bg-[#090617]/80 backdrop-blur-xl"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,.zip,.7z,.rar,.txt,.log,.json,.csv,.pdf,.ini,.cfg"
                  onChange={(e) => void handleFileSelect(e.target.files?.[0])}
                  className="hidden"
                />
                <div className="flex items-center gap-2 rounded-2xl bg-white/[0.07] border border-white/16 focus-within:border-[#efa5ff]/70 px-2 py-1.5 transition">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title="แนบรูปภาพหรือไฟล์ (ไม่เกิน 2 MB) หรือกด Ctrl+V วางรูป"
                    aria-label="แนบรูปภาพหรือไฟล์"
                    className="w-10 h-10 rounded-xl bg-white/[0.06] hover:bg-white/[0.15] text-[#e9d5ff] hover:text-white flex items-center justify-center transition cursor-pointer shrink-0"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>

                  <textarea
                    ref={inputRef}
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void handleSend();
                      }
                    }}
                    placeholder="พิมพ์ข้อความ หรือแนบรูป/ไฟล์ (Ctrl+V วางรูปได้)..."
                    className="flex-1 resize-none max-h-28 py-2 px-1.5 bg-transparent text-sm text-white placeholder:text-[#c7c0e6]/60 outline-none leading-snug"
                  />

                  <button
                    type="submit"
                    disabled={sending || (!input.trim() && !pendingAttachment)}
                    aria-label="ส่งข้อความ"
                    className="px-4 h-10 rounded-xl bg-gradient-to-r from-[#4022b4] via-[#7848de] to-[#c084fc] border border-[#f6f8ff]/35 text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-[0_8px_24px_-6px_rgba(120,72,222,0.85)] hover:brightness-110 active:scale-95 transition disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">ส่ง</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.section>

          {/* Fullscreen Image Lightbox */}
          {zoomImg && (
            <div
              onClick={() => setZoomImg(null)}
              className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={zoomImg}
                alt="ภาพขยาย"
                className="max-h-[88vh] max-w-[92vw] rounded-2xl border border-white/20 object-contain"
              />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
