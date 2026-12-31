"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  FileText,
  Mail,
  MessageCircle,
  Paperclip,
  RefreshCw,
  Send,
  Sparkles,
  Trash2,
  UserCheck,
} from "lucide-react";
import type { DevChatAttachment, DevChatThread } from "@/data/types";
import { MODS } from "@/data/mods";
import { formatFileSize, prepareChatAttachment } from "@/lib/chatAttachments";
import { playUiSound } from "@/lib/soundEffects";
import { UserProfileCardTrigger } from "./UserProfileCardTrigger";
import SpotlightCard from "./reactbits/SpotlightCard";

interface AdminChatPanelProps {
  initialThreads: DevChatThread[];
  onUnreadChange?: (unread: number) => void;
}

function formatFullTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString("th-TH", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export function AdminChatPanel({ initialThreads, onUnreadChange }: AdminChatPanelProps) {
  const [threads, setThreads] = useState<DevChatThread[]>(initialThreads);
  const [selectedId, setSelectedId] = useState<string | null>(initialThreads[0]?.id || null);
  const [replyText, setReplyText] = useState("");
  const [pendingAttachment, setPendingAttachment] = useState<DevChatAttachment | null>(null);
  const [zoomImg, setZoomImg] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedThread = useMemo(
    () => threads.find((t) => t.id === selectedId) || threads[0] || null,
    [threads, selectedId]
  );

  useEffect(() => {
    const total = threads.reduce((sum, t) => sum + (t.unreadByAdmin || 0), 0);
    onUnreadChange?.(total);
  }, [threads, onUnreadChange]);

  const refreshThreads = useCallback(
    async (silent = false) => {
      if (!silent) setRefreshing(true);
      try {
        const res = await fetch("/api/chat?scope=admin", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as {
          ok?: boolean;
          threads?: DevChatThread[];
        };
        if (data.ok && Array.isArray(data.threads)) {
          setThreads(data.threads);
          if (!selectedId && data.threads[0]) {
            setSelectedId(data.threads[0].id);
          }
        }
      } catch {
        // ignore network error
      } finally {
        if (!silent) setRefreshing(false);
      }
    },
    [selectedId]
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      void refreshThreads(true);
    }, 5000);
    return () => window.clearInterval(id);
  }, [refreshThreads]);

  // Mark selected thread read by admin when opened
  useEffect(() => {
    if (!selectedThread || !selectedThread.unreadByAdmin) return;
    const targetId = selectedThread.id;
    setThreads((prev) =>
      prev.map((t) => (t.id === targetId ? { ...t, unreadByAdmin: 0 } : t))
    );
    void fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "mark_read",
        reader: "admin",
        threadId: targetId,
      }),
    });
  }, [selectedThread]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [selectedThread?.id, selectedThread?.messages.length]);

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

  const handleReply = async () => {
    if (!selectedThread || (!replyText.trim() && !pendingAttachment) || sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "admin_reply",
          threadId: selectedThread.id,
          text: replyText.trim(),
          attachment: pendingAttachment || undefined,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        thread?: DevChatThread;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.thread) {
        setError(data.error || "ส่งคำตอบไม่สำเร็จ");
        return;
      }
      setThreads((prev) =>
        prev.map((t) => (t.id === data.thread!.id ? data.thread! : t))
      );
      playUiSound("chat_send");
      setReplyText("");
      setPendingAttachment(null);
    } catch {
      setError("เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ");
    } finally {
      setSending(false);
    }
  };

  const handleDeleteThread = async (threadId: string) => {
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "admin_delete", threadId }),
      });
      if (!res.ok) return;
      setThreads((prev) => prev.filter((t) => t.id !== threadId));
      if (selectedId === threadId) {
        setSelectedId((prevSelected) => {
          if (prevSelected !== threadId) return prevSelected;
          const remaining = threads.filter((t) => t.id !== threadId);
          return remaining[0]?.id || null;
        });
      }
    } catch {
      // ignore
    }
  };

  return (
    <SpotlightCard
      spotlightColor="rgba(105, 190, 255, 0.14)"
      borderColor="rgba(255, 255, 255, 0.14)"
      className="p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#0070d1]/20 border border-[#69beff]/35 flex items-center justify-center text-[#7fd2ff]">
            <MessageCircle className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-white">
              กล่องแชทจากผู้ใช้ ({threads.length})
            </h2>
            <p className="text-[11.5px] text-[#94a3b8]">
              อ่านและตอบกลับข้อความจากผู้ใช้ได้ทันที · อัปเดตอัตโนมัติทุก 5 วินาที
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void refreshThreads(false)}
          disabled={refreshing}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-xs font-semibold text-white transition cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#69beff] ${refreshing ? "animate-spin" : ""}`} />
          <span>รีเฟรช</span>
        </button>
      </div>

      {threads.length === 0 ? (
        <div className="py-16 text-center space-y-2 text-sm text-[#8d94b2]">
          <MessageCircle className="w-8 h-8 mx-auto text-white/25" />
          <p className="font-semibold text-white/80">ยังไม่มีข้อความแชทจากผู้ใช้</p>
          <p className="text-xs text-[#7c85a6]">
            เมื่อผู้ใช้กด &ldquo;ติดต่อผู้พัฒนา&rdquo; แล้วส่งข้อความ รายการจะขึ้นมาที่นี่ทันที
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[520px]">
          {/* Left 4 cols: Thread List */}
          <div className="lg:col-span-4 space-y-2 max-h-[540px] overflow-y-auto pr-1">
            {threads.map((t) => {
              const active = selectedThread?.id === t.id;
              const lastMsg = t.messages[t.messages.length - 1];
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedId(t.id)}
                  className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer ${
                    active
                      ? "bg-[#0070d1]/20 border-[#69beff]/55 shadow-[0_10px_28px_-12px_rgba(56,189,248,0.6)]"
                      : "bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.08]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {!t.isGuest && t.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={t.avatar}
                          alt=""
                          className="w-8 h-8 rounded-full object-cover ring-1 ring-white/20 shrink-0"
                        />
                      ) : (
                        <span
                          className="w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 border"
                          style={{
                            backgroundColor: `${t.guestColor || "#38bdf8"}20`,
                            borderColor: `${t.guestColor || "#38bdf8"}50`,
                          }}
                        >
                          {t.isGuest ? t.guestEmoji || "🦫" : t.displayName.slice(0, 1).toUpperCase()}
                        </span>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white truncate">
                            {t.displayName}
                          </span>
                          {!t.isGuest && (
                            <UserCheck className="w-3 h-3 text-[#69beff] shrink-0" />
                          )}
                        </div>
                        <p className="text-[10.5px] text-[#8d94b2] truncate">
                          {t.isGuest ? "ผู้เยี่ยมชม (ชื่อสุ่มประจำเครื่อง)" : t.email || "สมาชิก Google"}
                        </p>
                      </div>
                    </div>

                    {t.unreadByAdmin > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold shrink-0">
                        {t.unreadByAdmin}
                      </span>
                    )}
                  </div>

                  {lastMsg && (
                    <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
                      <p className="text-[#b8c0dc] truncate">
                        {lastMsg.sender === "admin" ? "คุณ: " : ""}
                        {lastMsg.text}
                      </p>
                      <span className="text-[10px] text-[#64748b] shrink-0">
                        {formatFullTime(t.updatedAt)}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right 8 cols: Active Thread Conversation & Reply Box */}
          {selectedThread && (
            <div className="lg:col-span-8 rounded-2xl border border-white/[0.1] bg-[#060914]/80 flex flex-col overflow-hidden max-h-[540px]">
              {/* Conversation Header with Real Account Info or Funny Guest Badge */}
              <div className="px-4 py-3 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3 bg-white/[0.02]">
                <div className="flex items-center gap-2.5 min-w-0">
                  {selectedThread.isGuest ? (
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold"
                      style={{
                        backgroundColor: `${selectedThread.guestColor || "#38bdf8"}1c`,
                        borderColor: `${selectedThread.guestColor || "#38bdf8"}50`,
                        color: selectedThread.guestColor || "#7fd2ff",
                      }}
                    >
                      <span>{selectedThread.guestEmoji || "🦫"}</span>
                      <span>{selectedThread.displayName}</span>
                    </span>
                  ) : (
                    <UserProfileCardTrigger
                      userId={selectedThread.userId}
                      fallbackName={selectedThread.displayName}
                      fallbackAvatar={selectedThread.avatar}
                      className="text-sm font-bold text-white"
                    />
                  )}

                  {!selectedThread.isGuest && selectedThread.email && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] text-[#94a3b8]">
                      <Mail className="w-3 h-3 text-[#69beff]" />
                      <span>{selectedThread.email}</span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => void handleDeleteThread(selectedThread.id)}
                  title="ลบห้องแชทนี้"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/[0.05] hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/40 text-[11px] font-semibold text-white/70 hover:text-rose-200 transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>ลบแชท</span>
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {selectedThread.messages.map((msg) => {
                  const isAdminMsg = msg.sender === "admin";
                  const relatedMod = msg.modSlug ? MODS.find((m) => m.slug === msg.modSlug) : null;
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex flex-col ${isAdminMsg ? "items-end" : "items-start"}`}
                    >
                      <div className="flex items-center gap-1.5 mb-1 px-1 text-[10.5px] text-[#8d94b2]">
                        {isAdminMsg ? (
                          <span className="inline-flex items-center gap-1 font-bold text-amber-300">
                            <Sparkles className="w-2.5 h-2.5" />
                            MaTaReaL (คุณ)
                          </span>
                        ) : (
                          <span className="font-semibold text-white/85">{msg.senderName}</span>
                        )}
                        <span>·</span>
                        <span>{formatFullTime(msg.createdAt)}</span>
                      </div>

                      <div
                        className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap break-words space-y-2 ${
                          isAdminMsg
                            ? "rounded-br-md bg-gradient-to-br from-[#0284c7] via-[#2563eb] to-[#4f46e5] text-white"
                            : "rounded-bl-md bg-white/[0.08] border border-white/12 text-[#eef2ff]"
                        }`}
                      >
                        {relatedMod && (
                          <div className="pb-1 border-b border-white/15 text-[10.5px] font-semibold text-[#7fd2ff]">
                            มาจากหน้าเกม: {relatedMod.gameTitle}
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
                                className="max-h-56 max-w-full w-auto object-contain"
                              />
                            </button>
                          ) : (
                            <a
                              href={msg.attachment.dataUrl}
                              download={msg.attachment.name}
                              className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-black/30 hover:bg-black/45 border border-white/18 transition"
                            >
                              <FileText className="w-4 h-4 text-[#7fd2ff] shrink-0" />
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
                })}
                <div ref={messagesEndRef} />
              </div>

              {error && (
                <div className="mx-4 mb-2 px-3 py-1.5 rounded-xl bg-rose-500/15 border border-rose-400/35 text-xs text-rose-200">
                  {error}
                </div>
              )}

              {pendingAttachment && (
                <div className="mx-3 mb-2 px-3 py-2 rounded-xl bg-white/[0.06] border border-[#69beff]/35 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    {pendingAttachment.kind === "image" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={pendingAttachment.dataUrl}
                        alt={pendingAttachment.name}
                        className="w-9 h-9 rounded-lg object-cover border border-white/20 shrink-0"
                      />
                    ) : (
                      <FileText className="w-4 h-4 text-[#7fd2ff] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">
                        {pendingAttachment.name}
                      </p>
                      <p className="text-[10px] text-white/55 font-mono">
                        {formatFileSize(pendingAttachment.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingAttachment(null)}
                    className="p-1.5 rounded-lg bg-white/[0.06] hover:bg-rose-500/25 text-white/75 hover:text-rose-200 transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Admin Reply Composer (Supports Text + Drag-and-Drop Image/File + Ctrl+V Paste) */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void handleReply();
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  void handleFileSelect(e.dataTransfer.files?.[0]);
                }}
                onPaste={(e) => {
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
                }}
                className="p-3 border-t border-white/[0.08] bg-black/40"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,.zip,.7z,.rar,.txt,.log,.json,.csv,.pdf,.ini,.cfg"
                  onChange={(e) => void handleFileSelect(e.target.files?.[0])}
                  className="hidden"
                />
                <div className="flex items-center gap-2 rounded-xl bg-white/[0.06] border border-white/12 focus-within:border-[#69beff]/65 px-2 py-1.5 transition">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title="แนบรูปภาพหรือไฟล์ (ไม่เกิน 2 MB)"
                    className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.15] text-[#7fd2ff] flex items-center justify-center transition cursor-pointer shrink-0"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <textarea
                    rows={1}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void handleReply();
                      }
                    }}
                    placeholder={`ตอบกลับ ${selectedThread.displayName} (แนบภาพ/ไฟล์หรือ Ctrl+V ได้)...`}
                    className="flex-1 resize-none max-h-28 py-1.5 px-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-[#7c85a6] outline-none leading-snug"
                  />
                  <button
                    type="submit"
                    disabled={sending || (!replyText.trim() && !pendingAttachment)}
                    className="px-4 h-9 rounded-lg bg-gradient-to-r from-[#06b6d4] via-[#2563eb] to-[#7c3aed] text-white text-xs font-bold inline-flex items-center gap-1.5 hover:brightness-110 active:scale-95 transition disabled:opacity-45 cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>ส่งคำตอบ</span>
                  </button>
                </div>
              </form>

              {zoomImg && (
                <div
                  onClick={() => setZoomImg(null)}
                  className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={zoomImg}
                    alt="ภาพขยาย"
                    className="max-h-[88vh] max-w-[92vw] rounded-2xl border border-white/20 object-contain"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </SpotlightCard>
  );
}
