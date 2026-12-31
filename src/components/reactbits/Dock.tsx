"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUp,
  Headphones,
  Home,
  LayoutGrid,
  Menu,
  MessageCircle,
  MessageSquarePlus,
  MessagesSquare,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  User,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useUserAuth } from "@/components/UserAuthProvider";

interface BgmStateDetail {
  enabled: boolean;
  playing: boolean;
  muted: boolean;
  volume: number;
  volumeLockedByIOS?: boolean;
  hasLocalTrack?: boolean;
  trackTitle: string;
  trackArtist: string;
  trackThumbnail: string;
  sourceType?: "youtube" | "local";
  sourceLabel?: "admin" | "user";
  trackCount: number;
}

interface DockItemProps {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  badgeDot?: boolean;
  compact?: boolean;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  onClick?: () => void;
  href?: string;
}

function DockIcon({ label, icon, active, badgeDot, compact = false, mouseX, onClick, href }: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect();
    if (compact || !rect || !Number.isFinite(val)) return 160;
    return val - (rect.left + rect.width / 2);
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [42, 58, 42]);
  const width = useSpring(widthSync, { stiffness: 320, damping: 24, mass: 0.4 });

  const inner = (
    <motion.div
      ref={ref}
      style={compact ? { width: 38, height: 38 } : { width, height: width }}
      onMouseEnter={() => {
        if (!compact) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      whileTap={{ scale: 0.9 }}
      className={`relative ${compact ? "rounded-xl" : "rounded-2xl"} flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
        active
          ? "bg-gradient-to-br from-[#38bdf8]/35 to-[#6366f1]/35 border-[#7fd2ff]/55 text-white shadow-[0_0_20px_rgba(56,189,248,0.45)]"
          : "bg-white/[0.06] border-white/12 text-white/75 hover:text-white hover:bg-white/[0.12] hover:border-white/25"
      }`}
    >
      {icon}
      {badgeDot && (
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
      )}
      <AnimatePresence>
        {hovered && !compact && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            transition={{ duration: 0.14 }}
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#0b1020]/96 border border-white/15 text-[11px] font-semibold text-white shadow-xl"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} aria-label={label} className="block">
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-label={label} className="block">
      {inner}
    </button>
  );
}

/**
 * React Bits <Dock /> — Clean, simple macOS-style magnification bottom dock
 * with an unobtrusive compact Music popover (supporting Personal ↔ Admin playlist switching).
 */
export function Dock() {
  const pathname = usePathname();
  const mouseX = useMotionValue(Infinity);
  const { user, profile, updateProfileSettings } = useUserAuth();
  const dockRootRef = useRef<HTMLDivElement>(null);
  const musicPopoverRef = useRef<HTMLDivElement>(null);
  const musicTriggerRef = useRef<HTMLDivElement>(null);
  const wheelToastTimerRef = useRef<number | null>(null);

  const [musicOpen, setMusicOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [wheelVolBadge, setWheelVolBadge] = useState<string | null>(null);
  const [bgm, setBgm] = useState<BgmStateDetail>({
    enabled: true,
    playing: false,
    muted: false,
    volume: 0.15,
    trackTitle: "เพลงประกอบคลังม็อด",
    trackArtist: "MaTaReaL",
    trackThumbnail: "",
    trackCount: 1,
  });
  const bgmRef = useRef(bgm);
  bgmRef.current = bgm;

  useEffect(() => {
    // Use compact bottom-right FAB menu for phones & iPads/tablets (< 1024px) so ALL nav buttons are always reachable with zero clipping
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    onResize();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onState = (e: Event) => {
      const detail = (e as CustomEvent<BgmStateDetail>).detail;
      if (detail) setBgm(detail);
    };
    window.addEventListener("matareal-bgm-state", onState);
    window.dispatchEvent(new CustomEvent("matareal-bgm-command", { detail: { type: "sync" } }));
    return () => window.removeEventListener("matareal-bgm-state", onState);
  }, []);

  // Close music popover & mobile FAB menu when tapping outside or pressing Escape
  useEffect(() => {
    if (!musicOpen && !mobileMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (dockRootRef.current && !dockRootRef.current.contains(e.target as Node)) {
        setMusicOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMusicOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [musicOpen, mobileMenuOpen]);

  // Mouse-wheel volume control when hovering over the music button or music popover
  useEffect(() => {
    const onWheelAdjust = (e: WheelEvent) => {
      if (bgmRef.current.volumeLockedByIOS) return;
      if (Math.abs(e.deltaY) < 1) return;
      e.preventDefault();
      e.stopPropagation();

      const step = e.deltaY < 0 ? 0.05 : -0.05;
      const baseVol = bgmRef.current.muted ? 0 : bgmRef.current.volume;
      const next = Math.round(Math.min(1, Math.max(0, baseVol + step)) * 100) / 100;
      window.dispatchEvent(
        new CustomEvent("matareal-bgm-command", { detail: { type: "volume", value: next } })
      );
      setWheelVolBadge(`${Math.round(next * 100)}%`);
      if (wheelToastTimerRef.current) window.clearTimeout(wheelToastTimerRef.current);
      wheelToastTimerRef.current = window.setTimeout(() => setWheelVolBadge(null), 1100);
    };

    const triggerEl = musicTriggerRef.current;
    const popoverEl = musicPopoverRef.current;
    triggerEl?.addEventListener("wheel", onWheelAdjust, { passive: false });
    popoverEl?.addEventListener("wheel", onWheelAdjust, { passive: false });
    return () => {
      triggerEl?.removeEventListener("wheel", onWheelAdjust);
      popoverEl?.removeEventListener("wheel", onWheelAdjust);
    };
  }, [musicOpen]);

  useEffect(() => {
    return () => {
      if (wheelToastTimerRef.current) window.clearTimeout(wheelToastTimerRef.current);
    };
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  const sendBgm = (type: string, value?: number) => {
    window.dispatchEvent(new CustomEvent("matareal-bgm-command", { detail: { type, value } }));
  };

  const openSearch = () => {
    window.dispatchEvent(new CustomEvent("matareal-open-search"));
  };

  const openDevChat = () => {
    window.dispatchEvent(new CustomEvent("matareal-open-chat"));
  };

  const hasUserPlaylist = Boolean(user && (profile.userPlaylist?.length || 0) > 0);
  const currentSource = user && profile.musicSource === "user" && hasUserPlaylist ? "user" : "admin";

  // Compact single bottom-right floating FAB button on mobile (zero bottom-bar clutter, butter-smooth!)
  if (isMobile) {
    const mobileNavLinks = [
      { label: "หน้าแรก", href: "/", active: pathname === "/", icon: Home },
      { label: "คลังม็อด", href: "/mods", active: pathname === "/mods" || pathname?.startsWith("/mods/"), icon: LayoutGrid },
      { label: "เว็บบอร์ด", href: "/board", active: pathname === "/board" || pathname?.startsWith("/board/"), icon: MessagesSquare },
      { label: "เสนอม็อด", href: "/requests", active: pathname === "/requests", icon: MessageSquarePlus },
      { label: user ? "บัญชีของฉัน" : "เข้าสู่ระบบ", href: "/account", active: pathname === "/account", icon: User },
    ];

    return (
      <div
        ref={dockRootRef}
        style={{ bottom: "max(16px, env(safe-area-inset-bottom))" }}
        className="fixed right-4 z-40 flex flex-col items-end gap-2.5"
      >
        <AnimatePresence>
          {musicOpen && (
            <motion.div
              ref={musicPopoverRef}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.16 }}
              className="w-[min(calc(100vw-32px),330px)] rounded-2xl border border-white/15 bg-[#0b1020]/96 shadow-[0_20px_50px_rgba(0,0,0,0.88)] p-3.5 space-y-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {bgm.trackThumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={bgm.trackThumbnail}
                    alt={bgm.trackTitle}
                    className="w-10 h-10 rounded-xl object-cover border border-white/15 shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-[#69beff]/15 border border-[#69beff]/35 flex items-center justify-center shrink-0">
                    <Headphones className="w-4 h-4 text-[#7fd2ff]" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-white truncate">{bgm.trackTitle}</p>
                  <p className="text-[11px] text-white/55 truncate">{bgm.trackArtist}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => sendBgm("prev")}
                  aria-label="เพลงก่อนหน้า"
                  className="w-8 h-8 rounded-full bg-white/[0.08] flex items-center justify-center text-white/85"
                >
                  <SkipBack className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => sendBgm("toggle")}
                  className="px-3.5 h-8 rounded-full bg-white text-[#080d1a] font-bold text-xs inline-flex items-center gap-1.5"
                >
                  {bgm.playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{bgm.playing ? "พัก" : "เล่น"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => sendBgm("next")}
                  aria-label="เพลงถัดไป"
                  className="w-8 h-8 rounded-full bg-white/[0.08] flex items-center justify-center text-white/85"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => sendBgm("mute")}
                  aria-label={bgm.muted ? "เปิดเสียง" : "ปิดเสียง"}
                  className="ml-auto w-8 h-8 rounded-full bg-white/[0.08] flex items-center justify-center text-white/85"
                >
                  {bgm.muted || bgm.volume === 0 ? (
                    <VolumeX className="w-3.5 h-3.5 text-rose-400" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-[#7fd2ff]" />
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="เมนูด่วนมือถือ"
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.94 }}
              transition={{ duration: 0.16 }}
              className="w-[188px] rounded-2xl border border-white/15 bg-[#0b1020]/96 shadow-[0_20px_50px_rgba(0,0,0,0.88)] p-2 space-y-1"
            >
              {mobileNavLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      item.active
                        ? "bg-gradient-to-r from-[#0ea5e9]/35 to-[#6366f1]/35 border border-[#7fd2ff]/45 text-white"
                        : "text-white/80 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0 text-[#7fd2ff]" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setMusicOpen((o) => !o);
                }}
                className="w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-white/80 hover:bg-white/[0.08] hover:text-white transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Headphones className="w-4 h-4 shrink-0 text-[#7fd2ff]" />
                  <span>เพลงประกอบ</span>
                </span>
                {bgm.playing && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                )}
              </button>
            </motion.nav>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => {
            setMusicOpen(false);
            setMobileMenuOpen((o) => !o);
          }}
          aria-label={mobileMenuOpen ? "ปิดเมนูด่วน" : "เปิดเมนูด่วน"}
          aria-expanded={mobileMenuOpen}
          className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#0ea5e9] via-[#2563eb] to-[#7c3aed] border border-white/35 text-white shadow-[0_12px_32px_rgba(37,99,235,0.65)] flex items-center justify-center active:scale-90 transition-transform"
        >
          {mobileMenuOpen || musicOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          {bgm.playing && !mobileMenuOpen && !musicOpen && (
            <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#070a14]" />
          )}
        </button>
      </div>
    );
  }

  return (
    <div
      ref={dockRootRef}
      style={{ bottom: "max(12px, env(safe-area-inset-bottom))" }}
      className="fixed left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2.5 max-w-[calc(100vw-16px)]"
    >
      {/* Compact Music Popover (supports mouse-wheel volume & outside-click close) */}
      <AnimatePresence>
        {musicOpen && (
          <motion.div
            ref={musicPopoverRef}
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="w-[min(calc(100vw-24px),345px)] rounded-2xl border border-white/15 bg-[#0b1020]/94 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.85)] p-3.5 space-y-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {bgm.trackThumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={bgm.trackThumbnail}
                  alt={bgm.trackTitle}
                  className="w-10 h-10 rounded-xl object-cover border border-white/15 shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-[#69beff]/15 border border-[#69beff]/35 flex items-center justify-center shrink-0">
                  <Headphones className="w-4 h-4 text-[#7fd2ff]" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-white truncate">{bgm.trackTitle}</p>
                <p className="text-[11px] text-white/55 truncate">{bgm.trackArtist}</p>
              </div>
            </div>

            {/* Playback + Volume */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => sendBgm("prev")}
                aria-label="เพลงก่อนหน้า"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-white/80 cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => sendBgm("toggle")}
                aria-label={bgm.playing ? "พักเพลง" : "เล่นเพลง"}
                className="px-3.5 h-8 rounded-full bg-white text-[#080d1a] font-bold text-xs inline-flex items-center gap-1.5 hover:bg-[#d7eeff] transition cursor-pointer"
              >
                {bgm.playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{bgm.playing ? "พัก" : "เล่น"}</span>
              </button>
              <button
                type="button"
                onClick={() => sendBgm("next")}
                aria-label="เพลงถัดไป"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-white/80 cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center gap-1.5 flex-1 ml-1 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 min-w-0">
                <button
                  type="button"
                  onClick={() => sendBgm("mute")}
                  className="text-white/75 hover:text-white cursor-pointer shrink-0 p-0.5"
                  aria-label={bgm.muted || bgm.volume === 0 ? "เปิดเสียง" : "ปิดเสียง"}
                >
                  {bgm.muted || bgm.volume === 0 ? (
                    <VolumeX className="w-3.5 h-3.5 text-rose-400" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-[#7fd2ff]" />
                  )}
                </button>
                {bgm.volumeLockedByIOS ? (
                  <span className="text-[10px] text-amber-200/90 truncate leading-tight">
                    ใช้ปุ่มเสียงข้างเครื่อง (iOS YT)
                  </span>
                ) : (
                  <>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={bgm.muted ? 0 : bgm.volume}
                      onInput={(e) => sendBgm("volume", Number((e.target as HTMLInputElement).value))}
                      onChange={(e) => sendBgm("volume", Number(e.target.value))}
                      aria-label="ระดับเสียง"
                      className="w-full accent-[#69beff] h-5 touch-none cursor-pointer"
                    />
                    <span className="text-[10px] font-mono tabular-nums text-white/60 w-7 text-right shrink-0">
                      {bgm.muted ? "0%" : `${Math.round(bgm.volume * 100)}%`}
                    </span>
                  </>
                )}
              </div>
            </div>

            {bgm.volumeLockedByIOS && (
              <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-amber-400/10 border border-amber-300/25 text-[10px] text-amber-100/90">
                <span className="leading-snug">
                  iOS ล็อกระดับเสียง YouTube (กดปิดเสียงหรือใช้ปุ่มข้างเครื่องได้)
                </span>
                {bgm.hasLocalTrack && (
                  <button
                    type="button"
                    onClick={() => sendBgm("switch-local")}
                    className="px-2 py-1 rounded-lg bg-amber-300/25 hover:bg-amber-300/40 text-white font-semibold shrink-0 cursor-pointer"
                  >
                    ใช้เพลงปรับเสียงได้
                  </button>
                )}
              </div>
            )}

            {/* Playlist Source Switcher (Admin vs Personal for logged-in users) */}
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.08]">
              {user ? (
                <div className="flex items-center gap-1 p-1 rounded-full bg-white/[0.05] border border-white/10 w-full">
                  <button
                    type="button"
                    onClick={() => void updateProfileSettings({ musicSource: "admin" })}
                    className={`flex-1 py-1 px-2 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                      currentSource === "admin"
                        ? "bg-white text-[#080d1a]"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    เพลงของเว็บ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (hasUserPlaylist) {
                        void updateProfileSettings({ musicSource: "user" });
                      } else {
                        setMusicOpen(false);
                        window.location.href = "/account?tab=playlist";
                      }
                    }}
                    className={`flex-1 py-1 px-2 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                      currentSource === "user"
                        ? "bg-gradient-to-r from-[#38bdf8] to-[#818cf8] text-white"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {hasUserPlaylist
                      ? `เพลย์ลิสต์ฉัน (${profile.userPlaylist?.length})`
                      : "+ จัดเพลย์ลิสต์"}
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between w-full text-[11px] text-white/55">
                  <span>เพลย์ลิสต์แอดมิน</span>
                  <Link
                    href="/account"
                    onClick={() => setMusicOpen(false)}
                    className="text-[#7fd2ff] hover:underline font-semibold"
                  >
                    ล็อกอินเพื่อจัดเพลย์ลิสต์เอง
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simple Floating Magnification Dock (zero horizontal clipping on 360px+ mobile) */}
      <motion.nav
        data-dock="true"
        aria-label="แถบนำทางด่วน"
        onMouseMove={(e) => {
          if (!isMobile) mouseX.set(e.pageX);
        }}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={`flex items-end ${
          isMobile ? "gap-1.5 px-2.5 py-1.5 rounded-[18px]" : "gap-2 px-3 py-2 rounded-[22px]"
        } max-w-full border border-white/15 bg-[#090e1c]/86 backdrop-blur-2xl shadow-[0_16px_44px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.16)]`}
      >
        <DockIcon
          label="หน้าแรก"
          href="/"
          active={pathname === "/"}
          compact={isMobile}
          mouseX={mouseX}
          icon={<Home className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />}
        />
        <DockIcon
          label="คลังม็อด"
          href="/mods"
          active={pathname === "/mods" || pathname?.startsWith("/mods/")}
          compact={isMobile}
          mouseX={mouseX}
          icon={<LayoutGrid className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />}
        />
        <DockIcon
          label="เว็บบอร์ด"
          href="/board"
          active={pathname === "/board" || pathname?.startsWith("/board/")}
          compact={isMobile}
          mouseX={mouseX}
          icon={<MessagesSquare className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />}
        />
        {!isMobile && (
          <DockIcon
            label="ค้นหาด่วน"
            onClick={openSearch}
            mouseX={mouseX}
            icon={<Search className="w-[18px] h-[18px]" />}
          />
        )}
        <DockIcon
          label="เสนอม็อด"
          href="/requests"
          active={pathname === "/requests"}
          compact={isMobile}
          mouseX={mouseX}
          icon={<MessageSquarePlus className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />}
        />
        {!isMobile && (
          <DockIcon
            label="ติดต่อผู้พัฒนา"
            onClick={openDevChat}
            mouseX={mouseX}
            icon={<MessageCircle className="w-[18px] h-[18px]" />}
          />
        )}

        <span aria-hidden="true" className="w-px h-6 sm:h-7 bg-white/12 mx-0.5 self-center shrink-0" />

        <div ref={musicTriggerRef} className="relative shrink-0">
          <AnimatePresence>
            {wheelVolBadge && !musicOpen && (
              <motion.span
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.9 }}
                className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#090f20]/95 border border-[#69beff]/55 text-[11px] font-mono font-bold text-[#7fd2ff] shadow-xl whitespace-nowrap"
              >
                เสียง {wheelVolBadge}
              </motion.span>
            )}
          </AnimatePresence>
          <DockIcon
            label={bgm.playing ? `${bgm.trackTitle} (เลื่อนลูกกลิ้งปรับเสียง)` : "เพลงประกอบ (เลื่อนลูกกลิ้งปรับเสียง)"}
            active={musicOpen}
            badgeDot={bgm.playing}
            compact={isMobile}
            onClick={() => setMusicOpen((o) => !o)}
            mouseX={mouseX}
            icon={<Headphones className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />}
          />
        </div>
        <DockIcon
          label={user ? "บัญชีของฉัน" : "เข้าสู่ระบบ"}
          href="/account"
          active={pathname === "/account"}
          compact={isMobile}
          mouseX={mouseX}
          icon={<User className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />}
        />

        {!isMobile && showScrollTop && (
          <DockIcon
            label="ขึ้นบนสุด"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            mouseX={mouseX}
            icon={<ArrowUp className="w-[18px] h-[18px]" />}
          />
        )}
      </motion.nav>
    </div>
  );
}

export default Dock;
