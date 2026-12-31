export type PlannedStatus = "awaiting-pc" | "awaiting-release" | "exploring" | "blocked" | "queued";

export interface PlannedModEntry {
  id: string;
  gameTitle: string;
  steamAppId?: number;
  coverImage: string;
  genres: string[];
  status: PlannedStatus;
  statusLabel: string;
  /** Short, direct developer note explaining why it is planned / waiting */
  note: string;
  releaseLabel?: string;
  storeUrl: string;
  storeName: "Rockstar" | "Steam";
  featured?: boolean;
}

/**
 * โครงสร้างมาตรฐานสำหรับเพิ่มเกมใหม่ในหมวด "เกมที่มีแผนจะทำม็อดภาษาไทย" ในอนาคต:
 * {
 *   id: "game-slug",
 *   gameTitle: "Game Title",
 *   steamAppId: 123456,
 *   coverImage: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/123456/header.jpg",
 *   genres: ["แอ็กชัน", "เนื้อเรื่อง"],
 *   status: "awaiting-release" | "awaiting-pc" | "exploring" | "blocked" | "queued",
 *   statusLabel: "รอวางจำหน่าย",
 *   note: "เหตุผลสั้นๆ จากผู้พัฒนา",
 *   releaseLabel: "เร็วๆ นี้",
 *   storeUrl: "https://store.steampowered.com/app/123456/",
 *   storeName: "Steam",
 * }
 */

/**
 * รายชื่อเกมจริงที่ผู้พัฒนามีแผนจะทำม็อดภาษาไทย (ไม่มีข้อมูลจำลอง/ชั่วคราว)
 */
export const PLANNED_MODS: PlannedModEntry[] = [
  {
    id: "grand-theft-auto-vi",
    gameTitle: "Grand Theft Auto VI",
    coverImage: "/planned/gta-vi.jpg",
    genres: ["แอ็กชัน", "โอเพนเวิลด์", "เนื้อเรื่อง"],
    status: "awaiting-pc",
    statusLabel: "รอลง PC",
    note: "เป็นเกมที่ผมชอบมาก ถ้าลง PC เมื่อไร ทำแน่นอนครับ",
    releaseLabel: "ยังไม่วางจำหน่ายบน PC",
    storeUrl: "https://www.rockstargames.com/VI",
    storeName: "Rockstar",
    featured: true,
  },
];
