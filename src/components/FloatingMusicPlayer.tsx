"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Disc3,
  Headphones,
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
import { resolveActivePlaylistTracks } from "@/lib/music";

interface FloatingMusicPlayerProps {
  initialSettings: MusicPlaylistSettings;
}

const LS_VOLUME_KEY = "mt_bgm_volume_v3";
const LS_MUTED_KEY = "mt_bgm_muted";
const LS_PAUSED_KEY = "mt_bgm_user_paused";

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  cueVideoById: (videoId: string) => void;
  setVolume: (vol: number) => void;
  mute: () => void;
  unMute: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        config: {
          height?: string | number;
          width?: string | number;
          videoId?: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayerInstance }) => void;
            onStateChange?: (e: { data: number; target: YTPlayerInstance }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<void> | null = null;
function loadYouTubeIframeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<void>((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prev) prev();
      resolve();
    };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    }
  });
  return ytApiPromise;
}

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
    () => resolveActivePlaylistTracks(settings),
    [settings]
  );

  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(false);
  const [externalAudioYield, setExternalAudioYield] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState<number>(initialSettings.defaultVolume ?? 0.05);
  const [muted, setMuted] = useState(false);
  const [loopMode, setLoopMode] = useState<boolean>(initialSettings.loop !== false);
  const [shuffleMode, setShuffleMode] = useState<boolean>(Boolean(initialSettings.shuffle));
  const [userPaused, setUserPaused] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);

  const wasPlayingBeforeHideRef = useRef(false);
  const userPausedRef = useRef(false);
  const intentionalPauseRef = useRef(false);
  const enabledRef = useRef(settings.enabled);
  const volumeRef = useRef(volume);
  const mutedRef = useRef(muted);
  const userCustomizedVolRef = useRef(false);

  const safeIndex = activeTracks.length > 0 ? trackIndex % activeTracks.length : 0;
  const currentTrack = activeTracks[safeIndex] || null;
  const isYouTube = currentTrack?.sourceType === "youtube" && Boolean(currentTrack.youtubeId);

  useEffect(() => {
    userPausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    enabledRef.current = settings.enabled;
  }, [settings.enabled]);

  useEffect(() => {
    volumeRef.current = volume;
    mutedRef.current = muted;
  }, [volume, muted]);

  // Apply volume safely to whichever engine is active (NEVER bursts to 100%)
  const applySafeVolume = useCallback(() => {
    const v = Math.min(1, Math.max(0, volumeRef.current));
    const isMuted = mutedRef.current;

    const audio = audioRef.current;
    if (audio) {
      audio.volume = isMuted ? 0 : v;
      audio.muted = isMuted;
    }

    const yt = ytPlayerRef.current;
    if (yt && ytReadyRef.current) {
      try {
        yt.setVolume(Math.round(v * 100));
        if (isMuted) yt.mute();
        else yt.unMute();
      } catch {
        // ignore if player still initializing
      }
    }
  }, []);

  // Load saved user volume/mute/pause preferences once
  useEffect(() => {
    try {
      const savedVol = localStorage.getItem(LS_VOLUME_KEY);
      if (savedVol !== null) {
        const parsed = Number(savedVol);
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
          userCustomizedVolRef.current = true;
          setVolume(parsed);
          volumeRef.current = parsed;
        }
      }
      const savedMuted = localStorage.getItem(LS_MUTED_KEY);
      if (savedMuted === "1") {
        setMuted(true);
        mutedRef.current = true;
      }
      const savedPaused = localStorage.getItem(LS_PAUSED_KEY);
      if (savedPaused === "1") {
        setUserPaused(true);
        userPausedRef.current = true;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Live sync when Admin saves changes in /admin
  useEffect(() => {
    const onMusicUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<MusicPlaylistSettings>).detail;
      if (detail && typeof detail === "object") {
        setSettings(detail);
        setLoopMode(detail.loop !== false);
        setShuffleMode(Boolean(detail.shuffle));
        if (!userCustomizedVolRef.current && typeof detail.defaultVolume === "number") {
          setVolume(detail.defaultVolume);
          volumeRef.current = detail.defaultVolume;
        }
        setTrackIndex(0);
      }
    };
    window.addEventListener("matareal:music-updated", onMusicUpdated);
    return () => window.removeEventListener("matareal:music-updated", onMusicUpdated);
  }, []);

  // Always re-apply volume whenever volume, muted, enabled, or currentTrack changes!
  useEffect(() => {
    applySafeVolume();
  }, [volume, muted, settings.enabled, currentTrack?.id, applySafeVolume]);

  const pauseAll = useCallback((intentional = true) => {
    intentionalPauseRef.current = intentional;
    const audio = audioRef.current;
    if (audio && !audio.paused) audio.pause();
    const yt = ytPlayerRef.current;
    if (yt && ytReadyRef.current) {
      try {
        yt.pauseVideo();
      } catch {
        // ignore
      }
    }
    setIsPlaying(false);
  }, []);

  const tryPlay = useCallback(async () => {
    if (!enabledRef.current || !currentTrack || document.hidden) return false;
    intentionalPauseRef.current = false;
    setExternalAudioYield(false);
    applySafeVolume();

    if (currentTrack.sourceType === "youtube" && currentTrack.youtubeId) {
      const audio = audioRef.current;
      if (audio && !audio.paused) audio.pause();

      const yt = ytPlayerRef.current;
      if (yt && ytReadyRef.current) {
        try {
          applySafeVolume();
          yt.playVideo();
          return true;
        } catch {
          setAwaitingGesture(true);
          return false;
        }
      }
      return false;
    }

    // Local audio playback
    const yt = ytPlayerRef.current;
    if (yt && ytReadyRef.current) {
      try {
        yt.pauseVideo();
      } catch {
        // ignore
      }
    }

    const audio = audioRef.current;
    if (!audio) return false;
    try {
      applySafeVolume();
      await audio.play();
      applySafeVolume();
      setIsPlaying(true);
      setAwaitingGesture(false);
      return true;
    } catch {
      setIsPlaying(false);
      setAwaitingGesture(true);
      return false;
    }
  }, [applySafeVolume, currentTrack]);

  const handleNext = useCallback(() => {
    if (activeTracks.length === 0) return;
    setCurrentTime(0);
    if (activeTracks.length === 1) {
      if (isYouTube && ytPlayerRef.current && ytReadyRef.current) {
        ytPlayerRef.current.seekTo(0, true);
        if (!userPausedRef.current) void tryPlay();
      } else if (audioRef.current) {
        audioRef.current.currentTime = 0;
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
  }, [activeTracks.length, isYouTube, shuffleMode, tryPlay]);

  const handlePrev = useCallback(() => {
    if (currentTime > 3) {
      if (isYouTube && ytPlayerRef.current && ytReadyRef.current) {
        ytPlayerRef.current.seekTo(0, true);
      } else if (audioRef.current) {
        audioRef.current.currentTime = 0;
      }
      setCurrentTime(0);
      return;
    }
    if (activeTracks.length <= 1) {
      setCurrentTime(0);
      return;
    }
    setCurrentTime(0);
    setTrackIndex((prev) => (prev - 1 + activeTracks.length) % activeTracks.length);
  }, [activeTracks.length, currentTime, isYouTube]);

  const handleTrackEndedRef = useRef<() => void>(() => {});
  handleTrackEndedRef.current = () => {
    if (activeTracks.length === 1) {
      if (loopMode) {
        if (isYouTube && ytPlayerRef.current && ytReadyRef.current) {
          ytPlayerRef.current.seekTo(0, true);
          void tryPlay();
        } else if (audioRef.current) {
          audioRef.current.currentTime = 0;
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

  // Initialize / switch YouTube IFrame Player when currentTrack is a YouTube track
  useEffect(() => {
    if (!settings.enabled || !isYouTube || !currentTrack?.youtubeId) return;
    let cancelled = false;
    const videoId = currentTrack.youtubeId;

    void loadYouTubeIframeApi().then(() => {
      if (cancelled || !ytContainerRef.current || !window.YT?.Player) return;

      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          applySafeVolume();
          if (!userPausedRef.current && !document.hidden) {
            ytPlayerRef.current.loadVideoById(videoId);
          } else {
            ytPlayerRef.current.cueVideoById(videoId);
          }
          return;
        } catch {
          // recreate player below
        }
      }

      ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
        height: 1,
        width: 1,
        videoId,
        playerVars: {
          autoplay: !userPausedRef.current && !document.hidden ? 1 : 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (ev) => {
            ytReadyRef.current = true;
            const volPct = Math.round(Math.min(1, Math.max(0, volumeRef.current)) * 100);
            ev.target.setVolume(volPct);
            if (mutedRef.current) ev.target.mute();
            else ev.target.unMute();
            setDuration(ev.target.getDuration() || 0);
            if (!userPausedRef.current && !document.hidden && enabledRef.current) {
              ev.target.playVideo();
              // If browser blocks YouTube autoplay on refresh, arm first-gesture unlock
              window.setTimeout(() => {
                try {
                  const state = ev.target.getPlayerState();
                  if (state !== window.YT?.PlayerState?.PLAYING && !userPausedRef.current) {
                    setAwaitingGesture(true);
                  }
                } catch {
                  setAwaitingGesture(true);
                }
              }, 900);
            }
          },
          onStateChange: (ev) => {
            const st = window.YT?.PlayerState;
            if (!st) return;
            if (ev.data === st.PLAYING) {
              const volPct = Math.round(Math.min(1, Math.max(0, volumeRef.current)) * 100);
              ev.target.setVolume(volPct);
              if (mutedRef.current) ev.target.mute();
              else ev.target.unMute();
              setIsPlaying(true);
              setAwaitingGesture(false);
              setExternalAudioYield(false);
              setDuration(ev.target.getDuration() || 0);
            } else if (ev.data === st.PAUSED) {
              setIsPlaying(false);
              if (!intentionalPauseRef.current && !document.hidden && !userPausedRef.current) {
                setExternalAudioYield(true);
              }
            } else if (ev.data === st.ENDED) {
              handleTrackEndedRef.current();
            } else if (ev.data === st.CUED) {
              setIsPlaying(false);
            }
          },
          onError: () => {
            // Skip broken/restricted YouTube video gracefully
            if (activeTracks.length > 1) handleNext();
          },
        },
      });
    });

    return () => {
      cancelled = true;
    };
  }, [settings.enabled, isYouTube, currentTrack?.youtubeId, applySafeVolume, activeTracks.length, handleNext]);

  // Poll YouTube player current time while playing
  useEffect(() => {
    if (!isYouTube || !isPlaying) return;
    const timer = window.setInterval(() => {
      const yt = ytPlayerRef.current;
      if (yt && ytReadyRef.current) {
        try {
          setCurrentTime(yt.getCurrentTime() || 0);
          const d = yt.getDuration() || 0;
          if (d > 0) setDuration(d);
        } catch {
          // ignore
        }
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [isYouTube, isPlaying]);

  // Auto-start softly when enabled & visible (for local tracks)
  useEffect(() => {
    if (!settings.enabled || !currentTrack) {
      pauseAll(true);
      return;
    }

    if (userPausedRef.current || isYouTube) return;

    const timer = window.setTimeout(() => {
      if (!document.hidden && !userPausedRef.current) {
        void tryPlay();
      }
    }, 350);

    return () => window.clearTimeout(timer);
  }, [settings.enabled, currentTrack, isYouTube, pauseAll, tryPlay]);

  // First user interaction unlocks autoplay reliably (for both local audio & YouTube)
  useEffect(() => {
    if (!settings.enabled || !currentTrack || userPaused || isPlaying) return;

    const unlock = () => {
      if (!document.hidden && !userPausedRef.current && enabledRef.current) {
        void tryPlay();
      }
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("click", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("click", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [awaitingGesture, settings.enabled, currentTrack, userPaused, isPlaying, tryPlay]);

  // Strict Tab Visibility & Minimize Pause/Resume Gate
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        wasPlayingBeforeHideRef.current = isPlaying;
        if (isPlaying) {
          pauseAll(true);
        }
      } else {
        if (
          wasPlayingBeforeHideRef.current &&
          !userPausedRef.current &&
          !externalAudioYield &&
          enabledRef.current
        ) {
          void tryPlay();
        }
      }
    };

    const handlePageHide = () => {
      if (isPlaying) {
        wasPlayingBeforeHideRef.current = true;
        pauseAll(true);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pagehide", handlePageHide);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, [isPlaying, externalAudioYield, pauseAll, tryPlay]);

  // Publish Real Track Metadata & Controls to Browser/OS Media Session API
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator) || !currentTrack) {
      return;
    }
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: currentTrack.title,
        artist: currentTrack.artist,
        album: "MaTaReaL ม็อดไทย",
        artwork: currentTrack.thumbnail
          ? [{ src: currentTrack.thumbnail, sizes: "480x360", type: "image/jpeg" }]
          : [],
      });
      navigator.mediaSession.playbackState = isPlaying ? "playing" : "paused";
      navigator.mediaSession.setActionHandler("play", () => {
        setUserPaused(false);
        userPausedRef.current = false;
        void tryPlay();
      });
      navigator.mediaSession.setActionHandler("pause", () => {
        setUserPaused(true);
        userPausedRef.current = true;
        pauseAll(true);
      });
      navigator.mediaSession.setActionHandler("previoustrack", () => handlePrev());
      navigator.mediaSession.setActionHandler("nexttrack", () => handleNext());
    } catch {
      // Some browsers restrict partial MediaSession handlers
    }
  }, [currentTrack, isPlaying, tryPlay, pauseAll, handlePrev, handleNext]);

  const handleTogglePlay = async () => {
    if (isPlaying) {
      pauseAll(true);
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
      setExternalAudioYield(false);
      try {
        localStorage.setItem(LS_PAUSED_KEY, "0");
      } catch {
        // ignore
      }
      await tryPlay();
    }
  };

  const handleSeek = (val: number) => {
    if (!Number.isFinite(val)) return;
    if (isYouTube && ytPlayerRef.current && ytReadyRef.current) {
      ytPlayerRef.current.seekTo(val, true);
    } else if (audioRef.current) {
      audioRef.current.currentTime = val;
    }
    setCurrentTime(val);
  };

  const handleVolumeChange = (val: number) => {
    const clamped = Math.min(1, Math.max(0, val));
    userCustomizedVolRef.current = true;
    setVolume(clamped);
    volumeRef.current = clamped;
    if (clamped > 0 && muted) {
      setMuted(false);
      mutedRef.current = false;
    }
    applySafeVolume();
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
    mutedRef.current = next;
    applySafeVolume();
    try {
      localStorage.setItem(LS_MUTED_KEY, next ? "1" : "0");
    } catch {
      // ignore
    }
  };

  const isVisiblePlayer = settings.enabled && Boolean(currentTrack);
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <>
      {/* Always keep audio & YT host mounted so volume state NEVER resets to 100% */}
      <audio
        ref={audioRef}
        src={!isYouTube && currentTrack ? currentTrack.url : undefined}
        preload="auto"
        onLoadedMetadata={(e) => {
          applySafeVolume();
          setDuration(e.currentTarget.duration || 0);
        }}
        onCanPlay={() => {
          applySafeVolume();
          if (
            settings.enabled &&
            !isYouTube &&
            !isPlaying &&
            !userPausedRef.current &&
            !document.hidden
          ) {
            void tryPlay();
          }
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onPlay={() => {
          applySafeVolume();
          setIsPlaying(true);
          setExternalAudioYield(false);
        }}
        onPause={() => {
          setIsPlaying(false);
          // Detect OS/browser external audio interruption (e.g. another app started playing)
          if (!intentionalPauseRef.current && !document.hidden && !userPausedRef.current) {
            setExternalAudioYield(true);
          }
        }}
        onEnded={() => handleTrackEndedRef.current()}
      />

      <div
        aria-hidden="true"
        className="fixed -left-[9999px] -top-[9999px] w-px h-px opacity-0 pointer-events-none overflow-hidden"
      >
        <div ref={ytContainerRef} />
      </div>

      {isVisiblePlayer && currentTrack && (
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5 select-none">
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="w-[310px] sm:w-[340px] rounded-2xl bg-[#110d17]/94 backdrop-blur-xl border border-white/15 shadow-[0_18px_50px_rgba(0,0,0,0.65),0_0_24px_rgba(255,77,141,0.16)] overflow-hidden"
              >
                {/* Header with Real Thumbnail & Track Info */}
                <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between gap-2.5 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {currentTrack.thumbnail ? (
                      <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#ff4d8d]/40 shrink-0 bg-black/40">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={currentTrack.thumbnail}
                          alt={currentTrack.title}
                          className="w-full h-full object-cover"
                        />
                        {isPlaying && (
                          <span className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                        )}
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff4d8d]/30 to-amber-400/20 border border-[#ff4d8d]/40 flex items-center justify-center shrink-0">
                        <Disc3
                          className={`w-5 h-5 text-[#ff77a9] ${isPlaying ? "animate-spin" : ""}`}
                          style={isPlaying ? { animationDuration: "5s" } : undefined}
                        />
                      </div>
                    )}

                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate" title={currentTrack.title}>
                        {currentTrack.title}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-[#a59db0] truncate">
                        <span className="truncate">{currentTrack.artist}</span>
                        {currentTrack.sourceType === "youtube" && (
                          <span className="px-1.5 py-0.2 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/35 text-[9px] font-bold shrink-0">
                            YouTube
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    title="พับเก็บตัวเล่นเพลง"
                    className="p-1.5 rounded-lg text-[#9c94a6] hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>

                {/* External Audio Detected Notice */}
                {externalAudioYield && (
                  <div className="px-4 py-2 bg-amber-400/12 border-b border-amber-300/25 flex items-center justify-between gap-2 text-[11px] text-amber-200">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <Headphones className="w-3.5 h-3.5 shrink-0" />
                      หยุดเพลงเว็บชั่วคราว (ตรวจพบเสียงอื่น)
                    </span>
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      className="px-2 py-0.5 rounded-md bg-amber-400/25 hover:bg-amber-400/40 text-white font-bold text-[10px] shrink-0 cursor-pointer"
                    >
                      เปิดต่อ
                    </button>
                  </div>
                )}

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
                    step={0.01}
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
                  <div className="border-t border-white/[0.08] max-h-44 overflow-y-auto px-2 py-2 space-y-1 bg-black/25">
                    {activeTracks.map((t, idx) => {
                      const active = idx === safeIndex;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setTrackIndex(idx);
                            setCurrentTime(0);
                            setUserPaused(false);
                            userPausedRef.current = false;
                            setExternalAudioYield(false);
                            window.setTimeout(() => void tryPlay(), 80);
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
                  <span>หยุดอัตโนมัติเมื่อสลับแท็บ / มีเสียงอื่น</span>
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
                  ? "px-3 bg-[#120e19]/88 border-[#ff4d8d]/45 text-white hover:border-[#ff4d8d]/80 shadow-[0_8px_28px_rgba(0,0,0,0.55),0_0_18px_rgba(255,77,141,0.22)]"
                  : "px-3 bg-[#120e19]/82 border-white/15 text-[#cbc5d0] hover:text-white hover:border-white/30 shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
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
      )}
    </>
  );
}
