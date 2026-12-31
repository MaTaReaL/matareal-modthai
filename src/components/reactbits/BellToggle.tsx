"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, BellOff } from "lucide-react";

interface BellToggleProps {
  checked: boolean;
  onChange: () => void;
  label?: string;
  disabled?: boolean;
  size?: "sm" | "md";
  className?: string;
}

/**
 * React Bits <BellToggle /> — Tactile animated ringing bell switch with sound-wave ripple.
 */
export function BellToggle({
  checked,
  onChange,
  label,
  disabled = false,
  size = "md",
  className = "",
}: BellToggleProps) {
  const [ringKey, setRingKey] = useState(0);

  const handleClick = () => {
    if (disabled) return;
    if (!checked) setRingKey((k) => k + 1);
    onChange();
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={handleClick}
      className={`group relative inline-flex items-center gap-2.5 rounded-full border font-bold transition-all cursor-pointer disabled:opacity-50 select-none ${
        size === "sm" ? "px-3 py-1.5 text-[11px]" : "px-4 py-2 text-xs"
      } ${
        checked
          ? "bg-emerald-500/20 border-emerald-400/60 text-emerald-100 shadow-[0_0_24px_-8px_rgba(16,185,129,0.75)]"
          : "bg-white/[0.06] hover:bg-white/[0.11] border-white/[0.14] text-[#cbd5e1] hover:text-white"
      } ${className}`}
    >
      <span className="relative inline-flex items-center justify-center">
        {checked && (
          <motion.span
            key={`wave-${ringKey}`}
            initial={{ scale: 0.7, opacity: 0.9 }}
            animate={{ scale: 2.1, opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 rounded-full border border-emerald-300"
          />
        )}
        <motion.span
          key={`bell-${ringKey}-${checked}`}
          animate={
            checked
              ? { rotate: [0, -18, 16, -12, 8, 0] }
              : { rotate: [0, -6, 0] }
          }
          transition={{ duration: 0.52, ease: "easeInOut" }}
          className="inline-flex origin-top"
        >
          {checked ? (
            <Bell className="w-4 h-4 text-emerald-300 fill-emerald-300/25" />
          ) : (
            <BellOff className="w-4 h-4 text-[#94a3b8]" />
          )}
        </motion.span>
      </span>
      {label && <span>{label}</span>}
      <span
        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
          checked ? "bg-emerald-400 text-[#04140d]" : "bg-white/10 text-[#94a3b8]"
        }`}
      >
        {checked ? "ON" : "OFF"}
      </span>
    </button>
  );
}

export default BellToggle;
