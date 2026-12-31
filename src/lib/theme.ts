import type {
  HeroDisplayMode,
  HolidayPhase,
  SeasonalThemeMode,
  SiteThemeSettings,
} from "@/data/types";

export const DEFAULT_THEME_SETTINGS: SiteThemeSettings = {
  mode: "normal",
  autoStart: "12-01",
  autoEnd: "12-25",
  heroMode: "ps-stage",
};

export interface ResolvedThemeState {
  activeTheme: "festive" | "normal";
  isFestive: boolean;
  mode: SeasonalThemeMode;
  holidayPhase: HolidayPhase;
  daysToChristmas: number;
  daysToNewYear: number;
  targetNewYear: number;
  currentYear: number;
  isWithinAutoWindow: boolean;
  settings: SiteThemeSettings;
}

const MMDD_RE = /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

export function isValidMonthDay(value: string): boolean {
  return MMDD_RE.test(value.trim());
}

export function sanitizeThemeSettings(
  raw?: Partial<SiteThemeSettings> | null
): SiteThemeSettings {
  const mode: SeasonalThemeMode =
    raw?.mode === "festive" || raw?.mode === "normal" || raw?.mode === "auto"
      ? raw.mode
      : DEFAULT_THEME_SETTINGS.mode;

  const autoStart =
    raw?.autoStart && isValidMonthDay(raw.autoStart)
      ? raw.autoStart.trim()
      : DEFAULT_THEME_SETTINGS.autoStart;

  const autoEnd =
    raw?.autoEnd && isValidMonthDay(raw.autoEnd)
      ? raw.autoEnd.trim()
      : DEFAULT_THEME_SETTINGS.autoEnd;

  const heroMode: HeroDisplayMode =
    raw?.heroMode === "ps-stage" ||
    raw?.heroMode === "3d-parallax" ||
    raw?.heroMode === "veo-video" ||
    raw?.heroMode === "classic"
      ? raw.heroMode
      : "ps-stage";

  return {
    mode,
    autoStart,
    autoEnd,
    heroMode,
    updatedAt: raw?.updatedAt,
  };
}

function getBangkokDateParts(now = new Date()): {
  year: number;
  month: number;
  day: number;
} {
  // Asia/Bangkok is always UTC+7 (no DST)
  const bkkMs = now.getTime() + 7 * 60 * 60 * 1000;
  const d = new Date(bkkMs);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
  };
}

function toMonthDayNum(month: number, day: number): number {
  return month * 100 + day;
}

function parseMonthDayNum(mmdd: string): number {
  const [m, d] = mmdd.split("-").map(Number);
  return toMonthDayNum(m || 12, d || 1);
}

export function isWithinDateWindow(
  month: number,
  day: number,
  autoStart: string,
  autoEnd: string
): boolean {
  const curr = toMonthDayNum(month, day);
  const start = parseMonthDayNum(autoStart);
  const end = parseMonthDayNum(autoEnd);

  if (start <= end) {
    return curr >= start && curr <= end;
  }
  // Cross-year range (e.g., 12-01 .. 01-07)
  return curr >= start || curr <= end;
}

export function resolveThemeState(
  rawSettings?: Partial<SiteThemeSettings> | null,
  now = new Date()
): ResolvedThemeState {
  const settings = sanitizeThemeSettings(rawSettings);
  const { year, month, day } = getBangkokDateParts(now);

  const isWithinAutoWindow = isWithinDateWindow(
    month,
    day,
    settings.autoStart,
    settings.autoEnd
  );

  // Disable automatic Christmas decorations for New Year 2027 — only show if admin explicitly picks "festive"
  const isFestive = settings.mode === "festive";

  // Holiday sub-phase (Bangkok calendar)
  let holidayPhase: HolidayPhase = "xmas";
  if (month === 12 && day >= 26) {
    holidayPhase = "countdown";
  } else if (month === 1) {
    holidayPhase = "newyear";
  }

  const todayUtc = Date.UTC(year, month - 1, day);
  const xmasYear = month === 12 && day > 25 ? year + 1 : year;
  const xmasUtc = Date.UTC(xmasYear, 11, 25);
  const daysToChristmas = Math.max(0, Math.round((xmasUtc - todayUtc) / 86_400_000));

  const targetNewYear = month === 1 && day <= 15 ? year : year + 1;
  const nyUtc = Date.UTC(year + 1, 0, 1);
  const daysToNewYear =
    month === 1 && day <= 15
      ? 0
      : Math.max(0, Math.round((nyUtc - todayUtc) / 86_400_000));

  return {
    activeTheme: isFestive ? "festive" : "normal",
    isFestive,
    mode: settings.mode,
    holidayPhase,
    daysToChristmas,
    daysToNewYear,
    targetNewYear,
    currentYear: year,
    isWithinAutoWindow,
    settings,
  };
}
