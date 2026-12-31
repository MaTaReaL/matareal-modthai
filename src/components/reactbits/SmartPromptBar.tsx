"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AtSign, CornerDownLeft, Loader2, Mic, MicOff, Send, Sparkles } from "lucide-react";

export interface MentionOption {
  id: string;
  label: string;
  subtitle?: string;
}

interface SmartPromptBarProps {
  value: string;
  onChange: (next: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  submitLabel?: string;
  submitting?: boolean;
  disabled?: boolean;
  mentions?: MentionOption[];
  ghostPhrases?: string[];
  minRows?: number;
  maxLength?: number;
  showSubmitButton?: boolean;
  className?: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}
interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}
interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const DEFAULT_GHOST_PHRASES = [
  "สระลอยตรงหน้าเมนูหลักครับ ช่วยดูให้หน่อย",
  "ข้อความล้นกล่องในฉากคัตซีนช่วงบทที่ 1",
  "ติดตั้งแล้วเข้าเกมได้ปกติ แต่บางคำยังเป็นภาษาอังกฤษ",
  "อยากให้แปลเกมนี้เป็นภาษาไทยมากครับ เนื้อเรื่องดีสุดๆ",
  "เกมอัปเดตแพตช์ใหม่แล้ว ม็อดค้างตอนโหลดเข้าเมนู",
];

/**
 * Unified Next-Gen Prompt Bar combining React Bits micro-patterns:
 * - PromptBar (frosted luminous input shell)
 * - VoicePill (Web Speech API th-TH dictation pill)
 * - GhostComplete (live inline Tab-to-accept autocomplete suggestion)
 * - MentionDeck (@ game / tag quick-insert deck)
 * - FoldSend & SlingButton (kinetic paper-fold / sling submit animation)
 */
export function SmartPromptBar({
  value,
  onChange,
  onSubmit,
  placeholder = "พิมพ์ข้อความ หรือกด @ เพื่ออ้างอิงชื่อเกม...",
  submitLabel = "ส่งข้อมูล",
  submitting = false,
  disabled = false,
  mentions = [],
  ghostPhrases = DEFAULT_GHOST_PHRASES,
  minRows = 3,
  maxLength = 600,
  showSubmitButton = true,
  className = "",
}: SmartPromptBarProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);

  const [focused, setFocused] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [mentionOpen, setMentionOpen] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [slingAnim, setSlingAnim] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstanceLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstanceLike;
    };
    setSpeechSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  // Compute GhostComplete suffix matching current input
  const ghostSuggestion = useMemo(() => {
    const trimmed = value.trimStart();
    if (trimmed.length < 2 || trimmed.includes("\n")) return "";
    const lower = trimmed.toLowerCase();
    const match = ghostPhrases.find(
      (p) => p.toLowerCase().startsWith(lower) && p.length > trimmed.length
    );
    return match ? match.slice(trimmed.length) : "";
  }, [value, ghostPhrases]);

  // Filtered MentionDeck items
  const filteredMentions = useMemo(() => {
    if (!mentions.length) return [];
    const q = mentionQuery.trim().toLowerCase();
    if (!q) return mentions.slice(0, 6);
    return mentions
      .filter(
        (m) =>
          m.label.toLowerCase().includes(q) ||
          (m.subtitle && m.subtitle.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [mentions, mentionQuery]);

  const handleTextChange = (next: string) => {
    if (next.length > maxLength) return;
    onChange(next);
    const atMatch = next.match(/(?:^|\s)@([^\s@]*)$/);
    if (atMatch && mentions.length > 0) {
      setMentionOpen(true);
      setMentionQuery(atMatch[1] || "");
    } else {
      setMentionOpen(false);
      setMentionQuery("");
    }
  };

  const insertMention = (option: MentionOption) => {
    const replaced = value.replace(/(?:^|\s)@([^\s@]*)$/, (m) =>
      m.startsWith(" ") ? ` @${option.label} ` : `@${option.label} `
    );
    const next =
      replaced === value
        ? `${value}${value && !value.endsWith(" ") ? " " : ""}@${option.label} `
        : replaced;
    onChange(next.slice(0, maxLength));
    setMentionOpen(false);
    setMentionQuery("");
    textareaRef.current?.focus();
  };

  const toggleVoice = () => {
    if (typeof window === "undefined" || !speechSupported) return;
    if (listening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setListening(false);
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstanceLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstanceLike;
    };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return;

    try {
      const rec = new Ctor();
      rec.lang = "th-TH";
      rec.interimResults = false;
      rec.continuous = false;
      rec.onresult = (e) => {
        const transcript = Array.from(e.results)
          .map((r) => r[0]?.transcript || "")
          .join(" ")
          .trim();
        if (transcript) {
          const next = value ? `${value.trimEnd()} ${transcript}` : transcript;
          onChange(next.slice(0, maxLength));
        }
      };
      rec.onend = () => setListening(false);
      rec.onerror = () => setListening(false);
      recognitionRef.current = rec;
      setListening(true);
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const triggerSend = () => {
    if (!onSubmit || submitting || disabled || !value.trim()) return;
    setSlingAnim(true);
    window.setTimeout(() => setSlingAnim(false), 450);
    onSubmit();
  };

  return (
    <div className={`relative ${className}`}>
      {/* PromptBar Glass Container */}
      <div
        className={`relative rounded-2xl border transition-all duration-200 bg-[#080c18]/88 backdrop-blur-xl overflow-hidden ${
          focused
            ? "border-[#69beff]/55 shadow-[0_0_0_3px_rgba(105,190,255,0.14),0_16px_40px_-14px_rgba(0,0,0,0.85)]"
            : "border-white/14 hover:border-white/25"
        }`}
      >
        {/* GhostComplete mirror overlay */}
        <div className="relative px-3.5 pt-3 pb-2">
          {ghostSuggestion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3.5 top-3 text-sm leading-relaxed whitespace-pre-wrap break-words text-transparent select-none"
            >
              <span>{value}</span>
              <span className="text-white/30">{ghostSuggestion}</span>
              <span className="ml-1.5 inline-flex items-center px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-mono text-[#7fd2ff]">
                Tab
              </span>
            </div>
          )}

          <textarea
            ref={textareaRef}
            rows={minRows}
            value={value}
            disabled={disabled}
            onFocus={() => setFocused(true)}
            onBlur={() => {
              setFocused(false);
              window.setTimeout(() => setMentionOpen(false), 140);
            }}
            onChange={(e) => handleTextChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Tab" && ghostSuggestion) {
                e.preventDefault();
                onChange((value + ghostSuggestion).slice(0, maxLength));
              } else if (e.key === "Escape" && mentionOpen) {
                setMentionOpen(false);
              } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                triggerSend();
              }
            }}
            placeholder={placeholder}
            className="relative z-10 w-full bg-transparent text-sm leading-relaxed text-white placeholder:text-white/35 resize-none focus:outline-none"
          />
        </div>

        {/* Inline Expandable MentionDeck Tray (Zero overlap, zero clipping!) */}
        <AnimatePresence initial={false}>
          {mentionOpen && filteredMentions.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="overflow-hidden border-t border-white/[0.08] bg-[#0b1224]/92"
            >
              <div className="px-3 py-2 space-y-1.5">
                <div className="flex items-center justify-between px-1 text-[10px] font-mono uppercase tracking-wider text-[#7fd2ff]">
                  <span>เลือกอ้างอิง (@Mention)</span>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setMentionOpen(false);
                    }}
                    className="text-white/50 hover:text-white cursor-pointer"
                  >
                    ปิด
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {filteredMentions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        insertMention(opt);
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-[#69beff]/20 border border-white/10 hover:border-[#69beff]/45 text-[11px] font-semibold text-white transition cursor-pointer"
                    >
                      <span className="text-[#7fd2ff]">@</span>
                      <span className="truncate max-w-[180px]">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Micro-Action Bar: VoicePill + MentionDeck Trigger + Ghost Hint + FoldSend/SlingButton */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-t border-white/[0.07] bg-white/[0.02] rounded-b-2xl">
          <div className="flex items-center gap-1.5">
            {/* VoicePill */}
            {speechSupported && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={toggleVoice}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                  listening
                    ? "bg-rose-500/25 border-rose-400/55 text-rose-100 shadow-[0_0_16px_rgba(244,63,94,0.4)]"
                    : "bg-white/[0.05] border-white/12 text-white/70 hover:text-white hover:border-white/25"
                }`}
              >
                {listening ? (
                  <>
                    <MicOff className="w-3.5 h-3.5 animate-pulse" />
                    <span>กำลังฟัง...</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5 text-[#7fd2ff]" />
                    <span>พูดไทย</span>
                  </>
                )}
              </motion.button>
            )}

            {/* MentionDeck button */}
            {mentions.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMentionOpen((prev) => !prev);
                  setMentionQuery("");
                  textareaRef.current?.focus();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold bg-white/[0.05] border border-white/12 text-white/70 hover:text-white hover:border-[#69beff]/40 transition cursor-pointer"
              >
                <AtSign className="w-3.5 h-3.5 text-[#7fd2ff]" />
                <span>อ้างอิง</span>
              </button>
            )}

            {ghostSuggestion && (
              <button
                type="button"
                onClick={() => onChange((value + ghostSuggestion).slice(0, maxLength))}
                className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold bg-[#69beff]/12 border border-[#69beff]/30 text-[#9cd6ff] hover:bg-[#69beff]/20 transition cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>เติมข้อความ (Tab)</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <span className="text-[10px] font-mono text-white/35">
              {value.length}/{maxLength}
            </span>

            {/* FoldSend / SlingButton */}
            {showSubmitButton && onSubmit && (
              <motion.button
                type="button"
                disabled={submitting || disabled || !value.trim()}
                onClick={triggerSend}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.92, x: 4 }}
                animate={slingAnim ? { x: [0, -6, 10, 0], rotate: [0, -4, 4, 0] } : undefined}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#2c88e6] via-[#5baef7] to-[#7c5cff] text-white font-display text-xs font-bold shadow-[0_8px_22px_-6px_rgba(91,174,247,0.7)] hover:brightness-110 disabled:opacity-45 transition cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                <span>{submitLabel}</span>
                <CornerDownLeft className="w-3 h-3 opacity-65 hidden sm:inline" />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SmartPromptBar;
