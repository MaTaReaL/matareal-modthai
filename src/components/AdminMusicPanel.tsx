"use client";

import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Disc3,
  Music2,
  Pause,
  Play,
  Plus,
  Repeat,
  Save,
  Shuffle,
  Trash2,
  Volume2,
} from "lucide-react";
import type { MusicPlaylistSettings, MusicTrack } from "@/data/types";

interface AdminMusicPanelProps {
  initialSettings: MusicPlaylistSettings;
}

export function AdminMusicPanel({ initialSettings }: AdminMusicPanelProps) {
  const [settings, setSettings] = useState<MusicPlaylistSettings>(initialSettings);
  const [newTitle, setNewTitle] = useState("");
  const [newArtist, setNewArtist] = useState("MaTaReaL BGM");
  const [newUrl, setNewUrl] = useState("");
  const [newTag, setNewTag] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  const persistSettings = async (next: MusicPlaylistSettings, okText?: string) => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/music", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        settings?: MusicPlaylistSettings;
      };
      if (!res.ok || !data.settings) {
        setMessage({ type: "err", text: data.error || "บันทึกเพลย์ลิสต์ไม่สำเร็จ" });
        return;
      }
      setSettings(data.settings);
      window.dispatchEvent(
        new CustomEvent<MusicPlaylistSettings>("matareal:music-updated", {
          detail: data.settings,
        })
      );
      setMessage({
        type: "ok",
        text: okText || "บันทึกเพลย์ลิสต์เพลงเรียบร้อยแล้ว (มีผลกับผู้เข้าชมทันที)",
      });
    } catch {
      setMessage({ type: "err", text: "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้" });
    } finally {
      setSaving(false);
    }
  };

  const handleAddTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = newUrl.trim();
    const title = newTitle.trim();
    if (!title || !url) {
      setMessage({ type: "err", text: "กรุณากรอกชื่อเพลงและ URL ไฟล์เสียง (.mp3/.ogg/.m4a)" });
      return;
    }

    const track: MusicTrack = {
      id: `bgm-${Date.now().toString(36)}`,
      title,
      artist: newArtist.trim() || "MaTaReaL BGM",
      url,
      tag: newTag.trim() || undefined,
      enabled: true,
      addedAt: new Date().toISOString(),
    };

    const next: MusicPlaylistSettings = {
      ...settings,
      tracks: [...settings.tracks, track],
    };
    await persistSettings(next, `เพิ่มเพลง "${title}" เข้าเพลย์ลิสต์แล้ว`);
    setNewTitle("");
    setNewUrl("");
    setNewTag("");
  };

  const handleToggleTrack = (id: string) => {
    const next: MusicPlaylistSettings = {
      ...settings,
      tracks: settings.tracks.map((t) =>
        t.id === id ? { ...t, enabled: !t.enabled } : t
      ),
    };
    setSettings(next);
  };

  const handleMoveTrack = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= settings.tracks.length) return;
    const copy = [...settings.tracks];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    setSettings({ ...settings, tracks: copy });
  };

  const handleDeleteTrack = (id: string) => {
    if (previewId === id) {
      previewAudioRef.current?.pause();
      setPreviewId(null);
    }
    const next: MusicPlaylistSettings = {
      ...settings,
      tracks: settings.tracks.filter((t) => t.id !== id),
    };
    setSettings(next);
  };

  const handlePreview = (track: MusicTrack) => {
    const audio = previewAudioRef.current;
    if (!audio) return;
    if (previewId === track.id && !audio.paused) {
      audio.pause();
      setPreviewId(null);
      return;
    }
    audio.src = track.url;
    audio.volume = Math.min(0.6, settings.defaultVolume || 0.25);
    audio
      .play()
      .then(() => setPreviewId(track.id))
      .catch(() => setMessage({ type: "err", text: "ไม่สามารถเล่นไฟล์เสียงนี้ได้ กรุณาตรวจสอบ URL" }));
  };

  return (
    <div className="space-y-6">
      <audio
        ref={previewAudioRef}
        onEnded={() => setPreviewId(null)}
        className="hidden"
      />

      {/* Master BGM Controls */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-white/12 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-white inline-flex items-center gap-2">
              <Music2 className="w-4 h-4 text-[#ff77a9]" />
              ระบบเพลงพื้นหลัง (Background Music &amp; Playlist)
            </h2>
            <p className="text-xs text-[#9c94a6] mt-0.5">
              เล่นเบาๆ เฉพาะตอนเปิดแท็บเว็บเรา (สลับแท็บหรือย่อหน้าต่างจะหยุดอัตโนมัติ) ผู้ใช้กดหยุด/เลื่อนเพลง/ปรับเสียงเองได้
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSettings((s) => ({ ...s, enabled: !s.enabled }))}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              settings.enabled
                ? "bg-emerald-500/20 border-emerald-400/45 text-emerald-200"
                : "bg-white/[0.06] border-white/15 text-[#9c94a6]"
            }`}
          >
            {settings.enabled ? "เปิดระบบเพลงทั้งเว็บอยู่" : "ปิดระบบเพลงอยู่"}
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          {/* Default Volume */}
          <div className="rounded-xl p-3.5 bg-white/[0.03] border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 text-[#d5cedc] font-semibold">
                <Volume2 className="w-3.5 h-3.5 text-[#ff77a9]" />
                เสียงเริ่มต้น (Soft BGM)
              </span>
              <span className="font-mono text-[#ff8cb6] font-bold">
                {Math.round(settings.defaultVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.05}
              max={0.8}
              step={0.01}
              value={settings.defaultVolume}
              onChange={(e) =>
                setSettings((s) => ({ ...s, defaultVolume: Number(e.target.value) }))
              }
              className="w-full accent-[#ff4d8d] cursor-pointer"
            />
            <p className="text-[10px] text-[#8a8293]">แนะนำ 18%–28% เพื่อความนุ่มนวลไม่รบกวน</p>
          </div>

          {/* Loop */}
          <button
            type="button"
            onClick={() => setSettings((s) => ({ ...s, loop: !s.loop }))}
            className={`text-left rounded-xl p-3.5 border transition cursor-pointer ${
              settings.loop
                ? "bg-[#ff4d8d]/15 border-[#ff4d8d]/50 text-white"
                : "bg-white/[0.03] border-white/10 text-[#9c94a6]"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="inline-flex items-center gap-1.5">
                <Repeat className="w-3.5 h-3.5 text-[#ff77a9]" />
                เล่นวนซ้ำอัตโนมัติ
              </span>
              {settings.loop && <CheckCircle2 className="w-4 h-4 text-[#ff77a9]" />}
            </div>
            <p className="text-[11px] text-[#9c94a6] mt-1">
              {settings.loop ? "เปิดอยู่ — จบเพลย์ลิสต์แล้ววนเริ่มใหม่" : "ปิดอยู่ — เล่นจบแล้วหยุด"}
            </p>
          </button>

          {/* Shuffle */}
          <button
            type="button"
            onClick={() => setSettings((s) => ({ ...s, shuffle: !s.shuffle }))}
            className={`text-left rounded-xl p-3.5 border transition cursor-pointer ${
              settings.shuffle
                ? "bg-amber-400/15 border-amber-300/45 text-white"
                : "bg-white/[0.03] border-white/10 text-[#9c94a6]"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="inline-flex items-center gap-1.5">
                <Shuffle className="w-3.5 h-3.5 text-amber-300" />
                สุ่มลำดับเพลงเริ่มต้น
              </span>
              {settings.shuffle && <CheckCircle2 className="w-4 h-4 text-amber-300" />}
            </div>
            <p className="text-[11px] text-[#9c94a6] mt-1">
              {settings.shuffle ? "เปิดอยู่ — สุ่มเพลงเมื่อมีมากกว่า 1 เพลง" : "ปิดอยู่ — เล่นตามลำดับที่จัดไว้"}
            </p>
          </button>
        </div>

        {/* Playlist Items */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white">
              รายการเพลงในเพลย์ลิสต์ ({settings.tracks.length} เพลง)
            </span>
            <button
              type="button"
              disabled={saving}
              onClick={() => persistSettings(settings)}
              className="btn-pink-primary px-4 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? "กำลังบันทึก..." : "บันทึกการเปลี่ยนแปลง"}
            </button>
          </div>

          {settings.tracks.length === 0 ? (
            <div className="text-xs text-[#8a8293] py-6 text-center rounded-xl bg-white/[0.02] border border-dashed border-white/10">
              ยังไม่มีเพลงในเพลย์ลิสต์ เพิ่มเพลงแรกด้านล่างได้เลยครับ
            </div>
          ) : (
            <div className="space-y-2">
              {settings.tracks.map((track, idx) => {
                const isPreviewing = previewId === track.id;
                return (
                  <div
                    key={track.id}
                    className={`rounded-xl p-3.5 border flex flex-wrap items-center justify-between gap-3 transition ${
                      track.enabled
                        ? "bg-white/[0.035] border-white/12"
                        : "bg-white/[0.015] border-white/[0.06] opacity-60"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => handlePreview(track)}
                        title="ทดลองฟังเพลงนี้"
                        className="w-9 h-9 rounded-xl bg-[#ff4d8d]/18 hover:bg-[#ff4d8d]/35 border border-[#ff4d8d]/40 text-[#ff8cb6] flex items-center justify-center shrink-0 transition cursor-pointer"
                      >
                        {isPreviewing ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                        )}
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white truncate">
                            {idx + 1}. {track.title}
                          </span>
                          {track.tag && (
                            <span className="px-1.5 py-0.5 rounded-full bg-[#ff4d8d]/18 text-[#ff8cb6] text-[10px] font-semibold shrink-0">
                              {track.tag}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[#9c94a6] truncate">
                          {track.artist} · <span className="font-mono">{track.url}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleTrack(track.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                          track.enabled
                            ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-200"
                            : "bg-white/5 border-white/10 text-[#8a8293]"
                        }`}
                      >
                        {track.enabled ? "เปิดใช้งาน" : "ปิดไว้"}
                      </button>
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveTrack(idx, -1)}
                        title="เลื่อนขึ้น"
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/12 text-[#cbc5d0] disabled:opacity-30 transition cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === settings.tracks.length - 1}
                        onClick={() => handleMoveTrack(idx, 1)}
                        title="เลื่อนลง"
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/12 text-[#cbc5d0] disabled:opacity-30 transition cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTrack(track.id)}
                        title="ลบออกจากเพลย์ลิสต์"
                        className="p-1.5 rounded-lg bg-rose-500/12 hover:bg-rose-500/30 text-rose-300 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {message && (
            <div
              className={`text-xs px-3.5 py-2.5 rounded-xl border ${
                message.type === "ok"
                  ? "bg-emerald-500/12 border-emerald-400/30 text-emerald-200"
                  : "bg-rose-500/12 border-rose-400/30 text-rose-200"
              }`}
            >
              {message.text}
            </div>
          )}
        </div>
      </div>

      {/* Add New Track Form */}
      <form
        onSubmit={handleAddTrack}
        className="glass-panel rounded-2xl p-5 sm:p-6 border border-white/12 space-y-4"
      >
        <div>
          <h3 className="font-display text-sm font-bold text-white inline-flex items-center gap-2">
            <Disc3 className="w-4 h-4 text-amber-300" />
            เพิ่มเพลงใหม่เข้าเพลย์ลิสต์
          </h3>
          <p className="text-[11px] text-[#9c94a6] mt-0.5">
            รองรับไฟล์ในโฟลเดอร์ <code className="font-mono text-white">/audio/ชื่อไฟล์.mp3</code>{" "}
            หรือลิงก์ตรง <code className="font-mono text-white">https://...</code> (MP3 / OGG / M4A) จาก GitHub Releases / CDN
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <label className="space-y-1">
            <span className="block text-[11px] font-semibold text-[#cbc5d0]">ชื่อเพลง *</span>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="เช่น Midnight Chill Lobby"
              className="w-full px-3.5 py-2 rounded-xl bg-[#17131c] border border-white/12 text-xs text-white placeholder:text-[#7c7486] outline-none focus:border-[#ff4d8d]"
            />
          </label>

          <label className="space-y-1">
            <span className="block text-[11px] font-semibold text-[#cbc5d0]">
              ศิลปิน / คำอธิบายสั้นๆ
            </span>
            <input
              type="text"
              value={newArtist}
              onChange={(e) => setNewArtist(e.target.value)}
              placeholder="MaTaReaL BGM"
              className="w-full px-3.5 py-2 rounded-xl bg-[#17131c] border border-white/12 text-xs text-white placeholder:text-[#7c7486] outline-none focus:border-[#ff4d8d]"
            />
          </label>

          <label className="space-y-1 sm:col-span-2">
            <span className="block text-[11px] font-semibold text-[#cbc5d0]">
              ลิงก์ไฟล์เสียง (URL หรือ /audio/...) *
            </span>
            <input
              type="text"
              required
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="/audio/new-track.mp3 หรือ https://example.com/song.mp3"
              className="w-full px-3.5 py-2 rounded-xl bg-[#17131c] border border-white/12 text-xs font-mono text-white placeholder:text-[#7c7486] outline-none focus:border-[#ff4d8d]"
            />
          </label>

          <label className="space-y-1">
            <span className="block text-[11px] font-semibold text-[#cbc5d0]">
              ป้ายแท็ก (ไม่บังคับ)
            </span>
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              placeholder="เช่น Festive, Lo-Fi, RPG"
              className="w-full px-3.5 py-2 rounded-xl bg-[#17131c] border border-white/12 text-xs text-white placeholder:text-[#7c7486] outline-none focus:border-[#ff4d8d]"
            />
          </label>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={saving}
              className="btn-pink-primary w-full py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              <Plus className="w-4 h-4" />
              เพิ่มเพลงเข้าเพลย์ลิสต์ทันที
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
