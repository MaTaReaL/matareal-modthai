"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileArchive,
  FileCode2,
  FileText,
  Folder as FolderIcon,
  Gamepad2,
} from "lucide-react";
import type { InstallGuidePlatform, ModInstallGuide } from "@/data/installGuides";
import RubberSegment from "./reactbits/RubberSegment";

interface InstallFolderPreviewProps {
  gameTitle: string;
  engine?: string;
  installPathExample?: string;
  guide: ModInstallGuide;
}

type ItemRole = "original" | "exe" | "mod";

interface SimItem {
  id: string;
  name: string;
  type: "dir" | "file";
  role: ItemRole;
  nestedFile?: string;
}

/**
 * Resolves the real root folder name of the game from `installPathExample` & platform hints
 * (e.g. "Escape Simulator 2", "Dome Keeper", "Fate EXTRA Record Demo", "Content", "Mods").
 */
function resolveRootFolderName(
  gameTitle: string,
  installPathExample: string | undefined,
  platform: InstallGuidePlatform
): string {
  const hint = platform.rootFolderHint || "";
  const label = platform.platformLabel || "";

  if (/โฟลเดอร์\s*Mods\s*ใน\s*AppData/i.test(hint)) {
    return "Mods";
  }

  const hasContentAsModChild = platform.tree.some(
    (n) => /^Content\/?$/i.test(n.name.trim()) && n.role === "mod"
  );

  if (
    !hasContentAsModChild &&
    ((/Xbox|Game Pass/i.test(label) && /Content/i.test(hint)) ||
      /^โฟลเดอร์\s*Content/i.test(hint))
  ) {
    return "Content";
  }

  if (installPathExample) {
    // Prefer the steamapps\common\<RootFolder> segment when available
    const commonMatch = installPathExample.match(
      /steamapps\\common\\([^\\|]+)/i
    );
    if (commonMatch?.[1]) {
      const cleaned = commonMatch[1]
        .replace(/\s*(?:หรือ|\|).*$/i, "")
        .trim();
      if (cleaned) return cleaned;
    }

    // Fallback: Epic Games / EA Games / XboxGames root folder
    const storeMatch = installPathExample.match(
      /(?:Epic Games|EA Games|XboxGames)\\([^\\|]+)/i
    );
    if (storeMatch?.[1]) {
      const cleaned = storeMatch[1]
        .replace(/\s*(?:หรือ|\|).*$/i, "")
        .trim();
      if (cleaned) return cleaned;
    }
  }

  return gameTitle;
}

/**
 * Builds an authentic, Explorer-ordered list of items inside the root game folder:
 * - "original" (Yellow): real original game folders/files
 * - "exe"      (Blue):   main game .exe file
 * - "mod"      (Green):  mod folders/files to place here (including nested zip inside mods/)
 */
function buildSimulatedItems(
  platform: InstallGuidePlatform,
  engine?: string
): SimItem[] {
  const items: SimItem[] = [];
  const nestedMap = new Map<string, string[]>();

  for (const node of platform.tree) {
    const clean = node.name.replace(/\\/g, "/").replace(/\/+$/, "");

    // Handle nested path like "mods/DK_PC_Steam_GOG_ThaiMod_v1.0.zip"
    if (clean.includes("/")) {
      const [parentDir, ...rest] = clean.split("/").filter(Boolean);
      const leaf = rest.join("/");
      const list = nestedMap.get(parentDir) || [];
      list.push(leaf);
      nestedMap.set(parentDir, list);
      continue;
    }

    const isExe = node.role === "anchor" && /\.exe$/i.test(clean);
    const role: ItemRole =
      node.role === "mod" ? "mod" : isExe ? "exe" : "original";

    items.push({
      id: `${role}-${node.type}-${clean}`,
      name: clean,
      type: node.type,
      role,
    });
  }

  // Push grouped nested folders (e.g., green `mods` folder with nested `.zip`)
  nestedMap.forEach((leaves, parentDir) => {
    items.push({
      id: `mod-dir-${parentDir}`,
      name: parentDir,
      type: "dir",
      role: "mod",
      nestedFile: leaves[0],
    });
  });

  // For genuine Unity builds that only list .exe + mod files without an original anchor file,
  // include UnityPlayer.dll (always present beside every Unity Windows .exe) in Yellow for clear 3-color context.
  const hasOriginal = items.some((it) => it.role === "original");
  const isUnity =
    Boolean(engine && /unity/i.test(engine)) ||
    items.some(
      (it) =>
        /_Data$/i.test(it.name) ||
        /^winhttp\.dll$/i.test(it.name) ||
        /^BepInEx$/i.test(it.name)
    );

  if (!hasOriginal && isUnity) {
    items.push({
      id: "original-file-UnityPlayer.dll",
      name: "UnityPlayer.dll",
      type: "file",
      role: "original",
    });
  }

  // Windows Explorer ordering: Folders first (original -> mod), then .exe, then files (original -> mod)
  const sortScore = (it: SimItem) => {
    if (it.type === "dir" && it.role === "original") return 0;
    if (it.type === "dir" && it.role === "mod") return 1;
    if (it.role === "exe") return 2;
    if (it.type === "file" && it.role === "original") return 3;
    return 4;
  };

  return items.sort((a, b) => sortScore(a) - sortScore(b));
}

function getItemStyles(role: ItemRole) {
  if (role === "exe") {
    return {
      card: "bg-gradient-to-b from-sky-500/24 via-[#0b1c36]/95 to-[#081326]/95 border-sky-400/75 shadow-[0_14px_34px_-12px_rgba(56,189,248,0.62)]",
      hoverRing: "ring-1 ring-sky-300/80 shadow-[0_20px_44px_-10px_rgba(56,189,248,0.85)]",
      iconWrap: "bg-sky-400/20 border-sky-300/50 text-sky-300",
      text: "text-white",
      dot: "bg-sky-400",
    };
  }

  if (role === "mod") {
    return {
      card: "bg-gradient-to-b from-emerald-500/24 via-[#09241c]/95 to-[#061813]/95 border-emerald-400/75 shadow-[0_14px_34px_-12px_rgba(16,185,129,0.6)]",
      hoverRing: "ring-1 ring-emerald-300/85 shadow-[0_20px_44px_-10px_rgba(16,185,129,0.85)]",
      iconWrap: "bg-emerald-400/20 border-emerald-300/50 text-emerald-300",
      text: "text-emerald-50",
      dot: "bg-emerald-400",
    };
  }

  // Original game folder/file (Classic Explorer Yellow)
  return {
    card: "bg-gradient-to-b from-amber-400/18 via-[#241c0a]/92 to-[#171207]/95 border-amber-400/45 shadow-[0_12px_28px_-12px_rgba(245,184,46,0.4)]",
    hoverRing: "ring-1 ring-amber-300/75 shadow-[0_18px_40px_-10px_rgba(245,184,46,0.7)]",
    iconWrap: "bg-amber-400/18 border-amber-300/45 text-amber-300",
    text: "text-amber-50",
    dot: "bg-amber-400",
  };
}

function ItemGlyph({ item }: { item: SimItem }) {
  if (item.role === "exe") {
    return <Gamepad2 className="w-5 h-5" />;
  }
  if (item.type === "dir") {
    return (
      <FolderIcon
        className="w-5 h-5"
        fill="currentColor"
        fillOpacity={0.28}
      />
    );
  }
  if (/\.zip$/i.test(item.name)) {
    return <FileArchive className="w-5 h-5" />;
  }
  if (/\.(dll|ini|pck|pak|doorstop_version)$/i.test(item.name)) {
    return <FileCode2 className="w-5 h-5" />;
  }
  return <FileText className="w-5 h-5" />;
}

export function InstallFolderPreview({
  gameTitle,
  engine,
  installPathExample,
  guide,
}: InstallFolderPreviewProps) {
  const [platIdx, setPlatIdx] = useState(0);
  const [open, setOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activePlatform =
    guide.platforms[Math.min(platIdx, guide.platforms.length - 1)];

  const rootFolderName = useMemo(
    () =>
      activePlatform
        ? resolveRootFolderName(gameTitle, installPathExample, activePlatform)
        : gameTitle,
    [activePlatform, gameTitle, installPathExample]
  );

  const simItems = useMemo(
    () => (activePlatform ? buildSimulatedItems(activePlatform, engine) : []),
    [activePlatform, engine]
  );

  if (!activePlatform) return null;

  const hasHover = hoveredIdx !== null;

  return (
    <div className="mt-4 rounded-2xl bg-[#070b15]/88 border border-white/[0.09] overflow-hidden">
      {/* Compact top bar: platform selector (only if multiple) + minimal 3-dot legend */}
      <div className="px-4 py-2.5 border-b border-white/[0.06] bg-white/[0.015] flex flex-wrap items-center justify-between gap-2.5">
        {guide.platforms.length > 1 ? (
          <RubberSegment
            ariaLabel="เลือกแพลตฟอร์มเกม"
            size="sm"
            value={platIdx}
            onChange={(next) => {
              setPlatIdx(next);
              setHoveredIdx(null);
            }}
            options={guide.platforms.map((p, idx) => ({
              value: idx,
              label: p.platformLabel,
            }))}
          />
        ) : (
          <span className="font-mono text-[11px] font-semibold text-[#94A3B8] truncate">
            {rootFolderName}/
          </span>
        )}

        {/* Minimal 3-color legend */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#CBD5E1]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.75)]" />
            <span>ไฟล์เดิม</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]" />
            <span>.exe</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
            <span>ไฟล์ม็อด</span>
          </span>
        </div>
      </div>

      {/* Main interactive yellow folder stage */}
      <div className="relative px-4 sm:px-6 py-7 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_88%,rgba(245,184,46,0.09),transparent_68%)]">
        {/* Straight, upright popped-out files/folders (NO tilt, NO overlap, blur-focus on hover) */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key={`items-${platIdx}`}
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: "auto", marginBottom: 24 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="w-full overflow-visible"
            >
              <div
                onMouseLeave={() => setHoveredIdx(null)}
                className="flex flex-wrap items-stretch justify-center gap-3 pt-2 pb-1"
              >
                {simItems.map((item, idx) => {
                  const style = getItemStyles(item.role);
                  const isFocused = hoveredIdx === idx;
                  const isBlurred = hasHover && !isFocused;

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 28, scale: 0.78 }}
                      animate={{
                        opacity: isBlurred ? 0.3 : 1,
                        y: isFocused ? -6 : 0,
                        scale: isFocused ? 1.07 : isBlurred ? 0.94 : 1,
                        filter: isBlurred ? "blur(3.5px)" : "blur(0px)",
                      }}
                      exit={{ opacity: 0, y: 22, scale: 0.8 }}
                      transition={{
                        duration: 0.24,
                        delay: hasHover ? 0 : idx * 0.035,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onClick={() =>
                        setHoveredIdx((prev) => (prev === idx ? null : idx))
                      }
                      title={
                        item.nestedFile
                          ? `${item.name}/${item.nestedFile}`
                          : item.name
                      }
                      className={`relative select-none cursor-pointer rounded-xl border px-3 py-3 min-w-[118px] max-w-[190px] flex flex-col items-center justify-center gap-2 text-center transition-shadow duration-200 ${
                        style.card
                      } ${isFocused ? `z-20 ${style.hoverRing}` : "z-10"}`}
                    >
                      {/* Top-right tiny color dot */}
                      <span
                        className={`absolute top-2 right-2 w-2 h-2 rounded-full ${style.dot}`}
                      />

                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${style.iconWrap}`}
                      >
                        <ItemGlyph item={item} />
                      </div>

                      <span
                        className={`font-mono text-[11.5px] font-bold leading-snug break-all ${style.text}`}
                      >
                        {item.name}
                      </span>

                      {/* If mod file drops inside this folder (e.g. mods/ -> .zip) */}
                      {item.nestedFile && (
                        <div className="w-full mt-0.5 px-2 py-1 rounded-lg bg-emerald-400/18 border border-emerald-300/45 flex items-center justify-center gap-1.5">
                          <FileArchive className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                          <span className="font-mono text-[10px] font-bold text-emerald-100 break-all leading-tight">
                            {item.nestedFile}
                          </span>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Single Iconic Yellow Root Game Folder */}
        <motion.button
          type="button"
          onClick={() => {
            setOpen((prev) => !prev);
            setHoveredIdx(null);
          }}
          animate={{
            opacity: hasHover ? 0.52 : 1,
            filter: hasHover ? "blur(2.5px)" : "blur(0px)",
            scale: hasHover ? 0.96 : 1,
          }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          aria-expanded={open}
          aria-label={`${open ? "ปิด" : "เปิด"}โฟลเดอร์ ${rootFolderName}`}
          className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-none select-none"
        >
          {/* Official React Bits <Folder /> Tactile Double-Flap Core (Yellow Root Game Folder) */}
          <div className="relative w-[196px] h-[122px] transition-transform duration-200 group-hover:-translate-y-1">
            {/* Folder Tab */}
            <span
              className="absolute bottom-[98%] left-0 w-[68px] h-[16px] rounded-t-[9px]"
              style={{
                background: "linear-gradient(180deg, #e5a51a 0%, #c48009 100%)",
              }}
            />

            {/* Back Folder Plate */}
            <div
              className="absolute inset-0 rounded-tr-[14px] rounded-b-[14px] shadow-[0_22px_40px_-14px_rgba(0,0,0,0.88),0_0_32px_-12px_rgba(245,184,46,0.45)]"
              style={{
                background: "linear-gradient(180deg, #d89612 0%, #a96d07 100%)",
              }}
            >
              {/* Layered React Bits Paper Sheets Peeking Inside the Yellow Pocket */}
              {[0, 1, 2].map((layer) => {
                const widths = ["w-[76%]", "w-[84%]", "w-[90%]"];
                const tints = ["#fef3c7", "#fef9c3", "#fffbeb"];
                return (
                  <div
                    key={layer}
                    style={{
                      backgroundColor: tints[layer],
                      transform: open
                        ? `translate(-50%, ${-24 - layer * 6}px) scale(${0.92 + layer * 0.03})`
                        : `translate(-50%, ${10 - layer * 4}px)`,
                      opacity: open ? 0.22 : 0.9,
                      transition: "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease",
                    }}
                    className={`absolute left-1/2 bottom-[14%] h-[68%] ${widths[layer]} rounded-[10px] border border-amber-300/50 shadow-sm pointer-events-none`}
                  />
                );
              })}

              {/* React Bits Signature Double-Flap Swinging Pocket (skew +15deg & -15deg) */}
              <div
                className="absolute inset-0 z-20 rounded-[14px] border-t border-amber-100/45 origin-bottom transition-transform duration-300 ease-out"
                style={{
                  background: "linear-gradient(160deg, #fcd34d 0%, #e59e16 100%)",
                  transform: open
                    ? "skew(14deg) scaleY(0.60)"
                    : "skew(0deg) scaleY(1)",
                }}
              />
              <div
                className="absolute inset-0 z-30 rounded-[14px] border-t border-amber-100/55 origin-bottom transition-transform duration-300 ease-out flex items-end justify-center px-3.5 pb-3.5 text-center"
                style={{
                  background: "linear-gradient(170deg, #fde068ee 0%, #f5b82ef0 52%, #d9910ef5 100%)",
                  transform: open
                    ? "skew(-14deg) scaleY(0.60)"
                    : "skew(0deg) scaleY(1)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.48), 0 10px 24px -10px rgba(0,0,0,0.7)",
                }}
              >
                <span className="font-mono text-[12.5px] font-extrabold text-[#2b1903] bg-white/80 px-3 py-1 rounded-full shadow-sm leading-tight truncate max-w-[172px]">
                  {rootFolderName}
                </span>
              </div>
            </div>
          </div>

          {/* Minimal status indicator below folder (only tiny text when closed) */}
          {!open && (
            <span className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/12 border border-amber-300/30 text-[11px] font-semibold text-amber-200/90 group-hover:bg-amber-400/20 transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
              <span>กดเปิดแฟ้ม</span>
            </span>
          )}
        </motion.button>
      </div>
    </div>
  );
}

export default InstallFolderPreview;
