"use client";

import { useEffect } from "react";
import {
  initUiSoundState,
  playUiSound,
  preloadCoreUiSounds,
  wasExplicitSoundRecent,
  type UiSoundAction,
} from "@/lib/soundEffects";

const VALID_ACTIONS = new Set<string>([
  "nav_home",
  "nav_tab",
  "dock_tap",
  "cta_primary",
  "cta_secondary",
  "card_open",
  "card_flip",
  "wheel_shot",
  "like_on",
  "like_off",
  "follow_on",
  "follow_off",
  "vote_up",
  "filter_chip",
  "toggle_on",
  "toggle_off",
  "search_open",
  "modal_open",
  "modal_close",
  "drawer_open",
  "drawer_close",
  "chat_send",
  "chat_receive",
  "post_publish",
  "comment_send",
  "file_drop",
  "download_start",
  "copy_ok",
  "edit_save",
  "delete_item",
  "pin_toggle",
  "dodge_prank",
  "dodge_yield",
  "slide_unlock",
  "hold_confirm",
  "error_alert",
  "music_play",
  "music_pause",
  "bell_notify",
  "hover_soft",
  "neon_ignite",
  "aero_pulse",
]);

function classifyElementSound(el: HTMLElement): UiSoundAction | null {
  // 1. Explicit data-sfx attribute wins
  const explicitAttr = el.closest<HTMLElement>("[data-sfx]")?.dataset.sfx;
  if (explicitAttr === "none") return null;
  if (explicitAttr && VALID_ACTIONS.has(explicitAttr)) {
    return explicitAttr as UiSoundAction;
  }

  // 2. Opt-out elements handled directly by component code
  if (el.closest("[data-sfx-mute]")) return null;

  const interactive = el.closest<HTMLElement>(
    'button, a, [role="button"], [role="tab"], [role="switch"], input[type="checkbox"], summary'
  );
  if (!interactive) return null;
  if (
    interactive instanceof HTMLButtonElement &&
    interactive.disabled
  ) {
    return null;
  }

  const role = interactive.getAttribute("role");
  const ariaLabel = (interactive.getAttribute("aria-label") || interactive.title || "").toLowerCase();
  const text = (interactive.textContent || "").trim().toLowerCase();
  const cls = typeof interactive.className === "string" ? interactive.className : "";

  // Switch / Checkbox toggles
  if (role === "switch" || (interactive instanceof HTMLInputElement && interactive.type === "checkbox")) {
    const checked =
      interactive instanceof HTMLInputElement
        ? interactive.checked
        : interactive.getAttribute("aria-checked") === "true";
    return checked ? "toggle_off" : "toggle_on";
  }

  // Dock icons
  if (interactive.closest('[data-dock="true"]') || cls.includes("dock-item")) {
    return "dock_tap";
  }

  // Navigation bar links & tabs
  if (interactive.tagName === "A") {
    const href = interactive.getAttribute("href") || "";
    if (href === "/") return "nav_home";
    if (interactive.closest("nav") || interactive.closest("header")) {
      return "nav_tab";
    }
    if (href.startsWith("/mods/") && href.length > 6) {
      // Distinguish Hero/CTA link vs game card
      if (text.includes("ดูม็อด") || text.includes("ดูคลัง")) return "cta_primary";
      return "card_open";
    }
    if (href === "/mods" || href === "/requests" || href === "/board") {
      return text.includes("ดูคลัง") ? "cta_primary" : "nav_tab";
    }
    if (interactive.getAttribute("target") === "_blank") {
      return "cta_secondary";
    }
    return "nav_tab";
  }

  // Tabs
  if (role === "tab") {
    if (ariaLabel.includes("ฉาก")) return "card_flip";
    return "nav_tab";
  }

  // Semantic button classification
  if (ariaLabel.includes("ค้นหา") || text.startsWith("ค้นหา")) return "search_open";
  if (ariaLabel.includes("แจ้งเตือน") || ariaLabel.includes("อัปเดต")) return "bell_notify";
  if (ariaLabel.includes("ติดต่อผู้พัฒนา") || text.includes("ติดต่อผู้พัฒนา")) return "drawer_open";
  if (ariaLabel.includes("ปิด") || text === "ปิด" || text === "ยกเลิก") return "modal_close";
  if (ariaLabel.includes("ลบ") || text === "ลบ") return "delete_item";
  if (ariaLabel.includes("คัดลอก") || text.includes("คัดลอก")) return "copy_ok";
  if (ariaLabel.includes("ดาวน์โหลด") || text.includes("ดาวน์โหลด")) return "download_start";
  if (ariaLabel.includes("โหวต") || text.includes("โหวต")) return "vote_up";
  if (ariaLabel.includes("ติดตาม") || text.includes("ติดตาม")) return "follow_on";
  if (ariaLabel.includes("ถูกใจ") || ariaLabel.includes("ไลค์")) return "like_on";
  if (ariaLabel.includes("เล่นเพลง")) return "music_play";
  if (ariaLabel.includes("หยุดเพลง")) return "music_pause";
  if (ariaLabel.includes("บันทึก") || text.includes("บันทึก")) return "edit_save";
  if (ariaLabel.includes("แก้ไข") || text === "แก้ไข") return "filter_chip";
  if (ariaLabel.includes("โปรไฟล์")) return "modal_open";
  if (ariaLabel.includes("บัญชี") || text.includes("เข้าสู่ระบบ")) return "drawer_open";

  // Submit / Gradient Primary CTAs
  if (
    (interactive instanceof HTMLButtonElement && interactive.type === "submit") ||
    cls.includes("from-[#") ||
    cls.includes("from-sky") ||
    cls.includes("from-blue")
  ) {
    return "cta_primary";
  }

  // Filter pills / chips
  if (cls.includes("rounded-full") && text.length > 0 && text.length <= 24) {
    return "filter_chip";
  }

  return "cta_secondary";
}

/**
 * Global React Bits Sound Lab orchestrator:
 * - Preloads core procedural buffers on first user gesture
 * - Automatically delivers crisp, tailored Sound Lab feedback across every interactive button, tab, card & modal
 * - Respects explicit component-level `playUiSound()` calls so sounds NEVER double-trigger
 */
export function SoundLabProvider() {
  useEffect(() => {
    initUiSoundState();

    const onFirstGesture = () => {
      preloadCoreUiSounds();
    };

    const onClick = (e: MouseEvent) => {
      if (!e.isTrusted) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Defer 1 microtask so React's own onClick explicit playUiSound() runs first and sets markExplicit
      window.queueMicrotask(() => {
        if (wasExplicitSoundRecent(85)) return;
        const action = classifyElementSound(target);
        if (action) {
          playUiSound(action, { markExplicit: false });
        }
      });
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const hoverable = target.closest<HTMLElement>(
        'header a, header button, [data-dock="true"] button, [data-dock="true"] a, [role="tab"]'
      );
      if (!hoverable) return;
      // Only fire when entering the button itself (not moving between children inside it)
      const rel = e.relatedTarget as Node | null;
      if (rel && hoverable.contains(rel)) return;
      playUiSound("hover_soft", { markExplicit: false });
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        // Subtle fold sound if a dialog/modal is open
        if (document.querySelector('[role="dialog"], [aria-modal="true"]')) {
          playUiSound("modal_close", { markExplicit: false });
        }
      }
    };

    window.addEventListener("pointerdown", onFirstGesture, { once: true, passive: true });
    document.addEventListener("click", onClick, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", onFirstGesture);
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return null;
}
