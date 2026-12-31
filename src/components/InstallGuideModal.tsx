"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  FileArchive,
  FileCheck2,
  FolderOpen,
  Gamepad2,
  X,
} from "lucide-react";
import type { InstallGuidePlatform, ModInstallGuide } from "@/data/installGuides";
import Folder from "./reactbits/Folder";
import RubberSegment from "./reactbits/RubberSegment";

interface InstallGuideModalProps {
  open: boolean;
  onClose: () => void;
  gameTitle: string;
  guide: ModInstallGuide;
}

interface ParsedPlacement {
  anchorName: string;
  targetFolderLabel: string;
  dropItems: { name: string; isDir: boolean }[];
  isNestedInSubfolder: boolean;
}

/**
 * Extracts the essential 2 visual elements from any game's install guide:
 * 1) The anchor .exe pillar ("เสาหลัก")
 * 2) The single React Bits <Folder /> + mod files fanning right out of it!
 */
function parseSimplePlacement(platform: InstallGuidePlatform): ParsedPlacement {
  const anchorNode =
    platform.tree.find((n) => n.role === "anchor" && n.type === "file") ||
    platform.tree.find((n) => n.role === "anchor");

  const modNodes = platform.tree.filter((n) => n.role === "mod");

  // Detect if mod goes inside a subfolder like "mods/DK_PC_Steam_GOG_ThaiMod_v1.0.zip"
  const nestedNode = modNodes.find((n) => {
    const clean = n.name.replace(/\\/g, "/").replace(/\/+$/, "");
    return clean.includes("/");
  });

  if (nestedNode) {
    const segments = nestedNode.name.replace(/\\/g, "/").replace(/\/+$/, "").split("/").filter(Boolean);
    const folderName = `${segments[0]}/`;
    const innerFiles = modNodes.map((n) => {
      const parts = n.name.replace(/\\/g, "/").replace(/\/+$/, "").split("/").filter(Boolean);
      const leaf = parts.length > 1 ? parts.slice(1).join("/") : parts[0];
      return { name: leaf, isDir: n.type === "dir" };
    });
    return {
      anchorName: anchorNode?.name || "Game.exe",
      targetFolderLabel: folderName,
      dropItems: innerFiles.slice(0, 3),
      isNestedInSubfolder: true,
    };
  }

  // Direct placement beside .exe (e.g. ThaiMod/ + winhttp.dll + doorstop_config.ini, or StageTour_Data/)
  const firstModDir = modNodes.find((n) => n.type === "dir");
  const items = platform.dragItems.map((it) => ({
    name: it.name,
    isDir: it.type === "dir",
  }));

  return {
    anchorName: anchorNode?.name || "Game.exe",
    targetFolderLabel: firstModDir ? firstModDir.name : "วางข้าง .exe",
    dropItems: items.slice(0, 3),
    isNestedInSubfolder: false,
  };
}

export function InstallGuideModal({
  open,
  onClose,
  gameTitle,
  guide,
}: InstallGuideModalProps) {
  const [mounted, setMounted] = useState(false);
  const [platIdx, setPlatIdx] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) setPlatIdx(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const activePlatform = guide.platforms[Math.min(platIdx, guide.platforms.length - 1)];

  const placement = useMemo(
    () => (activePlatform ? parseSimplePlacement(activePlatform) : null),
    [activePlatform]
  );

  if (!mounted) return null;

  const folderPapers = placement
    ? placement.dropItems.map((item) => (
        <div
          key={item.name}
          title={item.name}
          className="w-full h-full px-1.5 py-1.5 flex flex-col items-center justify-center gap-1 text-center bg-gradient-to-b from-[#0f2e25] to-[#081a15]"
        >
          {item.isDir ? (
            <FolderOpen className="w-4 h-4 text-emerald-300 shrink-0" />
          ) : item.name.toLowerCase().endsWith(".zip") ? (
            <FileArchive className="w-4 h-4 text-emerald-300 shrink-0" />
          ) : (
            <FileCheck2 className="w-4 h-4 text-emerald-300 shrink-0" />
          )}
          <span className="font-mono text-[8px] font-bold text-emerald-100 leading-tight line-clamp-2 break-all">
            {item.name}
          </span>
        </div>
      ))
    : [];

  return createPortal(
    <AnimatePresence>
      {open && activePlatform && placement && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/82 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`ตำแหน่งวางไฟล์ ${gameTitle}`}
            initial={{ opacity: 0, scale: 0.94, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, y: 10, filter: "blur(6px)" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-[28px] bg-[#080c17]/96 border border-white/[0.15] shadow-[0_36px_100px_-16px_rgba(0,0,0,0.96)] overflow-hidden"
          >
            {/* Minimal Top Bar */}
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-white truncate">
                  ตำแหน่งวางไฟล์ — {gameTitle}
                </h3>
                {guide.platforms.length > 1 && (
                  <div className="mt-2">
                    <RubberSegment
                      ariaLabel="เลือกแพลตฟอร์มเกม"
                      value={platIdx}
                      onChange={setPlatIdx}
                      options={guide.platforms.map((p, idx) => ({
                        value: idx,
                        label: p.platformLabel,
                      }))}
                    />
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="ปิด"
                className="w-9 h-9 rounded-full bg-white/[0.07] hover:bg-white/[0.16] text-white/80 hover:text-white flex items-center justify-center shrink-0 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* ULTRA-CLEAN VISUAL STAGE: .exe Anchor Pillar + Interactive React Bits <Folder /> */}
            <div className="px-6 pt-16 pb-10 bg-gradient-to-b from-[#070a14] via-[#0a1020] to-[#070a14]">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
                {/* 1. Anchor .exe Pillar ("เสาหลัก") */}
                <div className="flex flex-col items-center gap-2.5 text-center">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/40 text-[10.5px] font-bold text-sky-200">
                    เสาหลักของโฟลเดอร์เกม
                  </span>
                  <div className="w-36 h-32 rounded-[22px] bg-gradient-to-br from-sky-500/18 via-[#0d172c] to-[#080d1a] border border-sky-300/40 shadow-[0_18px_40px_-14px_rgba(56,189,248,0.4)] flex flex-col items-center justify-center gap-2 p-3">
                    <div className="w-12 h-12 rounded-2xl bg-sky-400/15 border border-sky-300/35 flex items-center justify-center">
                      <Gamepad2 className="w-6 h-6 text-sky-300" />
                    </div>
                    <span className="font-mono text-xs font-bold text-white break-all line-clamp-2 leading-tight">
                      {placement.anchorName}
                    </span>
                  </div>
                </div>

                {/* Connector Arrow */}
                <div className="flex flex-col items-center gap-1 text-emerald-300/80">
                  <ArrowRight className="w-6 h-6 rotate-90 sm:rotate-0" />
                  <span className="text-[10px] font-semibold whitespace-nowrap">
                    {placement.isNestedInSubfolder ? "วางข้างใน" : "วางคู่กัน"}
                  </span>
                </div>

                {/* 2. Pure Interactive React Bits <Folder /> */}
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="pt-8 pb-2">
                    <Folder
                      key={`${platIdx}-${placement.targetFolderLabel}`}
                      color="#10b981"
                      size={1.45}
                      defaultOpen
                      label={placement.targetFolderLabel}
                      items={folderPapers}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-[240px]">
                    {activePlatform.dragItems.map((it) => (
                      <span
                        key={it.name}
                        className="px-2 py-0.5 rounded-md font-mono text-[10.5px] font-semibold bg-emerald-500/16 text-emerald-200 border border-emerald-400/35"
                      >
                        {it.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal Single-Line Footer */}
            <div className="px-5 py-3.5 border-t border-white/[0.08] bg-white/[0.02] text-center">
              <p className="text-[11.5px] text-[#a8adc7] leading-relaxed">
                {activePlatform.howToOpen}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
