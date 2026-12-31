"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Globe, ShieldCheck } from "lucide-react";
import { NexusConfirmLink } from "@/components/NexusConfirmLink";

export interface SourceStackItem {
  id: string;
  label: string;
  sublabel?: string;
  href?: string;
  badge?: string;
  accent?: string;
  isNexus?: boolean;
}

interface SourceStackProps {
  title?: string;
  items: SourceStackItem[];
  className?: string;
}

/**
 * React Bits <SourceStack /> — Overlapping glass source/reference stack that fans out smoothly on hover.
 * Automatically routes Nexus Mods links through <NexusConfirmLink /> (HoldButton confirmation).
 */
export function SourceStack({
  title = "แหล่งที่มาและอ้างอิง",
  items,
  className = "",
}: SourceStackProps) {
  const [fanned, setFanned] = useState(false);

  if (!items.length) return null;

  return (
    <div
      onMouseEnter={() => setFanned(true)}
      onMouseLeave={() => setFanned(false)}
      className={`rounded-2xl border border-white/10 bg-[#0b1020]/70 backdrop-blur-xl p-4 sm:p-5 ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#69beff]/12 border border-[#69beff]/30 flex items-center justify-center text-[#7fd2ff]">
            <Globe className="w-3.5 h-3.5" />
          </span>
          <h3 className="font-display text-sm font-bold text-white">{title}</h3>
        </div>
        <span className="text-[11px] font-mono text-white/45">{items.length} แหล่งอ้างอิง</span>
      </div>

      {/* Overlapping pill stack that smoothly fans out on hover */}
      <div className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const dotColor = item.accent || "#69beff";
          const cardContent = (
            <motion.div
              animate={{
                marginLeft: idx === 0 ? 0 : fanned ? 0 : -10,
                scale: fanned ? 1 : 0.985,
              }}
              whileHover={{ y: -3, scale: 1.03, zIndex: 20 }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
              className="relative inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl border border-white/15 bg-[#10162b]/92 hover:border-white/30 hover:bg-[#151e3b] shadow-[0_8px_24px_rgba(0,0,0,0.45)] text-left"
              style={{ zIndex: items.length - idx }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: dotColor, boxShadow: `0 0 10px ${dotColor}` }}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-white whitespace-nowrap">{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-white/75">
                      {item.badge}
                    </span>
                  )}
                </div>
                {item.sublabel && (
                  <p className="text-[10px] text-white/50 truncate max-w-[180px]">{item.sublabel}</p>
                )}
              </div>
              {item.href ? (
                <ExternalLink className="w-3 h-3 text-white/45 shrink-0" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300/75 shrink-0" />
              )}
            </motion.div>
          );

          if (item.href && item.isNexus) {
            return (
              <NexusConfirmLink key={item.id} href={item.href} title={item.label}>
                {cardContent}
              </NexusConfirmLink>
            );
          }

          if (item.href) {
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                {cardContent}
              </a>
            );
          }

          return (
            <div key={item.id} className="inline-block">
              {cardContent}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SourceStack;
