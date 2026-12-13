import type { MusicPlaylistSettings, MusicTrack } from "@/data/types";

export const DEFAULT_MUSIC_TRACKS: MusicTrack[] = [
  {
    id: "bgm-let-me-give-you-a-christmas",
    title: "Let Me Give You a Christmas",
    artist: "MaTaReaL Festive BGM",
    url: "/audio/let-me-give-you-a-christmas.mp3",
    tag: "Festive",
    enabled: true,
    addedAt: "2026-12-13T14:00:00.000Z",
  },
];

export const DEFAULT_MUSIC_SETTINGS: MusicPlaylistSettings = {
  enabled: true,
  defaultVolume: 0.22,
  loop: true,
  shuffle: false,
  tracks: DEFAULT_MUSIC_TRACKS,
};

export function isValidAudioUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 600) return false;
  if (trimmed.startsWith("/audio/")) {
    return !trimmed.includes("..");
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function sanitizeTrack(input: Partial<MusicTrack>, index = 0): MusicTrack | null {
  const url = typeof input.url === "string" ? input.url.trim() : "";
  if (!isValidAudioUrl(url)) return null;

  const title =
    typeof input.title === "string" && input.title.trim().length > 0
      ? input.title.trim().slice(0, 120)
      : `Track ${index + 1}`;
  const artist =
    typeof input.artist === "string" && input.artist.trim().length > 0
      ? input.artist.trim().slice(0, 80)
      : "MaTaReaL BGM";
  const id =
    typeof input.id === "string" && /^[a-zA-Z0-9_-]{3,64}$/.test(input.id.trim())
      ? input.id.trim()
      : `bgm-${Date.now().toString(36)}-${index}`;
  const tag =
    typeof input.tag === "string" && input.tag.trim().length > 0
      ? input.tag.trim().slice(0, 30)
      : undefined;
  const addedAt =
    typeof input.addedAt === "string" && input.addedAt.trim().length > 0
      ? input.addedAt.trim()
      : new Date().toISOString();

  return {
    id,
    title,
    artist,
    url,
    tag,
    enabled: input.enabled !== false,
    addedAt,
  };
}

export function sanitizeMusicSettings(
  input?: Partial<MusicPlaylistSettings> | null
): MusicPlaylistSettings {
  if (!input || typeof input !== "object") {
    return {
      ...DEFAULT_MUSIC_SETTINGS,
      tracks: [...DEFAULT_MUSIC_TRACKS],
    };
  }

  const rawVol = typeof input.defaultVolume === "number" ? input.defaultVolume : DEFAULT_MUSIC_SETTINGS.defaultVolume;
  const defaultVolume = Number.isFinite(rawVol)
    ? Math.min(0.85, Math.max(0.05, Math.round(rawVol * 100) / 100))
    : DEFAULT_MUSIC_SETTINGS.defaultVolume;

  let tracks: MusicTrack[];
  if (Array.isArray(input.tracks)) {
    const seen = new Set<string>();
    tracks = [];
    input.tracks.slice(0, 50).forEach((item, idx) => {
      const clean = sanitizeTrack(item, idx);
      if (clean && !seen.has(clean.id)) {
        seen.add(clean.id);
        tracks.push(clean);
      }
    });
  } else {
    tracks = [...DEFAULT_MUSIC_TRACKS];
  }

  return {
    enabled: input.enabled !== false,
    defaultVolume,
    loop: input.loop !== false,
    shuffle: Boolean(input.shuffle),
    tracks,
    updatedAt: typeof input.updatedAt === "string" ? input.updatedAt : undefined,
  };
}
