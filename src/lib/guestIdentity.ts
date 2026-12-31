export interface GuestPersona {
  name: string;
  emoji: string;
  color: string;
}

export interface PersistentGuestIdentity extends GuestPersona {
  guestId: string;
}

const LS_GUEST_IDENTITY_KEY = "mt_guest_identity_v1";

/**
 * Google Docs / Sheets-inspired hilarious persistent anonymous guest personas in Thai.
 * Assigned once per device and persisted in localStorage so an unauthenticated visitor
 * consistently appears as the same charming creature across chat & bug reports.
 */
export const GUEST_PERSONAS: GuestPersona[] = [
  { name: "คาปิบาร่านิรนาม", emoji: "🦫", color: "#38bdf8" },
  { name: "แมวส้มไร้สมอง", emoji: "🐈", color: "#fb923c" },
  { name: "นากอวกาศนิรนาม", emoji: "🦦", color: "#a78bfa" },
  { name: "เป็ดเปียกนิรนาม", emoji: "🦆", color: "#fbbf24" },
  { name: "แพนด้าแดงง่วงนอน", emoji: "🦝", color: "#fb7185" },
  { name: "เพนกวินหลงทาง", emoji: "🐧", color: "#60a5fa" },
  { name: "แอกโซลอเติลนิรนาม", emoji: "🦎", color: "#f472b6" },
  { name: "สลอธสปีดรัน", emoji: "🦥", color: "#34d399" },
  { name: "ฉลามวาฬใจดี", emoji: "🦈", color: "#22d3ee" },
  { name: "เม่นแคระขี้เซา", emoji: "🦔", color: "#c084fc" },
  { name: "จิงโจ้ติดบั๊ก", emoji: "🦘", color: "#facc15" },
  { name: "อัลปาก้าหน้ามึน", emoji: "🦙", color: "#f9a8d4" },
  { name: "นกฮูกตีสาม", emoji: "🦉", color: "#818cf8" },
  { name: "เต่าเทอร์โบ", emoji: "🐢", color: "#4ade80" },
  { name: "แรคคูนขโมยขนม", emoji: "🦝", color: "#94a3b8" },
  { name: "หมาชิบะตาเหล่", emoji: "🐕", color: "#fcd34d" },
  { name: "กระรอกลืมลูกโอ๊ก", emoji: "🐿️", color: "#fdba74" },
  { name: "โลมาขี้สงสัย", emoji: "🐬", color: "#38bdf8" },
  { name: "โคอาล่าติดเกม", emoji: "🐨", color: "#a5b4fc" },
  { name: "หมีขั้วโลกหนีร้อน", emoji: "🐻‍❄️", color: "#bae6fd" },
  { name: "ตุ่นปากเป็ดสายลับ", emoji: "🦆", color: "#2dd4bf" },
  { name: "ค้างคาวไม่ยอมนอน", emoji: "🦇", color: "#c084fc" },
  { name: "หมึกยักษ์พิมพ์ไว", emoji: "🐙", color: "#f472b6" },
  { name: "กบฝนตก", emoji: "🐸", color: "#4ade80" },
  { name: "ฮิปโปแคระใจร้อน", emoji: "🦛", color: "#f472b6" },
  { name: "สุนัขจิ้งจอกง่วงหาว", emoji: "🦊", color: "#fb923c" },
  { name: "นกแก้วซ้ำคำ", emoji: "🦜", color: "#34d399" },
  { name: "วาฬหลังค่อมขี้เหงา", emoji: "🐋", color: "#60a5fa" },
];

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Server-safe deterministic persona derivation from any device/guest ID seed */
export function deriveGuestPersona(seed: string): GuestPersona {
  const clean = (seed || "default").trim() || "default";
  const idx = hashString(clean) % GUEST_PERSONAS.length;
  return GUEST_PERSONAS[idx];
}

function generateDeviceGuestId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return `g_${crypto.randomUUID().replace(/-/g, "").slice(0, 14)}`;
    }
  } catch {
    // fallback below
  }
  return `g_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Reads or creates this device's permanent Google-Docs-style anonymous identity.
 * Safe to call inside client useEffect / event handlers only.
 */
export function getOrCreateGuestIdentity(): PersistentGuestIdentity {
  if (typeof window === "undefined") {
    return { guestId: "g_ssr", ...GUEST_PERSONAS[0] };
  }

  try {
    const raw = localStorage.getItem(LS_GUEST_IDENTITY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistentGuestIdentity>;
      if (
        typeof parsed.guestId === "string" &&
        parsed.guestId.startsWith("g_") &&
        typeof parsed.name === "string" &&
        typeof parsed.emoji === "string" &&
        typeof parsed.color === "string"
      ) {
        return {
          guestId: parsed.guestId,
          name: parsed.name,
          emoji: parsed.emoji,
          color: parsed.color,
        };
      }
    }
  } catch {
    // regenerate below
  }

  const guestId = generateDeviceGuestId();
  const persona = deriveGuestPersona(guestId);
  const identity: PersistentGuestIdentity = { guestId, ...persona };
  try {
    localStorage.setItem(LS_GUEST_IDENTITY_KEY, JSON.stringify(identity));
  } catch {
    // ignore storage quota errors
  }
  return identity;
}
