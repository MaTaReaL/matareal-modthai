"use client";

import { useState, type ReactNode } from "react";

interface FolderProps {
  color?: string;
  size?: number;
  items?: ReactNode[];
  label?: string;
  defaultOpen?: boolean;
  onToggle?: (open: boolean) => void;
  className?: string;
}

function darkenHex(hex: string, percent: number): string {
  let c = hex.startsWith("#") ? hex.slice(1) : hex;
  if (c.length === 3) c = c.split("").map((ch) => ch + ch).join("");
  const num = parseInt(c, 16);
  const r = Math.max(0, Math.floor(((num >> 16) & 0xff) * (1 - percent)));
  const g = Math.max(0, Math.floor(((num >> 8) & 0xff) * (1 - percent)));
  const b = Math.max(0, Math.floor((num & 0xff) * (1 - percent)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

/**
 * Official React Bits <Folder /> component:
 * Clean, iconic tactile folder with a swinging front flap and up to 3 interactive paper sheets
 * that fan out gracefully on click and react magnetically to pointer hover.
 */
export function Folder({
  color = "#10b981",
  size = 1.45,
  items = [],
  label,
  defaultOpen = true,
  onToggle,
  className = "",
}: FolderProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [offsets, setOffsets] = useState<{ x: number; y: number }[]>([
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 0 },
  ]);

  const maxItems = 3;
  const papers = Array.from({ length: maxItems }, (_, i) => items[i] ?? null);
  const folderBackColor = darkenHex(color, 0.14);

  const handleToggle = () => {
    const next = !open;
    setOpen(next);
    if (!next) {
      setOffsets([
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0 },
      ]);
    }
    onToggle?.(next);
  };

  const handlePaperMove = (e: React.MouseEvent<HTMLDivElement>, idx: number) => {
    if (!open) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const oy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    setOffsets((prev) => prev.map((o, i) => (i === idx ? { x: ox, y: oy } : o)));
  };

  const handlePaperLeave = (idx: number) => {
    setOffsets((prev) => prev.map((o, i) => (i === idx ? { x: 0, y: 0 } : o)));
  };

  const getOpenTransform = (idx: number) => {
    const o = offsets[idx];
    if (idx === 0) return `translate(${-88 + o.x}%, ${-68 + o.y}%) rotate(-13deg)`;
    if (idx === 1) return `translate(${34 + o.x}%, ${-68 + o.y}%) rotate(13deg)`;
    return `translate(${-50 + o.x}%, ${-96 + o.y}%) rotate(3deg)`;
  };

  return (
    <div
      className={`inline-flex flex-col items-center select-none ${className}`}
      style={{ transform: `scale(${size})`, transformOrigin: "center bottom" }}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={handleToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggle();
          }
        }}
        aria-expanded={open}
        aria-label={label ? `${open ? "ปิด" : "เปิด"}แฟ้ม ${label}` : "เปิดแฟ้ม"}
        className="group relative cursor-pointer transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none"
      >
        {/* Back Folder Plate */}
        <div
          className="relative w-[116px] h-[88px] rounded-tr-[12px] rounded-b-[12px] shadow-[0_20px_36px_-14px_rgba(0,0,0,0.85)]"
          style={{ backgroundColor: folderBackColor }}
        >
          {/* Folder Tab */}
          <span
            className="absolute bottom-[98%] left-0 w-[42px] h-[12px] rounded-t-[6px]"
            style={{ backgroundColor: folderBackColor }}
          />

          {/* 3 Interactive Paper Sheets */}
          {papers.map((item, idx) => {
            if (!item && items.length > 0 && idx >= items.length) return null;
            const paperSizes = [
              "w-[78%] h-[78%]",
              "w-[84%] h-[82%]",
              "w-[90%] h-[84%]",
            ];
            const paperTints = ["#d9f9ec", "#ecfdf5", "#ffffff"];

            return (
              <div
                key={idx}
                onMouseMove={(e) => handlePaperMove(e, idx)}
                onMouseLeave={() => handlePaperLeave(idx)}
                style={{
                  transform: open
                    ? getOpenTransform(idx)
                    : "translate(-50%, 8%)",
                  backgroundColor: item ? "#091b17" : paperTints[idx],
                  transition: "transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className={`absolute left-1/2 bottom-[10%] z-20 ${paperSizes[idx]} rounded-[10px] border border-emerald-300/45 shadow-[0_12px_26px_-8px_rgba(0,0,0,0.75)] flex items-center justify-center overflow-hidden ${
                  open ? "hover:scale-105 hover:z-30" : ""
                }`}
              >
                {item}
              </div>
            );
          })}

          {/* Front Double-Flap Pocket */}
          <div
            className="absolute inset-0 z-30 rounded-[12px] border-t border-white/30 origin-bottom transition-transform duration-300 ease-out"
            style={{
              background: `linear-gradient(160deg, ${color} 0%, ${folderBackColor} 100%)`,
              transform: open
                ? "skew(14deg) scaleY(0.58)"
                : "skew(0deg) scaleY(1)",
            }}
          />
          <div
            className="absolute inset-0 z-30 rounded-[12px] border-t border-white/25 origin-bottom transition-transform duration-300 ease-out flex items-end justify-center pb-2.5"
            style={{
              background: `linear-gradient(170deg, ${color}ee 0%, ${folderBackColor}f5 100%)`,
              transform: open
                ? "skew(-14deg) scaleY(0.58)"
                : "skew(0deg) scaleY(1)",
            }}
          >
            {label && (
              <span className="font-mono text-[10px] font-extrabold text-[#04130e] bg-white/85 px-2 py-0.5 rounded-full shadow-sm truncate max-w-[96px]">
                {label}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Folder;
