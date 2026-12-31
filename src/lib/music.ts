import type { MusicPlaylistSettings, MusicTrack, PlaylistQueueItem } from "@/data/types";

export const DEFAULT_MUSIC_LIBRARY: MusicTrack[] = [
  {
    id: "yt-46xd4EFb5Bw",
    title: "Loving Caliber feat. Emmi - Kissing Under The Mistletoe",
    artist: "Epidemic Pop",
    sourceType: "youtube",
    url: "https://www.youtube.com/watch?v=46xd4EFb5Bw",
    youtubeId: "46xd4EFb5Bw",
    thumbnail: "https://i.ytimg.com/vi/46xd4EFb5Bw/hqdefault.jpg",
    tag: "YouTube",
    enabled: true,
    addedAt: "2026-12-20T13:00:00.000Z",
  },
  {
    id: "bgm-let-me-give-you-a-christmas",
    title: "Let Me Give You a Christmas",
    artist: "MaTaReaL Festive BGM",
    sourceType: "local",
    url: "/audio/let-me-give-you-a-christmas.mp3",
    thumbnail: "/brand/icon-192.png",
    tag: "Festive",
    enabled: true,
    addedAt: "2026-12-13T14:00:00.000Z",
  },
];

export const DEFAULT_MUSIC_PLAYLIST: PlaylistQueueItem[] = [
  {
    trackId: "yt-46xd4EFb5Bw",
    enabled: true,
  },
  {
    trackId: "bgm-let-me-give-you-a-christmas",
    enabled: true,
  },
];

export const DEFAULT_MUSIC_SETTINGS: MusicPlaylistSettings = {
  enabled: true,
  defaultVolume: 0.05,
  loop: true,
  shuffle: false,
  library: DEFAULT_MUSIC_LIBRARY,
  playlist: DEFAULT_MUSIC_PLAYLIST,
};

/** Extract 11-char YouTube video ID from any standard YouTube / YouTube Music / Shorts URL */
export function extractYouTubeId(raw: string): string | null {
  const trimmed = (raw || "").trim();
  if (!trimmed) return null;

  // Bare 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const u = new URL(trimmed);
    const host = u.hostname.replace(/^www\./i, "").replace(/^m\./i, "").toLowerCase();
    if (host === "youtu.be") {
      const id = u.pathname.replace(/^\//, "").split("/")[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === "youtube.com" || host === "music.youtube.com" || host === "youtube-nocookie.com") {
      const v = u.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = u.pathname.split("/").filter(Boolean);
      if (parts.length >= 2 && (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live")) {
        const id = parts[1];
        return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function isValidLocalAudio(raw: string): boolean {
  const trimmed = (raw || "").trim();
  return trimmed.startsWith("/audio/") && !trimmed.includes("..") && trimmed.length <= 260;
}

export function sanitizeTrack(input: Partial<MusicTrack>, index = 0): MusicTrack | null {
  const rawUrl = typeof input.url === "string" ? input.url.trim() : "";
  const ytId =
    (typeof input.youtubeId === "string" && /^[a-zA-Z0-9_-]{11}$/.test(input.youtubeId.trim())
      ? input.youtubeId.trim()
      : null) || extractYouTubeId(rawUrl);

  const isLocal = !ytId && isValidLocalAudio(rawUrl);
  if (!ytId && !isLocal) return null;

  const sourceType: "youtube" | "local" = ytId ? "youtube" : "local";
  const canonicalUrl = ytId ? `https://www.youtube.com/watch?v=${ytId}` : rawUrl;
  const thumbnail = ytId
    ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`
    : typeof input.thumbnail === "string" && input.thumbnail.startsWith("/")
      ? input.thumbnail
      : "/brand/icon-192.png";

  const title =
    typeof input.title === "string" && input.title.trim().length > 0
      ? input.title.trim().slice(0, 140)
      : ytId
        ? `YouTube (${ytId})`
        : `Track ${index + 1}`;

  const artist =
    typeof input.artist === "string" && input.artist.trim().length > 0
      ? input.artist.trim().slice(0, 100)
      : ytId
        ? "YouTube"
        : "MaTaReaL BGM";

  const id =
    typeof input.id === "string" && /^[a-zA-Z0-9_-]{3,64}$/.test(input.id.trim())
      ? input.id.trim()
      : ytId
        ? `yt-${ytId}`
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
    sourceType,
    url: canonicalUrl,
    youtubeId: ytId || undefined,
    thumbnail,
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
      library: [...DEFAULT_MUSIC_LIBRARY],
      playlist: [...DEFAULT_MUSIC_PLAYLIST],
    };
  }

  const isLegacySeed = !input.updatedAt && input.defaultVolume === 0.1;
  const rawVol =
    !isLegacySeed && typeof input.defaultVolume === "number"
      ? input.defaultVolume
      : DEFAULT_MUSIC_SETTINGS.defaultVolume;
  const defaultVolume = Number.isFinite(rawVol)
    ? Math.min(0.6, Math.max(0.02, Math.round(rawVol * 100) / 100))
    : DEFAULT_MUSIC_SETTINGS.defaultVolume;

  // Migrate legacy `tracks` into `library` + `playlist` seamlessly
  const rawLibrary = Array.isArray(input.library)
    ? input.library
    : Array.isArray(input.tracks)
      ? input.tracks
      : DEFAULT_MUSIC_LIBRARY;

  const seenLib = new Set<string>();
  const library: MusicTrack[] = [];
  rawLibrary.slice(0, 80).forEach((item, idx) => {
    const clean = sanitizeTrack(item, idx);
    if (clean && !seenLib.has(clean.id)) {
      seenLib.add(clean.id);
      library.push(clean);
    }
  });

  const libMap = new Map(library.map((t) => [t.id, t]));
  const playlist: PlaylistQueueItem[] = [];
  const seenQueue = new Set<string>();

  if (Array.isArray(input.playlist)) {
    for (const q of input.playlist.slice(0, 50)) {
      if (q && typeof q.trackId === "string" && libMap.has(q.trackId) && !seenQueue.has(q.trackId)) {
        seenQueue.add(q.trackId);
        playlist.push({
          trackId: q.trackId,
          enabled: q.enabled !== false,
        });
      }
    }
  } else if (Array.isArray(input.tracks)) {
    // Legacy migration: put legacy tracks directly into playlist preserving enabled flags
    for (const t of library) {
      playlist.push({ trackId: t.id, enabled: t.enabled !== false });
    }
  }

  return {
    enabled: input.enabled !== false,
    defaultVolume,
    loop: input.loop !== false,
    shuffle: Boolean(input.shuffle),
    library,
    playlist,
    updatedAt: typeof input.updatedAt === "string" ? input.updatedAt : undefined,
  };
}

/** Resolve ordered active playable tracks for the public FloatingMusicPlayer */
export function resolveActivePlaylistTracks(settings: MusicPlaylistSettings): MusicTrack[] {
  const libMap = new Map(settings.library.map((t) => [t.id, t]));
  const result: MusicTrack[] = [];
  for (const item of settings.playlist) {
    if (!item.enabled) continue;
    const track = libMap.get(item.trackId);
    if (track) result.push(track);
  }
  return result;
}
