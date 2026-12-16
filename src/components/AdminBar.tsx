"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Crown,
  Film,
  Layers,
  LayoutGrid,
  LogOut,
  MessageSquarePlus,
  ShieldCheck,
  Snowflake,
  Sun,
} from "lucide-react";
import type { HeroDisplayMode, SeasonalThemeMode, SiteThemeSettings } from "@/data/types";
import type { ResolvedThemeState } from "@/lib/theme";
import { useSiteTheme } from "./ThemeProvider";

export function AdminBar() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [savingTheme, setSavingTheme] = useState(false);
  const [savingHero, setSavingHero] = useState(false);
  const router = useRouter();
  const { theme, applyServerTheme } = useSiteTheme();
  const activeHeroMode: HeroDisplayMode = theme.settings.heroMode ?? "3d-parallax";

  useEffect(() => {
    let active = true;
    fetch("/api/admin/auth", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { isAdmin?: boolean }) => {
        if (active && d.isAdmin) setIsAdmin(true);
      })
      .catch(() => {});
    const handleQuickHeroCycle = async () => {
    if (savingHero) return;
    const order: HeroDisplayMode[] = ["3d-parallax", "veo-video", "classic"];
    const nextHero = order[(order.indexOf(activeHeroMode) + 1) % order.length];
    setSavingHero(true);
    try {
      const res = await fetch("/api/theme", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ heroMode: nextHero }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as {
        settings: SiteThemeSettings;
        resolved: ResolvedThemeState;
      };
      applyServerTheme(data.settings, data.resolved);
      router.refresh();
    } finally {
      setSavingHero(false);
    }
  };

  return () => {
      active = false;
    };
  }, []);

  if (!isAdmin) return null;

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setIsAdmin(false);
    router.refresh();
    window.location.reload();
  };

  const handleQuickThemeToggle = async () => {
    if (savingTheme) return;
    const nextMode: SeasonalThemeMode = theme.isFestive ? "normal" : "festive";
    setSavingTheme(true);
    try {
      const res = await fetch("/api/theme", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: nextMode }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as {
        settings: SiteThemeSettings;
        resolved: ResolvedThemeState;
      };
      applyServerTheme(data.settings, data.resolved);
      router.refresh();
    } finally {
      setSavingTheme(false);
    }
  };

  const handleQuickHeroCycle = async () => {
    if (savingHero) return;
    const order: HeroDisplayMode[] = ["3d-parallax", "veo-video", "classic"];
    const nextHero = order[(order.indexOf(activeHeroMode) + 1) % order.length];
    setSavingHero(true);
    try {
      const res = await fetch("/api/theme", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ heroMode: nextHero }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as {
        settings: SiteThemeSettings;
        resolved: ResolvedThemeState;
      };
      applyServerTheme(data.settings, data.resolved);
      router.refresh();
    } finally {
      setSavingHero(false);
    }
  };

  return (
    <div className="relative z-50 bg-gradient-to-r from-[#881337] via-[#be123c] to-[#9f1239] border-b border-amber-300/35 text-white">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 font-bold min-w-0">
          <Crown className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <span className="truncate">โหมดแอดมิน (MaTaReaL)</span>
          <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] bg-black/30 text-amber-200 border border-amber-300/30 shrink-0">
            <ShieldCheck className="w-3 h-3" />
            มองเห็นเฉพาะคุณ
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            disabled={savingHero}
            onClick={handleQuickHeroCycle}
            title="คลิกสลับโหมด Hero หน้าแรกทันที: 3D Parallax 4K -> วิดีโอ Veo -> หน้าแรกแบบเดิม"
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-black/30 hover:bg-black/50 border border-amber-300/35 text-amber-100 font-semibold transition cursor-pointer disabled:opacity-60"
          >
            {activeHeroMode === "veo-video" ? (
              <Film className="w-3 h-3 text-[#ff9ec2] shrink-0" />
            ) : activeHeroMode === "classic" ? (
              <LayoutGrid className="w-3 h-3 text-sky-200 shrink-0" />
            ) : (
              <Layers className="w-3 h-3 text-amber-200 shrink-0" />
            )}
            <span className="hidden md:inline">
              {savingHero
                ? "กำลังสลับ Hero..."
                : activeHeroMode === "veo-video"
                  ? "Hero: วิดีโอ Veo"
                  : activeHeroMode === "classic"
                    ? "Hero: แบบเดิม"
                    : "Hero: 3D 4K"}
            </span>
            <span className="md:hidden">
              {activeHeroMode === "veo-video"
                ? "Veo"
                : activeHeroMode === "classic"
                  ? "เดิม"
                  : "3D"}
            </span>
          </button>

          <button
            type="button"
            disabled={savingTheme}
            onClick={handleQuickThemeToggle}
            title="คลิกสลับธีมหน้าเว็บทันทีระหว่างโหมดปกติและโหมดเทศกาลสิ้นปี"
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-black/30 hover:bg-black/50 border border-amber-300/35 text-amber-100 font-semibold transition cursor-pointer disabled:opacity-60"
          >
            {theme.isFestive ? (
              <Snowflake className="w-3 h-3 text-sky-200 shrink-0" />
            ) : (
              <Sun className="w-3 h-3 text-amber-200 shrink-0" />
            )}
            <span className="hidden sm:inline">
              {savingTheme
                ? "กำลังสลับ..."
                : theme.isFestive
                  ? "ธีมเทศกาล · สลับเป็นปกติ"
                  : "ธีมปกติ · เปิดเทศกาล"}
            </span>
            <span className="sm:hidden">{theme.isFestive ? "เทศกาล" : "ปกติ"}</span>
          </button>

          <Link
            href="/requests"
            className="hidden sm:inline-flex items-center gap-1 hover:text-amber-200 font-semibold transition"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            จัดการคำขอเกม
          </Link>
          <Link
            href="/admin"
            className="hover:text-amber-200 font-semibold transition"
          >
            แผงแอดมิน
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-black/30 hover:bg-black/50 text-white/95 font-semibold transition cursor-pointer"
          >
            <LogOut className="w-3 h-3" />
            ออก
          </button>
        </div>
      </div>
    </div>
  );
}
