"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, LayoutGrid, MessageCircle, MessageSquarePlus, MessagesSquare, Search, Snowflake, Volume2, VolumeX } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { NexusModsLogo, ThaiFlagIcon } from "./BrandIcons";
import { SearchModal } from "./SearchModal";
import { UpdateBell } from "./UpdateBell";
import { FestiveLogoAccent, FestiveNavLights } from "./FestiveDecor";
import { useSiteTheme } from "./ThemeProvider";
import MetallicPaint from "./reactbits/MetallicPaint";
import { DeveloperProfileModal } from "./DeveloperProfileModal";
import { UserAuthMenu } from "./UserAuthMenu";
import { NexusConfirmLink } from "./NexusConfirmLink";
import { isUiSoundEnabled, subscribeUiSound, toggleUiSound } from "@/lib/soundEffects";

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [devProfileOpen, setDevProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const pathname = usePathname();
  const { theme, snowEnabled, toggleSnow } = useSiteTheme();

  useEffect(() => {
    setSfxOn(isUiSoundEnabled());
    return subscribeUiSound(setSfxOn);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.code === "KeyK" || e.key.toLowerCase() === "k")) {
        e.preventDefault();
        e.stopPropagation();
        setSearchOpen((prev) => !prev);
        return;
      }

      const tag = (e.target as HTMLElement | null)?.tagName;
      const isEditable =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        (e.target as HTMLElement | null)?.isContentEditable;

      if (!isEditable && !e.ctrlKey && !e.metaKey && !e.altKey && e.key === "/") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    const onOpenSearch = () => setSearchOpen(true);
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("matareal-open-search", onOpenSearch);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("matareal-open-search", onOpenSearch);
    };
  }, []);

  const isHome = pathname === "/";
  const isMods = pathname === "/mods" || pathname?.startsWith("/mods/");
  const isBoard = pathname === "/board" || pathname?.startsWith("/board/");
  const isRequests = pathname === "/requests";

  const navItems = [
    { href: "/", isPageLink: false, label: "หน้าแรก", icon: Home, active: isHome },
    { href: "/mods", isPageLink: true, label: "คลังม็อด", icon: LayoutGrid, active: isMods },
    { href: "/board", isPageLink: true, label: "เว็บบอร์ด", icon: MessagesSquare, active: isBoard },
    { href: "/requests", isPageLink: true, label: "เสนอม็อด", icon: MessageSquarePlus, active: isRequests },
  ];

  const openDevChat = () => {
    window.dispatchEvent(new CustomEvent("matareal-open-chat"));
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    isPageLink = false
  ) => {
    if (isPageLink || !isHome) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header
        style={{ top: "calc(var(--admin-bar-h, 0px) + 14px)" }}
        className="fixed inset-x-0 z-40 pointer-events-none px-3 sm:px-6 transition-[top] duration-200 flex flex-col items-center"
      >
        {/* Spacious, Comfortable Floating Glass Navigation Bar (66px desktop, zero-clip mobile 360px+) */}
        <div
          className={`pointer-events-auto w-full max-w-[1360px] h-[54px] sm:h-[66px] pl-2.5 pr-2.5 sm:pl-4 sm:pr-4 lg:pl-5 lg:pr-5 rounded-full flex items-center justify-between gap-2 lg:gap-3 transition-all duration-300 ${
            scrolled ? "synapse-capsule synapse-capsule-scrolled" : "synapse-capsule"
          }`}
        >
          {/* Left: Clickable MetallicPaint Profile Avatar (Opens Dev SpotlightCard) + Brand Lockup */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0 pl-0.5">
            <button
              type="button"
              onClick={() => setDevProfileOpen(true)}
              aria-label="เปิดโปรไฟล์ผู้พัฒนา MaTaReaL"
              title="ดูโปรไฟล์ผู้พัฒนา MaTaReaL"
              className="relative w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-full bg-white/[0.04] backdrop-blur-md ring-1 ring-white/25 hover:ring-[#fde08d]/80 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer shadow-[0_0_24px_-6px_rgba(225,29,72,0.52)]"
            >
              <MetallicPaint size={36} accent="crimson-gold" speed={0.85} />
              <FestiveLogoAccent />
            </button>

            <Link
              href="/"
              onClick={(e) => handleNavClick(e)}
              className="flex items-center gap-1.5 sm:gap-2 group shrink-0 min-w-0"
            >
              <span className="font-display font-bold text-[14px] sm:text-[16px] tracking-[0.09em] bg-clip-text text-transparent bg-gradient-to-r from-white via-[#d6e7ff] to-[#69beff] group-hover:brightness-110 transition whitespace-nowrap">
                MATAREAL
                <span className="hidden xl:inline font-medium tracking-normal text-white/75 ml-1.5">
                  ม็อดไทย
                </span>
              </span>
              <ThaiFlagIcon className="w-3.5 h-2.5 sm:w-4 sm:h-3 shrink-0 opacity-95" />
            </Link>
          </div>

          {/* Center: High-Contrast Tactile Nav Pill Tray (lg:1024px+ so iPad portrait/tablet NEVER clips buttons!) */}
          <nav
            aria-label="เมนูหลัก"
            className="hidden lg:flex items-center gap-1 xl:gap-1.5 p-1 rounded-full bg-white/[0.045] border border-white/[0.10] shrink-0"
          >
            {navItems.map((nav) => {
              const Icon = nav.icon;
              return (
                <Link
                  key={nav.href}
                  href={nav.href}
                  onClick={(e) => handleNavClick(e, nav.isPageLink)}
                  className={`relative h-9 px-2.5 xl:px-3.5 rounded-full text-[12.5px] xl:text-[13px] font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap active:scale-95 ${
                    nav.active
                      ? "text-white"
                      : "text-[#dbe2f7] hover:text-white bg-white/[0.04] hover:bg-white/[0.12] border border-white/[0.07] hover:border-white/20"
                  }`}
                >
                  {nav.active && (
                    <motion.span
                      layoutId="synapse-nav-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#0ea5e9]/90 via-[#2563eb]/90 to-[#7c3aed]/85 border border-white/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_22px_-6px_rgba(56,189,248,0.75)]"
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                  <span className="relative z-10">{nav.label}</span>
                </Link>
              );
            })}

            <button
              type="button"
              onClick={openDevChat}
              className="relative h-9 px-2.5 xl:px-3.5 rounded-full text-[12.5px] xl:text-[13px] font-semibold text-white bg-gradient-to-r from-[#4022b4]/85 via-[#6c3ae0]/80 to-[#0284c7]/80 hover:brightness-115 border border-[#efa5ff]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_22px_-6px_rgba(120,72,222,0.75)] inline-flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer active:scale-95"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#f3e8ff] shrink-0" />
              <span>ติดต่อผู้พัฒนา</span>
            </button>
          </nav>

          {/* Right: Search, Bell, Snow, Nexus, Mobile/Tablet Chat, User Account (Fits cleanly on every aspect ratio!) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="ค้นหาม็อด"
              title="ค้นหาม็อด (/ หรือ Ctrl+K)"
              className="inline-flex items-center justify-center gap-2 w-8 h-8 sm:w-9 sm:h-9 2xl:w-auto 2xl:px-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.11] hover:border-white/25 text-[13px] text-[#c5c9de] hover:text-white transition cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden 2xl:inline">ค้นหา</span>
              <kbd className="hidden 2xl:inline px-1.5 py-0.5 rounded bg-white/[0.08] font-mono text-[10px] text-white/70 leading-none">
                /
              </kbd>
            </button>

            <button
              type="button"
              onClick={openDevChat}
              aria-label="ติดต่อผู้พัฒนา"
              title="แชทติดต่อผู้พัฒนา"
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0070d1]/20 hover:bg-[#0070d1]/35 border border-[#69beff]/35 text-[#7fd2ff] hover:text-white transition cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            </button>

            <UpdateBell />

            <button
              type="button"
              data-sfx-mute="true"
              onClick={() => setSfxOn(toggleUiSound())}
              aria-label={sfxOn ? "ปิดเสียงเอฟเฟกต์ UI" : "เปิดเสียงเอฟเฟกต์ UI"}
              title={sfxOn ? "เสียง UI: เปิดอยู่ (คลิกเพื่อปิด)" : "เสียง UI: ปิดอยู่ (คลิกเพื่อเปิด)"}
              className={`hidden xl:flex w-9 h-9 rounded-full border items-center justify-center transition cursor-pointer shrink-0 ${
                sfxOn
                  ? "bg-sky-400/14 border-sky-300/35 text-sky-200 hover:bg-sky-400/24"
                  : "bg-white/[0.05] border-white/10 text-zinc-400 hover:text-white"
              }`}
            >
              {sfxOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {theme.isFestive && (
              <button
                type="button"
                onClick={toggleSnow}
                aria-label={snowEnabled ? "ปิดเอฟเฟกต์หิมะตก" : "เปิดเอฟเฟกต์หิมะตก"}
                className={`hidden xl:flex w-9 h-9 rounded-full border items-center justify-center transition cursor-pointer ${
                  snowEnabled
                    ? "bg-amber-300/15 border-amber-200/35 text-amber-200"
                    : "bg-white/[0.05] border-white/10 text-zinc-400 hover:text-white"
                }`}
              >
                <Snowflake className="w-4 h-4" />
              </button>
            )}

            <div className="hidden xl:flex shrink-0">
              <NexusConfirmLink
                href={SITE_CONFIG.nexusProfileUrl}
                title={`Nexus Mods (${SITE_CONFIG.nexusUsername})`}
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-[#D97B29]/22 border border-white/[0.11] hover:border-[#F5A64B]/60 inline-flex items-center justify-center text-white transition shrink-0"
              >
                <NexusModsLogo className="w-4 h-4 shrink-0" />
              </NexusConfirmLink>
            </div>

            <UserAuthMenu />
          </div>
        </div>

        <div className="max-w-[1200px] w-full mx-auto px-6 pointer-events-none">
          <FestiveNavLights />
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <DeveloperProfileModal open={devProfileOpen} onClose={() => setDevProfileOpen(false)} />
    </>
  );
}
