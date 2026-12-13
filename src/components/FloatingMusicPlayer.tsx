"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Disc3,
  ListMusic,
  Music2,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { MusicPlaylistSettings } from "@/data/types";

interface FloatingMusicPlayerProps {
  initialSettings: MusicPlaylistSettings;
}

const LS_VOLUME_KEY = "mt_bgm_volume";
const LS_MUTED_KEY = "mt_bgm_muted";
const LS_PAUSED_KEY = "mt_bgm_user_paused";

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function FloatingMusicPlayer({ initialSettings }: FloatingMusicPlayerProps) {
  const [settings, setSettings] = useState<MusicPlaylistSettings>(initialSettings);
  const [expanded, setExpanded] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const activeTracks = useMemo(
    () => settings.tracks.filter((t) => t.enabled && t.url),
    [settings.tracks]
  );

  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState<number>(initialSettings.defaultVolume || 0.22);
  const [muted, setMuted] = useState(false);
  const [loopMode, setLoopMode] = useState<boolean>(initialSettings.loop !== false);
  const [shuffleMode, setShuffleMode] = useState<boolean>(Boolean(initialSettings.shuffle));
  const [userPaused, setUserPaused] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);
  const userPausedRef = useRef(false);
  const enabledRef = useRef(settings.enabled);
  const hasHydratedPrefsRef = useRef(false);

  useEffect(() => {
    userPausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    enabledRef.current = settings.enabled;
  }, [settings.enabled]);

  // Listen for live playlist updates from Admin Panel
  useEffect(() => {
    const onMusicUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<MusicPlaylistSettings>).detail;
      if (detail && typeof detail === "object") {
        setSettings(detail);
        setLoopMode(detail.loop !== false);
        setShuffleMode(Boolean(detail.shuffle));
        setTrackIndex(0);
      }
    };
    window.addEventListener("matareal:music-updated", onMusicUpdated);
    return () => window.removeEventListener("matareal:music-updated", onMusicUpdated);
  }, []);

  // Load user volume/mute/pause preferences from localStorage once
  useEffect(() => {
    try {
      const savedVol = localStorage.getItem(LS_VOLUME_KEY);
      if (savedVol !== null) {
        const parsed = Number(savedVol);
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
          setVolume(parsed);
        }
      }
      const savedMuted = localStorage.getItem(LS_MUTED_KEY);
      if (savedMuted === "1") setMuted(true);
      const savedPaused = localStorage.getItem(LS_PAUSED_KEY);
      if (savedPaused === "1") {
        setUserPaused(true);
        userPausedRef.current = true;
      }
    } catch {
      // ignore storage errors
    }
    hasHydratedPrefsRef.current = true;
  }, []);

  // Clamp trackIndex when playlist shrinks
  const safeIndex = activeTracks.length > 0 ? trackIndex % activeTracks.length : 0;
  const currentTrack = activeTracks[safeIndex] || null;

  // Sync audio element volume & mute
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = muted ? 0 : Math.min(1, Math.max(0, volume));
    audio.muted = muted;
  }, [volume, muted]);

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !enabledRef.current || document.hidden) return false;
    try {
      await audio.play();
      setIsPlaying(true);
      setAwaitingGesture(false);
      return true;
    } catch {
      setIsPlaying(false);
      setAwaitingGesture(true);
      return false;
    }
  }, []);

  // Auto-start softly when enabled & visible (or arm first-gesture unlock)
  useEffect(() => {
    if (!settings.enabled || !currentTrack) {
      const audio = audioRef.current;
      if (audio && !audio.paused) audio.pause();
      setIsPlaying(false);
      return;
    }

    if (userPausedRef.current) return;

    const timer = window.setTimeout(() => {
      if (!document.hidden && !userPausedRef.current) {
        void tryPlay();
      }
    }, 350);

    return () => window.clearTimeout(timer);
  }, [settings.enabled, currentTrack, tryPlay]);

  // First user interaction unlocks autoplay smoothly if browser blocked it
  useEffect(() => {
    if (!awaitingGesture || !settings.enabled || userPaused) return;

    const unlock = () => {
      if (!document.hidden && !userPausedRef.current && enabledRef.current) {
        void tryPlay();
      }
    };

    window.addEventListener("pointerdown", unlock, { once: true, passive: true });
    window.addEventListener("keydown", unlock, { once: true, passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [awaitingGesture, settings.enabled, userPaused, tryPlay]);

  // Strict Tab Visibility & Minimize Pause/Resume Gate
  useEffect(() => {
    const handleVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (document.hidden) {
        wasPlayingBeforeHideRef.current = !audio.paused;
        if (!audio.paused) {
          audio.pause();
          setIsPlaying(false);
        }
      } else {
        if (
          wasPlayingBeforeHideRef.current &&
          !userPausedRef.current &&
          enabledRef.current
        ) {
          void tryPlay();
        }
      }
    };

    const handlePageHide = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        wasPlayingBeforeHideRef.current = true;
        audio.pause();
        setIsPlaying(false);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pagehide", handlePageHide);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, [tryPlay]);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      setUserPaused(true);
      wasPlayingBeforeHideRef.current = false;
      try {
        localStorage.setItem(LS_PAUSED_KEY, "1");
      } catch {
        // ignore
      }
    } else {
      setUserPaused(false);
      userPausedRef.current = false;
      try {
        localStorage.setItem(LS_PAUSED_KEY, "0");
      } catch {
        // ignore
      }
      await tryPlay();
    }
  };

  const handleNext = useCallback(() => {
    if (activeTracks.length === 0) return;
    if (activeTracks.length === 1) {
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
        if (!userPausedRef.current) void tryPlay();
      }
      return;
    }
    setTrackIndex((prev) => {
      if (shuffleMode && activeTracks.length > 2) {
        let next = prev;
        while (next === prev) {
          next = Math.floor(Math.random() * activeTracks.length);
        }
        return next;
      }
      return (prev + 1) % activeTracks.length;
    });
  }, [activeTracks.length, shuffleMode, tryPlay]);

  const handlePrev = () => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    if (activeTracks.length <= 1) {
      if (audio) {
        audio.currentTime = 0;
        setCurrentTime(0);
      }
      return;
    }
    setTrackIndex((prev) => (prev - 1 + activeTracks.length) % activeTracks.length);
  };

  const handleEnded = () => {
    if (activeTracks.length === 1) {
      if (loopMode) {
        const audio = audioRef.current;
        if (audio) {
          audio.currentTime = 0;
          void tryPlay();
        }
      } else {
        setIsPlaying(false);
      }
      return;
    }

    if (!loopMode && !shuffleMode && safeIndex === activeTracks.length - 1) {
      setIsPlaying(false);
      return;
    }
    handleNext();
  };

  const handleSeek = (val: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(val)) return;
    audio.currentTime = val;
    setCurrentTime(val);
  };

  const handleVolumeChange = (val: number) => {
    const clamped = Math.min(1, Math.max(0, val));
    setVolume(clamped);
    if (clamped > 0 && muted) setMuted(false);
    try {
      localStorage.setItem(LS_VOLUME_KEY, String(clamped));
      if (clamped > 0) localStorage.setItem(LS_MUTED_KEY, "0");
    } catch {
      // ignore
    }
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    try {
      localStorage.setItem(LS_MUTED_KEY, next ? "1" : "0");
    } catch {
      // ignore
    }
  };

  if (!settings.enabled || !currentTrack) return null;

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <>
      <audio
        ref={audioRef}
        src={currentTrack.url}
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
      />

      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5 select-none">
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="w-[304px] sm:w-[330px] rounded-2xl bg-[#110d17]/92 backdrop-blur-xl border border-white/15 shadow-[0_18px_50px_rgba(0,0,0,0.65),0_0_24px_rgba(255,77,141,0.16)] overflow-hidden"
            >
              {/* Header */}
              <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between gap-2 border-b border-white/[0.08]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff4d8d]/30 to-amber-400/20 border border-[#ff4d8d]/40 flex items-center justify-center shrink-0 ${
                      isPlaying ? "shadow-[0_0_14px_rgba(255,77,141,0.45)]" : ""
                    }`}
                  >
                    <Disc3
                      className={`w-5 h-5 text-[#ff77a9] ${
                        isPlaying ? "animate-spin" : ""
                      }`}
                      style={isPlaying ? { animationDuration: "5s" } : undefined}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">
                      {currentTrack.title}
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-[#a59db0] truncate">
                      <span className="truncate">{currentTrack.artist}</span>
                      {currentTrack.tag && (
                        <span className="px-1.5 py-0.2 rounded-full bg-[#ff4d8d]/18 text-[#ff8cb6] border border-[#ff4d8d]/30 text-[9px] font-semibold shrink-0">
                          {currentTrack.tag}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  title="พับเก็บตัวเล่นเพลง"
                  className="p-1.5 rounded-lg text-[#9c94a6] hover:text-white hover:bg-white/10 transition cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              {/* Seek Bar */}
              <div className="px-4 pt-3 pb-1 space-y-1">
                <div className="relative h-4 flex items-center">
                  <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#ff4d8d] to-amber-300 transition-[width] duration-150"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    aria-label="เลื่อนตำแหน่งเพลง"
                    min={0}
                    max={duration || 100}
                    step={0.5}
                    value={currentTime}
                    onChange={(e) => handleSeek(Number(e.target.value))}
                    className="absolute inset-0 w-full opacity-0 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-[#8a8293]">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Main Transport Controls */}
              <div className="px-4 py-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setShuffleMode((s) => !s)}
                  title={shuffleMode ? "สุ่มเพลง: เปิด" : "สุ่มเพลง: ปิด"}
                  className={`p-1.5 rounded-lg transition cursor-pointer ${
                    shuffleMode
                      ? "text-[#ff77a9] bg-[#ff4d8d]/15"
                      : "text-[#8a8293] hover:text-white hover:bg-white/8"
                  }`}
                >
                  <Shuffle className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    title="เพลงก่อนหน้า / เริ่มใหม่"
                    className="p-2 rounded-xl text-[#d5cedc] hover:text-white hover:bg-white/10 transition cursor-pointer"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    title={isPlaying ? "หยุดเพลง" : "เล่นเพลง"}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff4d8d] to-[#d91e36] hover:brightness-110 text-white flex items-center justify-center shadow-[0_0_18px_rgba(255,77,141,0.45)] transition cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    title="เพลงถัดไป"
                    className="p-2 rounded-xl text-[#d5cedc] hover:text-white hover:bg-white/10 transition cursor-pointer"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLoopMode((l) => !l)}
                  title={loopMode ? "เล่นวนซ้ำ: เปิด" : "เล่นวนซ้ำ: ปิด"}
                  className={`p-1.5 rounded-lg transition cursor-pointer ${
                    loopMode
                      ? "text-[#ff77a9] bg-[#ff4d8d]/15"
                      : "text-[#8a8293] hover:text-white hover:bg-white/8"
                  }`}
                >
                  <Repeat className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Volume + Playlist Toggle */}
              <div className="px-4 pt-1 pb-3 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  title={muted ? "เปิดเสียง" : "ปิดเสียง"}
                  className="p-1.5 rounded-lg text-[#cbc5d0] hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0"
                >
                  {muted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-rose-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#ff77a9]" />
                  )}
                </button>

                <input
                  type="range"
                  aria-label="ระดับเสียงเพลงพื้นหลัง"
                  min={0}
                  max={1}
                  step={0.02}
                  value={muted ? 0 : volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="flex-1 h-1.5 accent-[#ff4d8d] cursor-pointer"
                />

                <span className="text-[10px] font-mono text-[#9c94a6] w-8 text-right shrink-0">
                  {muted ? "0%" : `${Math.round(volume * 100)}%`}
                </span>

                {activeTracks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setShowPlaylist((p) => !p)}
                    title="ดูรายการเพลงทั้งหมด"
                    className={`p-1.5 rounded-lg border text-[10px] inline-flex items-center gap-1 transition cursor-pointer shrink-0 ${
                      showPlaylist
                        ? "bg-[#ff4d8d]/20 border-[#ff4d8d]/45 text-white"
                        : "bg-white/5 border-white/10 text-[#cbc5d0] hover:text-white"
                    }`}
                  >
                    <ListMusic className="w-3.5 h-3.5" />
                    <span>{activeTracks.length}</span>
                  </button>
                )}
              </div>

              {/* Expandable Mini Playlist */}
              {showPlaylist && activeTracks.length > 1 && (
                <div className="border-t border-white/[0.08] max-h-40 overflow-y-auto px-2 py-2 space-y-1 bg-black/25">
                  {activeTracks.map((t, idx) => {
                    const active = idx === safeIndex;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setTrackIndex(idx);
                          setUserPaused(false);
                          userPausedRef.current = false;
                          window.setTimeout(() => void tryPlay(), 60);
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] flex items-center justify-between gap-2 transition cursor-pointer ${
                          active
                            ? "bg-[#ff4d8d]/20 text-white font-semibold"
                            : "text-[#b6aec0] hover:bg-white/6 hover:text-white"
                        }`}
                      >
                        <span className="truncate">
                          {idx + 1}. {t.title}
                        </span>
                        {active && isPlaying && (
                          <span className="text-[9px] text-[#ff77a9] shrink-0">กำลังเล่น</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Subtle Tab-Only Footer */}
              <div className="px-4 py-1.5 bg-white/[0.03] border-t border-white/[0.06] flex items-center justify-between text-[10px] text-[#8a8293]">
                <span>เล่นเฉพาะตอนเปิดแท็บนี้</span>
                <span>
                  {safeIndex + 1} / {activeTracks.length} เพลง
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sleek Floating Pill / Disc Trigger */}
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-label="เปิดแผงควบคุมเพลงพื้นหลัง"
          title={
            isPlaying
              ? `กำลังเล่น: ${currentTrack.title} (คลิกเพื่อปรับเสียง/หยุด)`
              : `เพลงพื้นหลัง: ${currentTrack.title} (คลิกเพื่อเปิดแผงควบคุม)`
          }
          className={`group relative flex items-center gap-2 h-11 rounded-full border backdrop-blur-xl transition-all duration-200 cursor-pointer ${
            expanded
              ? "px-3.5 bg-[#ff4d8d]/25 border-[#ff4d8d]/60 text-white shadow-[0_0_24px_rgba(255,77,141,0.38)]"
              : isPlaying
                ? "px-3 bg-[#120e19]/85 border-[#ff4d8d]/45 text-white hover:border-[#ff4d8d]/80 shadow-[0_8px_28px_rgba(0,0,0,0.55),0_0_18px_rgba(255,77,141,0.22)]"
                : "px-3 bg-[#120e19]/80 border-white/15 text-[#cbc5d0] hover:text-white hover:border-white/30 shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
          }`}
        >
          <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-[#ff4d8d]/30 to-amber-300/20">
            {isPlaying ? (
              <Disc3
                className="w-4 h-4 text-[#ff77a9] animate-spin"
                style={{ animationDuration: "4.5s" }}
              />
            ) : (
              <Music2 className="w-3.5 h-3.5 text-[#ff77a9]" />
            )}
            {isPlaying && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            )}
          </span>

          {/* Live animated mini equalizer bars when playing */}
          {isPlaying ? (
            <span className="flex items-end gap-[2px] h-3.5 pr-0.5" aria-hidden="true">
              <span className="w-[2.5px] bg-[#ff77a9] rounded-full animate-pulse h-2" />
              <span
                className="w-[2.5px] bg-amber-300 rounded-full animate-pulse h-3.5"
                style={{ animationDelay: "150ms" }}
              />
              <span
                className="w-[2.5px] bg-[#ff4d8d] rounded-full animate-pulse h-2.5"
                style={{ animationDelay: "300ms" }}
              />
            </span>
          ) : (
            <span className="text-[11px] font-semibold hidden sm:inline pr-0.5">
              {awaitingGesture && !userPaused ? "BGM พร้อมเล่น" : "BGM"}
            </span>
          )}
        </button>
      </div>
    </>
  );
}
