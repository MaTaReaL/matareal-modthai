export type ModCategory = "thaimod" | "thaifix";

export type StorePlatform =
  | "steam"
  | "xbox"
  | "epic"
  | "ea"
  | "gog"
  | "playstation"
  | "nintendo";

/** PC platforms that support modding and appear in catalog platform filters */
export type FilterablePlatform = "steam" | "xbox" | "epic";

export interface StoreLink {
  platform: StorePlatform;
  label: string;
  url: string;
  /** Required for live Steam Store API fetching & PC requirements */
  steamAppId?: number;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  tag: string;
  /** Optional: render caption bar directly below image in gallery & lightbox */
  showCaption?: boolean;
}

export interface ModMedia {
  /** Mandatory Nexus-spec 1300x372 wide header banner */
  header: string;
  /** Mandatory 1920x1080 (16:9) cover art for cards & featured hero */
  cover: string;
  /** 1200x630 OpenGraph social share card */
  ogImage: string;
  /** Optional transparent character PNG for React Bits HalftoneReveal showcase */
  characterArt?: string;
  /** Expandable gallery screenshots — add more anytime */
  gallery: GalleryImage[];
}

export interface ModSpecs {
  version: string;
  /** Mandatory field: AI model(s) used for translation/polishing */
  aiModel: string;
  /** Mandatory field: Thai font used in game */
  fontUsed: string;
  /** Mandatory field: Total translated lines & coverage */
  translatedLines: string;
  coveragePercent: number;
  engine: string;
  fileSize: string;
  releasedAt: string;
  updatedAt: string;
  supportedGamePlatform: string;
}

export interface ModFileEntry {
  id: string;
  fileName: string;
  label: string;
  version: string;
  size: string;
  uploadedAt: string;
  sha256: string;
  /** Primary fast direct download (GitHub Releases) */
  primaryUrl: string;
  primaryHost: string;
  /** Optional mirror backup (Google Drive) */
  backupUrl?: string;
  backupHost?: string;
  installNote: string;
  knownNotice?: string;
  /** Optional display group heading among primary downloads (never collapsed as optional add-on) */
  group?: string;
  /** True for optional add-on mods (collapsed by default with clear "ไม่บังคับ" notice) */
  optional?: boolean;
}

export interface PcSpecRow {
  label: string;
  value: string;
}

export interface FallbackSteamInfo {
  name: string;
  releaseDate: string;
  developers: string[];
  publishers: string[];
  genres: string[];
  shortDescription: string;
  minimumSpecs: PcSpecRow[];
  recommendedSpecs: PcSpecRow[];
}

export interface ModSeriesInfo {
  /** Unique series ID, e.g. "fears-to-fathom", "forza-horizon", "doom" */
  id: string;
  /** Series display name */
  name: string;
  /** Optional Thai subtitle for series */
  thaiName?: string;
  /** Sort order within the series (1, 2, 3...) */
  order: number;
  /** Compact episode/part badge, e.g. "EP1", "EP2", "S2 EP1", "ภาค 6" */
  badgeLabel?: string;
  /** Short description for series collection banner */
  description?: string;
}

export interface CriticMetadata {
  /** Metacritic slug for live score refresh, e.g. "forza-horizon-6" */
  metacriticSlug?: string;
  /** Verified fallback Metacritic score (0-100) */
  metacriticScore?: number;
  metacriticUrl?: string;
  /** OpenCritic Top Critic Average (0-100) */
  openCriticScore?: number;
  openCriticTier?: "Mighty" | "Strong" | "Fair" | "Weak";
  openCriticUrl?: string;
}

export interface ModUpdateNotice {
  /** Updated mod version, e.g. "v1.1" */
  version: string;
  /** Previous version before this update, e.g. "v1.0" */
  previousVersion?: string;
  /** ISO date YYYY-MM-DD for accurate sorting and active-window calculation */
  dateIso: string;
  /** Short Thai display date, e.g. "8 ธ.ค. 2026" */
  dateLabel: string;
  /** Concise 1-line summary shown on the card ribbon and Navbar notification bell */
  summary: string;
  /** Days to highlight the update ribbon on cards (default: 21; 0 = keep indefinitely) */
  highlightDays?: number;
}

export type SeasonalThemeMode = "auto" | "festive" | "normal";

export type HeroDisplayMode = "ps-stage" | "3d-parallax" | "veo-video" | "classic";

export type HolidayPhase = "xmas" | "countdown" | "newyear";

export interface SiteThemeSettings {
  mode: SeasonalThemeMode;
  /** MM-DD inclusive start for auto festive mode (Bangkok time), default "12-01" */
  autoStart: string;
  /** MM-DD inclusive end for auto festive mode (Bangkok time), default "01-07" */
  autoEnd: string;
  /** Homepage hero presentation mode controlled from /admin & AdminBar */
  heroMode?: HeroDisplayMode;
  updatedAt?: string;
}

export interface ModEntry {
  slug: string;
  /** Mod category: "thaimod" (full translation, default) or "thaifix" (fixes/unlocks existing Thai) */
  modType?: ModCategory;
  /** True when the game contains 18+ / NSFW gallery screenshots (cover stays visible) */
  isAdult?: boolean;
  gameTitle: string;
  thaiTitle: string;
  shortDescription: string;
  overview: string;
  features: string[];
  installSteps: string[];
  installPathExample: string;
  uninstallNote: string;
  credits: { role: string; name: string }[];
  /** Primary Thai genres for catalog filtering */
  genres: string[];
  /** Optional series/franchise grouping so players find related games easily */
  series?: ModSeriesInfo;
  /** Critic scores (Metacritic + OpenCritic) with live refresh support */
  critics?: CriticMetadata;
  /** ISO date YYYY-MM-DD for consistent chronological sorting */
  releasedOrder?: string;
  /** Historical Nexus Mods download count used alongside live web downloads for popularity sort */
  nexusDownloads?: number;
  /** Fallback official THB price if Steam API is temporarily unreachable (0 = Free) */
  estimatedPriceThb?: number;
  tags: string[];
  seoKeywords: string[];
  /** Optional SEO title override (without site suffix) */
  seoTitle?: string;
  /** Optional SEO meta description override (~150-160 chars) */
  seoDescription?: string;
  /** Optional visible + JSON-LD FAQ items tailored to high-intent search queries */
  faqs?: { question: string; answer: string }[];
  media: ModMedia;
  specs: ModSpecs;
  /** Optional explicit mod update notice (also auto-detected if version > v1.0) */
  latestUpdate?: ModUpdateNotice;
  stores: StoreLink[];
  files: ModFileEntry[];
  fallbackSteam?: FallbackSteamInfo;
  nexusModUrl?: string;
  featured?: boolean;
  trending?: boolean;
}

export interface BugReportItem {
  id: string;
  slug: string;
  message: string;
  imagePreview?: string;
  hasImage?: boolean;
  attachment?: DevChatAttachment;
  version: string;
  status: "รับเรื่องแล้ว" | "กำลังแก้ไข" | "แก้ไขแล้ว";
  createdAt: string;
  editedAt?: string;
  reporterKey?: string;
  reporterUserId?: string;
  reporterName?: string;
  reporterAvatar?: string;
  reporterIsGuest?: boolean;
  reporterGuestEmoji?: string;
  reporterGuestColor?: string;
  canEdit?: boolean;
  canDelete?: boolean;
}

export interface DevChatAttachment {
  kind: "image" | "file";
  name: string;
  mimeType: string;
  size: number;
  dataUrl: string;
}

export interface DevChatMessage {
  id: string;
  sender: "user" | "admin";
  senderName: string;
  text: string;
  attachment?: DevChatAttachment;
  modSlug?: string;
  createdAt: string;
}

export interface DevChatThread {
  id: string;
  isGuest: boolean;
  userId?: string;
  email?: string;
  displayName: string;
  avatar?: string;
  guestEmoji?: string;
  guestColor?: string;
  unreadByAdmin: number;
  unreadByUser: number;
  createdAt: string;
  updatedAt: string;
  messages: DevChatMessage[];
}

export type BoardCategory = "พูดคุยทั่วไป" | "อวดภาพ / ม็อด" | "คลิป / ไฮไลต์" | "ถาม-ตอบ";

export interface BoardPostMedia {
  id: string;
  kind: "image" | "video" | "embed" | "file";
  name?: string;
  mimeType?: string;
  size?: number;
  /** Data URL for uploaded image/video/file OR embed iframe URL for YouTube/external clips */
  url: string;
  originalUrl?: string;
}

export interface BoardComment {
  id: string;
  authorName: string;
  authorAvatar?: string;
  authorUserId?: string;
  authorKey?: string;
  authorIsGuest: boolean;
  authorGuestEmoji?: string;
  authorGuestColor?: string;
  isAdmin?: boolean;
  text: string;
  image?: string;
  attachment?: DevChatAttachment;
  createdAt: string;
  editedAt?: string;
}

export interface BoardPost {
  id: string;
  category: BoardCategory;
  title?: string;
  text: string;
  media: BoardPostMedia[];
  authorName: string;
  authorAvatar?: string;
  authorUserId?: string;
  authorKey?: string;
  authorIsGuest: boolean;
  authorGuestEmoji?: string;
  authorGuestColor?: string;
  isAdmin?: boolean;
  likes: number;
  likedBy?: string[];
  comments: BoardComment[];
  pinned?: boolean;
  createdAt: string;
  editedAt?: string;
}

export type AuditLogArea = "request" | "board_post" | "board_comment" | "bug";
export type AuditLogAction = "create" | "edit" | "delete";

export interface AuditLogEntry {
  id: string;
  createdAt: string;
  area: AuditLogArea;
  action: AuditLogAction;
  targetId: string;
  targetLabel: string;
  summary: string;
  actorType: "admin" | "google" | "guest";
  actorCode: string;
  actorName: string;
  actorEmoji?: string;
  actorColor?: string;
  actorUserId?: string;
}

export type ModRequestStatus =
  | "รอพิจารณา"
  | "กำลังทำ"
  | "ทำเสร็จแล้ว"
  | "มีคนทำแล้ว"
  | "ทำไม่ได้"
  | "ไม่มีเกม";

export interface ModRequestItem {
  id: string;
  gameName: string;
  steamAppId?: number;
  steamUrl?: string;
  headerImage?: string;
  priceLabel?: string;
  releaseDate?: string;
  note?: string;
  votes: number;
  status: ModRequestStatus;
  adminReason?: string;
  modSlug?: string;
  externalModUrl?: string;
  createdAt: string;
  createdAtIso?: string;
  editedAt?: string;
  submitterTag?: string;
  ownerKey?: string;
  requesterGuestName?: string;
  requesterGuestEmoji?: string;
  requesterGuestColor?: string;
  /** Optional public attribution when submitted while signed in with Google */
  requesterName?: string;
  requesterAvatar?: string;
  /** Internal link to Google user sub for "My Requests" tracking */
  requesterUserId?: string;
  canEdit?: boolean;
  canDelete?: boolean;
}

export interface PublicGoogleUser {
  id: string;
  name: string;
  email: string;
  picture?: string;
}

export interface UserActivityEntry {
  slug: string;
  at: string;
}

export type MemberCardAccent = "sapphire" | "violet" | "emerald" | "crimson" | "rose";

export interface UserProfileData {
  followedMods: string[];
  followedCollections: string[];
  downloadedMods: UserActivityEntry[];
  usedMods: UserActivityEntry[];
  browserNotifications: boolean;
  notifyOnModUpdate: boolean;
  notifyOnCollectionUpdate: boolean;
  notifyOnRequestStatus: boolean;
  notifyOnBugStatus: boolean;
  notifiedUpdateIds: string[];
  knownSubmissionStatuses: Record<string, string>;
  /** Profile customization */
  displayName?: string;
  bio?: string;
  customAvatar?: string;
  cardAccent: MemberCardAccent;
  /** Verified 18+ adult content access */
  ageVerified18: boolean;
  /** User personal music playlist & source selector */
  musicSource: "admin" | "user";
  userPlaylist: MusicTrack[];
  /** Playback & privacy preferences */
  autoPlayMusic: boolean;
  showNameOnRequests: boolean;
  showNameOnBugs: boolean;
  updatedAt: string;
}

export interface SiteRatingSummary {
  average: number;
  count: number;
  userRating: number | null;
}

export interface PublicUserCardData {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
  cardAccent: MemberCardAccent;
  memberCode: string;
  followedCount: number;
  downloadCount: number;
  tierLabel: string;
}

/* ==================== BACKGROUND MUSIC PLAYLIST ==================== */

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  /** "youtube" for admin-added YouTube links, "local" for built-in site audio files */
  sourceType: "youtube" | "local";
  /** Relative path under /audio/... or YouTube watch URL */
  url: string;
  /** 11-char YouTube video ID when sourceType === "youtube" */
  youtubeId?: string;
  /** Real thumbnail URL (YouTube hqdefault or site cover) */
  thumbnail?: string;
  /** Optional short vibe/season tag, e.g. "Festive", "YouTube" */
  tag?: string;
  enabled: boolean;
  addedAt: string;
}

export interface PlaylistQueueItem {
  trackId: string;
  enabled: boolean;
}

export interface MusicPlaylistSettings {
  /** Master switch for background music across the site */
  enabled: boolean;
  /** Default gentle volume (0.02 - 0.6), default 0.10 */
  defaultVolume: number;
  /** Loop playlist continuously */
  loop: boolean;
  /** Shuffle order */
  shuffle: boolean;
  /** All saved tracks in the Music Library */
  library: MusicTrack[];
  /** Ordered active playlist on the site (dragged from library, with per-track toggle) */
  playlist: PlaylistQueueItem[];
  /** Legacy field kept for backward compatibility */
  tracks?: MusicTrack[];
  updatedAt?: string;
}

/* ==================== PRIVACY-FRIENDLY ANALYTICS ==================== */

export interface AnalyticsSessionLog {
  sessionId: string;
  visitorTag: string;
  isReturning: boolean;
  isOwnDevice?: boolean;
  isSuspectedBot?: boolean;
  botReason?: string;
  startedAtIso: string;
  lastSeenIso: string;
  /** Bangkok time formatted e.g. "13 ธ.ค. 21:15" */
  startedAtLabel: string;
  durationSec: number;
  pageviews: number;
  entryPath: string;
  lastPath: string;
  modSlugsVisited: string[];
  downloadedSlugs: string[];
  device: "Desktop" | "Mobile" | "Tablet";
  os: string;
  browser: string;
  referrer: string;
  country: string;
}

export interface AnalyticsDailyPoint {
  date: string; // YYYY-MM-DD (Bangkok)
  label: string; // e.g. "13 ธ.ค."
  visits: number;
  uniqueVisitors: number;
  pageviews: number;
  downloads: number;
  avgDurationSec: number;
}

export interface AnalyticsModSummary {
  slug: string;
  /** Mod category: "thaimod" (full translation, default) or "thaifix" (fixes/unlocks existing Thai) */
  modType?: ModCategory;
  /** True when the game contains 18+ / NSFW gallery screenshots (cover stays visible) */
  isAdult?: boolean;
  gameTitle: string;
  thaiTitle: string;
  views: number;
  downloads: number;
  likes?: number;
  conversionRate: number;
  avgDurationSec: number;
}

export interface AnalyticsKeyCount {
  key: string;
  count: number;
  percent: number;
}

export interface VisitorModRequestRef {
  id: string;
  gameName: string;
  status: ModRequestStatus;
  votes: number;
  createdAt: string;
}

export interface AnonymousVisitorProfile {
  visitorTag: string;
  isOwnDevice?: boolean;
  isSuspectedBot?: boolean;
  botReason?: string;
  isOnline: boolean;
  activeState: "online" | "away";
  currentPath: string;
  firstSeenIso: string;
  firstSeenLabel: string;
  lastSeenIso: string;
  lastSeenLabel: string;
  totalSessions: number;
  totalPageviews: number;
  totalDurationSec: number;
  visitDaysCount: number;
  device: "Desktop" | "Mobile" | "Tablet";
  os: string;
  browser: string;
  country: string;
  referrers: string[];
  pagesHistory: { path: string; count: number; lastAtLabel: string }[];
  modsViewed: { slug: string; count: number }[];
  modsDownloaded: { slug: string; count: number; lastAtLabel: string }[];
  requestsSubmitted: VisitorModRequestRef[];
}

export interface AnalyticsDashboardData {
  generatedAtIso: string;
  storageMode: "neon-postgres" | "upstash-redis" | "local-json";
  redisError?: string;
  summary: {
    onlineNow: number;
    totalVisitsAllTime: number;
    totalDownloadsAllTime: number;
    totalLikesAllTime?: number;
    todayVisits: number;
    todayUnique: number;
    todayPageviews: number;
    todayDownloads: number;
    last7DaysVisits: number;
    last7DaysDownloads: number;
    last30DaysVisits: number;
    last30DaysDownloads: number;
    avgSessionDurationSec: number;
    bounceRatePercent: number;
    newVisitorPercent: number;
    returningVisitorPercent: number;
    peakHour: number; // 0..23 Bangkok
    peakHourCount: number;
    mirrorPrimaryCount: number;
    mirrorBackupCount: number;
  };
  daily: AnalyticsDailyPoint[]; // 30 days oldest -> newest
  hourly: { hour: number; label: string; count: number }[]; // 0..23
  weekdays: { day: number; label: string; count: number }[]; // 0..6 (Sun..Sat)
  topMods: AnalyticsModSummary[];
  topPages: AnalyticsKeyCount[];
  devices: AnalyticsKeyCount[];
  oses: AnalyticsKeyCount[];
  browsers: AnalyticsKeyCount[];
  referrers: AnalyticsKeyCount[];
  countries: AnalyticsKeyCount[];
  durationBuckets: AnalyticsKeyCount[];
  recentSessions: AnalyticsSessionLog[];
  onlineProfiles: AnonymousVisitorProfile[];
  visitorProfiles: AnonymousVisitorProfile[];
  adminTags: string[];
}
