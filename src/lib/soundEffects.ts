"use client";

import {
  playSound,
  preloadSound,
  setSoundMuted,
  setSoundVolume,
  type Tune,
} from "@/lib/reactBitsSound";
import { SOUND_LAB_RECIPES, type SoundLabRecipeId } from "@/lib/soundRecipes";

const LS_SFX_ENABLED_KEY = "mt_ui_sfx_enabled_v1";
const DEFAULT_MASTER_VOLUME = 0.44;

export type UiSoundAction =
  | "nav_home"
  | "nav_tab"
  | "dock_tap"
  | "cta_primary"
  | "cta_secondary"
  | "card_open"
  | "card_flip"
  | "wheel_shot"
  | "like_on"
  | "like_off"
  | "follow_on"
  | "follow_off"
  | "vote_up"
  | "filter_chip"
  | "toggle_on"
  | "toggle_off"
  | "search_open"
  | "modal_open"
  | "modal_close"
  | "drawer_open"
  | "drawer_close"
  | "chat_send"
  | "chat_receive"
  | "post_publish"
  | "comment_send"
  | "file_drop"
  | "download_start"
  | "copy_ok"
  | "edit_save"
  | "delete_item"
  | "pin_toggle"
  | "dodge_prank"
  | "dodge_yield"
  | "slide_unlock"
  | "hold_confirm"
  | "error_alert"
  | "music_play"
  | "music_pause"
  | "bell_notify"
  | "hover_soft"
  | "neon_ignite"
  | "aero_pulse";

interface SoundMapping {
  recipe: SoundLabRecipeId;
  tune?: Tune;
}

/**
 * 42 distinct, purpose-matched sounds sourced 100% from https://reactbits.dev/tools/sound-lab
 * Every distinct interaction class gets its own signature acoustic timbre.
 */
export const UI_SOUND_MAP: Record<UiSoundAction, SoundMapping> = {
  nav_home: { recipe: "dawn", tune: { volume: -5, variation: 0.08 } },
  nav_tab: { recipe: "tab", tune: { volume: -4, variation: 0.12 } },
  dock_tap: { recipe: "bead", tune: { volume: -4, variation: 0.14 } },
  cta_primary: { recipe: "crest", tune: { volume: -3, variation: 0.08 } },
  cta_secondary: { recipe: "pebble", tune: { volume: -5, variation: 0.15 } },
  card_open: { recipe: "dive", tune: { volume: -4, variation: 0.1 } },
  card_flip: { recipe: "leaf", tune: { volume: -6, variation: 0.18 } },
  wheel_shot: { recipe: "notch", tune: { volume: -9, variation: 0.16 } },
  like_on: { recipe: "heart", tune: { volume: -2, variation: 0.1 } },
  like_off: { recipe: "unclasp", tune: { volume: -6, variation: 0.1 } },
  follow_on: { recipe: "glimmer", tune: { volume: -3, variation: 0.08 } },
  follow_off: { recipe: "felt", tune: { volume: -6, variation: 0.1 } },
  vote_up: { recipe: "coin", tune: { volume: -3, variation: 0.12 } },
  filter_chip: { recipe: "pluck", tune: { volume: -6, variation: 0.16 } },
  toggle_on: { recipe: "clasp", tune: { volume: -4, variation: 0.08 } },
  toggle_off: { recipe: "rocker", tune: { volume: -5, variation: 0.08 } },
  search_open: { recipe: "focus", tune: { volume: -5, variation: 0.06 } },
  modal_open: { recipe: "unfold", tune: { volume: -5, variation: 0.08 } },
  modal_close: { recipe: "fold", tune: { volume: -6, variation: 0.08 } },
  drawer_open: { recipe: "drawer", tune: { volume: -4, variation: 0.08 } },
  drawer_close: { recipe: "retreat", tune: { volume: -6, variation: 0.08 } },
  chat_send: { recipe: "dispatch", tune: { volume: -3, variation: 0.1 } },
  chat_receive: { recipe: "bubble", tune: { volume: -3, variation: 0.12 } },
  post_publish: { recipe: "bloom", tune: { volume: -2, variation: 0.06 } },
  comment_send: { recipe: "wink", tune: { volume: -3, variation: 0.12 } },
  file_drop: { recipe: "place", tune: { volume: -3, variation: 0.1 } },
  download_start: { recipe: "downlink", tune: { volume: -2, variation: 0.06 } },
  copy_ok: { recipe: "tink", tune: { volume: -4, variation: 0.12 } },
  edit_save: { recipe: "check", tune: { volume: -3, variation: 0.08 } },
  delete_item: { recipe: "erase", tune: { volume: -3, variation: 0.08 } },
  pin_toggle: { recipe: "snap", tune: { volume: -4, variation: 0.08 } },
  dodge_prank: { recipe: "squeak", tune: { volume: -4, variation: 0.25 } },
  dodge_yield: { recipe: "cork", tune: { volume: -3, variation: 0.1 } },
  slide_unlock: { recipe: "seal", tune: { volume: -2, variation: 0.05 } },
  hold_confirm: { recipe: "upgrade", tune: { volume: -2, variation: 0.05 } },
  error_alert: { recipe: "shake", tune: { volume: -3, variation: 0.08 } },
  music_play: { recipe: "roll", tune: { volume: -5, variation: 0.08 } },
  music_pause: { recipe: "hold", tune: { volume: -5, variation: 0.08 } },
  bell_notify: { recipe: "chime", tune: { volume: -4, variation: 0.08 } },
  hover_soft: { recipe: "dew", tune: { volume: -17, variation: 0.22 } },
  neon_ignite: { recipe: "spark", tune: { volume: -4, variation: 0.12 } },
  aero_pulse: { recipe: "ripple", tune: { volume: -6, variation: 0.15 } },
};

let initialized = false;
let enabled = true;
let lastExplicitTimestamp = 0;
let lastHoverTimestamp = 0;
let preloaded = false;
const listeners = new Set<(on: boolean) => void>();

export function initUiSoundState(): boolean {
  if (typeof window === "undefined") return true;
  if (!initialized) {
    initialized = true;
    try {
      const saved = localStorage.getItem(LS_SFX_ENABLED_KEY);
      enabled = saved === null ? true : saved !== "0";
    } catch {
      enabled = true;
    }
    setSoundVolume(DEFAULT_MASTER_VOLUME);
    setSoundMuted(!enabled);
  }
  return enabled;
}

export function isUiSoundEnabled(): boolean {
  return initUiSoundState();
}

export function setUiSoundEnabled(next: boolean): void {
  initUiSoundState();
  enabled = next;
  setSoundMuted(!next);
  try {
    localStorage.setItem(LS_SFX_ENABLED_KEY, next ? "1" : "0");
  } catch {
    // ignore storage errors
  }
  listeners.forEach((fn) => fn(enabled));
}

export function toggleUiSound(): boolean {
  const next = !isUiSoundEnabled();
  setUiSoundEnabled(next);
  if (next) {
    playUiSound("toggle_on", { markExplicit: true });
  }
  return next;
}

export function subscribeUiSound(listener: (on: boolean) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function preloadCoreUiSounds(): void {
  if (typeof window === "undefined" || preloaded) return;
  preloaded = true;
  const core: UiSoundAction[] = [
    "nav_tab",
    "dock_tap",
    "cta_primary",
    "cta_secondary",
    "card_open",
    "filter_chip",
    "like_on",
    "hover_soft",
    "modal_open",
    "modal_close",
  ];
  for (const key of core) {
    const entry = UI_SOUND_MAP[key];
    preloadSound(SOUND_LAB_RECIPES[entry.recipe], entry.tune);
  }
}

export function wasExplicitSoundRecent(windowMs = 90): boolean {
  return performance.now() - lastExplicitTimestamp < windowMs;
}

/**
 * Play one of our 42 official React Bits Sound Lab UI sounds.
 * Safe to call anywhere on the client; auto-throttles subtle hovers and marks explicit plays.
 */
export function playUiSound(
  action: UiSoundAction,
  options?: { markExplicit?: boolean; force?: boolean }
): void {
  if (typeof window === "undefined") return;
  const isEnabled = initUiSoundState();
  if (!isEnabled && !options?.force) return;

  const now = performance.now();
  if (action === "hover_soft") {
    if (now - lastHoverTimestamp < 150) return;
    lastHoverTimestamp = now;
  } else if (options?.markExplicit !== false) {
    lastExplicitTimestamp = now;
  }

  const entry = UI_SOUND_MAP[action];
  if (!entry) return;
  const recipe = SOUND_LAB_RECIPES[entry.recipe];
  if (!recipe) return;

  playSound(recipe, entry.tune).catch(() => undefined);
}
