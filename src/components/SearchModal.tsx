"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowRight, ExternalLink, CornerDownLeft } from "lucide-react";
import { MODS } from "@/data/mods";
import { SITE_CONFIG } from "@/data/site";
import { NexusConfirmLink } from "./NexusConfirmLink";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MODS.slice(0, 12);
    return MODS.filter(
      (m) =>
        m.gameTitle.toLowerCase().includes(q) ||
        m.thaiTitle.toLowerCase().includes(q) ||
        m.shortDescription.toLowerCase().includes(q) ||
        m.genres.some((g) => g.toLowerCase().includes(q)) ||
        (m.series?.name.toLowerCase().includes(q) ?? false) ||
        (m.series?.thaiName?.toLowerCase().includes(q) ?? false) ||
        m.tags.some((t) => t.toLowerCase().includes(q)) ||
        m.specs.aiModel.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
      } else if (e.key === "Enter" && results[activeIndex]) {
        e.preventDefault();
        router.push(`/mods/${results[activeIndex].slug}`);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, results, activeIndex, router]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/72 backdrop-blur-xl flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="ค้นหาม็อดภาษาไทย"
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#0B0D12]/94 border border-white/[0.14] shadow-[0_38px_100px_-24px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.12)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08]">
              <Search className="w-5 h-5 text-[#53B1FF] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาชื่อเกม ซีรีส์ แนวเกม หรือม็อดภาษาไทย..."
                className="flex-1 bg-transparent text-base text-[#F5F5F7] placeholder:text-[#6E6E77] outline-none"
              />
              <span className="hidden sm:inline-flex text-[11px] font-mono text-[#6E6E77] tabular-nums">
                {results.length} เกม
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดหน้าต่างค้นหา"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-white/70 hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-2.5 space-y-1">
              {results.length === 0 ? (
                <div className="py-12 text-center space-y-2.5">
                  <p className="text-sm text-[#A1A1AA]">ไม่พบม็อดที่ตรงกับ “{query}”</p>
                  <NexusConfirmLink
                    href={SITE_CONFIG.nexusProfileUrl}
                    title={`Nexus Mods (${SITE_CONFIG.nexusUsername})`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#53B1FF] hover:underline"
                  >
                    ลองค้นหาบน Nexus Mods ของ {SITE_CONFIG.nexusUsername}
                    <ExternalLink className="w-3 h-3" />
                  </NexusConfirmLink>
                </div>
              ) : (
                results.map((mod, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <Link
                      key={mod.slug}
                      href={`/mods/${mod.slug}`}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={onClose}
                      className={`flex items-center gap-3.5 p-2 rounded-2xl border transition group ${
                        selected
                          ? "bg-white/[0.09] border-white/25 shadow-[0_0_24px_-10px_rgba(0,112,209,0.55)]"
                          : "bg-transparent border-transparent hover:bg-white/[0.05]"
                      }`}
                    >
                      <div className="relative w-24 aspect-video rounded-xl overflow-hidden shrink-0 bg-black ring-1 ring-white/10">
                        <Image
                          src={mod.media.cover}
                          alt={mod.gameTitle}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-[#F5F5F7] truncate">
                          {mod.gameTitle}
                        </div>
                        <div className="text-xs text-[#A1A1AA] truncate">
                          {mod.specs.version} · {mod.specs.fileSize} · {mod.genres.slice(0, 2).join(", ")}
                        </div>
                      </div>
                      {selected ? (
                        <CornerDownLeft className="w-4 h-4 text-[#53B1FF] shrink-0 mr-1" />
                      ) : (
                        <ArrowRight className="w-4 h-4 text-[#6E6E77] shrink-0 mr-1" />
                      )}
                    </Link>
                  );
                })
              )}
            </div>

            <div className="px-5 py-2.5 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#6E6E77]">
              <div className="flex items-center gap-3">
                <span>↑↓ เลือกเกม</span>
                <span>↵ เปิดหน้าม็อด</span>
                <span>Esc ปิด</span>
              </div>
              <span>MaTaReaL Spotlight</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
