import type { ModEntry } from "./types";

/**
 * ศูนย์ข้อมูลม็อดของ MaTaReaL ม็อดไทย (ครบทุกโปรเจกต์ม็อดภาษาไทย)
 * วิธีเพิ่มม็อดใหม่ในอนาคต:
 * 1. นำรูป header.webp (1300x372) + cover.webp (1920x1080) + gallery-*.webp ใส่ใน public/mods/<slug>/
 * 2. เพิ่มออบเจกต์ ModEntry ใหม่ในอาเรย์ MODS ด้านล่างนี้ 1 ชุด (ใส่ series ถ้าเป็นเกมซีรีส์เดียวกัน)
 * ระบบหน้าแรก, ฟิลเตอร์, จัดกลุ่มซีรีส์, หน้าม็อด, SEO, Sitemap, Steam API, ยอดโหลดจริง และแจ้งบัคจะทำงานอัตโนมัติ
 */
export const MODS: ModEntry[] = [
  {
    "slug": "fran-bow",
    "modType": "thaimod",
    "gameTitle": "Fran Bow",
    "thaiTitle": "Fran Bow ม็อดภาษาไทย (ฟราน โบว์)",
    "shortDescription": "Fran Bow (ฟราน โบว์) - ม็อดภาษาไทย 100% แปลครบ 8,771 บรรทัด + 91 ภาพ | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกมสยองขวัญแนว Point-and-Click สุดหลอน Fran Bow (Unity Remaster) โดย MaTaReaL แปลครบทั้งเนื้อเรื่อง บทพูด ชื่อไอเทม เมนู และ Hotspot รวม 8,771 แถว พร้อมแปล UI คงที่ หน้าตั้งค่า หน้าคำเตือน ชื่อบท และสมุด Eternus Book ทั้ง 30 หน้า (114 รายการ) และแปลภาพที่มีข้อความในเกมครบ 91 ภาพ ทั้งโลโก้เกมภาษาไทย ฟราน โบว์, ปุ่มเมนูหลัก, ธงชาติไทยหน้าเลือกภาษา, การ์ดเครดิต, ปุ่มผสม/สำรวจ/ใช้, จดหมาย, ฟอร์มคลิปบอร์ดผู้ป่วย และหนังสือ Leon Castillo ทั้ง 20 หน้า ใช้ฟอนต์หลัก iannnnn-OWL ร่วมกับฟอนต์ประกอบภาพ 8 ตระกูลให้ตรงบรรยากาศภาพวาดแต่ละหน้า ทำงานแบบ Non-Destructive ผ่าน Unity Doorstop + Harmony ไม่แก้ไขไฟล์ต้นฉบับของเกมแม้แต่ไฟล์เดียว",
    "features": [
      "แปลเนื้อเรื่อง บทพูด ชื่อไอเทม เมนู และ Hotspot ครบ 100% ทั้งเกม (8,771 แถว)",
      "แปลข้อความ UI คงที่ หน้าตั้งค่า หน้าคำเตือน ชื่อบท และสมุด Eternus Book ทั้ง 30 หน้า (114 รายการ)",
      "โลโก้เกมภาษาไทย ฟราน โบว์ + แปลภาพที่มีข้อความครบ 91 ภาพ (ปุ่มเมนู, ธงชาติไทย, การ์ดเครดิต, จดหมาย, ฟอร์มคลิปบอร์ด และหนังสือ Leon Castillo 20 หน้า)",
      "ใช้ฟอนต์หลัก iannnnn-OWL พร้อมระบบจัดวางสระ/วรรณยุกต์ PUA สำหรับ Unity TextMeshPro และฟอนต์ภาพ 8 ตระกูลเข้าธีมแต่ละหน้า",
      "ทำงานแบบ Non-Destructive ผ่าน Unity Doorstop + Harmony ไม่แก้ไขไฟล์ต้นฉบับของเกม รองรับการถอนการติดตั้งทันที"
    ],
    "installSteps": [
      "เปิดโฟลเดอร์หลักของเกม (Steam: คลิกขวาที่เกม → จัดการ → เปิดหาไฟล์ภายในเครื่อง)",
      "แตกไฟล์ ZIP แล้วนำโฟลเดอร์ Fran Bow (winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod) ไปวางทับในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ Fran Bow.exe",
      "เปิดเกมตามปกติ แล้วเลือกธงชาติไทย / ภาษาไทย ในหน้าตั้งค่าได้ทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Fran Bow\\",
    "uninstallNote": "เข้าไปที่โฟลเดอร์หลักของตัวเกม แล้วลบเฉพาะ 3 รายการนี้ออกเท่านั้น: ไฟล์ winhttp.dll, ไฟล์ doorstop_config.ini และโฟลเดอร์ ThaiMod",
    "credits": [
      {
        "role": "Thai Localization, Custom Logo, Textures & Harmony Plugin",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Main Thai Font (UI & Dialogue)",
        "name": "iannnnn-OWL — iannnnn (f0nt.com — Free Personal & Commercial)"
      },
      {
        "role": "In-Game Art Palette Fonts",
        "name": "Maitree, Pridi, Charm (Google Fonts — SIL OFL) · FC-Crayon, KC-Nightmare, MAX-somsin, SP-Brushthai2, SP-Unforgiven (f0nt.com)"
      },
      {
        "role": "Runtime Mod Loader",
        "name": "Unity Doorstop (NeighTools) & Lib.Harmony (pardeike — MIT License)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "ปริศนา",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-31",
    "nexusDownloads": 0,
    "nexusModUrl": "https://www.nexusmods.com/franbow/mods/3",
    "estimatedPriceThb": 315,
    "tags": [
      "Horror",
      "Adventure",
      "Puzzle",
      "Indie",
      "Story Rich",
      "Translation",
      "User Interface",
      "Quality of Life",
      "Unity",
      "Steam"
    ],
    "seoKeywords": [
      "Fran Bow ม็อดภาษาไทย",
      "ฟราน โบว์ ม็อดไทย",
      "Fran Bow Thai Mod",
      "Fran Bow แปลไทย",
      "ม็อดแปลไทย Fran Bow"
    ],
    "media": {
      "header": "/mods/fran-bow/header.webp",
      "cover": "/mods/fran-bow/cover.webp",
      "ogImage": "/mods/fran-bow/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/fran-bow/cover.webp",
          "alt": "Fran Bow ม็อดภาษาไทย Cover",
          "caption": "Fran Bow (ฟราน โบว์) — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/fran-bow/screen_01_main_menu.webp",
          "alt": "หน้าเมนูหลักและโลโก้เกมภาษาไทย ฟราน โบว์",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย ฟราน โบว์ และปุ่มเมนูครบชุด",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/fran-bow/screen_02_language_select.webp",
          "alt": "หน้าเลือกภาษาพร้อมธงชาติไทยใน Fran Bow",
          "caption": "ธงชาติไทยและตัวเลือกภาษาไทยในหน้าตั้งค่าภาษา",
          "tag": "Language Select"
        },
        {
          "src": "/mods/fran-bow/screen_03_options.webp",
          "alt": "หน้าตั้งค่าและการ์ดเครดิตภาษาไทย",
          "caption": "หน้าตั้งค่าภาษาไทยครบทุกตัวเลือกพร้อมการ์ดเครดิต",
          "tag": "Options"
        },
        {
          "src": "/mods/fran-bow/screen_04_cutscene.webp",
          "alt": "คัตซีนเปิดเรื่องพร้อมซับไตเติลภาษาไทย",
          "caption": "คัตซีนเปิดเรื่องพร้อมคำบรรยายภาษาไทยคมชัด",
          "tag": "Cutscene"
        },
        {
          "src": "/mods/fran-bow/screen_05_dialogue.webp",
          "alt": "บทสนทนาภาษาไทยกับ ดร. เดียร์น",
          "caption": "บทสนทนาและตัวเลือกคำตอบภาษาไทยในสถานบำบัดออสวอลด์",
          "tag": "Dialogue"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "9 ตระกูล — iannnnn-OWL (UI/บทพูด) / Maitree, Pridi, Charm, FC-Crayon, KC-Nightmare, MAX-somsin, SP-Brushthai2, SP-Unforgiven (ภาพในเกม)",
      "translatedLines": "8,771 แถว + 114 UI/Eternus + 91 ภาพ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 2021.3.16f1 (Mono x64)",
      "fileSize": "16.02 MB",
      "releasedAt": "31 ธ.ค. 2026",
      "updatedAt": "31 ธ.ค. 2026",
      "supportedGamePlatform": "Steam"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/362680/",
        "steamAppId": 362680
      }
    ],
    "critics": {
      "metacriticScore": 70,
      "metacriticSlug": "fran-bow"
    },
    "files": [
      {
        "id": "fran-bow-v1-0",
        "fileName": "FranBow_ThaiMod_v1.0_MaTaReaL.zip",
        "label": "ม็อดภาษาไทยฉบับสมบูรณ์ + 91 ภาพไทย (v1.0)",
        "version": "v1.0",
        "size": "16.02 MB",
        "uploadedAt": "31 ธ.ค. 2026",
        "sha256": "ED6685CCE532CD9C8EB4E9343A68FF2055648AF9C6177ED707553C4833E7F83C",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/fran-bow-v1.0/FranBow_ThaiMod_v1.0_MaTaReaL.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1upXWhHcfBtiwTRj4bw0aKrfBFmtIDulD",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ Fran Bow ไปวางทับในโฟลเดอร์หลักของตัวเกม (ที่มีไฟล์ Fran Bow.exe) ได้เลย"
      }
    ],
    "fallbackSteam": {
      "name": "Fran Bow",
      "releaseDate": "27 ส.ค. 2015",
      "developers": [
        "Killmonday Games AB"
      ],
      "publishers": [
        "Killmonday Games AB"
      ],
      "genres": [
        "สยองขวัญ",
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "เรื่องราวสุดหลอนของ ฟราน เด็กหญิงผู้สูญเสียครอบครัวและถูกส่งเข้าสถานบำบัดออสวอลด์ เธอต้องออกผจญภัยข้ามมิติเพื่อตามหาคุณมิดไนท์ แมวดำสุดรักของเธอ",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 7 ขึ้นไป"
        },
        {
          "label": "หน่วยประมวลผล",
          "value": "Dual Core 1.7 GHz"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 2 GB"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "600 MB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        }
      ]
    }
  },
  {
    "slug": "night-in-the-woods",
    "modType": "thaimod",
    "gameTitle": "Night in the Woods",
    "thaiTitle": "Night in the Woods ม็อดภาษาไทย (ค่ำคืนในป่าไม้)",
    "shortDescription": "Night in the Woods (ค่ำคืนในป่าไม้) - ม็อดไทย 24,319 ข้อความ, 6 เพลง, 78 ภาพ | รองรับ : Steam, Epic, GOG",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Night in the Woods: Weird Autumn Edition (ค่ำคืนในป่าไม้) โดย MaTaReaL แปลครบทั้งหมด 24,319 ข้อความ ทั้งบทสนทนา Yarn 127 ไฟล์ (24,087 ข้อความ รวมบทเสริม Longest Night และ Lost Constellation), เมนูและ UI 111 ข้อความ และเนื้อเพลงวงดนตรี Band Practice ครบ 6 เพลง (121 ข้อความ) พร้อมงานภาพภาษาไทยเต็มรูปแบบ 78 ภาพ ได้แก่ โลโก้เกม ค่ำคืนในป่าไม้, โปสเตอร์หน้าตัวเลือกของหมอแฮงก์, แท็บสมุดบันทึก วาดรูป / บันทึก และภาพวาดลายมือ Journal Doodles 74 ภาพ ใช้ฟอนต์หลัก iannnnn-OWL และฟอนต์ลายมือ FC Crayon ทำงานแบบ Non-Destructive ผ่าน Unity Doorstop + Harmony โดยไม่แก้ไขไฟล์ต้นฉบับของเกมแม้แต่ไฟล์เดียว รองรับ Steam, Epic Games Store และ GOG (ไม่รองรับ Xbox / Microsoft Store)",
    "features": [
      "แปลครบทั้งหมด 24,319 ข้อความ และงานภาพภาษาไทย 78 ภาพ (100%)",
      "บทสนทนา Yarn ทั้งเกม 127 ไฟล์ (24,087 ข้อความ) รวมบทเสริม Longest Night และ Lost Constellation",
      "เมนูและ UI 111 ข้อความ — เมนูหลัก, หน้าตัวเลือก, Demontower, ข้อความระบบ และ End Credits",
      "เนื้อเพลงวงดนตรี Band Practice ครบทั้ง 6 เพลง (121 ข้อความ)",
      "งานภาพภาษาไทย 78 ภาพ — โลโก้เกม ค่ำคืนในป่าไม้ (1 ภาพ), โปสเตอร์หน้าตัวเลือกหมอแฮงก์ (1 ภาพ), แท็บสมุดบันทึก วาดรูป / บันทึก (2 ภาพ) และภาพวาดลายมือ Journal Doodles (74 ภาพ — ฟอนต์ FC Crayon)",
      "ฟอนต์หลัก iannnnn-OWL พร้อมระบบจัดวางสระและวรรณยุกต์ไทย ทำงานแบบ Non-Destructive ไม่แก้ไขไฟล์ต้นฉบับของเกม รองรับ Steam, Epic Games Store และ GOG"
    ],
    "installSteps": [
      "เปิดโฟลเดอร์หลักของเกม (Steam: คลิกขวาที่เกม → จัดการ → เปิดหาไฟล์ภายในเครื่อง; Epic Games / GOG: เปิดโฟลเดอร์ที่มีไฟล์ Night in the Woods.exe)",
      "แตกไฟล์ ZIP แล้วนำไฟล์และโฟลเดอร์ทั้งหมดใน Night in the Woods (winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod) ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เปิดเกมเล่นภาษาไทยได้ทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Night in the Woods\\",
    "uninstallNote": "เข้าไปที่โฟลเดอร์หลักของตัวเกม แล้วลบเฉพาะ 3 รายการนี้ออกเท่านั้น: ไฟล์ winhttp.dll, ไฟล์ doorstop_config.ini และโฟลเดอร์ ThaiMod",
    "credits": [
      {
        "role": "Thai Localization, Custom Textures & Harmony Runtime Plugin",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Main Thai Font (UI & Dialogue)",
        "name": "iannnnn-OWL — Prachya Singhto (f0nt.com)"
      },
      {
        "role": "Journal Doodle Font (Artwork Only)",
        "name": "FC Crayon — FontCraft (fontcraftstudio.com)"
      },
      {
        "role": "Runtime Mod Loader",
        "name": "Unity Doorstop & Lib.Harmony 2.2.2 (MIT License)"
      }
    ],
    "genres": [
      "ผจญภัย",
      "อินดี้",
      "เน้นเนื้อเรื่อง"
    ],
    "releasedOrder": "2026-12-29",
    "nexusDownloads": 0,
    "nexusModUrl": "https://www.nexusmods.com/nightinthewoods/mods/6",
    "estimatedPriceThb": 400,
    "tags": [
      "Adventure",
      "Indie",
      "Story Rich",
      "Translation",
      "User Interface",
      "Quality of Life",
      "Unity",
      "Steam",
      "Epic Games",
      "GOG"
    ],
    "seoKeywords": [
      "Night in the Woods ม็อดภาษาไทย",
      "ค่ำคืนในป่าไม้ ม็อดไทย",
      "Night in the Woods Thai Mod",
      "Night in the Woods แปลไทย",
      "ม็อดแปลไทย Night in the Woods"
    ],
    "media": {
      "header": "/mods/night-in-the-woods/header.webp",
      "cover": "/mods/night-in-the-woods/cover.webp",
      "ogImage": "/mods/night-in-the-woods/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/night-in-the-woods/cover.webp",
          "alt": "Night in the Woods ม็อดภาษาไทย Cover",
          "caption": "Night in the Woods (ค่ำคืนในป่าไม้) — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/night-in-the-woods/screen_01_title.webp",
          "alt": "หน้าเมนูหลักและโลโก้เกมภาษาไทย ค่ำคืนในป่าไม้",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย ค่ำคืนในป่าไม้ และเมนูภาษาไทยครบชุด",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/night-in-the-woods/screen_02_doodles.webp",
          "alt": "ภาพวาดลายมือภาษาไทยในสมุดบันทึก Journal Doodles",
          "caption": "ภาพวาดลายมือภาษาไทยในสมุดบันทึก (ฟอนต์ FC Crayon)",
          "tag": "Journal Doodles"
        },
        {
          "src": "/mods/night-in-the-woods/screen_03_dialogue.webp",
          "alt": "บทสนทนาภาษาไทยกับป้ามอลลี่",
          "caption": "บทสนทนาภาษาไทยคมชัด สระวรรณยุกต์ไม่ทับซ้อน ไม่ตัดบรรทัดซ้อน",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/night-in-the-woods/screen_04_night_scene.webp",
          "alt": "ฉากกลางคืนใต้เสาไฟใน Night in the Woods",
          "caption": "บรรยากาศยามค่ำคืนกับกล่องบทพูดภาษาไทย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/night-in-the-woods/screen_05_options.webp",
          "alt": "หน้าตัวเลือกและโปสเตอร์ภาษาไทยของหมอแฮงก์",
          "caption": "หน้าตัวเลือกพร้อมโปสเตอร์ภาษาไทยของหมอแฮงก์",
          "tag": "Options"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "2 ตระกูล — iannnnn-OWL (UI/บทพูด) / FC Crayon (ภาพวาดสมุดบันทึก)",
      "translatedLines": "24,319 ข้อความ + 6 เพลง + 78 ภาพ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 5.6.2p4 (Mono x64)",
      "fileSize": "6.09 MB",
      "releasedAt": "29 ธ.ค. 2026",
      "updatedAt": "29 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / Epic / GOG"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/481510/",
        "steamAppId": 481510
      },
      {
        "platform": "epic",
        "label": "Epic Games Store",
        "url": "https://store.epicgames.com/en-US/p/night-in-the-woods"
      },
      {
        "platform": "gog",
        "label": "GOG.com",
        "url": "https://www.gog.com/en/game/night_in_the_woods"
      }
    ],
    "critics": {
      "metacriticScore": 88,
      "metacriticSlug": "night-in-the-woods",
      "openCriticScore": 86,
      "openCriticTier": "Mighty",
      "openCriticUrl": "https://opencritic.com/game/1685/night-in-the-woods"
    },
    "files": [
      {
        "id": "night-in-the-woods-v1-0",
        "fileName": "NITW_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทยฉบับสมบูรณ์ + 78 ภาพไทย (v1.0)",
        "version": "v1.0",
        "size": "6.09 MB",
        "uploadedAt": "29 ธ.ค. 2026",
        "sha256": "BB985B35536F6D2A9578896161FB63F01A635F98C8E6A565559E13B7A57761BC",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/night-in-the-woods-v1.0/NITW_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1D6oI2v5i1ncrFwMw5L8RclzE5eCI72jZ",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์ ZIP แล้วนำไฟล์ทั้งหมดในโฟลเดอร์ Night in the Woods (winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod) ไปวางในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ Night in the Woods.exe"
      }
    ],
    "fallbackSteam": {
      "name": "Night in the Woods",
      "releaseDate": "21 ก.พ. 2017",
      "developers": [
        "Infinite Fall"
      ],
      "publishers": [
        "Finji"
      ],
      "genres": [
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "เมย์ โบรอฟสกี สาวแมวที่ลาออกจากมหาวิทยาลัยกลับมาบ้านเกิดอย่างพอสซัมสปริงส์ พบว่าเพื่อนเก่าและเมืองเปลี่ยนไป และมีความลึกลับบางอย่างซ่อนอยู่ในป่า",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 7 ขึ้นไป"
        },
        {
          "label": "หน่วยประมวลผล",
          "value": "Intel i5 Quad-Core"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "Intel HD 4000"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "8 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        }
      ]
    }
  },
  {
    "slug": "simulacra",
    "modType": "thaimod",
    "gameTitle": "SIMULACRA",
    "thaiTitle": "SIMULACRA ม็อดภาษาไทย (ซิมูลาครา)",
    "shortDescription": "SIMULACRA (ซิมูลาครา) - ม็อดภาษาไทย 100% แปลครบ 7,080 บรรทัด + UI + 72 ภาพ | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกมสยองขวัญแนวสืบสวนจากมือถือปริศนา SIMULACRA (ซิมูลาครา) โดย MaTaReaL แปลครบทั้งบทแชททุกตัวละคร อีเมล ซับไตเติลวิดีโอ/คลิปเสียง/สายโทร แอปหาคู่ Spark แอปโซเชียล Jabbr หน้าเว็บจำลอง ปริศนาเรียงคำ RestorePhrase ครบ 25 ข้อ และ UI ระบบมือถือ Iris OS อีก 638 รายการ พร้อมโลโก้เกมภาษาไทย ซิมูลาครา และแปลภาพในเกมจัดเต็มรวม 72 ภาพ (ปุ่มเมนูหลัก สไลด์ Spark การ์ดกลิตช์เจมส์ มีมและภาพแคปเมลใน Jabbr พรีวิวเว็บทั้ง 8 เว็บ การ์ดเปิดเครื่อง Iris OS และท้ายอีเมล) ใช้ฟอนต์ไทยปรับแต่งพิเศษแบบ Composite PUA 2,208 กลิฟ ผสม 3 ตระกูล (Noto Sans Thai Looped + IBM Plex Sans Thai + Sarabun) แก้สระลอย วรรณยุกต์ทับ และสระโดนตัดหัวในเอนจิน libGDX อย่างสมบูรณ์",
    "features": [
      "แปลเนื้อหาหลักครบ 100% (7,080 บรรทัด) — บทแชททุกตัวละคร อีเมล ซับไตเติลวิดีโอ/คลิปเสียง/สายโทร แอป Spark, Jabbr, หน้าเว็บจำลอง และปริศนา RestorePhrase ครบ 25 ข้อ",
      "แปล UI ระบบมือถือ Iris OS ครบ 638 รายการ — เมนูตัวเลือก ล็อกสกรีน บันทึกช่วยจำ Iris หน้ากู้คืนระบบ ล็อกอีเมล/Jabbr แป้นโทรศัพท์ แท็กความสนใจ Spark และ End Credits",
      "โลโก้เกมภาษาไทย ซิมูลาครา + แปลภาพในเกมจัดเต็มครบ 72 ภาพ (ปุ่มเมนู 9 ปุ่ม, สไลด์ Spark, การ์ดกลิตช์เจมส์, มีมและภาพแคปเมล Jabbr, พรีวิวเว็บ 8 เว็บ, การ์ดเปิดเครื่อง และท้ายอีเมล)",
      "ฟอนต์ไทย Composite PUA 2,208 กลิฟ ผสม 3 ตระกูล (Noto Sans Thai Looped + IBM Plex Sans Thai + Sarabun) แก้สระลอยและสระโดนตัดหัวใน libGDX 100%",
      "คงรหัสลับ เบอร์โทร URL และคำตอบปริศนาต้นฉบับไว้ครบถ้วน พร้อมคงช่องภาษาจีน (简体中文) เดิมให้ใช้งานได้ปกติ"
    ],
    "installSteps": [
      "เปิดโฟลเดอร์หลักของเกม (Steam: คลิกขวาที่เกม → จัดการ → เปิดหาไฟล์ภายในเครื่อง)",
      "แตกไฟล์ ZIP แล้วนำไฟล์ทั้ง 4 ไฟล์ในโฟลเดอร์ SIMULACRA (core.assets, support.assets, support.binary, thai_ui.tsv) ไปวางทับในโฟลเดอร์หลักของตัวเกมที่มี simulacra.exe",
      "เข้าเกม → เปิดหน้าตัวเลือก (Options) → ตรวจสอบว่าเลือกภาษาเป็น ภาษาไทย และเปิดคำบรรยายไว้เรียบร้อย"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\SIMULACRA\\",
    "uninstallNote": "ลบไฟล์ thai_ui.tsv ออกจากโฟลเดอร์หลักของเกม แล้วคลิกขวาที่เกมใน Steam → Properties → Installed Files → กด Verify integrity of game files เพื่อคืนไฟล์ต้นฉบับทั้ง 3 ไฟล์",
    "credits": [
      {
        "role": "Thai Localization, Fonts, Textures & Runtime Hook",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Thai Fonts (SIL OFL 1.1)",
        "name": "Noto Sans Thai Looped (Google LLC) · IBM Plex Sans Thai (IBM Corp.) · Sarabun (Cadson Demak)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "สืบสวน",
      "ผจญภัย",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-29",
    "nexusDownloads": 1,
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11856",
    "estimatedPriceThb": 115,
    "tags": [
      "Horror",
      "Found Phone",
      "Investigation",
      "Mystery",
      "FMV",
      "Translation",
      "UI Graphics",
      "libGDX",
      "Steam"
    ],
    "seoKeywords": [
      "SIMULACRA ม็อดภาษาไทย",
      "ซิมูลาครา ม็อดไทย",
      "SIMULACRA Thai Mod",
      "SIMULACRA แปลไทย",
      "ม็อดแปลไทย SIMULACRA"
    ],
    "media": {
      "header": "/mods/simulacra/header.webp",
      "cover": "/mods/simulacra/cover.webp",
      "ogImage": "/mods/simulacra/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/simulacra/cover.webp",
          "alt": "SIMULACRA ม็อดภาษาไทย Cover",
          "caption": "SIMULACRA (ซิมูลาครา) — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/simulacra/screen_01_menu.webp",
          "alt": "หน้าเมนูหลักและโลโก้ภาษาไทย ซิมูลาครา 21:9",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย ซิมูลาครา และปุ่มเมนูไทย (ภาพ 21:9 เต็มจอ)",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/simulacra/screen_02_options.webp",
          "alt": "หน้าตั้งค่าและเลือกภาษาไทย SIMULACRA 21:9",
          "caption": "หน้าตัวเลือกและเลือกภาษาไทย คงภาษาจีนเดิมไม่ขึ้น #### (ภาพ 21:9 เต็มจอ)",
          "tag": "Options"
        },
        {
          "src": "/mods/simulacra/screen_03_lockscreen.webp",
          "alt": "หน้าจอล็อกมือถือภาษาไทย SIMULACRA 21:9",
          "caption": "หน้าจอล็อกสกรีนและการแจ้งเตือนสาย/ข้อความภาษาไทย (ภาพ 21:9 เต็มจอ)",
          "tag": "Lockscreen"
        },
        {
          "src": "/mods/simulacra/screen_04_subtitle.webp",
          "alt": "ซับไตเติลวิดีโอภาษาไทย SIMULACRA 21:9",
          "caption": "ซับไตเติลวิดีโอภาษาไทย ขอบดำคมชัด สระวรรณยุกต์ไม่ลอย (ภาพ 21:9 เต็มจอ)",
          "tag": "Subtitles"
        },
        {
          "src": "/mods/simulacra/screen_05_chat.webp",
          "alt": "บทแชทเกร็กภาษาไทย SIMULACRA 21:9",
          "caption": "บทแชทภาษาไทยสำนวนธรรมชาติในแอปแชท (ภาพ 21:9 เต็มจอ)",
          "tag": "Chats"
        },
        {
          "src": "/mods/simulacra/screen_06_memos.webp",
          "alt": "บันทึกช่วยจำ Iris ภาษาไทย SIMULACRA 21:9",
          "caption": "หน้าบันทึกช่วยจำ Iris ภาษาไทย สระบน 2 ชั้นไม่โดนตัดหัว (ภาพ 21:9 เต็มจอ)",
          "tag": "Iris Memos"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "3 ตระกูล — Noto Sans Thai Looped / IBM Plex Sans Thai / Sarabun (Composite PUA)",
      "translatedLines": "7,080 บรรทัด + 638 UI + 72 ภาพ (100%)",
      "coveragePercent": 100,
      "engine": "Java / libGDX 1.9.10 (SEngine Mass)",
      "fileSize": "448.49 MB",
      "releasedAt": "29 ธ.ค. 2026",
      "updatedAt": "29 ธ.ค. 2026",
      "supportedGamePlatform": "Steam"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/712730/",
        "steamAppId": 712730
      }
    ],
    "critics": {
      "metacriticScore": 70,
      "metacriticSlug": "simulacra",
      "openCriticScore": 67,
      "openCriticTier": "Fair",
      "openCriticUrl": "https://opencritic.com/game/5122/simulacra"
    },
    "files": [
      {
        "id": "simulacra-v1-0",
        "fileName": "SIMULACRA_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทยฉบับสมบูรณ์ + 72 ภาพไทย (v1.0)",
        "version": "v1.0",
        "size": "448.49 MB",
        "uploadedAt": "29 ธ.ค. 2026",
        "sha256": "ABD69015DA92CBCE626AF18252BF9B4B209C27AF5EC74B9DBD93F930AEFADAF8",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/simulacra-v1.0/SIMULACRA_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1XsJA8o75G0nMRNfocG_8NOBRcgkbgKVb",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์แล้วนำไฟล์ทั้ง 4 ไฟล์ในโฟลเดอร์ SIMULACRA ไปวางทับในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ simulacra.exe"
      }
    ],
    "fallbackSteam": {
      "name": "SIMULACRA",
      "releaseDate": "26 ต.ค. 2017",
      "developers": [
        "Kaigan Games OÜ"
      ],
      "publishers": [
        "Kaigan Games OÜ",
        "Soft Source"
      ],
      "genres": [
        "ผจญภัย",
        "อินดี้",
        "จำลองสถานการณ์"
      ],
      "shortDescription": "คุณเก็บมือถือของแอนนาที่หายตัวไปได้ ปลดล็อกและสำรวจแชท อีเมล วิดีโอ และแอปต่างๆ เพื่อตามหาความจริงก่อนจะสายเกินไป",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 7 64-bit ขึ้นไป"
        },
        {
          "label": "หน่วยประมวลผล",
          "value": "Dual Core ขึ้นไป"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 2 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "NVIDIA GeForce 8800 GT / AMD Radeon HD 2400 / Intel HD"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        }
      ]
    }
  },
  {
    "slug": "lilys-world-xd",
    "modType": "thaimod",
    "gameTitle": "lily's world XD",
    "thaiTitle": "lily's world XD ม็อดภาษาไทย (โลกของลิลลี่ XD)",
    "shortDescription": "lily's world XD (โลกของลิลลี่ XD) - ม็อดภาษาไทย 100% แปลครบ 2,322 รายการ + ฟอนต์ 9 ตระกูล (10 ไฟล์) + E-book | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม lily's world XD (โลกของลิลลี่ XD) แนวสืบสวนสยองขวัญเชิงจิตวิทยายุค 2004 โดย MaTaReaL แปลครบทั้งแชต (Seclink / Phone / AIM), เว็บบล็อก, ไดอารี่, อีเมล, ข่าว, ซับวิดีโอ 13 คลิป และหน้า OS / UI พร้อมโลโก้ภาษาไทยและไฟล์ E-book RadiantPathEbook.pdf ฉบับภาษาไทยครบทั้ง 5 หน้า ใช้ระบบจับคู่ฟอนต์ไทยหลากหลาย 9 ตระกูล (10 ไฟล์) ตามบริบทเนื้อเรื่อง (IBM Plex Sans Thai Looped, Sarabun, Maitree, Mali, Sriracha, KC-Nightmare, Chonburi, Chakra Petch, RD CHULAJARUEK) แก้สระลอยและวรรณยุกต์ซ้อนระดับ PUA พร้อมคงรหัสผ่าน, URL, ชื่อไฟล์ และคีย์เวิร์ดปริศนา ARG ต้นฉบับไว้ครบถ้วน ติดตั้งแบบไม่แก้ไฟล์เกมหลักผ่าน Unity Doorstop + Harmony",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งแชต (Seclink / Phone / AIM), เว็บบล็อก, ไดอารี่, อีเมล, ข่าว, ซับวิดีโอ 13 คลิป และหน้า OS / UI (รวม 2,322 รายการไม่ซ้ำ / 42,653 คำ)",
      "สำนวนภาษาพูดวัยรุ่นยุค 2004 ที่เป็นธรรมชาติ คู่กับบทความและข้อความลึกลับตามอารมณ์ของแต่ละเว็บไซต์ในเกม",
      "แปลไฟล์ E-book เสริม RadiantPathEbook.pdf ครบทั้ง 5 หน้า พร้อมโลโก้เกมภาษาไทย โลกของลิลลี่ XD",
      "ระบบจับคู่ฟอนต์ไทยหลากหลาย 9 ตระกูล (10 ไฟล์) ตามบริบทเนื้อเรื่อง (IBM Plex Sans Thai Looped, Sarabun, Maitree, Mali, Sriracha, KC-Nightmare, Chonburi, Chakra Petch, RD CHULAJARUEK) พร้อมแก้สระลอยและวรรณยุกต์ซ้อนระดับ PUA",
      "คงรหัสผ่าน, URL, ชื่อไฟล์, คีย์เวิร์ด และโค้ดปริศนา ARG ต้นฉบับไว้ครบ เล่นจบได้ไม่ติดปริศนา",
      "ไม่แก้ไขไฟล์ต้นฉบับของเกม ใช้ Unity Doorstop + Harmony ปลอดภัยและถอนการติดตั้งได้ทันที"
    ],
    "installSteps": [
      "เปิดโฟลเดอร์หลักของเกม (Steam: คลิกขวาที่เกม → จัดการ → เปิดหาไฟล์ภายในเครื่อง)",
      "แตกไฟล์ ZIP แล้วนำ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของเกม (ที่มีไฟล์ lily's world XD.exe)",
      "(ทางเลือก — แนะนำ) สำรองไฟล์เดิม แล้วนำ RadiantPathEbook.pdf ฉบับภาษาไทยไปวางทับใน lily's world XD_Data\\StreamingAssets\\",
      "เปิดเข้าเล่นเกมตามปกติได้เลย"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\lily's world XD\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของเกม (หากลง E-book ฉบับไทย ให้นำไฟล์เดิมกลับมาวางทับหรือกด Verify files บน Steam)",
    "credits": [
      {
        "role": "Thai Localization, Logo, E-book & Plugin",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Runtime Mod Loader",
        "name": "Unity Doorstop (CC0-1.0) & Harmony (MIT License)"
      },
      {
        "role": "Thai Fonts (9 Families / 10 Files)",
        "name": "IBM Plex Sans Thai Looped / Sarabun / Maitree / Mali / Sriracha / Chonburi / Chakra Petch (OFL-1.1) · RD CHULAJARUEK (CC BY-SA 3.0) · KC Nightmare (Free Font)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "สืบสวน",
      "ปริศนา",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-29",
    "nexusDownloads": 1,
    "nexusModUrl": "https://www.nexusmods.com/lilysworldxd/mods/2",
    "estimatedPriceThb": 239,
    "tags": [
      "Psychological Horror",
      "Investigation",
      "ARG",
      "Retro",
      "Y2K",
      "Translation",
      "UI Graphics",
      "Unity",
      "Steam"
    ],
    "seoKeywords": [
      "lily's world XD ม็อดภาษาไทย",
      "โลกของลิลลี่ XD ม็อดไทย",
      "lily's world XD Thai Mod",
      "lilys world XD แปลไทย",
      "ม็อดแปลไทย lily's world XD"
    ],
    "media": {
      "header": "/mods/lilys-world-xd/header.webp",
      "cover": "/mods/lilys-world-xd/cover.webp",
      "ogImage": "/mods/lilys-world-xd/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/lilys-world-xd/cover.webp",
          "alt": "lily's world XD ม็อดภาษาไทย Cover",
          "caption": "lily's world XD (โลกของลิลลี่ XD) — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/lilys-world-xd/01_login_screen_21x9.webp",
          "alt": "หน้าล็อกอินภาษาไทย lily's world XD 21:9",
          "caption": "หน้าล็อกอินและคำใบ้รหัสผ่านภาษาไทย (ภาพ 21:9 เต็มจอ)",
          "tag": "Login"
        },
        {
          "src": "/mods/lilys-world-xd/02_settings_desktop_21x9.webp",
          "alt": "หน้าเดสก์ท็อปและตั้งค่าภาษาไทย lily's world XD 21:9",
          "caption": "หน้าเดสก์ท็อป OS ยุค 2004 และเมนูตั้งค่าภาษาไทย (ภาพ 21:9 เต็มจอ)",
          "tag": "Settings"
        },
        {
          "src": "/mods/lilys-world-xd/03_chat_seclink_21x9.webp",
          "alt": "แชตภาษาไทย lily's world XD 21:9",
          "caption": "บทแชตภาษาไทยสำนวนวัยรุ่นยุค 2004 (ภาพ 21:9 เต็มจอ)",
          "tag": "Chat"
        },
        {
          "src": "/mods/lilys-world-xd/04_radiant_retreat_web_21x9.webp",
          "alt": "เว็บไซต์วิถีแห่งแสงเจิดจรัสภาษาไทย lily's world XD 21:9",
          "caption": "หน้าเว็บไซต์ค่ายวิถีแสงเจิดจรัส ฟอนต์ Maitree ตามบริบท (ภาพ 21:9 เต็มจอ)",
          "tag": "Website"
        },
        {
          "src": "/mods/lilys-world-xd/05_girlsonly_browser_21x9.webp",
          "alt": "เบราว์เซอร์ GirlsOnly และแอปโน้ตภาษาไทย 21:9",
          "caption": "เบราว์เซอร์ GirlsOnly.Com และแอปจดโน้ตภาษาไทย (ภาพ 21:9 เต็มจอ)",
          "tag": "Browser"
        },
        {
          "src": "/mods/lilys-world-xd/06_video_subtitles_21x9.webp",
          "alt": "ซับไตเติลวิดีโอภาษาไทย lily's world XD 21:9",
          "caption": "เครื่องเล่นวิดีโอพร้อมซับไตเติลภาษาไทย (ภาพ 21:9 เต็มจอ)",
          "tag": "Subtitles"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "9 ตระกูล 10 ไฟล์ — IBM Plex Sans Thai Looped / Sarabun / Maitree / Mali ฯลฯ",
      "translatedLines": "2,322 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity Mono (Doorstop + Harmony)",
      "fileSize": "3.46 MB",
      "releasedAt": "29 ธ.ค. 2026",
      "updatedAt": "29 ธ.ค. 2026",
      "supportedGamePlatform": "Steam"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3195580/",
        "steamAppId": 3195580
      }
    ],
    "files": [
      {
        "id": "lilys-world-xd-v1-0",
        "fileName": "LilysWorldXD_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทยฉบับสมบูรณ์ + E-book ไทย (v1.0)",
        "version": "v1.0",
        "size": "3.46 MB",
        "uploadedAt": "29 ธ.ค. 2026",
        "sha256": "1685CAEEAA2F954EF0B304F1EDD4FB88A56ED0ECD1409FE712ACA935D2D55317",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/lilys-world-xd-v1.0/LilysWorldXD_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1SvoKKw6xJV5kDjb7wc_QOJ0O9h3jXr7G",
        "backupHost": "Google Drive",
        "installNote": "นำไฟล์ใน LilysWorldXD_ThaiMod (winhttp.dll, doorstop_config.ini โฟลเดอร์ lily's world XD_Data, ThaiMod) ไปวางในโฟลเดอร์หลักของเกม (ที่มี lily's world XD.exe)"
      }
    ],
    "fallbackSteam": {
      "name": "lily's world XD",
      "releaseDate": "17 ก.ย. 2026",
      "developers": [
        "SonderingEmily"
      ],
      "publishers": [
        "Kwalee"
      ],
      "genres": [
        "แคชชวล",
        "อินดี้"
      ],
      "shortDescription": "ลิลลี่เป็นวัยรุ่นธรรมดาในปี 2004 และคุณเพิ่งพบแล็ปท็อปของเธอ อ่านไดอารี่ แชตกับเพื่อนๆ และปะติดปะต่อเรื่องราวว่าเกิดอะไรขึ้นกับเธอก่อนจะสายเกินไป",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "1.8 GHz ขึ้นไป"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "รองรับ DirectX 9.0c"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "4 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10/11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "1.8 GHz ขึ้นไป"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "รองรับ DirectX 9.0c"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "4 GB"
        }
      ]
    }
  },
  {
    "slug": "dragon-quest-monsters-the-withered-world",
    "modType": "thaimod",
    "gameTitle": "DRAGON QUEST MONSTERS: The Withered World",
    "thaiTitle": "DRAGON QUEST MONSTERS: The Withered World ม็อดภาษาไทย (ดรากอนเควสต์ มอนสเตอร์ส : เดอะ วิเทิร์ด เวิลด์)",
    "shortDescription": "DRAGON QUEST MONSTERS: The Withered World - ม็อดภาษาไทย 100% แปลครบเนื้อเรื่อง UI ชื่อมอนสเตอร์/ไอเทม/สกิล (รองรับตัวเต็ม + Demo) | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม DRAGON QUEST MONSTERS: The Withered World (ดรากอนเควสต์ มอนสเตอร์ส : เดอะ วิเทิร์ด เวิลด์) โดย MaTaReaL แปลครบทั้งเนื้อเรื่องหลัก บทสนทนา คัตซีน เมนู UI คำอธิบายไอเทม/สกิล/Trait และสารานุกรมมอนสเตอร์ (ตัวเต็ม 7,049 บรรทัด + 3,218 ชื่อ | ตัว Demo 6,007 บรรทัด + 2,545 ชื่อ) อ้างอิงสำนวนและเสียงพากย์ภาษาญี่ปุ่นเป็นหลัก คงชื่อคลาสสิกของซีรีส์ Dragon Quest (เบียงก้า / ฟลอร่า / เดโบร่า / เมรา / ฮอยมิ / รูรา ฯลฯ) และคำเรียก ซัง/จัง/คุง/ท่าน พร้อมเปลี่ยนโลโก้หน้าไตเติลเป็นภาษาไทย (รวมป้าย ❖ เดโม ❖ ในเวอร์ชัน Demo) ใช้ฟอนต์ Prompt ปรับระยะบรรทัดกึ่งกลางปุ่มและขยายขนาดป้ายชื่อสถานที่ให้อ่านง่ายเต็มกรอบ โครงสร้างแยกแพ็ก Update-Proof ผ่าน Game.locres รองรับทั้งตัวเกมเต็มและ Steam Demo ใน 2 รูปแบบคือตัวหลัก (แปลสมบูรณ์ 100%) และ NoNames (คงชื่อภาษาอังกฤษตรงกันทั้งเกม กันอัปเดตพังถาวร)",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งเนื้อเรื่องหลัก บทสนทนา คัตซีน เมนู UI คำอธิบายไอเทม/สกิล/Trait และสารานุกรมมอนสเตอร์ (ตัวเต็ม 7,049 บรรทัด + 3,218 ชื่อ | ตัว Demo 6,007 บรรทัด + 2,545 ชื่อ)",
      "อ้างอิงสำนวนและเสียงพากย์ภาษาญี่ปุ่นเป็นหลัก คงเอกลักษณ์ชื่อและเวทมนตร์คลาสสิกของซีรีส์ Dragon Quest (เบียงก้า / ฟลอร่า / เดโบร่า / เมรา / ฮอยมิ / รูรา ฯลฯ) และคำเรียก ซัง / จัง / คุง / ท่าน",
      "เปลี่ยนโลโก้หน้าไตเติลเป็นภาษาไทย พร้อมป้าย ❖ เดโม ❖ ภาษาไทยในเวอร์ชัน Steam Demo",
      "ฟอนต์ Prompt (Regular / Medium / Bold) ปรับระยะบรรทัดกึ่งกลางปุ่ม สระและวรรณยุกต์ไม่ลอยไม่ทับ พร้อมขยายขนาดตัวอักษรป้ายชื่อสถานที่ให้อ่านง่ายเต็มกรอบ",
      "โครงสร้างแยกแพ็ก Update-Proof ผ่าน Game.locres — ตัวเนื้อเรื่อง/UI/คำอธิบายไม่ทับไฟล์ตาราง .uasset ของเกม แม้เกมอัปเดตใหม่ ข้อความใหม่จะกลับเป็นอังกฤษเองโดยไม่พัง",
      "มีให้เลือกครบทั้งตัวเต็ม (Full) และ Steam Demo ใน 2 รูปแบบ: แปลสมบูรณ์ 100% (Main) และไม่แปลชื่อ 100% (NoNames — คงชื่ออังกฤษตรงกันทุกจุด)"
    ],
    "installSteps": [
      "ดาวน์โหลดไฟล์ให้ตรงกับตัวเกมของคุณ (เลือก Full สำหรับตัวเต็ม หรือ Demo สำหรับ Demo)",
      "เปิดโฟลเดอร์หลักของเกม (Steam: คลิกขวาที่เกม → จัดการ → เปิดหาไฟล์ภายในเครื่อง)",
      "แตกไฟล์โฟลเดอร์ DragonQuestMonsters4 (หรือ DragonQuestMonsters4Demo สำหรับ Demo) ไปวางทับในโฟลเดอร์หลักของเกม (ข้างในรวม dsound.dll และโฟลเดอร์ ~mods ไว้ให้ครบแล้ว)",
      "เปิดเกมแล้วเลือกภาษาข้อความในหน้าตั้งค่าเป็น \"ภาษาไทย\" (อยู่แทนตำแหน่ง English เดิม)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\DRAGON QUEST MONSTERS - The Withered World\\",
    "uninstallNote": "ลบไฟล์ DQM4Thai_Core_P.* และ DQM4Thai_Names_P.* (หรือ DQM4ThaiDemo_* สำหรับ Demo) ในโฟลเดอร์ Content/Paks/~mods/ และลบ dsound.dll ใน Binaries/Win64/",
    "credits": [
      {
        "role": "Thai Localization, Logo, Loader & Packaging",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "UE5.6 Mod Loader (dsound.dll proxy)",
        "name": "MaTaReaL (Clean-room C / Zig)"
      },
      {
        "role": "Primary Thai Font",
        "name": "Prompt — Cadson Demak (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "แอ็กชัน",
      "ผจญภัย",
      "สวมบทบาท",
      "RPG"
    ],
    "releasedOrder": "2026-12-28",
    "nexusDownloads": 0,
    "estimatedPriceThb": 1990,
    "tags": [
      "JRPG",
      "RPG",
      "Adventure",
      "Dragon Quest",
      "Translation",
      "UI Graphics",
      "UE5",
      "Steam",
      "Demo"
    ],
    "seoKeywords": [
      "DRAGON QUEST MONSTERS The Withered World ม็อดภาษาไทย",
      "DQM4 ม็อดภาษาไทย",
      "ดรากอนเควสต์ มอนสเตอร์ส เดอะ วิเทิร์ด เวิลด์ แปลไทย",
      "DRAGON QUEST MONSTERS The Withered World Thai Mod",
      "ม็อดไทย DQM4 Demo"
    ],
    "critics": {
      "metacriticSlug": "dragon-quest-monsters-the-withered-world",
      "metacriticScore": 75,
      "metacriticUrl": "https://www.metacritic.com/game/dragon-quest-monsters-the-withered-world/",
      "openCriticScore": 74,
      "openCriticTier": "Fair",
      "openCriticUrl": "https://opencritic.com/game/20825/dragon-quest-monsters-the-withered-world"
    },
    "media": {
      "header": "/mods/dragon-quest-monsters-the-withered-world/header.webp",
      "cover": "/mods/dragon-quest-monsters-the-withered-world/cover.webp",
      "ogImage": "/mods/dragon-quest-monsters-the-withered-world/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/cover.webp",
          "alt": "DRAGON QUEST MONSTERS: The Withered World ม็อดภาษาไทย Cover",
          "caption": "DRAGON QUEST MONSTERS: The Withered World — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/01_title_screen_th.webp",
          "alt": "หน้าไตเติลภาษาไทย DRAGON QUEST MONSTERS: The Withered World",
          "caption": "โลโก้ไตเติลภาษาไทย v15 และเมนูหลัก พร้อมเครดิตแปลไทยโดย MaTaReaL",
          "tag": "Title Screen"
        },
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/02_dialogue_bianca_flora.webp",
          "alt": "บทสนทนาภาษาไทย เบียงก้าและฟลอร่า",
          "caption": "บทสนทนาภาษาไทยอ้างอิงชื่อเสียงพากย์ญี่ปุ่น (เบียงก้า / ฟลอร่า)",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/03_opening_story_th.webp",
          "alt": "ฉากเปิดเรื่องภาษาไทย เบียงก้าและฟลอร่า",
          "caption": "ฉากเปิดเรื่องภาษาไทย ฟอนต์ Prompt คมชัด สระวรรณยุกต์ไม่ลอย",
          "tag": "Opening"
        },
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/04_opening_story_stars.webp",
          "alt": "ฉากเปิดเรื่องภาษาไทย เด็กสาวทั้งสอง",
          "caption": "ฉากเปิดเรื่องภาษาไทยก่อนออกเดินทางสู่โลกใหม่",
          "tag": "Story"
        },
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/05_language_select_th.webp",
          "alt": "หน้าเลือกภาษา ภาษาไทย DRAGON QUEST MONSTERS: The Withered World",
          "caption": "ตัวเลือกภาษาไทยแทนช่อง English เดิม จัดตำแหน่งกึ่งกลางปุ่มพอดี",
          "tag": "Language"
        },
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/06_monster_join_th.webp",
          "alt": "ข้อความมอนสเตอร์เข้าร่วมทีมภาษาไทย",
          "caption": "หน้าต่างแจ้งเตือนมอนสเตอร์เข้าร่วมทีมภาษาไทย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/07_battle_cutscene_th.webp",
          "alt": "คัตซีนก่อนต่อสู้ภาษาไทย โคการัสซา",
          "caption": "คัตซีนต่อสู้ภาษาไทยพร้อมชื่อมอนสเตอร์แปลไทยเต็มรูปแบบ",
          "tag": "Cutscene"
        },
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/08_system_menu_21x9.webp",
          "alt": "เมนูระบบและบันทึกเกมภาษาไทย 21:9",
          "caption": "หน้าบันทึกผจญภัยและชื่อสถานที่ภาษาไทย (ภาพ 21:9 เต็มจอ)",
          "tag": "UI Menu"
        },
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/09_party_menu_21x9.webp",
          "alt": "เมนูเพื่อนร่วมทางและภารกิจภาษาไทย 21:9",
          "caption": "เมนูเพื่อนร่วมทาง จัดสกิล เครื่องประดับ และภารกิจ (ภาพ 21:9 เต็มจอ)",
          "tag": "Party UI"
        },
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/10_monsterpedia_stats_21x9.webp",
          "alt": "หน้าความคืบหน้าและสารานุกรมภาษาไทย 21:9",
          "caption": "หน้าสถิติการผจญภัย สารานุกรมมอนสเตอร์ และสกิล (ภาพ 21:9 เต็มจอ)",
          "tag": "Stats UI"
        },
        {
          "src": "/mods/dragon-quest-monsters-the-withered-world/11_battle_results_21x9.webp",
          "alt": "หน้าสรุปผลการต่อสู้ภาษาไทย 21:9",
          "caption": "หน้าสรุปผล EXP และไอเทมหลังจบการต่อสู้ (ภาพ 21:9 เต็มจอ)",
          "tag": "Results"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "Prompt (Regular / Medium / Bold)",
      "translatedLines": "7,049 บรรทัด + 3,218 ชื่อ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.6 (IoStore .pak/.utoc/.ucas)",
      "fileSize": "5.94 MB / 5.03 MB (Demo)",
      "releasedAt": "28 ธ.ค. 2026",
      "updatedAt": "28 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (Full v1.0.1.0 All DLC + Demo)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3681610/",
        "steamAppId": 3681610
      }
    ],
    "files": [
      {
        "id": "dqm4-withered-world-full-v1-0",
        "fileName": "DQM4Thai_v1.0_Full.zip",
        "label": "ตัวเต็ม — แปลสมบูรณ์ 100% (v1.0)",
        "group": "ตัวเกมเต็ม (Full Game)",
        "version": "v1.0",
        "size": "5.94 MB",
        "uploadedAt": "28 ธ.ค. 2026",
        "sha256": "91DF73A4775EDBDD186123E16C1ABC0271627C1840FC7D45392F40BB370CA0B6",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/dqm4-withered-world-v1.0/DQM4Thai_v1.0_Full.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1f2Hpo8DO3USITKnhXnFUoentqVeFPWb8",
        "backupHost": "Google Drive",
        "installNote": "เอาไฟล์ DragonQuestMonsters4 ไปวางทับในโฟลเดอร์หลักของเกม แล้วเข้าเกมเลือกภาษาเป็น ภาษาไทย"
      },
      {
        "id": "dqm4-withered-world-full-nonames-v1-0",
        "fileName": "DQM4Thai_v1.0_Full_NoNames.zip",
        "label": "ตัวเต็ม — ไม่แปลชื่อเฉพาะ (v1.0)",
        "group": "ตัวเกมเต็ม (Full Game)",
        "version": "v1.0",
        "size": "5.48 MB",
        "uploadedAt": "28 ธ.ค. 2026",
        "sha256": "61F7C57E378505F89B5FCDD3FA609BEBEF4DEEEC4CABBDE04E5A9AD31A5600A6",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/dqm4-withered-world-v1.0/DQM4Thai_v1.0_Full_NoNames.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1FDZRKx-P0lJ4Si4o_uzqB48cdqbxObz-",
        "backupHost": "Google Drive",
        "installNote": "สำหรับตัวเต็มแบบไม่แปลชื่อเฉพาะ (ทนทานต่อการอัพแพทมากกว่า) เอาไฟล์ DragonQuestMonsters4 ไปวางทับในโฟลเดอร์หลักของเกม เหมือนกันแต่ ถ้าเคยลง ตัวหลัก มาก่อน ต้องวางตัวนี้ทับและลบไฟล์ DQM4Thai_Names_P.pak/ucas/utoc ให้หมดด้วย"
      },
      {
        "id": "dqm4-withered-world-demo-v1-0",
        "fileName": "DQM4Thai_v1.0_Demo.zip",
        "label": "Demo — แปลสมบูรณ์ 100% (v1.0)",
        "group": "ตัวทดลองเล่น (Steam Demo)",
        "version": "v1.0",
        "size": "5.03 MB",
        "uploadedAt": "28 ธ.ค. 2026",
        "sha256": "9D39CF3CE4C87D6AFBE5FB96EFDD57F324EA0F0C609E72F15A6B5ADFF179B7BB",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/dqm4-withered-world-v1.0/DQM4Thai_v1.0_Demo.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1Q1iwR16W_dahefGhQtJbH4Ec_WimP3Ar",
        "backupHost": "Google Drive",
        "installNote": "เอาไฟล์ DragonQuestMonsters4Demo ไปวางทับในโฟลเดอร์หลักของเกม Demo แล้วเข้าเกมเลือกภาษาเป็น ภาษาไทย"
      },
      {
        "id": "dqm4-withered-world-demo-nonames-v1-0",
        "fileName": "DQM4Thai_v1.0_Demo_NoNames.zip",
        "label": "Demo — ไม่แปลชื่อเฉพาะ (v1.0)",
        "group": "ตัวทดลองเล่น (Steam Demo)",
        "version": "v1.0",
        "size": "4.82 MB",
        "uploadedAt": "28 ธ.ค. 2026",
        "sha256": "4072AB29BE65FC249569B834E64951998F9502954A5CE156EC7E59F27C041331",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/dqm4-withered-world-v1.0/DQM4Thai_v1.0_Demo_NoNames.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=174kWjgDnwC2OtLFZylxQNHo0_Zx8lXwB",
        "backupHost": "Google Drive",
        "installNote": "สำหรับ Demo แบบไม่แปลชื่อเฉพาะ (ทนทานต่อการอัพแพทมากกว่า) เอาไฟล์ DragonQuestMonsters4Demo ไปวางทับในโฟลเดอร์หลักของเกม เหมือนกันแต่ ถ้าเคยลง ตัวหลัก มาก่อน ต้องวางตัวนี้ทับและลบไฟล์ DQM4ThaiDemo_Names_P.pak/ucas/utoc ให้หมดด้วย"
      }
    ],
    "fallbackSteam": {
      "name": "DRAGON QUEST MONSTERS: The Withered World",
      "releaseDate": "3 ธ.ค. 2026",
      "developers": [
        "Square Enix",
        "TOSE CO., LTD."
      ],
      "publishers": [
        "Square Enix"
      ],
      "genres": [
        "แอ็กชัน",
        "ผจญภัย",
        "สวมบทบาท"
      ],
      "shortDescription": "ผจญภัยในพิภพแห่งความเหี่ยวเฉา รวบรวมและผสมพันธุ์มอนสเตอร์กว่าหลายร้อยสายพันธุ์ในภาคใหม่ของซีรีส์ Dragon Quest Monsters",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Ryzen 3 2300X / Intel Core i3-8100"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "Radeon RX 470 / Intel Arc A380 / GeForce GTX 1660 (VRAM 6 GB+)"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "40 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Ryzen 5 3500 / Intel Core i5-8400"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "Radeon RX 5500 XT / Intel Arc A580 / GeForce RTX 2060 Super (VRAM 8 GB+)"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "40 GB"
        }
      ]
    },
    "nexusModUrl": "https://www.nexusmods.com/dragonquestmonstersthewitheredworld/mods/45",
    "featured": true,
    "trending": true
  },
  {
    "slug": "slotbound",
    "modType": "thaimod",
    "gameTitle": "Slotbound",
    "thaiTitle": "Slotbound (สล็อตบาวด์) ม็อดภาษาไทย",
    "shortDescription": "Slotbound (สล็อตบาวด์) - ม็อดภาษาไทย 100% แปลครบ 8,752 แถว + ภาพ UI พิกเซล 36 ภาพ | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Slotbound (สล็อตบาวด์) เกมแนววางแผนสล็อตป้องกันฐานภาพพิกเซลจาก Optima Arch เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลครบทั้งหมด 8,752 แถว ครอบคลุมเมนู ตั้งค่า ยูนิต ศัตรู สกิล ไอเท็ม คอร์ ศิลาชะตา ตราประทับ ระบบปลุกพลัง ภารกิจ และความสำเร็จ พร้อมแปลภาพ UI พิกเซลอาร์ตครบทั้งเกม 36 ภาพ รวมถึงโลโก้สล็อตบาวด์ ปุ่มหน้าหลัก หัวข้อหน้าเมนูย่อย การ์ดความยาก และป้ายหน้าอัปเกรด ใช้ฟอนต์พิกเซลไทย RD CHULAJARUEK แบบ 1-bit BMFont (Native 16px grid) เส้นคมชัดกลมกลืนกับงานภาพต้นฉบับ ผ่านระบบตัดคำไทยตามความกว้างจริงของกรอบการ์ดและตรวจ QA อักขรวิธีไทยครบ 7 เสาหลัก (0 Error) รองรับตัวเกม v1.0.5 (Steam) โดยไม่แก้ไขไฟล์ .exe หรือ DLL ใดๆ",
    "features": [
      "แปลข้อความครบ 100% ทั้งหมด 8,752 แถว ครอบคลุมเมนู, ตั้งค่า, ยูนิต, ศัตรู, สกิล, ไอเท็ม, คอร์, ศิลาชะตา, ตราประทับ, ปลุกพลัง, ภารกิจ และความสำเร็จ",
      "แปลภาพ UI พิกเซลอาร์ตครบทั้งเกม 36 ภาพ รวมถึงโลโก้ \"สล็อตบาวด์\", ปุ่มหน้าหลัก (เล่น / ตั้งค่า / ออก / หยุด), หัวข้อหน้าเมนูย่อย, การ์ดความยาก และป้ายหน้าอัปเกรด",
      "ฟอนต์พิกเซลไทย RD CHULAJARUEK แบบ 1-bit BMFont (Native 16px grid) พร้อม PUA ครบ 27 ตัว ฐานตรงเสมอกัน เส้นคมเข้ากับสไตล์เกม",
      "คงคำย่อค่าสถานะสากล (ATK / HP / ASPD / DPS / LV) เพื่อให้อ่านไวขณะเล่น พร้อมจัดตัดบรรทัดไทยให้พอดีกรอบการ์ดทุกใบ",
      "รองรับเวอร์ชันเกม v1.0.5 (Steam) โดยไม่แก้ไขไฟล์ Slotbound.exe หรือ DLL ใดๆ"
    ],
    "installSteps": [
      "แนะนำให้สำรองไฟล์ Slotbound.dat ต้นฉบับในโฟลเดอร์เกมไว้ก่อน",
      "ดาวน์โหลดและแตกไฟล์ Slotbound_ThaiMod_v1.0.zip จะได้โฟลเดอร์ Slotbound",
      "นำไฟล์ Slotbound.dat จากโฟลเดอร์ Slotbound ไปวางทับในโฟลเดอร์หลักของตัวเกม (ที่เดียวกับ Slotbound.exe)",
      "เปิดเกมตามปกติ ตัวเกมจะแสดงภาษาไทยแทนช่องภาษา English ทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Slotbound\\Slotbound.dat",
    "uninstallNote": "นำไฟล์ Slotbound.dat ต้นฉบับที่สำรองไว้กลับมาวางทับ หรือกด Verify integrity of game files บน Steam",
    "credits": [
      {
        "role": "Thai Localization & Pixel UI",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Pixel Font",
        "name": "RD CHULAJARUEK — reroyd (f0nt.com)"
      },
      {
        "role": "Original Game",
        "name": "Optima Arch"
      }
    ],
    "genres": [
      "กลยุทธ์",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-28",
    "nexusDownloads": 0,
    "estimatedPriceThb": 219,
    "tags": [
      "Strategy",
      "Indie",
      "Pixel Art",
      "Translation",
      "UI Graphics",
      "LOVE2D",
      "Steam"
    ],
    "seoKeywords": [
      "Slotbound ม็อดภาษาไทย",
      "สล็อตบาวด์ แปลไทย",
      "Slotbound Thai Mod",
      "ม็อดไทย Slotbound",
      "ม็อดภาษาไทย สล็อตบาวด์"
    ],
    "media": {
      "header": "/mods/slotbound/header.webp",
      "cover": "/mods/slotbound/cover.webp",
      "ogImage": "/mods/slotbound/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/slotbound/cover.webp",
          "alt": "Slotbound (สล็อตบาวด์) ม็อดภาษาไทย Cover",
          "caption": "Slotbound (สล็อตบาวด์) — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/slotbound/01_main_menu.webp",
          "alt": "หน้าเมนูหลัก Slotbound ภาษาไทย",
          "caption": "โลโก้พิกเซลสล็อตบาวด์ พร้อมปุ่มเมนูหลักภาษาไทยครบชุด",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/slotbound/02_settings.webp",
          "alt": "หน้าตั้งค่า Slotbound ภาษาไทย",
          "caption": "หน้าตั้งค่าฟอนต์พิกเซล RD CHULAJARUEK เส้นคมอ่านง่าย",
          "tag": "Settings"
        },
        {
          "src": "/mods/slotbound/03_stage_select.webp",
          "alt": "หน้าเลือกด่านและระดับความยาก Slotbound ภาษาไทย",
          "caption": "หน้าเลือกด่าน ระดับความยาก (ง่าย / ปกติ / ยาก) และข้อมูลเซฟภาษาไทย",
          "tag": "Stage Select"
        },
        {
          "src": "/mods/slotbound/04_tutorial_welcome.webp",
          "alt": "บทฝึกสอน Slotbound ภาษาไทย",
          "caption": "หน้าต่างต้อนรับและบทฝึกสอนเริ่มต้นภาษาไทย",
          "tag": "Tutorial"
        },
        {
          "src": "/mods/slotbound/05_summon_archer.webp",
          "alt": "การอัญเชิญยูนิต Slotbound ภาษาไทย",
          "caption": "หน้าต่างแจ้งเตือนอัญเชิญยูนิตและข้อมูลโอกาสออกภาษาไทย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/slotbound/06_unit_stats.webp",
          "alt": "หน้าต่างสถานะและตำแหน่งยูนิต Slotbound ภาษาไทย",
          "caption": "หน้าต่างแนะนำการจัดตำแหน่งยูนิตและคำอธิบายค่าสถานะ",
          "tag": "Units"
        },
        {
          "src": "/mods/slotbound/07_victory.webp",
          "alt": "หน้าจอชัยชนะ Slotbound ภาษาไทย",
          "caption": "ป้ายชัยชนะพิกเซลภาษาไทยและสรุปรางวัลหลังจบเวฟ",
          "tag": "Victory"
        },
        {
          "src": "/mods/slotbound/08_defeat_summary.webp",
          "alt": "หน้าสรุปผลรอบเล่น Slotbound ภาษาไทย",
          "caption": "หน้าสรุปผลพ่ายแพ้ กราฟความเสียหายรอบล่าสุด และรายละเอียดสกิลยูนิต",
          "tag": "Summary"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "RD CHULAJARUEK (1-bit BMFont 16px grid)",
      "translatedLines": "8,752 แถว + ภาพ UI 36 ภาพ (100%)",
      "coveragePercent": 100,
      "engine": "LÖVE 11.5 (LuaJIT 2.1, SBDAT008)",
      "fileSize": "129.03 MB",
      "releasedAt": "28 ธ.ค. 2026",
      "updatedAt": "28 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (v1.0.5)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/4459590/",
        "steamAppId": 4459590
      }
    ],
    "files": [
      {
        "id": "slotbound-v1-0",
        "fileName": "Slotbound_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Slotbound (v1.0)",
        "version": "v1.0",
        "size": "129.03 MB",
        "uploadedAt": "28 ธ.ค. 2026",
        "sha256": "D5EBBD9A7C3C66508A7D0EFF25B4034C380BD54E7D45498D7FF48E67DDE94448",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/slotbound-v1.0/Slotbound_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1cT1s8w4zCHIKUQifLaldUFumW07IQWv3",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์แล้วนำไฟล์ Slotbound.dat ในโฟลเดอร์ Slotbound ไปวางทับในโฟลเดอร์หลักของตัวเกม (ที่เดียวกับ Slotbound.exe)"
      }
    ],
    "fallbackSteam": {
      "name": "Slotbound",
      "releaseDate": "12 พ.ย. 2026",
      "developers": [
        "Optima Arch"
      ],
      "publishers": [
        "Optima Arch"
      ],
      "genres": [
        "กลยุทธ์",
        "อินดี้"
      ],
      "shortDescription": "เกมวางแผนป้องกันฐานผสมผสานสล็อตแมชชีน หมุนสล็อตเพื่ออัญเชิญกองทัพยูนิต ผสมคอร์และศิลาชะตาเพื่อต้านทานเวฟศัตรูไม่รู้จบ",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i3-6100 / AMD Ryzen 3 1200"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "NVIDIA GTX 750 Ti / AMD Radeon HD 7850"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "2 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-8400 / AMD Ryzen 5 2600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "NVIDIA GTX 1060 / AMD RX 580"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "2 GB"
        }
      ]
    },
    "nexusModUrl": "https://www.nexusmods.com/mods/2?game_id=11338",
    "featured": true,
    "trending": true
  },
  {
    "slug": "peeping-office-worker",
    "modType": "thaimod",
    "gameTitle": "Peeping Office Worker",
    "thaiTitle": "Peeping Office Worker (แอบส่องสาวออฟฟิศ) ม็อดภาษาไทย",
    "shortDescription": "Peeping Office Worker (แอบส่องสาวออฟฟิศ) - ม็อดภาษาไทย 100% แปลครบ 7,197 ข้อความ | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Peeping Office Worker (แอบส่องสาวออฟฟิศ) เกมแนวจำลองสถานการณ์และสืบสวนสำหรับผู้ใหญ่จาก HornyDoge และ Mango Party เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลครบทั้งหมด 7,197 ข้อความจากทุกตารางข้อความ (เนื้อเรื่องหลัก อิจิกะ ริน ฮิมาริ บทจบ แชท Messenger เว็บไซต์ ฟีด X ไอเทม ภารกิจ คีย์เวิร์ด คำแนะนำ และ UI ทั้งเกม) สำนวนธรรมชาติอ้างอิงอังกฤษควบคู่ญี่ปุ่นและจีนตัวเต็ม คงคำเรียก ซัง/จัง/คุง/รุ่นพี่ ตรงต้นฉบับ มาพร้อมโลโก้เกมภาษาไทย \"แอบส่องสาวออฟฟิศ\" และฟอนต์พิกเซลไทย RD CHULAJARUEK ปรับระยะช่องไฟสม่ำเสมอ พร้อมระบบตัดคำอัตโนมัติ (ZWSP) ทำงานแบบ Runtime Hook ด้วย Doorstop + Harmony ไม่แก้ไขไฟล์ต้นฉบับของตัวเกม",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งหมด 7,197 ข้อความจากทุกตารางข้อความ (เนื้อเรื่องหลัก, อิจิกะ, ริน, ฮิมาริ, บทจบ, แชท Messenger, เว็บไซต์, ฟีด X, ไอเทม, ภารกิจ, คีย์เวิร์ด และ UI ทั้งเกม)",
      "สำนวนธรรมชาติระดับมังงะลิขสิทธิ์ อ้างอิงอังกฤษควบคู่ญี่ปุ่นและจีนตัวเต็ม คงคำเรียก ซัง/จัง/คุง/รุ่นพี่ ตรงตามต้นฉบับ",
      "มาพร้อมโลโก้เกมภาษาไทย \"แอบส่องสาวออฟฟิศ\" และป้ายปาร์ตี้เลื่อนตำแหน่ง",
      "ฟอนต์พิกเซลไทย RD CHULAJARUEK ปรับระยะช่องไฟสม่ำเสมอ พร้อมระบบตัดคำอัตโนมัติ (ZWSP) ลดคำฉีกและแก้สระลอย/วรรณยุกต์ซ้อน",
      "เปลี่ยนชื่อตัวเลือก English ในหน้าตั้งค่าเป็น \"ภาษาไทย\" โดยคงภาษาอื่นๆ ให้แสดงผลได้ครบทุกภาษา และไม่แก้ไขไฟล์ต้นฉบับของตัวเกม"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ PeepingOfficeWorker_ThaiMod_v1.0.zip จะได้โฟลเดอร์ Peeping Office Worker",
      "เปิดโฟลเดอร์หลักของตัวเกม (Steam: คลิกขวาเกม → จัดการ → เปิดดูไฟล์ภายในเครื่อง ที่มีไฟล์ PeepingHG2.exe)",
      "คัดลอก winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ทั้งหมดไปวางในโฟลเดอร์หลักของตัวเกม",
      "เปิดเกมตามปกติ หากยังเป็นภาษาอื่นให้เข้าไปที่ Settings → Language แล้วเลือก \"ภาษาไทย\""
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Peeping Office Worker\\",
    "uninstallNote": "ลบเฉพาะไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของตัวเกม ตัวเกมจะกลับเป็นต้นฉบับ 100% ทันที",
    "credits": [
      {
        "role": "Thai Localization & Plugin",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Mod Loader Framework",
        "name": "Unity Doorstop 4 (NeighTools) & Harmony (MIT)"
      },
      {
        "role": "Primary Thai Pixel Font",
        "name": "RD CHULAJARUEK — reroyd (f0nt.com)"
      },
      {
        "role": "Original Game",
        "name": "HornyDoge / Mango Party"
      }
    ],
    "genres": [
      "NSFW",
      "จำลองสถานการณ์",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-28",
    "nexusDownloads": 0,
    "estimatedPriceThb": 319,
    "tags": [
      "NSFW",
      "Simulation",
      "Indie",
      "Translation",
      "UI Graphics",
      "Unity",
      "Steam"
    ],
    "seoKeywords": [
      "Peeping Office Worker ม็อดภาษาไทย",
      "แอบส่องสาวออฟฟิศ แปลไทย",
      "Peeping Office Worker Thai Mod",
      "ม็อดไทย Peeping Office Worker",
      "ม็อดภาษาไทย แอบส่องสาวออฟฟิศ"
    ],
    "media": {
      "header": "/mods/peeping-office-worker/header.webp",
      "cover": "/mods/peeping-office-worker/cover.webp",
      "ogImage": "/mods/peeping-office-worker/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/peeping-office-worker/cover.webp",
          "alt": "Peeping Office Worker (แอบส่องสาวออฟฟิศ) ม็อดภาษาไทย Cover",
          "caption": "Peeping Office Worker (แอบส่องสาวออฟฟิศ) — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/peeping-office-worker/01_main_menu.webp",
          "alt": "หน้าเมนูหลัก Peeping Office Worker ภาษาไทย",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย \"แอบส่องสาวออฟฟิศ\" และปุ่มเมนูภาษาไทย",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/peeping-office-worker/02_settings.webp",
          "alt": "หน้าตั้งค่าภาษา Peeping Office Worker",
          "caption": "หน้าตั้งค่าเลือก \"ภาษาไทย\" ได้ทันที โดยคงเสียงพากย์ญี่ปุ่นและภาษาอื่นครบ",
          "tag": "Settings"
        },
        {
          "src": "/mods/peeping-office-worker/03_intro_dialogue.webp",
          "alt": "บทสนทนาเปิดเรื่อง Peeping Office Worker ภาษาไทย",
          "caption": "บทสนทนาเปิดเรื่องที่ตึกบริษัทโยโรซุมิ ฟอนต์พิกเซลไทยคมชัด",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/peeping-office-worker/04_ichika_scene.webp",
          "alt": "บทสนทนากับอิจิกะ ทากาฮาชิ ภาษาไทย",
          "caption": "บทสนทนากับอิจิกะ ทากาฮาชิ สำนวนธรรมชาติอ่านลื่น",
          "tag": "Story"
        },
        {
          "src": "/mods/peeping-office-worker/05_investigation.webp",
          "alt": "หน้าบันทึกการสืบสวน Peeping Office Worker ภาษาไทย",
          "caption": "หน้าบันทึกการสืบสวน ข้อมูลตัวละคร และเบาะแสภาษาไทยครบชุด",
          "tag": "Investigation"
        },
        {
          "src": "/mods/peeping-office-worker/06_elevator.webp",
          "alt": "หน้าลิฟต์บริษัท Peeping Office Worker ภาษาไทย",
          "caption": "เมนูเลือกชั้นลิฟต์บริษัทแปลภาษาไทยครบทุกชั้น",
          "tag": "UI"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "RD CHULAJARUEK (TMP ModReady)",
      "translatedLines": "7,197 ข้อความ + โลโก้ภาษาไทย (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 Mono (Doorstop + Harmony)",
      "fileSize": "1.43 MB",
      "releasedAt": "28 ธ.ค. 2026",
      "updatedAt": "28 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (v1.4.0+)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3651540/",
        "steamAppId": 3651540
      }
    ],
    "files": [
      {
        "id": "peeping-office-worker-v1-0",
        "fileName": "PeepingOfficeWorker_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Peeping Office Worker (v1.0)",
        "version": "v1.0",
        "size": "1.43 MB",
        "uploadedAt": "28 ธ.ค. 2026",
        "sha256": "39DE759198956365952F5536857517D3EF6BEEE3E67963262F14C1E21724BC1B",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/peeping-office-worker-v1.0/PeepingOfficeWorker_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1OSXRu9I08ntVjzLlHnGkF2Fb1TFlXoEc",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์แล้วนำ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของตัวเกม (ที่เดียวกับ PeepingHG2.exe)"
      }
    ],
    "fallbackSteam": {
      "name": "Peeping Office Worker",
      "releaseDate": "17 ธ.ค. 2026",
      "developers": [
        "HornyDoge"
      ],
      "publishers": [
        "Mango Party"
      ],
      "genres": [
        "NSFW",
        "จำลองสถานการณ์",
        "อินดี้"
      ],
      "shortDescription": "แอบสังเกตและสืบค้นความลับของเหล่าสาวออฟฟิศภายในบริษัทโยโรซุมิ ผ่านกล้องวงจรปิด บันทึกการสืบสวน และแชทลับที่เชื่อมโยงทุกเส้นเรื่อง",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-4460 / Ryzen 3 1300X"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "GeForce GTX 1050 Ti (4GB) / Radeon RX 570 (4GB)"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "10 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-12400 / Ryzen 5 5600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "GeForce RTX 3050 / Radeon RX 6600"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "10 GB"
        }
      ]
    },
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11820",
    "featured": true,
    "trending": true
  },
  {
    "slug": "room-247-total-surveillance",
    "modType": "thaimod",
    "gameTitle": "ROOM - 24/7 Total Surveillance",
    "thaiTitle": "ROOM - 24/7 Total Surveillance ม็อดภาษาไทย",
    "shortDescription": "ROOM - 24/7 Total Surveillance - ม็อดภาษาไทย 100% แปลครบ 7,359 บรรทัด + ภาพ UI 442 รูป | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม ROOM - 24/7 Total Surveillance เกม Visual Novel และจำลองสถานการณ์สำหรับผู้ใหญ่จาก Sorarevo และ Mango Party / Coconuts Entertainment เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลครบทั้งหมด 7,359 บรรทัด (90 ไฟล์เนื้อเรื่อง ครบทุกฉากจบและตัวเลือก) พร้อมแปลภาพ UI เกมเพลย์ครบ 442 รูป ทั้งปุ่มหน้า Title, เมนูตั้งค่า/เซฟ/โหลด/ประวัติบทสนทนา, คู่มือการเล่น, แถบเดือน/สัปดาห์, วงล้อลอบเข้าห้อง, ตารางเวลา, การ์ดภารกิจ 20 ภารกิจ, หน้าโปรไฟล์ยูเมะ 17 ช่อง, ร้านค้า, การ์ดยืนยันจุดติดกล้อง และปุ่มคำสั่งฉาก H สำนวนภาษาไทยธรรมชาติคงคำเรียก ซัง/จัง ผ่านการตรวจสอบอักขรวิธีไทยครบ 7 เสาหลัก (0 Error) ใช้ฟอนต์ IBM Plex Sans Thai (4 น้ำหนัก) เรนเดอร์ผ่าน HarfBuzz แท้ สระไม่ลอย ตัดคำอัตโนมัติ (พัฒนาและทดสอบบน Ver.2.0.4 Steam)",
    "features": [
      "แปลข้อความครบ 100% ทั้งหมด 7,359 บรรทัด (90 ไฟล์เนื้อเรื่อง) ครอบคลุมบทสนทนา ตัวเลือก เนื้อเรื่องทุกฉากจบ และข้อความระบบ",
      "แปลภาพ UI เกมเพลย์ครบ 442 รูป ด้วย HarfBuzz (หน้า Title, เมนูตั้งค่า/บันทึก/โหลด/ประวัติ, คู่มือการเล่น, แถบเดือน/สัปดาห์, วงล้อลอบเข้าห้อง, ตารางเวลา, ภารกิจ, โปรไฟล์ยูเมะ 17 ช่อง, ร้านค้า, การ์ดติดกล้อง และฉาก H)",
      "สำนวนภาษาไทยธรรมชาติ คงคำเรียกชื่อ ซัง/จัง และอารมณ์ตัวละครตรงต้นฉบับ ผ่านการตรวจ QA 7 เสาหลัก (0 Error)",
      "ฟอนต์ภาษาไทย IBM Plex Sans Thai (4 น้ำหนัก) เรนเดอร์ผ่าน HarfBuzz แท้ สระไม่ลอย วรรณยุกต์ไม่ซ้อน ตัดคำอัตโนมัติ พร้อมเครดิต MaTaReaL มุมล่างซ้ายหน้า Title และ End Credits",
      "พัฒนาและทดสอบบนตัวเกมเวอร์ชัน Ver.2.0.4 (Steam) — ติดตั้งง่ายแค่นำโฟลเดอร์ resources ไปวางทับ"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ ROOM247_ThaiMod_v1.0.zip จะได้โฟลเดอร์ resources",
      "เปิดโฟลเดอร์หลักของตัวเกม (Steam: คลิกขวาเกม → จัดการ → เปิดดูไฟล์ภายในเครื่อง ที่มีไฟล์ Room.exe)",
      "นำโฟลเดอร์ resources ไปวางทับในโฟลเดอร์หลักของตัวเกม แล้วกดแทนที่ไฟล์ทั้งหมด (Replace)",
      "เปิดเกม Room.exe และเล่นเป็นภาษาไทยได้ทันที (แนะนำสำรองโฟลเดอร์ resources/app ไว้ก่อนติดตั้ง)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\ROOM - 247 Total Surveillance\\",
    "uninstallNote": "บน Steam คลิกขวาที่เกม เลือก Properties > Installed Files > Verify integrity of game files และลบโฟลเดอร์เสริม resources/app/data/others/fonts กับไฟล์ resources/app/data/fgimage/matareal_title_credit.png",
    "credits": [
      {
        "role": "Thai Localization & UI Graphics",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Font",
        "name": "IBM Plex Sans Thai — IBM Corp. (SIL OFL 1.1)"
      },
      {
        "role": "Original Game",
        "name": "Sorarevo / Mango Party / Coconuts Entertainment"
      }
    ],
    "genres": [
      "NSFW",
      "นิยายภาพ",
      "จำลองสถานการณ์",
      "แคชชวล",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-27",
    "nexusDownloads": 0,
    "estimatedPriceThb": 295,
    "tags": [
      "NSFW",
      "Visual Novel",
      "Simulation",
      "Translation",
      "UI Graphics",
      "TyranoScript",
      "Steam"
    ],
    "seoKeywords": [
      "ROOM - 24/7 Total Surveillance ม็อดภาษาไทย",
      "ROOM 24/7 Total Surveillance แปลไทย",
      "ROOM 247 ม็อดไทย",
      "ROOM 24/7 Thai Mod",
      "ม็อดภาษาไทย ROOM 24/7"
    ],
    "media": {
      "header": "/mods/room-247-total-surveillance/header.webp",
      "cover": "/mods/room-247-total-surveillance/cover.webp",
      "ogImage": "/mods/room-247-total-surveillance/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/room-247-total-surveillance/cover.webp",
          "alt": "ROOM - 24/7 Total Surveillance ม็อดภาษาไทย Cover",
          "caption": "ROOM - 24/7 Total Surveillance — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/room-247-total-surveillance/01_dialogue_yume.webp",
          "alt": "บทสนทนาภาษาไทยกับยูเมะ ROOM - 24/7 Total Surveillance",
          "caption": "บทสนทนาภาษาไทยฟอนต์ IBM Plex Sans Thai คมชัดอ่านสบายตา",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/room-247-total-surveillance/02_backlog_thai.webp",
          "alt": "หน้าประวัติบทสนทนาภาษาไทย",
          "caption": "หน้าประวัติบทสนทนาภาษาไทยทั้งหมด พร้อมปุ่มกลับภาษาไทย",
          "tag": "Backlog"
        },
        {
          "src": "/mods/room-247-total-surveillance/03_event_cg_gallery.webp",
          "alt": "หน้าแกลเลอรี Event CG ภาษาไทย",
          "caption": "แกลเลอรีภาพ CG แปลป้ายยังไม่มีภาพและปุ่มควบคุมภาษาไทย",
          "tag": "Gallery"
        },
        {
          "src": "/mods/room-247-total-surveillance/04_profile_screen.webp",
          "alt": "หน้าโปรไฟล์ยูเมะภาษาไทย 17 ช่อง",
          "caption": "หน้าโปรไฟล์ยูเมะแปลครบทั้ง 17 ช่อง สถานะ และปุ่มชุดแต่งกาย",
          "tag": "Profile"
        },
        {
          "src": "/mods/room-247-total-surveillance/05_schedule_screen.webp",
          "alt": "หน้าตารางเวลาประจำสัปดาห์ภาษาไทย",
          "caption": "หน้าตารางเวลาประจำสัปดาห์และปุ่มคำสั่งภาษาไทยครบชุด",
          "tag": "Schedule"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "IBM Plex Sans Thai (SIL OFL 1.1)",
      "translatedLines": "7,359 บรรทัด + ภาพ UI 442 รูป (100%)",
      "coveragePercent": 100,
      "engine": "TyranoScript Ver5 (Electron)",
      "fileSize": "13.60 MB",
      "releasedAt": "27 ธ.ค. 2026",
      "updatedAt": "27 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (Ver.2.0.4)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3116460/",
        "steamAppId": 3116460
      }
    ],
    "files": [
      {
        "id": "room-247-total-surveillance-v1-0",
        "fileName": "ROOM247_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — ROOM - 24/7 Total Surveillance (v1.0)",
        "version": "v1.0",
        "size": "13.60 MB",
        "uploadedAt": "27 ธ.ค. 2026",
        "sha256": "260A463AABC9C9E774E851323EA75D15A9169F9D7DD6AB19E37AFDAF02713E00",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/room-247-total-surveillance-v1.0/ROOM247_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1XcXViCBnN5QCxR_ruiFB5_OHPUNlPq9v",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ resources ไปวางทับในโฟลเดอร์หลักของตัวเกม (ที่เดียวกับไฟล์ Room.exe)"
      }
    ],
    "fallbackSteam": {
      "name": "ROOM– 24/7 Total Surveillance",
      "releaseDate": "17 ก.ย. 2026",
      "developers": [
        "Sorarevo"
      ],
      "publishers": [
        "Mango Party",
        "Coconuts Entertainment"
      ],
      "genres": [
        "NSFW",
        "นิยายภาพ",
        "จำลองสถานการณ์",
        "แคชชวล",
        "อินดี้"
      ],
      "shortDescription": "รับบทเจ้าของคอนโดที่แอบติดตั้งกล้องวงจรปิดจับตาดูชีวิตส่วนตัวของฮิอิรางิ ยูเมะ ผู้ประกาศข่าวหน้าใหม่ที่เพิ่งย้ายเข้ามา พร้อมหลายเส้นทางและฉากจบตามการตัดสินใจของคุณ",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i3-3240 / AMD FX-4300"
        },
        {
          "label": "การ์ดจอ",
          "value": "รองรับ DirectX 10 / 11 / 12"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "3 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 (64-bit)"
        }
      ]
    },
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11811",
    "featured": true,
    "trending": true
  },
  {
    "slug": "inscryption",
    "modType": "thaimod",
    "gameTitle": "Inscryption",
    "thaiTitle": "Inscryption ม็อดภาษาไทย (อินสคริปชัน)",
    "shortDescription": "Inscryption (อินสคริปชัน) - ม็อดภาษาไทย 100% แปลครบ 5,377 บรรทัด + โลโก้ไทย | รองรับ : Steam, GOG",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Inscryption (อินสคริปชัน) เกมการ์ดโร้กไลค์ผสมผสานปริศนาหลบหนีและสยองขวัญเชิงจิตวิทยาจาก Daniel Mullins Games และ Devolver Digital เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลครบทั้งหมด 5,377 บรรทัด (100%) ครอบคลุม Act 1–3, Finale, คู่มือกฎ (Rulebook), ตราเวท, การ์ดพูดได้, บอสทุกตัว, ซับไตเติลวิดีโอ FMV ลุค คาร์เดอร์ และโหมด Kaycee's Mod สำนวนภาษาไทยธรรมชาติแยกบุคลิกและคู่สรรพนามตรงตามตัวละครทุกตัว ผ่าน QA 7 เสาหลัก (WTT 2.0 0 Error) มาพร้อมโลโก้เกมภาษาไทยทับศัพท์ อินสคริปชัน ทั้งหน้า Title Screen และ Act 2 ปุ่มเมนูพิกเซลภาษาไทยครบชุด และฟอนต์ IBM Plex Sans Thai (Looped สำหรับ 3D/การ์ด และ Medium 1-bit สำหรับหน้าจอพิกเซล) ฝัง PUA แก้สระลอยพร้อมตัดคำภาษาไทย (ZWSP) อัตโนมัติ",
    "features": [
      "แปลข้อความครบทั้งเกม 100% ทั้งหมด 5,377 บรรทัด ครอบคลุม Act 1–3, Finale, คู่มือกฎ (Rulebook), ตราเวท, การ์ดพูดได้, บอสทุกตัว, ซับไตเติล FMV และ Kaycee's Mod",
      "สำนวนแปลธรรมชาติสไตล์ HoYoverse แยกบุคลิกและสรรพนามตรงตามตัวละคร (เลชี, สโตต / P03, กริมอรา, แมกนิฟิคัส, กูเบิร์ต, ลุค คาร์เดอร์ ฯลฯ) ผ่านการตรวจ QA 7 เสาหลัก",
      "โลโก้เกมภาษาไทยทับศัพท์ อินสคริปชัน สไตล์ต้นฉบับทั้งหน้า Title Screen และ Act 2 พร้อมปุ่มเมนูพิกเซลภาษาไทยครบ 10 ปุ่ม",
      "ฟอนต์ไทย IBM Plex Sans Thai (Looped สำหรับ 3D/การ์ด/บทพูด และ Medium 1-bit สำหรับหน้าจอพิกเซล) ฝัง PUA แก้สระลอย-วรรณยุกต์ซ้อน และตัดคำภาษาไทย (ZWSP) อัตโนมัติ",
      "เปิดเกมเข้าเล่นเป็นภาษาไทยได้ทันที (รองรับ V1.10 / Build 8988081 บน Steam และ GOG)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Inscryption_ThaiMod_v1.0.zip จะได้โฟลเดอร์ Inscryption_Data",
      "เปิดโฟลเดอร์หลักของตัวเกม (Steam: คลิกขวาเกม → จัดการ → เปิดดูไฟล์ภายในเครื่อง ที่มีไฟล์ Inscryption.exe)",
      "นำโฟลเดอร์ Inscryption_Data ไปวางทับในโฟลเดอร์หลักของตัวเกม แล้วกดแทนที่ไฟล์ทั้งหมด (Replace)",
      "เปิดเกมเข้าเล่นได้ทันที ตัวเกมจะแสดงภาษาไทยอัตโนมัติ"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Inscryption\\",
    "uninstallNote": "ลบโฟลเดอร์ Inscryption_Data/ThaiMod และไฟล์ Inscryption_Data/Managed/InscryptionThai.dll จากนั้นใช้คำสั่ง Verify integrity of game files บน Steam (หรือ Repair บน GOG) เพื่อคืนไฟล์ต้นฉบับ",
    "credits": [
      {
        "role": "Thai Localization, Logo & Patch",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Fonts",
        "name": "IBM Plex Sans Thai & IBM Plex Sans Thai Looped — IBM Corp. (SIL OFL 1.1)"
      },
      {
        "role": "Thai Title Logo Font",
        "name": "Maitree — Cadson Demak (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "กลยุทธ์",
      "โร้กไลค์",
      "สยองขวัญ",
      "จิตวิทยา",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "inscryption",
      "metacriticScore": 85,
      "metacriticUrl": "https://www.metacritic.com/game/inscryption/",
      "openCriticScore": 86,
      "openCriticTier": "Mighty",
      "openCriticUrl": "https://opencritic.com/game/12163/inscryption"
    },
    "releasedOrder": "2026-12-27",
    "nexusDownloads": 0,
    "estimatedPriceThb": 389,
    "tags": [
      "Card Game",
      "Deckbuilder",
      "Roguelike",
      "Psychological Horror",
      "Thai Logo",
      "Unity Mono"
    ],
    "seoKeywords": [
      "Inscryption ม็อดภาษาไทย",
      "Inscryption แปลไทย",
      "อินสคริปชัน ม็อดไทย",
      "Inscryption Thai Mod",
      "ม็อดภาษาไทย Inscryption"
    ],
    "media": {
      "header": "/mods/inscryption/header.webp",
      "cover": "/mods/inscryption/cover.webp",
      "ogImage": "/mods/inscryption/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/inscryption/cover.webp",
          "alt": "Inscryption (อินสคริปชัน) ม็อดภาษาไทย Cover",
          "caption": "Inscryption (อินสคริปชัน) — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/inscryption/01_options_thai.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Inscryption",
          "caption": "หน้าตั้งค่าพิกเซลภาษาไทยคมชัด 1-bit พอดีกรอบทุกช่อง",
          "tag": "Settings"
        },
        {
          "src": "/mods/inscryption/02_leshy_intro.webp",
          "alt": "บทพูดเปิดฉากเลชีภาษาไทย",
          "caption": "บทพูดเปิดฉากในกระท่อมมืด สำนวนภาษาไทยเข้าถึงอารมณ์",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/inscryption/03_cards_stoat_squirrel.webp",
          "alt": "การ์ดสโตตและกระดานเล่นภาษาไทย",
          "caption": "ชื่อการ์ดและคำแนะนำบนกระดานภาษาไทยคมชัด สระไม่ลอย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/inscryption/04_wolf_card_closeup.webp",
          "alt": "รายละเอียดการ์ดหมาป่าภาษาไทย",
          "caption": "การ์ดหมาป่าบนมือ ฟอนต์ IBM Plex Sans Thai Looped อ่านง่ายชัดเจน",
          "tag": "Cards"
        },
        {
          "src": "/mods/inscryption/05_sacrifice_dialogue.webp",
          "alt": "คำอธิบายระบบสังเวยภาษาไทย",
          "caption": "การตัดคำภาษาไทยอัตโนมัติ (ZWSP) บนบทพูดยาว",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/inscryption/06_altar_sacrifice.webp",
          "alt": "แท่นบูชาสังเวยตราเวทภาษาไทย",
          "caption": "เหตุการณ์แท่นบูชาสังเวย ถ่ายทอดบรรยากาศลึกลับตรงต้นฉบับ",
          "tag": "Event"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "IBM Plex Sans Thai Looped + Medium (SIL OFL 1.1)",
      "translatedLines": "5,377 บรรทัด (100%)",
      "coveragePercent": 100,
      "engine": "Unity 2019.4 Mono",
      "fileSize": "125.62 MB",
      "releasedAt": "27 ธ.ค. 2026",
      "updatedAt": "27 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / GOG (V1.10 · Build 8988081)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1092790/",
        "steamAppId": 1092790
      },
      {
        "platform": "xbox",
        "label": "Xbox",
        "url": "https://www.xbox.com/en-US/games/store/inscryption/9nxbk9z4w18m"
      },
      {
        "platform": "playstation",
        "label": "PlayStation",
        "url": "https://store.playstation.com/en-us/concept/10004928"
      },
      {
        "platform": "epic",
        "label": "Epic Games (PC)",
        "url": "https://store.epicgames.com/p/inscryption"
      },
      {
        "platform": "gog",
        "label": "GOG (PC)",
        "url": "https://www.gog.com/en/game/inscryption"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch",
        "url": "https://www.nintendo.com/store/products/inscryption-switch/"
      }
    ],
    "files": [
      {
        "id": "inscryption-thaimod-v1-0",
        "fileName": "Inscryption_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Inscryption (v1.0)",
        "version": "v1.0",
        "size": "125.62 MB",
        "uploadedAt": "27 ธ.ค. 2026",
        "sha256": "16DCD724BC29BA1AAF41684F91522C50D8F0031C1215DE19372B21B17BAB3AF6",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/inscryption-v1.0/Inscryption_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1j4JLagtYfxpIl7A8FAoRqdoI5WXvNIrx",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ Inscryption_Data ไปวางทับในโฟลเดอร์หลักของตัวเกม (ที่เดียวกับ Inscryption.exe)"
      }
    ],
    "fallbackSteam": {
      "name": "Inscryption",
      "releaseDate": "19 ต.ค. 2021",
      "developers": [
        "Daniel Mullins Games"
      ],
      "publishers": [
        "Devolver Digital"
      ],
      "genres": [
        "กลยุทธ์",
        "โร้กไลค์",
        "สยองขวัญ",
        "อินดี้"
      ],
      "shortDescription": "Inscryption คือมหากาพย์เกมการ์ดสุดมืดหม่นที่หลอมรวมเกมการ์ดโร้กไลค์ ปริศนาห้องปิดตาย และสยองขวัญเชิงจิตวิทยาเข้าไว้ด้วยกัน พร้อมความลับอันดำมืดที่จารึกไว้บนการ์ดทุกใบ",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 7"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-760 / AMD Athlon II X4 645"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "GeForce GTX 550 Ti / Radeon HD 6850"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "3 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-3470 / AMD FX-4350"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "GeForce GTX 1050 / Radeon RX 460"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "3 GB"
        }
      ]
    },
    "nexusModUrl": "https://www.nexusmods.com/inscryption/mods/15",
    "featured": true,
    "trending": true
  },
  {
    "slug": "abiotic-factor",
    "modType": "thaimod",
    "gameTitle": "Abiotic Factor",
    "thaiTitle": "Abiotic Factor ม็อดภาษาไทย (อะไบโอติก แฟกเตอร์)",
    "shortDescription": "Abiotic Factor (อะไบโอติก แฟกเตอร์) - ม็อดภาษาไทย 100% แปลครบ 11,765 รายการ + โลโก้ไทย | รองรับ : Steam, Xbox Game Pass",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Abiotic Factor (อะไบโอติก แฟกเตอร์) เกมเอาชีวิตรอดคราฟต์ของสไตล์ Co-op 1–6 ผู้เล่นในศูนย์วิจัยใต้ดินลึกลับขององค์กร GATE เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลครบทั้งหมด 11,765 รายการ (67 หมวดหมู่) รองรับตัวเกมเวอร์ชัน v1.6.0 (Modding Update + Festive Feast) ครอบคลุมบทพูดตัวละครและบันทึกเสียง 1,900 บรรทัด, อีเมลลับศูนย์วิจัย GATE 858 ฉบับ, สารานุกรม GATE Compendium 668 รายการ, เควสต์, สมุดบันทึก, ไอเทม, อาวุธ, สูตรคราฟต์, บัฟ/ดีบัฟ, สกิล, ตั้งค่าแซนด์บ็อกซ์ และหน้าจอ Mod Browser (mod.io) พร้อมโลโก้เกมภาษาไทย อะไบโอติก แฟกเตอร์ และฟอนต์ Prompt ครบ 8 น้ำหนัก ทำงานเป็นแพ็ก IoStore (~mods) ไม่ทับไฟล์เกม เปิดใช้คู่กับม็อดอื่นและเล่น Co-op กับเพื่อนได้ตามปกติ",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งเกม (11,765 รายการ / 67 หมวดหมู่) รองรับตัวเกม v1.6.0 (Modding Update + Festive Feast)",
      "ครอบคลุมเนื้อเรื่องและระบบครบทุกส่วน: บทพูด/บันทึกเสียง 1,900 บรรทัด, อีเมลลับ GATE 858 ฉบับ, สารานุกรม GATE Compendium 668 รายการ, เควสต์, ไอเทม, สูตรคราฟต์, สกิล และ Mod Browser (mod.io)",
      "สำนวนบทสนทนาลื่นไหลเป็นธรรมชาติ คุมคลังศัพท์องค์กร GATE สม่ำเสมอทั้งเกม ผ่านด่านตรวจอักขรวิธีไทย WTT 2.0 และตัดคำอัตโนมัติ",
      "เปลี่ยนโลโก้เกมหน้าเมนูหลักเป็นภาษาไทย อะไบโอติก แฟกเตอร์ พร้อมฟอนต์ Prompt ครบ 8 น้ำหนัก อ่านง่ายคมชัดทุกหน้าจอ",
      "ทำงานแบบ UE5 IoStore แยกใน ~mods ไม่ทับ Blueprint/DataTable จึงใช้ร่วมกับม็อดจาก Mod Browser (mod.io) และเล่น Co-op ได้ตามปกติ"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ ABF_ThaiMod_v1.0.zip จะได้โฟลเดอร์ AbioticFactor",
      "เปิดโฟลเดอร์หลักของตัวเกม (Steam: คลิกขวาเกม → จัดการ → เปิดดูไฟล์ภายในเครื่อง)",
      "นำโฟลเดอร์ AbioticFactor ไปวางรวมกับโฟลเดอร์เดิมของเกม (Merge) เพื่อให้ครบ 3 ไฟล์ (AbioticFactor_TH_P.pak / .utoc / .ucas) ใน Content/Paks/~mods/",
      "เข้าเกมตามปกติ (ตั้งภาษาในเกมเป็น English) ภาษาไทยจะทำงานทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\AbioticFactor\\",
    "uninstallNote": "เข้าไปที่โฟลเดอร์ AbioticFactor/Content/Paks/~mods/ แล้วลบเฉพาะ 3 ไฟล์นี้: AbioticFactor_TH_P.pak, AbioticFactor_TH_P.utoc, AbioticFactor_TH_P.ucas (ไม่ต้องลบโฟลเดอร์ ~mods หากมีม็อดอื่นอยู่ด้วย)",
    "credits": [
      {
        "role": "Thai Localization, Logo & UE5 IoStore Pack",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Font",
        "name": "Prompt — Cadson Demak (SIL Open Font License 1.1)"
      }
    ],
    "genres": [
      "เอาชีวิตรอด",
      "Co-op",
      "ไซไฟ",
      "ผจญภัย",
      "RPG"
    ],
    "critics": {
      "metacriticSlug": "abiotic-factor",
      "metacriticScore": 88,
      "metacriticUrl": "https://www.metacritic.com/game/abiotic-factor/",
      "openCriticScore": 84,
      "openCriticTier": "Strong",
      "openCriticUrl": "https://opencritic.com/game/18961/abiotic-factor"
    },
    "releasedOrder": "2026-12-27",
    "nexusDownloads": 0,
    "estimatedPriceThb": 680,
    "tags": [
      "Survival",
      "Crafting",
      "Co-op",
      "Sci-Fi",
      "Thai Logo",
      "Unreal Engine 5"
    ],
    "seoKeywords": [
      "Abiotic Factor ม็อดภาษาไทย",
      "Abiotic Factor แปลไทย",
      "อะไบโอติก แฟกเตอร์ ม็อดไทย",
      "Abiotic Factor Thai Mod",
      "ม็อดภาษาไทย Abiotic Factor"
    ],
    "media": {
      "header": "/mods/abiotic-factor/header.webp",
      "cover": "/mods/abiotic-factor/cover.webp",
      "ogImage": "/mods/abiotic-factor/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/abiotic-factor/cover.webp",
          "alt": "Abiotic Factor (อะไบโอติก แฟกเตอร์) ม็อดภาษาไทย Cover",
          "caption": "Abiotic Factor (อะไบโอติก แฟกเตอร์) — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/abiotic-factor/01_settings.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Abiotic Factor",
          "caption": "เมนูตั้งค่าด่วนและระบบเสียง/คำบรรยายภาษาไทยครบถ้วน",
          "tag": "Settings"
        },
        {
          "src": "/mods/abiotic-factor/02_customization.webp",
          "alt": "หน้าสร้างตัวละครนักวิทยาศาสตร์ภาษาไทย",
          "caption": "หน้าสร้างตัวละคร อาชีพ และคุณสมบัติภาษาไทย",
          "tag": "Character"
        },
        {
          "src": "/mods/abiotic-factor/03_tutorial_movement.webp",
          "alt": "บทสอนเล่นและการเคลื่อนไหวภาษาไทย",
          "caption": "บทสอนเล่นและคำแนะนำภายในศูนย์วิจัย GATE",
          "tag": "Tutorial"
        },
        {
          "src": "/mods/abiotic-factor/04_dialogue_subtitles.webp",
          "alt": "บทสนทนาและซับไตเติลภาษาไทย",
          "caption": "บทสนทนาเจ้าหน้าที่รักษาความปลอดภัย สำนวนธรรมชาติลื่นไหล",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/abiotic-factor/05_inventory.webp",
          "alt": "หน้ากระเป๋าไอเทมและคราฟต์ของภาษาไทย",
          "caption": "หน้ากระเป๋าเก็บของ สถานะร่างกาย และไอเทมภาษาไทยชัดเจน",
          "tag": "UI"
        },
        {
          "src": "/mods/abiotic-factor/06_radiation_and_dialogue.webp",
          "alt": "คู่มือกัมมันตภาพรังสีและบทสนทนาภาษาไทย",
          "caption": "คำแนะนำระบบรังสีและบทสนทนา ฟอนต์ Prompt คมชัดสระไม่ลอย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "Prompt — 8 Weights (SIL OFL 1.1)",
      "translatedLines": "11,765 รายการ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5 (IoStore ~mods)",
      "fileSize": "3.21 MB",
      "releasedAt": "27 ธ.ค. 2026",
      "updatedAt": "27 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (v1.6.0)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/427410/",
        "steamAppId": 427410
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass",
        "url": "https://www.xbox.com/games/store/abiotic-factor/9nblggh4n0df"
      },
      {
        "platform": "playstation",
        "label": "PlayStation 5",
        "url": "https://store.playstation.com/concept/10012586"
      }
    ],
    "files": [
      {
        "id": "abiotic-factor-thaimod-v1-0",
        "fileName": "ABF_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Abiotic Factor (v1.0)",
        "version": "v1.0",
        "size": "3.21 MB",
        "uploadedAt": "27 ธ.ค. 2026",
        "sha256": "B9C123E7FE0898A600D8BF945DBD7282BD3750F3FBED4E60B4D4BFC2667B5A7F",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/abiotic-factor-v1.0/ABF_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=15ZkjIParQC3cqlaCZwFXhA3O1PVSL8qO",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ AbioticFactor ไปวางรวมในโฟลเดอร์หลักของตัวเกม (ที่เดียวกับ AbioticFactor.exe)"
      }
    ],
    "fallbackSteam": {
      "name": "Abiotic Factor",
      "releaseDate": "22 ก.ค. 2025",
      "developers": [
        "Deep Field Games"
      ],
      "publishers": [
        "Playstack"
      ],
      "genres": [
        "เอาชีวิตรอด",
        "Co-op",
        "ไซไฟ",
        "ผจญภัย",
        "RPG"
      ],
      "shortDescription": "Abiotic Factor คือเกมเอาชีวิตรอดคราฟต์ของสำหรับ 1–6 ผู้เล่นในศูนย์วิจัยใต้ดินที่เกิดเหตุวิกฤตการกักกันสิ่งลี้ลับและภัยคุกคามจากต่างมิติ รวมพลังนักวิทยาศาสตร์ระดับหัวกะทิเพื่อเอาชีวิตรอดให้ได้",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-9th Gen หรือเทียบเท่า"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "GeForce GTX 1660 / Radeon RX 5600 XT"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "10 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-11th Gen หรือเทียบเท่า"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "GeForce RTX 3070 / Radeon RX 6700 XT"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "10 GB"
        }
      ]
    },
    "nexusModUrl": "https://www.nexusmods.com/abioticfactor/mods/349",
    "featured": true,
    "trending": true
  },
  {
    "slug": "onirism",
    "modType": "thaimod",
    "gameTitle": "Onirism",
    "thaiTitle": "Onirism ม็อดภาษาไทย (โอนิริซึม)",
    "shortDescription": "Onirism (โอนิริซึม) - ม็อดภาษาไทย 100% แปลครบ 4,590 ข้อความ พร้อมโลโก้ไทย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Onirism (โอนิริซึม) เกมแอ็กชันผจญภัยยิงมุมมองบุคคลที่สามสไตล์คลาสสิกในโลกแห่งความฝันครีเอเรีย พาแครอลออกตามหาตุ๊กตาบันบันคู่ใจที่หายไปพร้อมอาวุธและอุปกรณ์สุดป่วนมากมาย เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลครบทั้งหมด 4,590 ข้อความ (100%) ครอบคลุมหน้าเมนู, ตั้งค่า, อาวุธ, อุปกรณ์, น้ำยาวิเศษ, ชุด, ทรงผม, สีย้อม, บทคุยชาวบ้าน, โทรศัพท์จูลี่ และคัตซีนทั้งเกม (69 ผู้พูด) ผ่านการตรวจ QA 7 เสาหลัก (0 Error / 0 Warning) มาพร้อมฟอนต์ไทย Itim (ไอติม) ปรับแก้สระลอย/วรรณยุกต์ซ้อน (PUA) และโลโก้เกมภาษาไทย โอนิริซึม สไตล์เดียวกับต้นฉบับ ทำงานแบบ Runtime Hook ผ่าน Unity Doorstop + Harmony โดยไม่แก้ไขไฟล์ต้นฉบับของเกม",
    "features": [
      "แปลครบทุกส่วน 100% ทั้งหมด 4,590 ข้อความ — หน้าเมนู, ตั้งค่า, อาวุธ, อุปกรณ์, น้ำยาวิเศษ, ชุด, ทรงผม, สีย้อม, บทคุยชาวบ้าน, โทรศัพท์จูลี่ และคัตซีนทั้งเกม (69 ผู้พูด)",
      "สำนวนแปลธรรมชาติสไตล์ HoYoverse / Petit Planet แยกบุคลิกและสรรพนามตรงกันทุกตัวละคร ผ่าน QA 7 เสาหลัก (0 Error / 0 Warning)",
      "ใช้ฟอนต์ไทย Itim (ไอติม) ปรับแต่ง PUA ทั้งบน TextMeshPro และ Legacy UI.Text สระและวรรณยุกต์ไม่ลอย ไม่ซ้อนทับ คมชัดทุกหน้าจอ",
      "เปลี่ยนโลโก้หน้า Title Screen และ Main Menu เป็นภาษาไทย โอนิริซึม สไตล์เดียวกับต้นฉบับเป๊ะ",
      "ทำงานแบบ Runtime Hook (Unity Doorstop + Harmony) ไม่ทับไฟล์ต้นฉบับของเกม ปลอดภัยและรองรับแพตช์อนาคต (คีย์ใหม่ fallback เป็นอังกฤษอัตโนมัติ)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Onirism_ThaiMod_v1.0.zip จะได้โฟลเดอร์ Onirism",
      "เปิดโฟลเดอร์หลักของตัวเกมบน Steam (คลิกขวาที่เกม → จัดการ → เปิดดูไฟล์ภายในเครื่อง ที่มีไฟล์ Onirism.exe)",
      "เข้าไปในโฟลเดอร์ Onirism แล้วคัดลอกไฟล์และโฟลเดอร์ทั้งหมดข้างใน (winhttp.dll, doorstop_config.ini, ThaiMod) ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เข้าเกมเล่นได้ทันที ตัวม็อดจะทำงานอัตโนมัติบนช่องภาษา English"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Onirism\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของตัวเกม",
    "credits": [
      {
        "role": "Thai Localization, Logo & Unity Plugin",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Font",
        "name": "Itim — Cadson Demak (SIL Open Font License 1.1)"
      },
      {
        "role": "Runtime Loader",
        "name": "Unity Doorstop (MIT) & Harmony (0Harmony.dll)"
      }
    ],
    "genres": [
      "แอ็กชัน",
      "ผจญภัย",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-27",
    "nexusDownloads": 0,
    "estimatedPriceThb": 269,
    "tags": [
      "Action",
      "Adventure",
      "Shooter",
      "3D Platformer",
      "Thai Logo",
      "Unity Mono"
    ],
    "seoKeywords": [
      "Onirism ม็อดภาษาไทย",
      "Onirism แปลไทย",
      "โอนิริซึม ม็อดไทย",
      "Onirism Thai Mod",
      "ม็อดภาษาไทย Onirism"
    ],
    "media": {
      "header": "/mods/onirism/header.webp",
      "cover": "/mods/onirism/cover.webp",
      "ogImage": "/mods/onirism/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/onirism/cover.webp",
          "alt": "Onirism (โอนิริซึม) ม็อดภาษาไทย Cover",
          "caption": "Onirism (โอนิริซึม) — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/onirism/01_title_screen.webp",
          "alt": "หน้า Title Screen โลโก้ภาษาไทย โอนิริซึม",
          "caption": "โลโก้เกมภาษาไทย โอนิริซึม หน้า Title Screen",
          "tag": "Title"
        },
        {
          "src": "/mods/onirism/02_main_menu.webp",
          "alt": "หน้าเมนูหลักภาษาไทย Onirism",
          "caption": "เมนูหลักภาษาไทยคมชัด พอดีปุ่มทุกช่อง",
          "tag": "Menu"
        },
        {
          "src": "/mods/onirism/03_settings.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Onirism",
          "caption": "หน้าตั้งค่ากราฟิกและระบบภาษาไทยครบถ้วน",
          "tag": "Settings"
        },
        {
          "src": "/mods/onirism/04_chapter_banner.webp",
          "alt": "แบนเนอร์บทที่ 1 ภาษาไทย",
          "caption": "บทที่ 1 — ยินดีต้อนรับสู่ครีเอเรีย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/onirism/05_cutscene_gatekeeper.webp",
          "alt": "คัตซีนผู้เฝ้าประตูภาษาไทย",
          "caption": "บทคัตซีนผู้เฝ้าประตู ฟอนต์ไอติมสระไม่ลอย",
          "tag": "Cutscene"
        },
        {
          "src": "/mods/onirism/06_cutscene_carol.webp",
          "alt": "คัตซีนแครอลภาษาไทย",
          "caption": "บทคัตซีนแครอล สำนวนธรรมชาติสไตล์การ์ตูนผจญภัย",
          "tag": "Cutscene"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "Itim (SIL OFL 1.1)",
      "translatedLines": "4,590 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 Mono (Doorstop + Harmony)",
      "fileSize": "3.93 MB",
      "releasedAt": "27 ธ.ค. 2026",
      "updatedAt": "27 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / PC (Build 27598743+)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1057640/",
        "steamAppId": 1057640
      }
    ],
    "files": [
      {
        "id": "onirism-thaimod-v1-0",
        "fileName": "Onirism_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Onirism (v1.0)",
        "version": "v1.0",
        "size": "3.93 MB",
        "uploadedAt": "27 ธ.ค. 2026",
        "sha256": "4F1A73FF210D3407DE6618C7460D213737035954AE3251D9DC1B39BAC8B257B9",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/onirism-v1.0/Onirism_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1_0trE0OM5NR5q5CCwkKh9vSzrbSxirE7",
        "backupHost": "Google Drive",
        "installNote": "นำไฟล์และโฟลเดอร์ข้างในโฟลเดอร์ Onirism (winhttp.dll, doorstop_config.ini, ThaiMod) ไปวางในโฟลเดอร์หลักของตัวเกมที่เดียวกับ Onirism.exe แล้วเปิดเกมเล่นได้ทันที"
      }
    ],
    "fallbackSteam": {
      "name": "Onirism",
      "releaseDate": "23 ต.ค. 2025",
      "developers": [
        "Crimson Tales"
      ],
      "publishers": [
        "Shoreline Games"
      ],
      "genres": [
        "แอ็กชัน",
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "ดำดิ่งสู่โลกแห่งความฝันครีเอเรียใน Onirism! ออกผจญภัยไปกับแครอลเพื่อตามหาตุ๊กตาบันบันที่หายไป พร้อมอาวุธและอุปกรณ์สุดป่วนมากมาย",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 or later"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "2.4 GHz"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "NVIDIA GeForce GTX 1060"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "60 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "3.50 GHz"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 32 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "NVIDIA GeForce RTX 3080"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "60 GB"
        }
      ]
    },
    "nexusModUrl": "https://www.nexusmods.com/onirism/mods/22",
    "featured": true,
    "trending": true
  },
  {
    "slug": "sandcastle",
    "modType": "thaimod",
    "gameTitle": "Sandcastle",
    "thaiTitle": "Sandcastle ม็อดภาษาไทย (ปราสาททราย)",
    "shortDescription": "Sandcastle (ปราสาททราย) - ม็อดภาษาไทย 100% แปลครบ 949 ข้อความ พร้อมโลโก้ปั้นทรายภาษาไทย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Sandcastle (ปราสาททราย) เกมสร้างปราสาททรายริมทะเลแสนผ่อนคลายจาก Bubblebird Studio เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลครบทั้งหมด 949 ข้อความ (875 ข้อความหลักในระบบเกม + 74 ข้อความที่ฝังในหน้าต่าง UI และตัวเลือกกราฟิก) ครอบคลุมเมนูหลัก, ตั้งค่าทั้งหมด, คอลเลกชัน, ภารกิจ, บทสอนเล่นพร้อมไอคอนปุ่มกดครบถ้วน, จดหมายในขวดทั้ง 16 ฉบับ, โหมดถ่ายรูป, การตั้งค่าชายหาด, ไอเทมและพืชพรรณทุกชิ้น รวมถึงหน้าผู้จัดทำ มาพร้อมฟอนต์ลายมือไทย มะลิ (Mali) แก้ปัญหาสระลอยและวรรณยุกต์ซ้อน (PUA) พร้อมระบบตัดคำอัตโนมัติ (ZWSP) และโลโก้เกมภาษาไทย ปราสาททราย ทั้งโลโก้ UI และโลโก้ปั้นทราย 3 มิติบนชายหาดหน้าเมนูหลัก ทำงานแบบ Runtime Plugin ผ่าน BepInEx 6 (IL2CPP) โดยไม่แก้ไขไฟล์ต้นฉบับของเกม",
    "features": [
      "แปลครบทุกส่วน 100% ทั้งหมด 949 ข้อความ — เมนูหลัก, ตั้งค่าทั้งหมด, คอลเลกชัน, ภารกิจ, บทสอนเล่น, จดหมายในขวด 16 ฉบับ, โหมดถ่ายรูป, ตั้งค่าชายหาด และพืชพรรณทุกชิ้น",
      "สำนวนภาษาไทยโคซี่อบอุ่น สดใสเป็นธรรมชาติ เข้ากับบรรยากาศการก่อปราสาททรายริมทะเล",
      "ใช้ฟอนต์ไทย มะลิ (Mali) ลายมือน่ารักเข้าธีมต้นฉบับ แก้สระลอยและวรรณยุกต์ซ้อน (PUA) พร้อมตัดคำอัตโนมัติ (ZWSP)",
      "เปลี่ยนโลโก้เกมเป็นภาษาไทย ปราสาททราย ทั้งโลโก้ UI และโลโก้ปั้นทราย 3 มิติบนชายหาดหน้าเมนูหลัก",
      "ทำงานแบบ Runtime Plugin (BepInEx 6 IL2CPP) ไม่แก้ไขไฟล์ต้นฉบับของเกม พร้อมตัวแก้ Unity 6000.4 interop อัตโนมัติ"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Sandcastle_ThaiMod_v1.0.zip จะได้โฟลเดอร์ Sandcastle",
      "เปิดโฟลเดอร์หลักของตัวเกมบน Steam (คลิกขวาที่เกม → จัดการ → เปิดดูไฟล์ภายในเครื่อง ที่มีไฟล์ Sandcastle.exe)",
      "คัดลอกไฟล์และโฟลเดอร์ทั้งหมดข้างในโฟลเดอร์ Sandcastle (BepInEx, dotnet, winhttp.dll, doorstop_config.ini, .doorstop_version) ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เปิดเกมเข้าเล่นได้ทันที (การเปิดครั้งแรก BepInEx จะใช้เวลาสร้างไฟล์ระบบประมาณ 10–20 วินาที ครั้งถัดไปจะเข้าเกมเร็วตามปกติ)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Sandcastle\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini, .doorstop_version รวมถึงโฟลเดอร์ BepInEx และ dotnet ออกจากโฟลเดอร์หลักของตัวเกม",
    "credits": [
      {
        "role": "Thai Localization, 3D Sand Logo & IL2CPP Plugin",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Font",
        "name": "Mali & Mitr — Cadson Demak (SIL Open Font License 1.1)"
      },
      {
        "role": "Runtime Loader",
        "name": "BepInEx 6 (IL2CPP) · Unity Doorstop · HarmonyX · AsmResolver"
      }
    ],
    "genres": [
      "จำลองสถานการณ์",
      "แคชชวล",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-27",
    "nexusDownloads": 0,
    "estimatedPriceThb": 189,
    "tags": [
      "Cozy",
      "Sandbox",
      "Building",
      "Thai Logo",
      "Unity IL2CPP"
    ],
    "seoKeywords": [
      "Sandcastle ม็อดภาษาไทย",
      "Sandcastle แปลไทย",
      "ปราสาททราย ม็อดไทย",
      "Sandcastle Thai Mod",
      "ม็อดภาษาไทย Sandcastle"
    ],
    "media": {
      "header": "/mods/sandcastle/header.webp",
      "cover": "/mods/sandcastle/cover.webp",
      "ogImage": "/mods/sandcastle/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/sandcastle/cover.webp",
          "alt": "Sandcastle (ปราสาททราย) ม็อดภาษาไทย Cover",
          "caption": "Sandcastle (ปราสาททราย) — ม็อดแปลภาษาไทย 100%",
          "tag": "Cover"
        },
        {
          "src": "/mods/sandcastle/01_main_menu_3d_sand_logo.webp",
          "alt": "หน้าเมนูหลักโลโก้ปั้นทราย 3 มิติภาษาไทย",
          "caption": "โลโก้ปั้นทราย 3 มิติ ปราสาททราย บนชายหาดหน้าเมนูหลัก",
          "tag": "Title"
        },
        {
          "src": "/mods/sandcastle/02_gameplay_kingdom_objectives.webp",
          "alt": "หน้าเล่นจริงและภารกิจภาษาไทย",
          "caption": "ภารกิจและ UI ภาษาไทยฟอนต์มะลิอ่านสบายตา",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/sandcastle/03_pause_menu.webp",
          "alt": "หน้าหยุดเกมภาษาไทย",
          "caption": "เมนูหยุดเกมภาษาไทยครบทุกคำสั่ง",
          "tag": "Menu"
        },
        {
          "src": "/mods/sandcastle/04_collection.webp",
          "alt": "หน้าคอลเลกชันภาษาไทย",
          "caption": "หน้าคอลเลกชันและของตกแต่งริมทะเลภาษาไทย",
          "tag": "Collection"
        },
        {
          "src": "/mods/sandcastle/05_settings.webp",
          "alt": "หน้าตั้งค่าภาษาไทย",
          "caption": "หน้าตั้งค่าและตัวเลือกกราฟิกภาษาไทยครบถ้วน",
          "tag": "Settings"
        },
        {
          "src": "/mods/sandcastle/06_building_castle.webp",
          "alt": "การก่อปราสาททรายในเกม",
          "caption": "บรรยากาศการสร้างปราสาททรายพร้อมเมนูภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "Mali & Mitr (SIL OFL 1.1)",
      "translatedLines": "949 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6000.4 IL2CPP (BepInEx 6)",
      "fileSize": "32.89 MB",
      "releasedAt": "27 ธ.ค. 2026",
      "updatedAt": "27 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / PC (v1.0.2)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3216520/",
        "steamAppId": 3216520
      }
    ],
    "files": [
      {
        "id": "sandcastle-thaimod-v1-0",
        "fileName": "Sandcastle_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Sandcastle (v1.0)",
        "version": "v1.0",
        "size": "32.89 MB",
        "uploadedAt": "27 ธ.ค. 2026",
        "sha256": "7C194ED2AD94FE0FC19B8C7004F010962C2F7E9B970BE76D0579ABC7130A6965",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/sandcastle-v1.0/Sandcastle_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1LHdUKy7RPNVUp3mFfPuIIwinWD8dV-IG",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์แล้วนำไฟล์ทั้งหมดในโฟลเดอร์ Sandcastle ไปวางในโฟลเดอร์หลักของตัวเกม (ที่มีไฟล์ Sandcastle.exe) จากนั้นเปิดเกมเล่นได้ทันที"
      }
    ],
    "fallbackSteam": {
      "name": "Sandcastle",
      "releaseDate": "15 ธ.ค. 2026",
      "developers": [
        "Bubblebird Studio"
      ],
      "publishers": [
        "Future Friends Games"
      ],
      "genres": [
        "แคชชวล",
        "อินดี้",
        "จำลองสถานการณ์"
      ],
      "shortDescription": "สร้างปราสาททรายสุดอบอุ่นริมทะเลด้วยระบบฟิสิกส์ทรายสุดผ่อนคลาย ตกแต่งอาณาจักรชายหาดและค้นพบจดหมายในขวดที่ซ่อนอยู่",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10+ 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5 / AMD Ryzen"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 3 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "NVIDIA GeForce GTX 950 / AMD Radeon RX 560"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "400 MB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10+ 64-bit"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "พื้นที่จัดเก็บ",
          "value": "400 MB"
        }
      ]
    },
    "nexusModUrl": "https://www.nexusmods.com/sandcastle/mods/4",
    "featured": true,
    "trending": true
  },
  {
    "slug": "despelote",
    "modType": "thaimod",
    "gameTitle": "despelote",
    "thaiTitle": "despelote ม็อดภาษาไทย (เดสเปโลเต้)",
    "shortDescription": "despelote (เดสเปโลเต้) - ม็อดภาษาไทย 100% แปลครบ 6,206 บรรทัด พร้อมโลโก้ไทย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม despelote (เดสเปโลเต้) เกมผจญภัยเล่าเรื่องกึ่งอัตชีวประวัติในเมืองกีโต ประเทศเอกวาดอร์ ปี 2001 ผ่านสายตาของเด็กชายวัย 8 ขวบที่เตะฟุตบอลไปทั่วเมืองท่ามกลางกระแสฟุตบอลโลกรอบคัดเลือกครั้งแรกในประวัติศาสตร์ของชาติ เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลครบทั้งหมด 6,206 บรรทัด (164 เมนู/UI + 6,042 บทสนทนาและซับไตเติล) ด้วยสำนวนภาษาไทยธรรมชาติระดับซับหนัง ถ่ายทอดบรรยากาศอบอุ่น ขี้เล่น และความทรงจำวัยเด็กอย่างครบถ้วน มาพร้อมโลโก้เกมภาษาไทย เดสเปโลเต้ สไตล์วาดมือขอบดำเงา 3 มิติเข้ากับต้นฉบับ และฟอนต์ลายมือ Playpen Sans Thai ที่ปรับแต่งระบบสระ/วรรณยุกต์ไทย (Custom PUA) ขอบดำคมชัดทุกฉาก และระบบตัดคำอัตโนมัติ (ZWSP) ทำงานแบบ Runtime Plugin ผ่าน BepInEx 6 (IL2CPP) โดยไม่แก้ไขไฟล์ต้นฉบับของเกม",
    "features": [
      "แปลครบทุกส่วน 100% ทั้งหมด 6,206 บรรทัด — เมนูหลัก, ตั้งค่า, โหมดเลือกฉาก, โหมดพิเศษ ซอคเกอร์ '99, บทบรรยายสารคดี, พาดหัวหนังสือพิมพ์, บทสนทนาครอบครัว และบทพูดชาวเมืองกีโตทุกตัวละคร",
      "สำนวนภาษาไทยธรรมชาติระดับซับหนัง แยกโทนตามช่วงวัยและบุคลิกตัวละคร (เด็ก 8 ขวบ, พ่อแม่, วัยรุ่น, พ่อค้าแม่ค้า และบทบรรยายสารคดี)",
      "ใช้ฟอนต์ลายมือ Playpen Sans Thai พร้อมระบบแก้สระลอยและวรรณยุกต์ซ้อน (Custom PUA) ขอบดำคมชัดทุกพื้นหลัง และตัดคำภาษาไทยอัตโนมัติ (ZWSP)",
      "ออกแบบโลโก้หน้า Title Screen เป็นภาษาไทย เดสเปโลเต้ สไตล์วาดมือพองขอบดำเงา 3 มิติกลมกลืนกับต้นฉบับ พร้อมตรา MaTaReaL",
      "ทำงานแบบ Runtime Plugin (BepInEx 6 IL2CPP) ไม่ทับไฟล์ต้นฉบับของเกม ปลอดภัย ถอนการติดตั้งง่าย และรองรับข้ามแพตช์ได้"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Despelote_ThaiMod_v1.0.zip จะได้โฟลเดอร์ Despelote_ThaiMod",
      "เปิดโฟลเดอร์หลักของตัวเกมบน Steam (คลิกขวาที่เกม → จัดการ → เปิดดูไฟล์ภายในเครื่อง ที่มีไฟล์ despelote.exe)",
      "เข้าไปในโฟลเดอร์ Despelote_ThaiMod แล้วคัดลอกไฟล์และโฟลเดอร์ทั้งหมดข้างใน (BepInEx, dotnet, winhttp.dll, doorstop_config.ini, .doorstop_version) ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เข้าเกมแล้วตั้งค่าภาษาเป็น English ตัวเกมจะแสดงผลภาษาไทยทันที (การเปิดครั้งแรก BepInEx จะใช้เวลาสร้างไฟล์ระบบประมาณ 15–30 วินาที ครั้งถัดไปจะเข้าเกมได้เร็วปกติ)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\despelote\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini, .doorstop_version รวมถึงโฟลเดอร์ BepInEx และ dotnet ออกจากโฟลเดอร์หลักของตัวเกม",
    "credits": [
      {
        "role": "Thai Localization & Unity IL2CPP Plugin",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Font",
        "name": "Playpen Sans Thai — TypeTogether (SIL Open Font License 1.1)"
      },
      {
        "role": "Runtime Loader",
        "name": "BepInEx 6 (IL2CPP) · Unity Doorstop · HarmonyX"
      },
      {
        "role": "Original Game",
        "name": "Julián Cordero & Sebastián Valbuena / Panic"
      }
    ],
    "genres": [
      "ผจญภัย",
      "เนื้อเรื่อง",
      "กีฬา",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "despelote",
      "metacriticScore": 89,
      "metacriticUrl": "https://www.metacritic.com/game/despelote/",
      "openCriticScore": 84,
      "openCriticTier": "Mighty"
    },
    "releasedOrder": "2026-12-27",
    "nexusDownloads": 0,
    "estimatedPriceThb": 299,
    "tags": [
      "แปลภาษาไทย 100%",
      "despelote",
      "เดสเปโลเต้",
      "โลโก้ไทย",
      "Playpen Sans Thai",
      "Unity IL2CPP",
      "Steam"
    ],
    "seoKeywords": [
      "despelote ม็อดไทย",
      "despelote ม็อดภาษาไทย",
      "despelote แปลไทย",
      "เดสเปโลเต้ ม็อดภาษาไทย",
      "Despelote Thai Mod",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11798",
    "featured": true,
    "media": {
      "header": "/mods/despelote/header.webp",
      "cover": "/mods/despelote/cover.webp",
      "ogImage": "/mods/despelote/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/despelote/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย despelote (เดสเปโลเต้) โดย MaTaReaL",
          "caption": "ภาพปกม็อดภาษาไทย despelote (เดสเปโลเต้) โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/despelote/shot-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทยพร้อมโลโก้ เดสเปโลเต้ ในเกม despelote",
          "caption": "หน้าเมนูหลักภาษาไทยพร้อมโลโก้ เดสเปโลเต้ สไตล์วาดมือขอบดำเงา 3 มิติเหมือนต้นฉบับ",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/despelote/shot-02.webp",
          "alt": "หน้าตั้งค่าภาษาไทยในเกม despelote",
          "caption": "หน้าตั้งค่าเกมภาษาไทยครบทุกหมวดหมู่ ฟอนต์ลายมือ Playpen Sans Thai สระและวรรณยุกต์คมชัดไม่ลอย",
          "tag": "Settings"
        },
        {
          "src": "/mods/despelote/shot-03.webp",
          "alt": "ฉากเปิดตัววันที่ 3 มิถุนายน 2001 ภาษาไทยในเกม despelote",
          "caption": "หน้าจอเปิดตัววันสำคัญ 3 มิถุนายน 2001 ขอบดำคมชัดเข้ากับอาร์ตสไตล์เกม",
          "tag": "Story"
        },
        {
          "src": "/mods/despelote/shot-04.webp",
          "alt": "ซับไตเติลบรรยายสารคดีภาษาไทยเปิดเรื่องในเกม despelote",
          "caption": "ซับไตเติลบทบรรยายสารคดีภาษาไทย สำนวนลื่นไหลระดับซับหนัง พร้อมตัดคำอัตโนมัติ",
          "tag": "Subtitles"
        },
        {
          "src": "/mods/despelote/shot-05.webp",
          "alt": "บทสนทนาครอบครัวในห้องนั่งเล่นภาษาไทยในเกม despelote",
          "caption": "ซับไตเติลบทสนทนาในโลกเกม (In-world dialogue) ภาษาพูดธรรมชาติสมจริง",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/despelote/shot-06.webp",
          "alt": "มินิเกม ซอคเกอร์ '99 พร้อมบทพูดภาษาไทยในเกม despelote",
          "caption": "มินิเกม ซอคเกอร์ '99 บนจอทีวีพร้อมกล่องบทพูดภาษาไทยคมชัดอ่านง่าย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "Playpen Sans Thai (SIL OFL 1.1 · Custom PUA)",
      "translatedLines": "6,206 บรรทัด (100%)",
      "coveragePercent": 100,
      "engine": "Unity 2021.3 (IL2CPP · BepInEx 6)",
      "fileSize": "33.42 MB",
      "releasedAt": "27 ธ.ค. 2026",
      "updatedAt": "27 ธ.ค. 2026",
      "supportedGamePlatform": "Steam"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2367820/",
        "steamAppId": 2367820
      },
      {
        "platform": "xbox",
        "label": "Xbox Series X|S / One",
        "url": "https://www.xbox.com/th-th/Search?q=despelote"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5 / PS4)",
        "url": "https://store.playstation.com/th-th/search/despelote"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch",
        "url": "https://www.nintendo.com/us/search/#q=despelote"
      }
    ],
    "files": [
      {
        "id": "despelote-v1-0",
        "fileName": "Despelote_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — despelote (v1.0)",
        "version": "v1.0",
        "size": "33.42 MB",
        "uploadedAt": "27 ธ.ค. 2026",
        "sha256": "971b4bb958c71928567aeee15cb1d9b04ff66e34b1ccf3a245d52b47190ac1e9",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/despelote-v1.0/Despelote_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1i2dX1sm6KruQg5CreNE4YIqP9JHNkmN8",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์แล้วนำไฟล์และโฟลเดอร์ทั้งหมดข้างใน Despelote_ThaiMod ไปวางในโฟลเดอร์หลักของตัวเกม (หน้าเดียวกับไฟล์ despelote.exe) แล้วตั้งภาษาเกมเป็น English"
      }
    ]
  },
  {
    "slug": "big-walk",
    "modType": "thaimod",
    "gameTitle": "Big Walk",
    "thaiTitle": "Big Walk ม็อดภาษาไทย (บิ๊กวอล์ก)",
    "shortDescription": "Big Walk (บิ๊กวอล์ก) - ม็อดภาษาไทย 100% แปลครบ 413 บรรทัด พร้อมโลโก้ไทย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Big Walk (บิ๊กวอล์ก) เกมผจญภัยเดินเล่นและไขปริศนาแบบ Co-op จากทีม House House เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลข้อความในเกมครบทั้ง 413 บรรทัด ทั้งเมนูหลัก การตั้งค่าทั้งหมด หน้าสร้างและเข้าร่วมห้องเกม ป้ายสอนเล่นและป้ายคำแนะนำในโลกเกม การควบคุม ความสำเร็จ (Achievements) รายชื่อทีมงาน และข้อความสุดอบอุ่นท้ายเกม สำนวนภาษาไทยธรรมชาติ สดใส เป็นกันเอง ใช้ฟอนต์ภาษาไทย มิตร (Mitr) โค้งมนอบอุ่นเข้าธีมเกม พร้อมแก้สระลอยและวรรณยุกต์ซ้อน (Custom PUA) และระบบตัดคำภาษาไทยอัตโนมัติ (ZWSP) รวมถึงโลโก้เกมภาษาไทย บิ๊กวอล์ก สไตล์ตราไม้ปั๊มเหมือนต้นฉบับ ทำงานแบบ Runtime Plugin ผ่าน BepInEx 6 (IL2CPP) โดยไม่แก้ไขไฟล์ต้นฉบับของเกม",
    "features": [
      "แปลข้อความในเกมครบ 100% ทั้งหมด 413 บรรทัด — เมนูหลัก, ตั้งค่าทั้งหมด, สร้าง/เข้าร่วมห้อง, ป้ายสอนเล่นในโลกเกม, การควบคุม, ความสำเร็จ, เครดิต และข้อความท้ายเกม",
      "สำนวนภาษาไทยธรรมชาติ สดใส เป็นกันเอง เข้ากับบรรยากาศการเดินเล่นคุยกับเพื่อนสไตล์ House House",
      "ใช้ฟอนต์ภาษาไทย มิตร (Mitr) โค้งมนอบอุ่น อ่านง่ายสบายตา แก้ปัญหาสระลอยและวรรณยุกต์ซ้อน (Custom PUA) พร้อมตัดคำภาษาไทยอัตโนมัติ (ZWSP)",
      "เปลี่ยนโลโก้หน้าเมนูหลักเป็นภาษาไทย บิ๊กวอล์ก สไตล์ตราไม้ปั๊มเหมือนต้นฉบับ พร้อมตรา MaTaReaL เนียนเข้าธีม",
      "ทำงานแบบ Runtime Plugin (BepInEx 6 IL2CPP) ไม่แตะไฟล์ต้นฉบับของเกม ปลอดภัยและถอนการติดตั้งได้ง่าย",
      "รองรับตัวเกมเวอร์ชัน 1.6.0 (Steam)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ BigWalk_ThaiMod_v1.0.zip จะได้โฟลเดอร์ Big Walk",
      "เปิดโฟลเดอร์หลักของตัวเกมบน Steam (คลิกขวาที่เกม → จัดการ → เปิดดูไฟล์ภายในเครื่อง ที่มีไฟล์ Big Walk.exe)",
      "เข้าไปในโฟลเดอร์ Big Walk จากม็อด แล้วคัดลอกไฟล์ทั้งหมดข้างใน (BepInEx, dotnet, winhttp.dll, doorstop_config.ini, .doorstop_version) ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เข้าเกมเล่นได้ทันที (การเปิดครั้งแรก BepInEx จะใช้เวลาสร้างไฟล์ระบบประมาณ 10–20 วินาที ครั้งถัดไปจะเข้าเกมได้เร็วปกติ)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Big Walk\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini, .doorstop_version รวมถึงโฟลเดอร์ BepInEx และ dotnet ออกจากโฟลเดอร์หลักของตัวเกม",
    "credits": [
      {
        "role": "Thai Localization & Unity 6 IL2CPP Plugin",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Font",
        "name": "Mitr — Cadson Demak (SIL Open Font License 1.1)"
      },
      {
        "role": "Thai Logo Display Font",
        "name": "Chonburi — Cadson Demak (SIL Open Font License 1.1)"
      },
      {
        "role": "Runtime Loader",
        "name": "BepInEx 6 (IL2CPP) · Unity Doorstop · HarmonyX"
      },
      {
        "role": "Original Game",
        "name": "House House / Panic"
      }
    ],
    "genres": [
      "ผจญภัย",
      "Co-op",
      "ปริศนา",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "big-walk",
      "metacriticScore": 91,
      "metacriticUrl": "https://www.metacritic.com/game/big-walk/",
      "openCriticScore": 91,
      "openCriticTier": "Mighty"
    },
    "releasedOrder": "2026-12-26",
    "nexusDownloads": 0,
    "estimatedPriceThb": 399,
    "tags": [
      "แปลภาษาไทย 100%",
      "Big Walk",
      "บิ๊กวอล์ก",
      "โลโก้ไทย",
      "Mitr",
      "Unity 6 IL2CPP",
      "Steam"
    ],
    "seoKeywords": [
      "Big Walk ม็อดไทย",
      "Big Walk ม็อดภาษาไทย",
      "Big Walk แปลไทย",
      "บิ๊กวอล์ก ม็อดภาษาไทย",
      "Big Walk Thai Mod",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/bigwalk/mods/66",
    "featured": true,
    "media": {
      "header": "/mods/big-walk/header.webp",
      "cover": "/mods/big-walk/cover.webp",
      "ogImage": "/mods/big-walk/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/big-walk/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Big Walk (บิ๊กวอล์ก) โดย MaTaReaL",
          "caption": "ภาพปกม็อดภาษาไทย Big Walk (บิ๊กวอล์ก) โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/big-walk/shot-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทยและโลโก้ บิ๊กวอล์ก ในเกม Big Walk",
          "caption": "หน้าเมนูหลักภาษาไทยพร้อมโลโก้ บิ๊กวอล์ก สไตล์ตราไม้ปั๊มและฟอนต์มิตร (Mitr)",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/big-walk/shot-02.webp",
          "alt": "หน้าตั้งค่าภาษาไทยในเกม Big Walk",
          "caption": "หน้าตั้งค่าเกมภาษาไทยครบทุกหมวดหมู่ คมชัด สระและวรรณยุกต์ไม่ลอยไม่ซ้อน",
          "tag": "Settings"
        },
        {
          "src": "/mods/big-walk/shot-03.webp",
          "alt": "ป้ายสอนการควบคุมภาษาไทยในโลกเกม Big Walk",
          "caption": "ป้ายสอนหยิบและใช้งานไอเทมภาษาไทยพร้อมไอคอนปุ่มกดครบถ้วนในฉากเล่นจริง",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/big-walk/shot-04.webp",
          "alt": "ป้ายจุดรับของหายภาษาไทยตัดคำอัตโนมัติในเกม Big Walk",
          "caption": "ป้ายคำแนะนำจุดรับของหายภาษาไทย ตัดคำอัตโนมัติ (ZWSP) อ่านง่ายไม่ขาดกลางคำ",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/big-walk/shot-05.webp",
          "alt": "ป้ายสอนท่าทางภาษาไทยบนผนังในเกม Big Walk",
          "caption": "ป้ายสอนท่าทางนั่งลง ย่อตัว กระโดด และวิ่ง แสดงผลภาษาไทยคมชัดทุกจุด",
          "tag": "Tutorial"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "Mitr (SIL OFL 1.1 · Custom PUA)",
      "translatedLines": "413 บรรทัด (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 (IL2CPP · BepInEx 6)",
      "fileSize": "35.77 MB",
      "releasedAt": "26 ธ.ค. 2026",
      "updatedAt": "26 ธ.ค. 2026",
      "supportedGamePlatform": "Steam"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1478500/",
        "steamAppId": 1478500
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/concept/10012373"
      },
      {
        "platform": "epic",
        "label": "Epic Games Store",
        "url": "https://store.epicgames.com/th/browse?q=Big%20Walk"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch 2",
        "url": "https://www.nintendo.com/us/search/#q=Big+Walk"
      }
    ],
    "files": [
      {
        "id": "big-walk-v1-0",
        "fileName": "BigWalk_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Big Walk (v1.0)",
        "version": "v1.0",
        "size": "35.77 MB",
        "uploadedAt": "26 ธ.ค. 2026",
        "sha256": "45f3920a865e8125edf83e8fbb3c7e8d3f7e01da86ec29728ae6622a4a96ec55",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/big-walk-v1.0/BigWalk_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1ztv9FdEfoRC8e66BhGFT-mGhNr7YOVO5",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์แล้วนำไฟล์ทั้งหมดภายในโฟลเดอร์ Big Walk ไปวางในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ Big Walk.exe อยู่"
      }
    ]
  },
  {
    "slug": "the-quintessential-quintuplets-five-memories-spent-with-you",
    "modType": "thaimod",
    "gameTitle": "The Quintessential Quintuplets - Five Memories Spent With You",
    "thaiTitle": "The Quintessential Quintuplets - Five Memories Spent With You ม็อดภาษาไทย (เจ้าสาวผมเป็นแฝดห้า ภาค 2)",
    "shortDescription": "The Quintessential Quintuplets - Five Memories Spent With You (เจ้าสาวผมเป็นแฝดห้า 2) - ม็อดไทย 100% ครบ 22,450+ บรรทัด | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม The Quintessential Quintuplets - Five Memories Spent With You (เดอะ มูฟวี่ เจ้าสาวผมเป็นแฝดห้า ห้าความทรงจำที่ได้ใช้ร่วมกับเธอ) เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลเนื้อเรื่องครบทั้งเกม 21,830 บรรทัด พร้อมตัวเลือก 624 รายการ ข้อความประกอบหน้าเลือกตัวเลือก 137 รายการ และดัชนีฉาก 629 รายการ เกลาสำนวนและคำเรียกตัวละครตรงตามลิขสิทธิ์ไทยแท้ แก้บั๊กสระและวรรณยุกต์ 2 ชั้นหายใน M2 Engine ด้วยฟอนต์ MiSans Thai แบบ Custom PUA จัดเต็มโลโก้เกมภาษาไทยสไตล์อนิเมะและแปล UI ครบทั้ง 18 หน้าจอ รวมถึงแผนที่โอกินาวา 14 จุด รายชื่อเพลง BGM 38 เพลง หัวข้อบท 21 ตอน คู่มือการควบคุม 24 จุด และการ์ดเปิดตัวรูท 7 รูท ผ่านระบบ patch archive ที่ไม่แก้ไขไฟล์ image_body.bin ขนาด 5.15 GB ของตัวเกม",
    "features": [
      "แปลเนื้อเรื่องและตัวเลือกครบ 100% ทั้งเกม — บทสนทนาหลัก 21,830 บรรทัด, ตัวเลือก 624 รายการ, ข้อความหน้าเลือกตัวเลือก 137 รายการ และดัชนีฉาก 629 รายการ",
      "สำนวนตรงตามลิขสิทธิ์ไทยแท้ อ้างอิงชื่อตัวละคร คำเรียกสไตล์ญี่ปุ่น และคาแรกเตอร์จากอนิเมะและมังงะ (ฟูทาโร่คุง, ฟูคุง, อุเอสึงิซัง, อุเอสึงิคุง, พี่จ๋า)",
      "แก้บั๊กสระและวรรณยุกต์ 2 ชั้นหายใน M2 Engine ด้วยฟอนต์ MiSans Thai แบบ Custom PUA แสดงผลคมชัดทุกชั้น",
      "โลโก้เกมภาษาไทยสไตล์อนิเมะและแปล UI ครบทั้ง 18 หน้าจอ ทั้งเมนูหลัก, หน้าตั้งค่า, เซฟ/โหลด, หน้าเลือกคนสารภาพรัก, แผนที่โอกินาวา 14 จุด, แกลเลอรีพร้อมชื่อเพลง BGM 38 เพลง และหัวข้อบท 21 ตอน",
      "แปลคู่มือการควบคุมคีย์บอร์ด/เมาส์ 24 จุด, การ์ดเปิดตัวรูท 7 รูท และหน้าคำเตือนตอนเปิดเกมผ่านระบบ patch archive โดยไม่แตะไฟล์ image_body.bin ขนาด 5.15 GB",
      "ทำงานแทนที่ช่องภาษาอังกฤษ โดยยังคงช่องภาษาญี่ปุ่นและจีนตัวเต็มไว้ครบสมบูรณ์"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ TQQ_FMSWY_ThaiMod_v1.0.zip จะได้โฟลเดอร์ windata",
      "เปิดโฟลเดอร์หลักของตัวเกมบน Steam (คลิกขวาที่เกม → จัดการ → เปิดดูไฟล์ภายในเครื่อง จะอยู่ในโฟลเดอร์ goto02 ที่มีไฟล์ 5toubun2_steam.exe)",
      "นำโฟลเดอร์ windata จากม็อดไปวางทับในโฟลเดอร์หลักของตัวเกม แล้วกดยืนยันการแทนที่ไฟล์ (Replace)",
      "เข้าเกมแล้วเลือกภาษาเป็น ภาษาไทย (ช่องภาษาอังกฤษเดิม)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\goto02\\",
    "uninstallNote": "ลบไฟล์ windata/patch_info.psb.m และ windata/patch_body.bin ออก แล้วกดตรวจสอบความสมบูรณ์ของไฟล์เกม (Verify integrity of game files) บน Steam เพื่อคืนค่าไฟล์เดิมทั้งหมด",
    "credits": [
      {
        "role": "Thai Localization & M2 Engine Tooling",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Font",
        "name": "MiSans Thai — Xiaomi MiSans License"
      },
      {
        "role": "UI Graphics Fonts",
        "name": "Mitr & IBM Plex Sans Thai — SIL Open Font License 1.1"
      },
      {
        "role": "Original Game",
        "name": "MAGES. Inc. / Spike Chunsoft Co., Ltd."
      }
    ],
    "genres": [
      "นิยายภาพ",
      "เนื้อเรื่อง",
      "ผจญภัย"
    ],
    "series": {
      "id": "the-quintessential-quintuplets",
      "name": "The Quintessential Quintuplets",
      "thaiName": "เจ้าสาวผมเป็นแฝดห้า",
      "order": 2,
      "badgeLabel": "ภาค 2",
      "description": "ซีรีส์เกมวิชวลโนเวลอย่างเป็นทางการจากอนิเมะ เจ้าสาวผมเป็นแฝดห้า โดย MAGES. และ Spike Chunsoft"
    },
    "releasedOrder": "2026-12-26",
    "nexusDownloads": 0,
    "estimatedPriceThb": 1166,
    "tags": [
      "แปลภาษาไทย 100%",
      "เจ้าสาวผมเป็นแฝดห้า",
      "The Quintessential Quintuplets",
      "โลโก้ไทย",
      "MiSans Thai",
      "M2 Engine",
      "Steam"
    ],
    "seoKeywords": [
      "The Quintessential Quintuplets Five Memories Spent With You ม็อดไทย",
      "เจ้าสาวผมเป็นแฝดห้า ภาค 2 ม็อดภาษาไทย",
      "เจ้าสาวผมเป็นแฝดห้า แปลไทย",
      "Five Memories Spent With You Thai Mod",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11778",
    "featured": true,
    "media": {
      "header": "/mods/the-quintessential-quintuplets-five-memories-spent-with-you/header.webp",
      "cover": "/mods/the-quintessential-quintuplets-five-memories-spent-with-you/cover.webp",
      "ogImage": "/mods/the-quintessential-quintuplets-five-memories-spent-with-you/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/the-quintessential-quintuplets-five-memories-spent-with-you/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย The Quintessential Quintuplets - Five Memories Spent With You โดย MaTaReaL",
          "caption": "ภาพปกม็อดภาษาไทย The Quintessential Quintuplets - Five Memories Spent With You โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-five-memories-spent-with-you/02_title_screen.webp",
          "alt": "หน้าไตเติลหลักพร้อมโลโก้ภาษาไทย เจ้าสาวผมเป็นแฝดห้า ภาค 2",
          "caption": "หน้าไตเติลหลักพร้อมโลโก้ภาษาไทยสไตล์อนิเมะและปุ่มกดปุ่มใดก็ได้",
          "tag": "Title"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-five-memories-spent-with-you/03_lobby_menu.webp",
          "alt": "หน้าเลือกโหมดเกมภาษาไทย เจ้าสาวผมเป็นแฝดห้า ภาค 2",
          "caption": "เมนูหลักเลือกโหมดเกม ชื่อแฝดห้า ป้ายฉากจบปกติ/สมบูรณ์ และแถบช่วยเหลือภาษาไทย",
          "tag": "Menu"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-five-memories-spent-with-you/04_settings_menu.webp",
          "alt": "หน้าตั้งค่าภาษาไทย เจ้าสาวผมเป็นแฝดห้า ภาค 2",
          "caption": "หน้าตั้งค่าเกมภาษาไทยครบทุกหัวข้อพร้อมตัวอย่างข้อความภาษาไทย",
          "tag": "Settings"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-five-memories-spent-with-you/05_controls_guide.webp",
          "alt": "หน้าคู่มือการควบคุมภาษาไทย เจ้าสาวผมเป็นแฝดห้า ภาค 2",
          "caption": "หน้าคู่มือการควบคุมคีย์บอร์ดและเมาส์ภาษาไทยครบทั้ง 24 จุด",
          "tag": "Controls"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-five-memories-spent-with-you/06_confession_itsuki.webp",
          "alt": "หน้าเลือกคนที่จะสารภาพรัก นาคาโนะ อิตสึกิ ภาษาไทย",
          "caption": "หน้าเลือกคนที่จะสารภาพรักภาษาไทย — นาคาโนะ อิตสึกิ",
          "tag": "Confession"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-five-memories-spent-with-you/07_confession_miku.webp",
          "alt": "หน้าเลือกคนที่จะสารภาพรัก นาคาโนะ มิคุ ภาษาไทย",
          "caption": "หน้าเลือกคนที่จะสารภาพรักภาษาไทย — นาคาโนะ มิคุ",
          "tag": "Confession"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "MiSans Thai (Custom PUA)",
      "translatedLines": "21,830 บรรทัด + 624 ตัวเลือก (100%)",
      "coveragePercent": 100,
      "engine": "M2 Engine (PSB / MDF)",
      "fileSize": "97.06 MB",
      "releasedAt": "26 ธ.ค. 2026",
      "updatedAt": "26 ธ.ค. 2026",
      "supportedGamePlatform": "Steam"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2507620/",
        "steamAppId": 2507620
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS4 / PS5)",
        "url": "https://store.playstation.com/en-th/search/Five%20Memories%20Spent%20With%20You"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch",
        "url": "https://www.nintendo.com/us/search/#q=Five+Memories+Spent+With+You"
      }
    ],
    "files": [
      {
        "id": "tqq-fmswy-v1-0",
        "fileName": "TQQ_FMSWY_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Five Memories Spent With You (v1.0)",
        "version": "v1.0",
        "size": "97.06 MB",
        "uploadedAt": "26 ธ.ค. 2026",
        "sha256": "192ce9086abe7794710be9f1b2eebf3ae4f07e684234e5b78bc685354d308062",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/tqq-five-memories-spent-with-you-v1.0/TQQ_FMSWY_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1TkWDwqdfkrD3cBvjsrMgB7iXD2JD65dW",
        "backupHost": "Google Drive",
        "installNote": "นำโฟลเดอร์ windata ไปวางทับในโฟลเดอร์หลักของตัวเกม (ตำแหน่งเดียวกับ 5toubun2_steam.exe) แล้วเลือกภาษาในเกมเป็นภาษาไทย"
      }
    ]
  },
  {
    "slug": "the-quintessential-quintuplets-memories-of-a-quintessential-summer",
    "modType": "thaimod",
    "gameTitle": "The Quintessential Quintuplets - Memories of a Quintessential Summer",
    "thaiTitle": "The Quintessential Quintuplets - Memories of a Quintessential Summer ม็อดภาษาไทย (เจ้าสาวผมเป็นแฝดห้า ภาค 1)",
    "shortDescription": "The Quintessential Quintuplets - Memories of a Quintessential Summer (เจ้าสาวผมเป็นแฝดห้า) - ม็อดไทย 100% ครบ 20,370+ บรรทัด | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม The Quintessential Quintuplets - Memories of a Quintessential Summer (เจ้าสาวผมเป็นแฝดห้า ∬ ~ความทรงจำฤดูร้อนก็แบ่งเป็นห้าส่วน~) เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลบทสนทนาครบทั้งเกม 20,147 บรรทัด พร้อมตัวเลือก 223 รายการ ข้อความหน้าเลือกตัวเลือก 75 รายการ และดัชนีฉาก 223 รายการ ครบทุกรูทของแฝดห้าและไรฮะ เกลาสำนวนและคำเรียกตัวละครตรงตามลิขสิทธิ์ไทยแท้ แก้บั๊กสระและวรรณยุกต์ 2 ชั้นหายใน M2 Engine ด้วยฟอนต์ MiSans Thai แบบ Custom PUA จัดเต็มโลโก้เกมภาษาไทยสไตล์อนิเมะ เมนูหลัก หน้าตั้งค่า แกลเลอรี การ์ดแนะนำตัวละครทั้ง 7 คน การ์ดเปิดตัวรูท 8 รูท หน้าสอนเล่น 7 หน้า และหน้าคำเตือน ผ่านระบบ patch archive โดยไม่แก้ไขไฟล์ image_body.bin ขนาด 3.26 GB ของตัวเกม",
    "features": [
      "แปลเนื้อเรื่องและตัวเลือกครบ 100% ทั้งเกม — บทสนทนาหลัก 20,147 บรรทัด และตัวเลือก 223 รายการ ครบทุกรูทของแฝดห้าและไรฮะ",
      "สำนวนตรงตามลิขสิทธิ์ไทยแท้ อ้างอิงชื่อตัวละคร คำเรียกสไตล์ญี่ปุ่น และคาแรกเตอร์จากอนิเมะและมังงะ (ฟูทาโร่คุง, ฟูคุง, อุเอสึงิซัง, อุเอสึงิคุง, พี่จ๋า)",
      "แก้บั๊กสระและวรรณยุกต์ 2 ชั้นหายใน M2 Engine ด้วยฟอนต์ MiSans Thai แบบ Custom PUA แสดงผลคมชัดทุกชั้น",
      "โลโก้เกมภาษาไทยสไตล์อนิเมะและแปล UI ครบชุด ทั้งเมนูหลัก, หน้าตั้งค่า, เซฟ/โหลด, แกลเลอรี CG/ฉาก/วิดีโอ/เพลง และแถบปุ่มช่วยเหลือ",
      "แปลการ์ดแนะนำตัวละครทั้ง 7 คน, การ์ดเปิดตัวรูท 8 รูท, หน้าสอนเล่น 7 หน้า และหน้าคำเตือนผ่านระบบ patch archive โดยไม่แตะไฟล์ image_body.bin ขนาด 3.26 GB",
      "ทำงานแทนที่ช่องภาษาอังกฤษ โดยยังคงช่องภาษาญี่ปุ่นและจีนตัวเต็มไว้ครบสมบูรณ์"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ TQQ_MOQS_ThaiMod_v1.0.zip จะได้โฟลเดอร์ windata",
      "เปิดโฟลเดอร์หลักของตัวเกมบน Steam (คลิกขวาที่เกม → จัดการ → เปิดดูไฟล์ภายในเครื่อง จะอยู่ในโฟลเดอร์ goto01 ที่มีไฟล์ 5toubun_steam.exe)",
      "นำโฟลเดอร์ windata จากม็อดไปวางทับในโฟลเดอร์หลักของตัวเกม แล้วกดยืนยันการแทนที่ไฟล์ (Replace)",
      "เข้าเกมแล้วเลือกภาษาเป็น ภาษาไทย (ช่องภาษาอังกฤษเดิม)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\goto01\\",
    "uninstallNote": "ลบไฟล์ windata/patch_info.psb.m และ windata/patch_body.bin ออก แล้วกดตรวจสอบความสมบูรณ์ของไฟล์เกม (Verify integrity of game files) บน Steam เพื่อคืนค่าไฟล์เดิมทั้งหมด",
    "credits": [
      {
        "role": "Thai Localization & M2 Engine Tooling",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Font",
        "name": "MiSans Thai — Xiaomi MiSans License"
      },
      {
        "role": "UI Graphics Fonts",
        "name": "Mitr & IBM Plex Sans Thai — SIL Open Font License 1.1"
      },
      {
        "role": "Original Game",
        "name": "MAGES. Inc. / Spike Chunsoft Co., Ltd."
      }
    ],
    "genres": [
      "นิยายภาพ",
      "เนื้อเรื่อง",
      "ผจญภัย"
    ],
    "series": {
      "id": "the-quintessential-quintuplets",
      "name": "The Quintessential Quintuplets",
      "thaiName": "เจ้าสาวผมเป็นแฝดห้า",
      "order": 1,
      "badgeLabel": "ภาค 1",
      "description": "ซีรีส์เกมวิชวลโนเวลอย่างเป็นทางการจากอนิเมะ เจ้าสาวผมเป็นแฝดห้า โดย MAGES. และ Spike Chunsoft"
    },
    "releasedOrder": "2026-12-26",
    "nexusDownloads": 0,
    "estimatedPriceThb": 1166,
    "tags": [
      "แปลภาษาไทย 100%",
      "เจ้าสาวผมเป็นแฝดห้า",
      "The Quintessential Quintuplets",
      "โลโก้ไทย",
      "MiSans Thai",
      "M2 Engine",
      "Steam"
    ],
    "seoKeywords": [
      "The Quintessential Quintuplets Memories of a Quintessential Summer ม็อดไทย",
      "เจ้าสาวผมเป็นแฝดห้า ภาค 1 ม็อดภาษาไทย",
      "เจ้าสาวผมเป็นแฝดห้า แปลไทย",
      "Memories of a Quintessential Summer Thai Mod",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11776",
    "featured": true,
    "media": {
      "header": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/header.webp",
      "cover": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/cover.webp",
      "ogImage": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย The Quintessential Quintuplets - Memories of a Quintessential Summer โดย MaTaReaL",
          "caption": "ภาพปกม็อดภาษาไทย The Quintessential Quintuplets - Memories of a Quintessential Summer โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/02_title_screen.webp",
          "alt": "หน้าไตเติลหลักพร้อมโลโก้ภาษาไทย เจ้าสาวผมเป็นแฝดห้า ภาค 1",
          "caption": "หน้าไตเติลหลักพร้อมโลโก้ภาษาไทยสไตล์อนิเมะและปุ่มกดปุ่มใดก็ได้",
          "tag": "Title"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/03_lobby_menu.webp",
          "alt": "หน้าเลือกโหมดเกมภาษาไทย เจ้าสาวผมเป็นแฝดห้า ภาค 1",
          "caption": "หน้าเลือกโหมดเกม ชื่อแฝดห้าและไรฮะ ป้ายฉากจบ และแถบช่วยเหลือภาษาไทย",
          "tag": "Menu"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/04_gameplay_01_futaro.webp",
          "alt": "ตัวอย่างบทสนทนาภาษาไทย ฟูทาโร่ เจ้าสาวผมเป็นแฝดห้า ภาค 1",
          "caption": "บทสนทนาภาษาไทยฟอนต์ MiSans Thai สระและวรรณยุกต์ 2 ชั้นคมชัดครบถ้วน",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/05_gameplay_02_ichika.webp",
          "alt": "ตัวอย่างบทสนทนาภาษาไทย อิจิกะ เจ้าสาวผมเป็นแฝดห้า ภาค 1",
          "caption": "ฉากสนทนากับอิจิกะ สำนวนเป็นธรรมชาติตรงคาแรกเตอร์",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/06_gameplay_03_nino.webp",
          "alt": "ตัวอย่างบทสนทนาภาษาไทย นิโนะ เจ้าสาวผมเป็นแฝดห้า ภาค 1",
          "caption": "ฉากสนทนากับนิโนะ คงคำเรียกและน้ำเสียงตามต้นฉบับ",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/07_gameplay_04_itsuki.webp",
          "alt": "ตัวอย่างบทสนทนาภาษาไทย อิตสึกิ เจ้าสาวผมเป็นแฝดห้า ภาค 1",
          "caption": "ฉากสนทนากับอิตสึกิ สำนวนสุภาพตรงคาแรกเตอร์ต้นฉบับ",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/08_heroine_01_ichika.webp",
          "alt": "การ์ดแนะนำตัวละคร นาคาโนะ อิจิกะ ภาษาไทย",
          "caption": "การ์ดแนะนำตัวละครภาษาไทย — นาคาโนะ อิจิกะ",
          "tag": "Character"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/09_heroine_02_nino.webp",
          "alt": "การ์ดแนะนำตัวละคร นาคาโนะ นิโนะ ภาษาไทย",
          "caption": "การ์ดแนะนำตัวละครภาษาไทย — นาคาโนะ นิโนะ",
          "tag": "Character"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/10_heroine_03_miku.webp",
          "alt": "การ์ดแนะนำตัวละคร นาคาโนะ มิคุ ภาษาไทย",
          "caption": "การ์ดแนะนำตัวละครภาษาไทย — นาคาโนะ มิคุ",
          "tag": "Character"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/11_heroine_04_yotsuba.webp",
          "alt": "การ์ดแนะนำตัวละคร นาคาโนะ โยสึบะ ภาษาไทย",
          "caption": "การ์ดแนะนำตัวละครภาษาไทย — นาคาโนะ โยสึบะ",
          "tag": "Character"
        },
        {
          "src": "/mods/the-quintessential-quintuplets-memories-of-a-quintessential-summer/12_heroine_05_itsuki.webp",
          "alt": "การ์ดแนะนำตัวละคร นาคาโนะ อิตสึกิ ภาษาไทย",
          "caption": "การ์ดแนะนำตัวละครภาษาไทย — นาคาโนะ อิตสึกิ",
          "tag": "Character"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "MiSans Thai (Custom PUA)",
      "translatedLines": "20,147 บรรทัด + 223 ตัวเลือก (100%)",
      "coveragePercent": 100,
      "engine": "M2 Engine (PSB / MDF)",
      "fileSize": "150.72 MB",
      "releasedAt": "26 ธ.ค. 2026",
      "updatedAt": "26 ธ.ค. 2026",
      "supportedGamePlatform": "Steam"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2507610/",
        "steamAppId": 2507610
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS4 / PS5)",
        "url": "https://store.playstation.com/en-th/search/Memories%20of%20a%20Quintessential%20Summer"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch",
        "url": "https://www.nintendo.com/us/search/#q=Memories+of+a+Quintessential+Summer"
      }
    ],
    "files": [
      {
        "id": "tqq-moqs-v1-0",
        "fileName": "TQQ_MOQS_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Memories of a Quintessential Summer (v1.0)",
        "version": "v1.0",
        "size": "150.72 MB",
        "uploadedAt": "26 ธ.ค. 2026",
        "sha256": "2b3f99bd0c3c84839a530916c373064cebf1f48f8d4923a35463499bab4364f2",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/tqq-memories-of-a-quintessential-summer-v1.0/TQQ_MOQS_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1ufzons9RXXnW1CA2Zv42StiAhb1VOTQY",
        "backupHost": "Google Drive",
        "installNote": "นำโฟลเดอร์ windata ไปวางทับในโฟลเดอร์หลักของตัวเกม (ตำแหน่งเดียวกับ 5toubun_steam.exe) แล้วเลือกภาษาในเกมเป็นภาษาไทย"
      }
    ]
  },
  {
    "slug": "summer-memories-plus",
    "modType": "thaimod",
    "gameTitle": "Summer Memories+",
    "thaiTitle": "Summer Memories+ ม็อดภาษาไทย (ความทรงจำฤดูร้อน+)",
    "shortDescription": "Summer Memories+ (ความทรงจำฤดูร้อน+) - ม็อดภาษาไทย 100% แปลครบ 14,415 รายการ (ตัวหลัก + DLC) | รองรับ : Steam, GOG",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Summer Memories+ (ความทรงจำฤดูร้อน+) เวอร์ชันม็อด v1.0 โดย MaTaReaL ครอบคลุมทั้งตัวเกมหลัก (Map001–065) และ Expansion DLC Summer Memories+ (Map066–119) รวม 14,415 รายการไม่ซ้ำ (24,831 บรรทัด/ตำแหน่งข้อความ) พร้อมข้อความแจ้งเตือนซ้ายบน ShowInfo และ Log ต่อสู้เมนโคครบ 324 รายการ เปลี่ยนชื่อ HUD Gauges หน้าต่าง Skill Tree ป๊อปอัปไอเทม วันภาษาไทยในไดอารี่ และหน้าไตเติลภาษาไทยครบชุด ใช้ฟอนต์ Kodchasan (คชสาร) เรนเดอร์สระ/วรรณยุกต์ไทย 4 ชั้นผ่าน HarfBuzz ไม่ลอย ไม่ซ้อนทับ แก้ขอบ Bubble และสีหมึกหน้าไดอารี่ให้อ่านง่าย ทำงานผ่าน Runtime Plugin แบบไม่แก้ไขไฟล์ Map*.json / CommonEvents.json เดิมของเกม พร้อมม็อดเสริม (ไม่บังคับ) สำหรับแก้สีจอ HDR และโหมดภาพคมชัด (F6: ON / OFF)",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งตัวเกมหลัก (Map001–065) และ Expansion DLC Summer Memories+ (Map066–119) รวม 14,415 รายการ / 24,831 บรรทัด",
      "แปลข้อความแจ้งเตือนซ้ายบน ShowInfo และ Log ต่อสู้เมนโคครบ 324 รายการ พร้อมชื่อ HUD Gauges, Skill Tree และป๊อปอัปไอเทม",
      "เปลี่ยนโลโก้และปุ่มหน้าไตเติลเป็นภาษาไทยครบชุด: ความทรงจำฤดูร้อน+",
      "ฟอนต์ไทย Kodchasan (คชสาร) เรนเดอร์สระและวรรณยุกต์ 4 ชั้นตรงตำแหน่ง พร้อมแก้ขอบ Bubble, วันภาษาไทยในไดอารี่ และสีหมึกน้ำตาลเข้มบนกระดาษไดอารี่",
      "ระบบ Runtime Plugin ไม่แก้ทับไฟล์แผนที่หรือเนื้อเรื่องเดิมของเกม บรรจุเฉพาะไฟล์ภาษาไทย ฟอนต์ และปุ่มหน้าไตเติล (ไม่มีไฟล์เกมต้นฉบับหรือไฟล์ปลดเซ็นเซอร์)",
      "มีไฟล์ม็อดเสริม (ไม่บังคับ) แยกให้เลือกโหลด: HDR & GPU Fix (แก้สีซีดบนจอ HDR) และ Crisp Upscale Mod (กด F6 สลับ ON / OFF)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ SMPlus_ThaiMod_v1.0.zip (สำรองไฟล์ www/js/plugins.js เดิมไว้ก่อน)",
      "นำโฟลเดอร์ www ไปวางในโฟลเดอร์หลักของตัวเกม (ตำแหน่งเดียวกับ Game.exe) แล้วกด Replace เมื่อระบบถาม",
      "เปิด Game.exe เล่นได้ทันที (กด F4 สลับเต็มจอ)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Summer Memories\\",
    "uninstallNote": "ลบไฟล์ www/data/thai_dict.json, www/fonts/Kodchasan-Medium.ttf, www/js/plugins/MaTaReaL_ThaiMod.js และคืนค่าไฟล์สำรอง www/js/plugins.js, gamefont.css และรูปหน้าไตเติลเดิม (หรือกด Verify Files บน Steam/GOG)",
    "credits": [
      {
        "role": "Thai Localization & Runtime Plugin",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Thai Font",
        "name": "Kodchasan — Cadson Demak (SIL Open Font License 1.1)"
      },
      {
        "role": "Original Game",
        "name": "Dojin Otome / Kagura Games"
      }
    ],
    "genres": [
      "NSFW",
      "ผจญภัย",
      "RPG",
      "จำลองสถานการณ์"
    ],
    "releasedOrder": "2026-12-24",
    "nexusDownloads": 0,
    "estimatedPriceThb": 289,
    "tags": [
      "NSFW",
      "แปลภาษาไทย 100%",
      "Summer Memories+",
      "ตัวหลัก + DLC",
      "Kodchasan",
      "RPG Maker MV",
      "Steam",
      "GOG"
    ],
    "seoKeywords": [
      "Summer Memories ม็อดไทย",
      "Summer Memories+ ม็อดไทย",
      "Summer Memories แปลไทย",
      "ความทรงจำฤดูร้อน ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11746",
    "featured": true,
    "media": {
      "header": "/mods/summer-memories-plus/header.webp",
      "cover": "/mods/summer-memories-plus/cover.webp",
      "ogImage": "/mods/summer-memories-plus/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/summer-memories-plus/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Summer Memories+ โดย MaTaReaL",
          "caption": "ภาพปกม็อดภาษาไทย Summer Memories+ (ความทรงจำฤดูร้อน+) โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/summer-memories-plus/shot-01.webp",
          "alt": "หน้าไตเติลหลักภาษาไทย Summer Memories+",
          "caption": "หน้าไตเติลหลักพร้อมโลโก้ ความทรงจำฤดูร้อน+ และปุ่มภาษาไทยครบชุด",
          "tag": "Title"
        },
        {
          "src": "/mods/summer-memories-plus/shot-02.webp",
          "alt": "ฉากเปิดเรื่องบนรถภาษาไทย Summer Memories+",
          "caption": "ฉากเปิดเรื่องระหว่างเดินทาง พร้อม Bubble ข้อความไทยคมชัด",
          "tag": "Opening"
        },
        {
          "src": "/mods/summer-memories-plus/shot-03.webp",
          "alt": "ฉากพบคุณน้ามิยูกิภาษาไทย Summer Memories+",
          "caption": "กล่องข้อความคำพูดและ HUD ด้านซ้ายแปลเป็นภาษาไทยครบถ้วน",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/summer-memories-plus/shot-04.webp",
          "alt": "ฉากสนทนากับพี่ริโอะภาษาไทย Summer Memories+",
          "caption": "สำนวนบทพูดธรรมชาติตรงคาแรกเตอร์ พร้อมการจัดเรียงสระ/วรรณยุกต์ตรงตำแหน่ง",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/summer-memories-plus/shot-05.webp",
          "alt": "ฉากพบพี่ยูอิภาษาไทย Summer Memories+",
          "caption": "Bubble คำพูดและชื่อเน้นสีอ่านง่ายไม่ล้นกรอบ",
          "tag": "Story"
        },
        {
          "src": "/mods/summer-memories-plus/shot-06.webp",
          "alt": "ฉากแนะนำตัวละครหลักภาษาไทย Summer Memories+",
          "caption": "บทบรรยายภาษาไทยฟอนต์ Kodchasan คมชัดสบายตา",
          "tag": "Story"
        },
        {
          "src": "/mods/summer-memories-plus/shot-07.webp",
          "alt": "หน้าจอเล่นหลักภาษาไทย Summer Memories+",
          "caption": "วันที่ภาษาไทย (01 ส.ค. จ.), ตัวเลือก, ทักษะ, และ HUD แปลครบทุกจุด",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "Kodchasan Medium (คชสาร)",
      "translatedLines": "14,415 รายการ / 24,831 บรรทัด (100%)",
      "coveragePercent": 100,
      "engine": "RPG Maker MV (NW.js / HarfBuzz)",
      "fileSize": "1.12 MB",
      "releasedAt": "24 ธ.ค. 2026",
      "updatedAt": "24 ธ.ค. 2026",
      "supportedGamePlatform": "Steam, GOG"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1227890/",
        "steamAppId": 1227890
      },
      {
        "platform": "gog",
        "label": "GOG (PC)",
        "url": "https://www.gog.com/en/game/summer_memories_deluxe_edition"
      }
    ],
    "files": [
      {
        "id": "summer-memories-plus-v1-0",
        "fileName": "SMPlus_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Summer Memories+ ตัวหลัก + DLC (v1.0)",
        "version": "v1.0",
        "size": "1.12 MB",
        "uploadedAt": "24 ธ.ค. 2026",
        "sha256": "5a6288961eadf0835af49663b4b20ab2f248168f8fc9ea4b3420b551ff57b2e8",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/summer-memories-plus-v1.0/SMPlus_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=19k-oAHNA0HGxWcUYFE1va0ZYqStO33zv",
        "backupHost": "Google Drive",
        "installNote": "นำโฟลเดอร์ www ไปวางในโฟลเดอร์หลักของตัวเกม (ที่มี Game.exe) แล้วกด Replace"
      },
      {
        "id": "summer-memories-plus-hdrfix-v1-0",
        "fileName": "SMPlus_HDRFix_v1.0.zip",
        "label": "ม็อดเสริม (ไม่บังคับ) — HDR & GPU Fix (English)",
        "optional": true,
        "version": "v1.0",
        "size": "1 KB",
        "uploadedAt": "24 ธ.ค. 2026",
        "sha256": "6810a9ff14e4cf809c37da6290e36384629ec54e0a24b3d09d3205a82b9d158b",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/summer-memories-plus-v1.0/SMPlus_HDRFix_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1e11pESyKrB8bgC5gDHDxtgWDJqYtCGGZ",
        "backupHost": "Google Drive",
        "installNote": "นำไฟล์ package.json ไปวางทับในโฟลเดอร์หลักของตัวเกม (แก้สีซีดบนจอ HDR + เปิด GPU WebGL)"
      },
      {
        "id": "summer-memories-plus-upscale-v1-0",
        "fileName": "SMPlus_UpscaleMod_v1.0.zip",
        "label": "ม็อดเสริม (ไม่บังคับ) — Crisp Upscale Mod F6: ON/OFF (English)",
        "optional": true,
        "version": "v1.0",
        "size": "3 KB",
        "uploadedAt": "24 ธ.ค. 2026",
        "sha256": "5d90d4e3fb94410f7bbbf783c067c689e17193a2983964ba01c642b9b9eeb491",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/summer-memories-plus-v1.0/SMPlus_UpscaleMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1PcERzZbllpZaQVMh_hwhT1NAPYsoD3xg",
        "backupHost": "Google Drive",
        "installNote": "นำโฟลเดอร์ www ไปวางในโฟลเดอร์เกม แล้วเพิ่มรายการ MaTaReaL_UpscaleMod ใน www/js/plugins.js — กด F6 สลับ ON / OFF"
      }
    ]
  },
  {
    "slug": "s4u-citypunk-2011-and-love-punch",
    "modType": "thaimod",
    "gameTitle": "S4U: CITYPUNK 2011 AND LOVE PUNCH",
    "thaiTitle": "S4U: CITYPUNK 2011 AND LOVE PUNCH ม็อดภาษาไทย (ซิตี้พังก์ 2011 แอนด์ เลิฟพันช์)",
    "shortDescription": "S4U: CITYPUNK 2011 AND LOVE PUNCH (ซิตี้พังก์ 2011 แอนด์ เลิฟพันช์) - ม็อดภาษาไทย 100% แปลครบ 15,568 ข้อความ | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม S4U: CITYPUNK 2011 AND LOVE PUNCH เวอร์ชันม็อด v1.0 โดย MaTaReaL แปลครบทั้งเกมรวม 15,568 ข้อความ (ประมาณ 104,103 คำ ครบทั้ง 291 ไฟล์) โดยแปลจากต้นฉบับภาษาอังกฤษควบคู่ต้นฉบับภาษาจีน (zh-cn) เพื่อเก็บมุกตลก จังหวะบทพูด และอารมณ์แชทออนไลน์ยุค 2011 ให้ครบถ้วน ใช้ฟอนต์ไทย Chakra Petch Medium ปรับตาราง PUA ครบ 27 ตัวพร้อมระบบตัดคำอัตโนมัติและปรับความคมชัด SDFAA ให้สระ/วรรณยุกต์ไม่ลอย ไม่ซ้อนทับ แถมฟอนต์สำรองสลับใช้ได้ใน ThaiMod\\config.json ทั้ง IBM Plex Sans Thai (ไร้หัว) และ IBM Plex Sans Thai Looped (มีหัว) ทำงานผ่าน Unity Doorstop + Harmony แบบ Non-Destructive ไม่แก้ไขไฟล์ต้นฉบับของตัวเกมเลย",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งเกม (15,568 ข้อความ / ~104,103 คำ ครบทั้ง 291 ไฟล์) ครอบคลุมบทแชท เนื้อเรื่องทุกเส้นทาง โพสต์ Tico รายชื่อติดต่อ สมุดโน้ต เมนู และความสำเร็จ",
      "เทียบต้นฉบับอังกฤษ (EN) ควบคู่ต้นฉบับจีน (ZH-CN) เพื่อเก็บมุกตลก ศัพท์เฉพาะ และน้ำเสียงตัวละครอย่างเป็นธรรมชาติ",
      "ฟอนต์หลัก Chakra Petch Medium ปรับ PUA ครบ 27 ตัว + ตัดคำ ZWSP สระและวรรณยุกต์ไม่ลอย อ่านคมชัดสบายตา",
      "แถมฟอนต์สำรองเลือกสลับได้ใน ThaiMod\\config.json (IBMPlexSansThai_S4U.ttf และ IBMPlexLooped_S4U.ttf)",
      "เปลี่ยนปุ่มเลือกภาษาจาก English เป็น ภาษาไทย ทั้งหน้าเปิดเกมและหน้าตั้งค่า พร้อมแก้ป้ายไอคอนเดสก์ท็อปครบทุกโปรแกรม",
      "ทำงานผ่าน Unity Doorstop + Harmony แบบผูกตาม Key ไม่แก้ไขไฟล์ต้นฉบับของเกม ถอนการติดตั้งได้สะอาด 100%"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ S4U_Citypunk2011_ThaiMod_v1.0.zip",
      "เปิดโฟลเดอร์ S4U_ThaiMod ด้านใน แล้วคัดลอกไฟล์และโฟลเดอร์ทั้งหมดข้างใน (winhttp.dll, doorstop_config.ini และ ThaiMod) ไปวางในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ SpeakForYou.exe",
      "เปิดเกมเข้าเล่นตามปกติ แล้วเลือกภาษา ภาษาไทย (แทนช่องภาษา English เดิม)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\S4U\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของตัวเกมเพื่อคืนค่าเดิมทันที",
    "credits": [
      {
        "role": "Thai Localization & Runtime Loader",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Font",
        "name": "Chakra Petch — Cadson Demak (SIL Open Font License 1.1)"
      },
      {
        "role": "Optional Thai Fonts",
        "name": "IBM Plex Sans Thai / Looped — IBM Corp. (SIL Open Font License 1.1)"
      },
      {
        "role": "Runtime Mod Loader",
        "name": "Unity Doorstop & Lib.Harmony (MIT License)"
      },
      {
        "role": "Original Game",
        "name": "U0U Games / GCORES PUBLISHING"
      }
    ],
    "genres": [
      "นิยายภาพ",
      "จำลองสถานการณ์",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "s4u-citypunk-2011-and-love-punch",
      "metacriticScore": 78
    },
    "releasedOrder": "2026-12-24",
    "nexusDownloads": 0,
    "estimatedPriceThb": 295,
    "tags": [
      "แปลภาษาไทย 100%",
      "S4U",
      "นิยายภาพ",
      "ไซเบอร์พังก์",
      "Chakra Petch",
      "IBM Plex Sans Thai",
      "Unity Mono",
      "Steam"
    ],
    "seoKeywords": [
      "S4U ม็อดไทย",
      "S4U CITYPUNK 2011 ม็อดไทย",
      "S4U แปลไทย",
      "S4U ภาษาไทย",
      "ซิตี้พังก์ 2011 ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11734",
    "featured": true,
    "media": {
      "header": "/mods/s4u-citypunk-2011-and-love-punch/header.webp",
      "cover": "/mods/s4u-citypunk-2011-and-love-punch/cover.webp",
      "ogImage": "/mods/s4u-citypunk-2011-and-love-punch/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/s4u-citypunk-2011-and-love-punch/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย S4U: CITYPUNK 2011 AND LOVE PUNCH โดย MaTaReaL",
          "caption": "ภาพปกม็อดภาษาไทย S4U: CITYPUNK 2011 AND LOVE PUNCH โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/s4u-citypunk-2011-and-love-punch/shot-01.webp",
          "alt": "หน้าเดสก์ท็อปหลักภาษาไทย S4U",
          "caption": "หน้าเดสก์ท็อปหลักพร้อมป้ายชื่อโปรแกรมภาษาไทยครบทุกไอคอน",
          "tag": "Desktop"
        },
        {
          "src": "/mods/s4u-citypunk-2011-and-love-punch/shot-02.webp",
          "alt": "หน้าต่างตั้งค่าภาษาไทย S4U",
          "caption": "หน้าตั้งค่าภาษาไทยคมชัดครบทุกตัวเลือก เปลี่ยนปุ่มภาษาเป็น ภาษาไทย",
          "tag": "Settings"
        },
        {
          "src": "/mods/s4u-citypunk-2011-and-love-punch/shot-03.webp",
          "alt": "บทบรรยายเปิดเรื่องภาษาไทย S4U",
          "caption": "กล่องซับเปิดเรื่องพร้อมไฮไลต์สีส้มและสระ/วรรณยุกต์เรียงสวยไม่ลอย",
          "tag": "Story"
        },
        {
          "src": "/mods/s4u-citypunk-2011-and-love-punch/shot-04.webp",
          "alt": "กล่องแชทสอนพิมพ์กับนิลภาษาไทย S4U",
          "caption": "หน้าต่างแชทพร้อมไอคอนคีย์บอร์ด/Enter และระบบตัดคำอัตโนมัติ",
          "tag": "Chat"
        },
        {
          "src": "/mods/s4u-citypunk-2011-and-love-punch/shot-05.webp",
          "alt": "หน้าต่างสมุดโน้ตย้อนอ่านบทคิดในใจ S4U",
          "caption": "สมุดโน้ตย้อนอ่านบทคิดในใจ ฟอนต์ Chakra Petch อ่านลื่นสบายตา",
          "tag": "Notepad"
        },
        {
          "src": "/mods/s4u-citypunk-2011-and-love-punch/shot-06.webp",
          "alt": "แชทรับงานลูกค้าฮอลลี่และดยุคภาษาไทย S4U",
          "caption": "สำนวนแชทภาษาไทยเป็นธรรมชาติตรงคาแรกเตอร์และอารมณ์ยุค 2011",
          "tag": "Dialogue"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "Chakra Petch Medium (+ สำรอง IBM Plex Sans Thai)",
      "translatedLines": "15,568 ข้อความ / ~104,103 คำ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 2022.3 Mono (Doorstop + Harmony)",
      "fileSize": "1.26 MB",
      "releasedAt": "24 ธ.ค. 2026",
      "updatedAt": "24 ธ.ค. 2026",
      "supportedGamePlatform": "Steam"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2612700/",
        "steamAppId": 2612700
      }
    ],
    "files": [
      {
        "id": "s4u-citypunk-2011-and-love-punch-v1-0",
        "fileName": "S4U_Citypunk2011_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — S4U: CITYPUNK 2011 AND LOVE PUNCH (v1.0)",
        "version": "v1.0",
        "size": "1.26 MB",
        "uploadedAt": "24 ธ.ค. 2026",
        "sha256": "a7ada305ac00129fe523fbd050e6b8a5a5c652f4eee45d0c911df720ff97d76f",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/s4u-citypunk-2011-and-love-punch-v1.0/S4U_Citypunk2011_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1RX2ZPCNMCoRUREnE2gxbZg31Wa6WM9H8",
        "backupHost": "Google Drive",
        "installNote": "เปิดโฟลเดอร์ S4U_ThaiMod ด้านใน แล้วนำไฟล์ทั้งหมดไปวางในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ SpeakForYou.exe จากนั้นเลือกภาษา ภาษาไทย"
      }
    ]
  },
  {
    "slug": "wrestlequest",
    "modType": "thaimod",
    "gameTitle": "WrestleQuest",
    "thaiTitle": "WrestleQuest ม็อดภาษาไทย",
    "shortDescription": "WrestleQuest - ม็อดภาษาไทย 100% แปลครบ 13,728 ข้อความ ฟอนต์เรโทร 2 สไตล์ | รองรับ : Steam, Epic Games, GOG",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม WrestleQuest เวอร์ชันม็อด v1.0 (รองรับทั้ง Steam, Epic Games Store และ GOG ที่ใช้โครงสร้างโฟลเดอร์ Unity Mono เดียวกัน) โดย MaTaReaL แปลครบทั้งเกมรวม 13,728 ข้อความ (ประมาณ 140,556 คำ / 13,177 คีย์ไม่ซ้ำ) ครอบคลุมบทสนทนาเนื้อเรื่องหลัก ภารกิจรอง โปรโมมวยปล้ำ เมนู UI ไอเทม อุปกรณ์ ท่าไม้ตาย และความสำเร็จ เก็บงานสำนวนละเอียดแยกตามคาแรกเตอร์จริง ทั้งเพศ อายุ ลำดับชั้นความสัมพันธ์ และคำพูดติดปาก ดัดมุกตลก โปรโมมวยปล้ำ คำคล้องจอง และฉากครอบครัวให้ได้อารมณ์ธรรมชาติแบบภาษาพูดไทยจริง จับคู่ฟอนต์ไทยเรโทร 2 สไตล์ให้ใกล้ต้นฉบับที่สุด: FC Friday Medium (ฟอนต์หลัก/บทพูด แทน Limerick-ExtraBold) และ TA 8 bit (ฟอนต์พิกเซล/ป้ายชื่อ แทน BUD Pixel / Upheaval TT) พร้อมปรับ PUA และ ZWSP/WJ สระและวรรณยุกต์ไม่ลอย ทำงานผ่าน Unity Doorstop + Harmony แบบไม่แก้ไขไฟล์ต้นฉบับของตัวเกมเลย",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งเกม (13,728 ข้อความ / ~140,556 คำ / 13,177 คีย์ไม่ซ้ำ) ครอบคลุมเนื้อเรื่องหลัก เควสต์รอง โปรโม ไอเทม ท่าไม้ตาย UI และความสำเร็จ",
      "เก็บงานคาแรกเตอร์ สรรพนาม เพศ อายุ และลำดับชั้นความสัมพันธ์แยกตามตัวละครจริง พร้อมอ้างอิงสคริปต์ญี่ปุ่นและบริบทฉากจริง",
      "ดัดมุกตลก โปรโมมวยปล้ำ คำคล้องจอง และฉากดราม่าครอบครัวเป็นภาษาพูดไทยที่เป็นธรรมชาติ",
      "ฟอนต์ไทยเรโทร 2 สไตล์ใกล้เคียงต้นฉบับ: FC Friday Medium (แทน Limerick-ExtraBold) และ TA 8 bit (แทน BUD Pixel / Upheaval TT)",
      "ปรับจูน PUA + ZWSP/WJ และความสูงบรรทัดป้องกันสระลอย วรรณยุกต์ซ้อน หรือตัดขอบบน",
      "ทำงานผ่าน Unity Doorstop + Harmony แบบ Non-Destructive ไม่แก้ไขไฟล์ต้นฉบับของเกม ถอนการติดตั้งได้สะอาด 100%"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ WQ_ThaiMod_v1.0.zip",
      "เปิดโฟลเดอร์ WrestleQuest ด้านใน แล้วคัดลอกไฟล์และโฟลเดอร์ทั้งหมดข้างใน (winhttp.dll, doorstop_config.ini และ ThaiMod) ไปวางในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ WrestleQuest.exe",
      "เปิดเกมเข้าเล่นตามปกติ ตัวเกมจะแสดงผลเป็นภาษาไทยอัตโนมัติ"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\WrestleQuest\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของตัวเกมเพื่อคืนค่าเดิมทันที",
    "credits": [
      {
        "role": "Thai Localization & Runtime Loader",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Primary Thai Font",
        "name": "FC Friday — Fontcraft (Jutipong Poosumas, Non-Commercial Free)"
      },
      {
        "role": "Pixel Thai Font",
        "name": "TA 8 bit — TA Font (Taweechai Assawarangsitsang, Non-Commercial Free)"
      },
      {
        "role": "Runtime Mod Loader",
        "name": "Unity Doorstop & Harmony (MIT License)"
      },
      {
        "role": "Original Game",
        "name": "Mega Cat Studios / Skybound Games"
      }
    ],
    "genres": [
      "RPG",
      "ผจญภัย",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "wrestlequest",
      "metacriticScore": 69,
      "openCriticScore": 69,
      "openCriticTier": "Fair"
    },
    "releasedOrder": "2026-12-23",
    "nexusDownloads": 0,
    "estimatedPriceThb": 590,
    "tags": [
      "แปลภาษาไทย 100%",
      "WrestleQuest",
      "RPG",
      "มวยปล้ำ",
      "FC Friday",
      "TA 8 bit",
      "Unity Mono",
      "Steam",
      "Epic Games",
      "GOG"
    ],
    "seoKeywords": [
      "WrestleQuest ม็อดไทย",
      "WrestleQuest แปลไทย",
      "WrestleQuest ภาษาไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11714",
    "featured": true,
    "media": {
      "header": "/mods/wrestlequest/header.webp",
      "cover": "/mods/wrestlequest/cover.webp",
      "ogImage": "/mods/wrestlequest/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/wrestlequest/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย WrestleQuest โดย MaTaReaL",
          "caption": "ภาพปกม็อดภาษาไทย WrestleQuest โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/wrestlequest/shot-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทย WrestleQuest",
          "caption": "หน้าเมนูหลักภาษาไทยครบทุกปุ่ม ฟอนต์ FC Friday Medium คมชัดเรืองแสงเข้าธีมเกม",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/wrestlequest/shot-02.webp",
          "alt": "บทบรรยายเปิดเรื่องภาษาไทย WrestleQuest",
          "caption": "กล่องบทสนทนาจับคู่ฟอนต์พิกเซล TA 8 bit (ชื่อผู้พูด) + FC Friday Medium (บทพูด)",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/wrestlequest/shot-03.webp",
          "alt": "ฉากตำนานเจฟฟ์ แจร์เร็ตต์ ภาษาไทย WrestleQuest",
          "caption": "ฉากรูปปั้นตำนานมวยปล้ำ สระและวรรณยุกต์เรียงสวยไม่ลอย ไม่ซ้อนทับ",
          "tag": "Cutscene"
        },
        {
          "src": "/mods/wrestlequest/shot-04.webp",
          "alt": "ฉากสตูดิโอพอดแคสต์ภาษาไทย WrestleQuest",
          "caption": "บทบรรยายและจังหวะสำนวนภาษาไทยที่เข้ากับเนื้อเรื่องเกม",
          "tag": "Story"
        },
        {
          "src": "/mods/wrestlequest/shot-05.webp",
          "alt": "แรนดี้ ซานโตส ในห้องล็อกเกอร์ภาษาไทย WrestleQuest",
          "caption": "คาแรกเตอร์และคำพูดติดปากเฉพาะตัวละครในเกม",
          "tag": "Character"
        },
        {
          "src": "/mods/wrestlequest/shot-06.webp",
          "alt": "แผนที่โลกและป้ายชื่อสถานที่ภาษาไทย WrestleQuest",
          "caption": "ป้ายสถานที่และปุ่มควบคุมแผนที่ภาษาไทยครบถ้วน",
          "tag": "World Map"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "FC Friday Medium + TA 8 bit",
      "translatedLines": "13,728 ข้อความ / ~140,556 คำ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 2021.3 Mono (Doorstop + Harmony)",
      "fileSize": "1.60 MB",
      "releasedAt": "23 ธ.ค. 2026",
      "updatedAt": "23 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / Epic Games / GOG"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1867510/",
        "steamAppId": 1867510
      },
      {
        "platform": "epic",
        "label": "Epic Games Store",
        "url": "https://store.epicgames.com/th/p/wrestlequest"
      },
      {
        "platform": "gog",
        "label": "GOG (PC)",
        "url": "https://www.gog.com/en/game/wrestlequest"
      }
    ],
    "files": [
      {
        "id": "wrestlequest-v1-0",
        "fileName": "WQ_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — WrestleQuest (v1.0)",
        "version": "v1.0",
        "size": "1.60 MB",
        "uploadedAt": "23 ธ.ค. 2026",
        "sha256": "3d6c4bd9cac617eb71483375b347baad5d96b23bb90ced9bf54302032d60cee4",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/wrestlequest-v1.0/WQ_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1C_iyD_NY_1dVz_3kDKPr24wWEVasp9Aa",
        "backupHost": "Google Drive",
        "installNote": "เปิดโฟลเดอร์ WrestleQuest ด้านใน แล้วนำไฟล์ทั้งหมดไปวางในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ WrestleQuest.exe"
      }
    ]
  },
  {
    "slug": "loan-shark",
    "modType": "thaimod",
    "gameTitle": "Loan Shark",
    "thaiTitle": "Loan Shark ม็อดภาษาไทย (โลน ชาร์ก)",
    "shortDescription": "Loan Shark (โลน ชาร์ก) - ม็อดภาษาไทย 100% แปลครบ 2,398 ข้อความ | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Loan Shark (โลน ชาร์ก) โดย MaTaReaL แปลครบทั้ง 37 ไฟล์บทสนทนาและเมนู (2,398 ข้อความ / 2,090 ข้อความไม่ซ้ำ) ครอบคลุมทุกฉากจบ รวมถึงอัปเดต Hooked Edition (ฉากจบ Cruciani ทั้ง 3 แบบ, กัปตัน และมาร์กิพลายเออร์) และแปลข้อความ UI ที่ฝังตายตัวในเกมครบถ้วน (Pause / Resume, ตั้งค่า, หน้าโหลดฉาก, สมุดบันทึกปลา และเครดิต) สำนวนไทยสไตล์ซับหนังมาเฟีย-สยองขวัญ เป็นธรรมชาติ มาพร้อมโลโก้เกมภาษาไทยทับศัพท์ \"โลน ชาร์ก\" ฟอนต์ Maitree Bold ที่ปรับจูนระยะวรรณยุกต์ชั้น 2 (90 UPM) ไม่ซ้อนทับกัน ฝังจุดตัดคำไทย (ZWSP/WJ) ป้องกันคำขาดกลางบรรทัด และแก้บั๊กกล่องข้อความ Dialogic ค้างทับหน้าเมนูหลัก ทำงานแบบ Overlay ไม่แก้ไขไฟล์ Loan Shark.exe ต้นฉบับ ถอนการติดตั้งได้สะอาด 100%",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้ง 37 ไฟล์บทสนทนาและเมนู (2,398 ข้อความ / 2,090 ข้อความไม่ซ้ำ) — สำนวนซับหนังมาเฟีย-สยองขวัญเป็นธรรมชาติ",
      "ครอบคลุมครบทุกฉากจบ รวมถึงอัปเดต Hooked Edition (Cruciani 3 ฉากจบ, กัปตัน และมาร์กิพลายเออร์)",
      "แปลข้อความ UI ที่ฝังตายตัวในเกมครบ (Pause, Resume, Restart, Options, Loading Screen, Fish Catch และ Credits)",
      "เปลี่ยนโลโก้หน้าหลักเป็นภาษาไทยทับศัพท์ \"โลน ชาร์ก\" สไตล์ลายเส้นหยาบคู่หัวฉลามต้นฉบับ",
      "ฟอนต์ไทย Maitree Bold ปรับจูนระยะวรรณยุกต์ชั้น 2 (90 UPM) + ฝัง ZWSP/WJ ตัดคำไทยไม่ฉีกกลางคำ",
      "แก้บั๊กกล่องข้อความ Dialogic ค้างทับหน้าเมนูหลักเมื่อกดออกระหว่างฉากเปิดเรื่อง",
      "ติดตั้งแบบ Non-Destructive Overlay ไม่แก้ไขไฟล์ Loan Shark.exe ต้นฉบับ ปลอดภัยข้ามแพตช์ย่อย"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ LoanShark_TH_v1.0.zip",
      "เปิดโฟลเดอร์ Loan Shark ข้างใน แล้วนำไฟล์ทั้ง 3 ไฟล์ (LoanShark_TH.pck, thai_loader.gd และ override.cfg) ไปวางในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ Loan Shark.exe",
      "เปิดเกมเข้าเล่นได้ทันที ม็อดจะโหลดภาษาไทยแทนที่ช่องภาษาอังกฤษให้อัตโนมัติ"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Loan Shark\\",
    "uninstallNote": "ลบเฉพาะไฟล์ LoanShark_TH.pck, thai_loader.gd และ override.cfg ออกจากโฟลเดอร์หลักของตัวเกมเพื่อคืนค่าเดิมทันที",
    "credits": [
      {
        "role": "Thai Localization, Logo & Loader",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Thai Font",
        "name": "Maitree — Cadson Demak (SIL OFL 1.1)"
      },
      {
        "role": "Original Game",
        "name": "Studio Ortica"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-22",
    "nexusDownloads": 0,
    "estimatedPriceThb": 95,
    "tags": [
      "แปลภาษาไทย 100%",
      "Loan Shark",
      "โลน ชาร์ก",
      "โลโก้ภาษาไทย",
      "Maitree",
      "Godot 4",
      "Steam"
    ],
    "seoKeywords": [
      "Loan Shark ม็อดไทย",
      "Loan Shark แปลไทย",
      "โลน ชาร์ก ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/3?game_id=11545",
    "featured": true,
    "media": {
      "header": "/mods/loan-shark/header.webp",
      "cover": "/mods/loan-shark/cover.webp",
      "ogImage": "/mods/loan-shark/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/loan-shark/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Loan Shark (โลน ชาร์ก)",
          "caption": "ภาพปกม็อดภาษาไทย Loan Shark (โลน ชาร์ก) โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/loan-shark/ss-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทย Loan Shark พร้อมโลโก้โลน ชาร์ก",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ \"โลน ชาร์ก\" ปุ่มภาษาไทย และตรา MaTaReaL",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/loan-shark/ss-02.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Loan Shark",
          "caption": "หน้าตั้งค่าภาษาไทยครบทุกหัวข้อ ฟอนต์ Maitree Bold อ่านคมชัด",
          "tag": "Settings"
        },
        {
          "src": "/mods/loan-shark/ss-03.webp",
          "alt": "ฉากเปิดเรื่องภาษาไทย Loan Shark",
          "caption": "ฉากเปิดเรื่องสีแดง-ขาว ตัดบรรทัดไทยสมดุล สระและวรรณยุกต์ไม่ซ้อนทับ",
          "tag": "Intro"
        },
        {
          "src": "/mods/loan-shark/ss-04.webp",
          "alt": "หน้าจอบนเรือและหนี้สินภาษาไทย Loan Shark",
          "caption": "หน้าจอในเรือแสดงหนี้สินและสถานะเครื่องยนต์ปกติภาษาไทยครบถ้วน",
          "tag": "HUD"
        },
        {
          "src": "/mods/loan-shark/ss-05.webp",
          "alt": "บันทึกการตกปลาภาษาไทย Loan Shark",
          "caption": "ข้อความบรรยายและบันทึกการตกปลาภาษาไทย อ่านง่ายเข้ากับบรรยากาศเกม",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/loan-shark/ss-06.webp",
          "alt": "บทสนทนาและตัวเลือกภาษาไทยกับปลาพูดได้ใน Loan Shark",
          "caption": "บทสนทนาและตัวเลือกภาษาไทยสำนวนซับหนังมาเฟีย-สยองขวัญ",
          "tag": "Dialogue"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "Maitree Bold (SIL OFL 1.1)",
      "translatedLines": "2,398 ข้อความ / 14,196 คำ (100%)",
      "coveragePercent": 100,
      "engine": "Godot 4.4.1 (PCK Overlay)",
      "fileSize": "286 KB",
      "releasedAt": "22 ธ.ค. 2026",
      "updatedAt": "22 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (Build 20370506)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3751730/",
        "steamAppId": 3751730
      },
      {
        "platform": "xbox",
        "label": "Xbox Series X|S / One",
        "url": "https://www.xbox.com/th-th/Search?q=Loan%20Shark"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/th-th/search/Loan%20Shark"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch",
        "url": "https://www.nintendo.com/us/search/#q=Loan+Shark"
      }
    ],
    "files": [
      {
        "id": "loan-shark-v1-0",
        "fileName": "LoanShark_TH_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Loan Shark (v1.0)",
        "version": "v1.0",
        "size": "286 KB",
        "uploadedAt": "22 ธ.ค. 2026",
        "sha256": "05272408d08add85117d038aad67fec8edc0ad61a7dd9ce505d797dfb359e7f1",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/loan-shark-v1.0/LoanShark_TH_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1PBvYrFhUikhpiKdo8XuWK7cLt6pTsMUw",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์ ZIP แล้วนำไฟล์ 3 ไฟล์ในโฟลเดอร์ Loan Shark ไปวางในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ Loan Shark.exe"
      }
    ]
  },
  {
    "slug": "cato-buttered-cat",
    "modType": "thaimod",
    "gameTitle": "CATO: Buttered Cat",
    "thaiTitle": "CATO: Buttered Cat ม็อดภาษาไทย (แคทโตะ: แมวขนมปังเนย)",
    "shortDescription": "CATO: Buttered Cat (แคทโตะ: แมวขนมปังเนย) - ม็อดภาษาไทย 100% แปลครบ 565 ข้อความ พร้อมโลโก้ไทย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม CATO: Buttered Cat (แคทโตะ: แมวขนมปังเนย) โดย MaTaReaL รองรับเวอร์ชันล่าสุด v1.3.913 (Steam) แปลครบทุกข้อความ 565/565 ข้อความ (4,136 คำ) ครอบคลุมเมนูหลัก หน้าตั้งค่า ปุ่มควบคุม วิธีเล่น บทสนทนาในเกม คำอธิบายสกิน ความสำเร็จ และระบบรหัสย้ายเซฟ อ้างอิงทั้งต้นฉบับภาษาอังกฤษและภาษาจีนเพื่อให้มุกตลกและน้ำเสียงตัวละครเป็นธรรมชาติ มาพร้อมโลโก้หน้าหลักภาษาไทย \"แคทโตะ\" สไตล์พิกเซล 3 มิติสีเหลือง-ส้มตรงตามต้นฉบับ ใช้ฟอนต์พิกเซลไทย ZF #2ndPixelus ปรับแต่ง PUA ครบ 27 ตัว หมดปัญหาสระลอยหรือวรรณยุกต์ซ้อน และทำงานแบบ Runtime Hook (Unity Doorstop + Harmony) ไม่แก้ไขไฟล์ต้นฉบับของเกมแม้แต่ไฟล์เดียว",
    "features": [
      "แปลภาษาไทยครบ 100% (565/565 ข้อความ / 4,136 คำ) — ทั้งเมนูหลัก ตั้งค่า ปุ่มควบคุม วิธีเล่น บทสนทนา คำอธิบายสกิน ความสำเร็จ และรหัสย้ายเซฟ",
      "อ้างอิงทั้งต้นฉบับภาษาอังกฤษและภาษาจีน เพื่อคงมุกตลกและอารมณ์ตัวละครอย่างเป็นธรรมชาติ",
      "เปลี่ยนโลโก้หน้าหลักเป็นภาษาไทย \"แคทโตะ\" สไตล์พิกเซล 3 มิติสีเหลือง-ส้ม พร้อมหูแมวตรงตามต้นฉบับ",
      "ใช้ฟอนต์พิกเซลไทย ZF #2ndPixelus ปรับแต่ง PUA ครบ 27 ตัว + 0-width ZWSP อ่านคมชัดเข้ากับงานภาพ Pixel Art",
      "รองรับตัวเกม CATO: Buttered Cat เวอร์ชัน v1.3.913 (Steam)",
      "ติดตั้งแบบ Non-Destructive (Unity Doorstop + Harmony) ไม่แก้ไขไฟล์ต้นฉบับของเกม ถอนการติดตั้งได้สะอาด 100%"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ CATO_ThaiMod_v1.0.zip",
      "เปิดโฟลเดอร์ CATO_ThaiMod ข้างใน แล้วนำไฟล์และโฟลเดอร์ทั้งหมด (winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod) ไปวางในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ CATO.exe",
      "เปิดเกมเข้าเล่นได้ทันที (ใช้ช่องภาษา English ซึ่งถูกเปลี่ยนเป็น ภาษาไทย (Thai) เรียบร้อยแล้ว)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\CATO\\",
    "uninstallNote": "ลบเฉพาะไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของตัวเกมเพื่อคืนค่าเดิมทันที",
    "credits": [
      {
        "role": "Thai Localization, Logo & Plugin",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Thai Pixel Font",
        "name": "ZF #2ndPixelus (f0nt.com)"
      },
      {
        "role": "Logo Base Font",
        "name": "Mitr — Cadson Demak (SIL OFL 1.1)"
      },
      {
        "role": "Original Game",
        "name": "Team Woll"
      }
    ],
    "genres": [
      "ไขปริศนา",
      "แพลตฟอร์มเมอร์",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-22",
    "nexusDownloads": 0,
    "estimatedPriceThb": 239,
    "tags": [
      "แปลภาษาไทย 100%",
      "CATO: Buttered Cat",
      "แคทโตะ: แมวขนมปังเนย",
      "โลโก้ภาษาไทย",
      "ZF #2ndPixelus",
      "Unity",
      "Steam"
    ],
    "seoKeywords": [
      "CATO ม็อดไทย",
      "CATO Buttered Cat ม็อดไทย",
      "CATO แปลไทย",
      "แคทโตะ แมวขนมปังเนย ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11684",
    "featured": true,
    "media": {
      "header": "/mods/cato-buttered-cat/header.webp",
      "cover": "/mods/cato-buttered-cat/cover.webp",
      "ogImage": "/mods/cato-buttered-cat/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/cato-buttered-cat/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย CATO: Buttered Cat (แคทโตะ: แมวขนมปังเนย)",
          "caption": "ภาพปกม็อดภาษาไทย CATO: Buttered Cat (แคทโตะ: แมวขนมปังเนย) โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/cato-buttered-cat/ss-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทย CATO พร้อมโลโก้แคทโตะ",
          "caption": "หน้าเมนูหลักพร้อมโลโก้พิกเซล \"แคทโตะ\" และปุ่มภาษาไทยครบทุกเมนู",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/cato-buttered-cat/ss-02.webp",
          "alt": "หน้าตั้งค่าภาษาไทย CATO",
          "caption": "หน้าตั้งค่าภาษาไทย ฟอนต์พิกเซล ZF #2ndPixelus อ่านง่ายคมชัด",
          "tag": "Settings"
        },
        {
          "src": "/mods/cato-buttered-cat/ss-03.webp",
          "alt": "หน้าตั้งค่าปุ่มกดภาษาไทย CATO",
          "caption": "หน้าตั้งค่าปุ่มควบคุมคีย์บอร์ดและจอยเกมแปลไทยครบทุกปุ่ม",
          "tag": "Controls"
        },
        {
          "src": "/mods/cato-buttered-cat/ss-04.webp",
          "alt": "หน้าสอนเล่นแมวเดินภาษาไทย CATO",
          "caption": "ข้อความสอนการบังคับในเกม (แมวเดิน) พร้อมไอคอนปุ่มกดต้นฉบับ",
          "tag": "Tutorial"
        },
        {
          "src": "/mods/cato-buttered-cat/ss-05.webp",
          "alt": "หน้าสอนเล่นขนมปังโดดภาษาไทย CATO",
          "caption": "ข้อความสอนการกระโดดขนมปังเนย อ่านชัดเจนเข้ากับบรรยากาศเกม",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/cato-buttered-cat/ss-06.webp",
          "alt": "บทสนทนาภาษาไทยเปิดเกม CATO",
          "caption": "บทสนทนาภาษาไทยสำนวนธรรมชาติ น่ารัก กวน ขี้เล่น ไร้สระลอย",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/cato-buttered-cat/ss-07.webp",
          "alt": "บทสนทนาภาษาไทยฉากรูปปั้น CATO",
          "caption": "ตัวอย่างบทพูดระหว่างการผจญภัย คมชัดทุกสระและวรรณยุกต์",
          "tag": "Dialogue"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "ZF #2ndPixelus (f0nt.com)",
      "translatedLines": "565 ข้อความ / 4,136 คำ (100%)",
      "coveragePercent": 100,
      "engine": "Unity Mono (Doorstop + Harmony)",
      "fileSize": "823 KB",
      "releasedAt": "22 ธ.ค. 2026",
      "updatedAt": "22 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (v1.3.913)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1999520/",
        "steamAppId": 1999520
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/th-th/search/CATO%20Buttered%20Cat"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch",
        "url": "https://www.nintendo.com/us/search/#q=CATO+Buttered+Cat"
      }
    ],
    "files": [
      {
        "id": "cato-buttered-cat-v1-0",
        "fileName": "CATO_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — CATO: Buttered Cat (v1.0)",
        "version": "v1.0",
        "size": "823 KB",
        "uploadedAt": "22 ธ.ค. 2026",
        "sha256": "d85ac43e2cda082e630747fce49fdb3169631fa790c68e4da3561a70c7e624fb",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/cato-buttered-cat-v1.0/CATO_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1n8iINSG0v2R0lvWste83fyNloiPdGEbU",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์ ZIP แล้วนำไฟล์ทั้งหมดในโฟลเดอร์ CATO_ThaiMod ไปวางในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ CATO.exe"
      }
    ]
  },
  {
    "slug": "subliminal",
    "modType": "thaimod",
    "gameTitle": "Subliminal",
    "thaiTitle": "Subliminal ม็อดภาษาไทย (ใต้จิตสำนึก)",
    "shortDescription": "Subliminal (ใต้จิตสำนึก) - ม็อดภาษาไทย 100% แปลครบ 835 ข้อความ พร้อมโลโก้ไทย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Subliminal: Episode 1 (ใต้จิตสำนึก) โดย MaTaReaL รองรับเวอร์ชันล่าสุด v1.0.9.3 (Steam Build 27485210) แปลครบทุกข้อความ 835/835 ข้อความ (7,301 คำ) ครอบคลุมหน้า Title, เมนูหลัก, การตั้งค่า, คำอธิบายกราฟิก, Achievement, ของสะสม และคำบรรยาย/ซับไตเติลทั้งเกม พร้อมเปลี่ยนโลโก้หน้า Title และหน้า Pause เป็นภาษาไทย \"ใต้จิตสำนึก\" ที่ยังคงเอฟเฟกต์ CRT และ Glitch ครบถ้วน ใช้ฟอนต์ IBM Plex Sans Thai ผสานอักษรละตินต้นฉบับ (SixCaps / Oswald / Spot / Akshar) อ่านง่าย สระไม่ลอย ข้อความอังกฤษไม่ซ้อน และติดตั้งแบบไม่แก้ไขไฟล์ต้นฉบับของเกม (Non-Destructive ผ่าน ~mods)",
    "features": [
      "แปลข้อความในเกมครบ 100% (835/835 ข้อความ / 7,301 คำ) — ครอบคลุมหน้า Title, เมนูหลัก, การตั้งค่า, คำอธิบายกราฟิก, Achievement, ของสะสม และคำบรรยาย/ซับไตเติลทั้งเกม",
      "ปรับสำนวนภาษาไทยให้เข้ากับบรรยากาศสยองขวัญจิตวิทยาและลิมินัลสเปซ ถ่ายทอดโทนเสียงบรรยายมโนธรรมได้อย่างเป็นธรรมชาติ",
      "เปลี่ยนโลโก้หน้า Title และหน้า Pause เป็นภาษาไทย \"ใต้จิตสำนึก\" พร้อมคงเอฟเฟกต์ CRT และ Glitch ทีละตัวอักษรครบถ้วน",
      "ใช้ฟอนต์ IBM Plex Sans Thai ผสานกับอักษรละตินต้นฉบับ (SixCaps / Oswald / Spot / Akshar) อ่านง่าย สระและวรรณยุกต์ไม่ลอย ข้อความอังกฤษไม่ซ้อน",
      "รองรับตัวเกม Subliminal: Episode 1 เวอร์ชัน v1.0.9.3 (Steam Build 27485210) และไม่แก้ไขไฟล์ต้นฉบับของเกม",
      "ติดตั้งและถอนการติดตั้งได้สะอาด 100% ผ่านโฟลเดอร์ ~mods (UE5 IoStore ครบชุด 3 ไฟล์)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Subliminal_EP1_ThaiMod_v1.0.zip",
      "นำโฟลเดอร์ Subliminal ไปวางทับในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ Subliminal.exe (ข้ามไฟล์ README.txt และ OFL_FONT_LICENSE.txt)",
      "เปิดเกมและใช้งานภาษาข้อความเริ่มต้น (English ซึ่งถูกแปลเป็นภาษาไทยแล้ว) ได้ทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Subliminal\\\\",
    "uninstallNote": "ลบเฉพาะไฟล์ Subliminal_TH_Full_P.pak, Subliminal_TH_Full_P.utoc และ Subliminal_TH_Full_P.ucas ออกจากโฟลเดอร์ Subliminal\\Content\\Paks\\~mods เพื่อคืนค่าเดิมทันที",
    "credits": [
      {
        "role": "Thai Localization, Logo & Font Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Thai Font",
        "name": "IBM Plex Sans Thai (SIL OFL 1.1)"
      },
      {
        "role": "Original Game",
        "name": "Accidental Studios"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-22",
    "nexusDownloads": 0,
    "estimatedPriceThb": 220,
    "tags": [
      "แปลภาษาไทย 100%",
      "Subliminal",
      "ใต้จิตสำนึก",
      "โลโก้ภาษาไทย",
      "IBM Plex Sans Thai",
      "Unreal Engine 5",
      "Steam"
    ],
    "seoKeywords": [
      "Subliminal ม็อดไทย",
      "Subliminal แปลไทย",
      "Subliminal ม็อดภาษาไทย",
      "ใต้จิตสำนึก ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/subliminal/mods/15",
    "featured": true,
    "media": {
      "header": "/mods/subliminal/header.webp",
      "cover": "/mods/subliminal/cover.webp",
      "ogImage": "/mods/subliminal/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/subliminal/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Subliminal (ใต้จิตสำนึก)",
          "caption": "ภาพปกม็อดภาษาไทย Subliminal (ใต้จิตสำนึก) โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/subliminal/ss-01.webp",
          "alt": "หน้า Title ภาษาไทย Subliminal พร้อมโลโก้ใต้จิตสำนึก",
          "caption": "หน้า Title ภาษาไทยพร้อมโลโก้ \"ใต้จิตสำนึก\" และเอฟเฟกต์ CRT ครบถ้วน",
          "tag": "Title"
        },
        {
          "src": "/mods/subliminal/ss-02.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Subliminal",
          "caption": "หน้าตั้งค่าภาษาไทยครบทุกแท็บ ฟอนต์ IBM Plex Sans Thai คมชัดอ่านง่าย",
          "tag": "Settings"
        },
        {
          "src": "/mods/subliminal/ss-03.webp",
          "alt": "หน้าความสำเร็จ Achievements ภาษาไทย Subliminal",
          "caption": "หน้าความสำเร็จ (Achievements) แปลไทยครบทุกรายการ",
          "tag": "Achievements"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "IBM Plex Sans Thai (SIL OFL 1.1)",
      "translatedLines": "835 ข้อความ / 7,301 คำ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5 (IoStore .pak/.utoc/.ucas)",
      "fileSize": "2.32 MB",
      "releasedAt": "22 ธ.ค. 2026",
      "updatedAt": "22 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (v1.0.9.3 / Build 27485210)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2300840/",
        "steamAppId": 2300840
      }
    ],
    "files": [
      {
        "id": "subliminal-v1-0",
        "fileName": "Subliminal_EP1_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Subliminal (v1.0)",
        "version": "v1.0",
        "size": "2.32 MB",
        "uploadedAt": "22 ธ.ค. 2026",
        "sha256": "1e7c0a2a2961ecec1e52189f0a249ba449fe1e9d2dc5083e4b7de1a490a7b8ec",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/subliminal-v1.0/Subliminal_EP1_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=15mpPB9MfidNYBqCQiYWwNcHliSyVcMre",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์ ZIP แล้วนำโฟลเดอร์ Subliminal ไปวางทับในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ Subliminal.exe จากนั้นเปิดเกมได้เลย"
      }
    ]
  },
  {
    "slug": "potato-please",
    "modType": "thaimod",
    "gameTitle": "Potato Please",
    "thaiTitle": "Potato Please ม็อดภาษาไทย (ขอมันฝรั่งหน่อย!)",
    "shortDescription": "Potato Please (ขอมันฝรั่งหน่อย!) - ม็อดภาษาไทย 100% แปลครบ 1,588 รายการ พร้อมโลโก้ไทย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทย 100% สำหรับเกม Potato Please (ขอมันฝรั่งหน่อย!) โดย MaTaReaL รองรับเวอร์ชันล่าสุด v1.1.1 (Steam Build 27472095 — รวมอัปเดต Co-op และอีเวนต์หัวหอมแล้ว) แปลครบทั้ง 1,588 รายการ (12,302 คำ) ครอบคลุม UI, ตั้งค่า, อัปเกรดกรมพลาธิการ, เควสต์, สมุดแรงงาน, กะอิสระ, Co-op, จดหมายทั้งหมด 93 ฉบับ, ซับไตเติล และฉากจบ พร้อมโลโก้ไทย \"ขอมันฝรั่งหน่อย!\" สไตล์กระดาษ/ปูนโซเวียตผุพัง ฟอนต์ไทยปรีดี (Pridi) ปรับแต่ง PUA ไม่ลอยไม่ซ้อน และแก้บั๊กปุ่มคำแนะนำคีย์บอร์ดไทยเกษมณี ติดตั้งแบบไม่แก้ไขไฟล์ต้นฉบับของเกม (Non-Destructive ผ่าน BepInEx 6 IL2CPP)",
    "features": [
      "แปลครบ 100% (1,588 รายการ / 12,302 คำ) — ทั้งตาราง UI และ Subtitles ครอบคลุมจดหมายทั้ง 93 ฉบับ ประกาศกระทรวง และฉากจบทั้งหมด",
      "สำนวนแยกตามบริบทและบุคลิก: จดหมายจากลูกชาย (พาเวล) เน้นความอบอุ่นกินใจ ส่วนประกาศกรมกองคงความเสียดสีหน้าตายสไตล์ค่ายโซเวียต",
      "โลโก้หน้าเมนูหลักภาษาไทย \"ขอมันฝรั่งหน่อย!\" ทำพื้นผิวกระดาษและปูนผุพังกลมกลืนกับสไตล์ดั้งเดิมของเกม",
      "ฟอนต์ไทยปรีดี (Pridi) ปรับแต่ง PUA แก้สระลอย/วรรณยุกต์ซ้อนและตัดคำไทยอัตโนมัติ พร้อมระบบ Proxy สำหรับปุ่มเมนูหลัก",
      "แก้บั๊กคำแนะนำปุ่มคีย์บอร์ดไทยเกษมณี (ไม่ต้องสลับภาษาคีย์บอร์ด Windows ปุ่ม E / W / A / S / D แสดงถูกต้องทันที)",
      "ติดตั้งแบบ Non-Destructive ไม่แก้ไขไฟล์ต้นฉบับของเกม ถอนการติดตั้งได้สะอาด 100%"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ PotatoPlease_TH_v1.0.zip",
      "เปิดเข้าไปในโฟลเดอร์ Potato Please ที่อยู่ข้างใน แล้วลากไฟล์และโฟลเดอร์ทั้งหมด (winhttp.dll, doorstop_config.ini, .doorstop_version, BepInEx, dotnet) ไปวางในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ PotatoPlease.exe",
      "เปิดเกมตามปกติ (การเข้าเกมครั้งแรกจะใช้เวลาโหลดประมาณ 15–30 วินาทีเพื่อสร้างแคชอัตโนมัติ จากนั้นจะเข้าเกมได้เร็วตามปกติ)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Potato Please\\\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini, .doorstop_version และโฟลเดอร์ BepInEx, dotnet ออกจากโฟลเดอร์หลักของเกมเพื่อคืนค่าเดิมทันที",
    "credits": [
      {
        "role": "Thai Localization, Logo & Plugin",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Thai Font",
        "name": "Pridi Medium — Cadson Demak (SIL OFL 1.1)"
      },
      {
        "role": "Runtime Loader",
        "name": "BepInEx 6 IL2CPP, HarmonyX & Unity Doorstop"
      },
      {
        "role": "Original Game",
        "name": "Golden Horn Studios"
      }
    ],
    "genres": [
      "จำลองสถานการณ์",
      "อินดี้",
      "Co-op"
    ],
    "releasedOrder": "2026-12-22",
    "nexusDownloads": 0,
    "estimatedPriceThb": 189,
    "tags": [
      "แปลภาษาไทย 100%",
      "Potato Please",
      "ขอมันฝรั่งหน่อย!",
      "โลโก้ภาษาไทย",
      "Pridi",
      "Unity 6 IL2CPP",
      "Steam"
    ],
    "seoKeywords": [
      "Potato Please ม็อดไทย",
      "Potato Please แปลไทย",
      "Potato Please ม็อดภาษาไทย",
      "ขอมันฝรั่งหน่อย ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/potatoplease/mods/10",
    "featured": true,
    "media": {
      "header": "/mods/potato-please/header.webp",
      "cover": "/mods/potato-please/cover.webp",
      "ogImage": "/mods/potato-please/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/potato-please/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Potato Please (ขอมันฝรั่งหน่อย!)",
          "caption": "ภาพปกม็อดภาษาไทย Potato Please (ขอมันฝรั่งหน่อย!) โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/potato-please/gallery-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทย Potato Please พร้อมโลโก้ขอมันฝรั่งหน่อย!",
          "caption": "หน้าเมนูหลักภาษาไทยพร้อมโลโก้ \"ขอมันฝรั่งหน่อย!\" และตรา MaTaReaL",
          "tag": "Title"
        },
        {
          "src": "/mods/potato-please/gallery-02.webp",
          "alt": "ฉากปอกมันฝรั่งพร้อมซับไตเติลลำโพงประกาศภาษาไทย",
          "caption": "ฉากปอกมันฝรั่งจริงพร้อมซับไตเติลลำโพงประกาศภาษาไทยและปุ่มคำแนะนำ E/R/F/T",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/potato-please/gallery-03.webp",
          "alt": "หน้าทะเบียนประวัติแรงงานและภารกิจภาษาไทย",
          "caption": "หน้าทะเบียนประวัติแรงงานและภารกิจภาษาไทย ฟอนต์ปรีดีคมชัดอ่านง่าย",
          "tag": "Journal"
        },
        {
          "src": "/mods/potato-please/gallery-04.webp",
          "alt": "เอกสารคำสั่งมอบหมายหน้าที่บุคลากรภาษาไทย",
          "caption": "เอกสารราชการในเกมแปลไทยด้วยโทนเสียดสีหน้าตายสไตล์โซเวียต",
          "tag": "Document"
        },
        {
          "src": "/mods/potato-please/gallery-05.webp",
          "alt": "หน้าเลือกกะเนื้อเรื่องและระดับความยากภาษาไทย",
          "caption": "หน้าเข้ากะใหม่ เลือกกะเนื้อเรื่องและระดับความยากภาษาไทยครบทุกช่อง",
          "tag": "New Shift"
        },
        {
          "src": "/mods/potato-please/gallery-06.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Potato Please",
          "caption": "หน้าตั้งค่าภาษาไทยครบทุกแท็บบนหน้าจอ Ultrawide 21:9",
          "tag": "Settings"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "Pridi Medium (PUA SDFAA)",
      "translatedLines": "1,588 ข้อความ / 12,302 คำ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6000.3.11f1 IL2CPP (BepInEx 6)",
      "fileSize": "33.35 MB",
      "releasedAt": "22 ธ.ค. 2026",
      "updatedAt": "22 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (v1.1.1 / Build 27472095)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/5266240/",
        "steamAppId": 5266240
      }
    ],
    "files": [
      {
        "id": "potato-please-v1-0",
        "fileName": "PotatoPlease_TH_v1.0.zip",
        "label": "ม็อดภาษาไทยครบชุด v1.0 — Potato Please",
        "version": "v1.0",
        "size": "33.35 MB",
        "uploadedAt": "22 ธ.ค. 2026",
        "sha256": "90e2034fea054dede2b0d273c61bbc955fc9be64c4d7454630858353c9781b00",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/potato-please-v1.0/PotatoPlease_TH_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1fY9EBIcHHFd1VCTQcuAMmfSTbVyjE-vr",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์ ZIP แล้วนำไฟล์และโฟลเดอร์ทั้งหมดข้างในโฟลเดอร์ Potato Please ไปวางทับในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ PotatoPlease.exe จากนั้นเปิดเกมตามปกติ"
      }
    ]
  },
  {
    "slug": "escape-simulator-2",
    "modType": "thaimod",
    "gameTitle": "Escape Simulator 2",
    "thaiTitle": "Escape Simulator 2 ม็อดภาษาไทย",
    "shortDescription": "Escape Simulator 2 - ม็อดภาษาไทย 100% แปลครบ 1,918 คีย์ + ภาพปริศนา 201 ใบ | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยสำหรับเกม Escape Simulator 2 โดย MaTaReaL ครอบคลุมทั้งข้อความระบบหลัก 1,918 คีย์ และภาพปริศนา โน้ต ไดอารี ป้าย รวมถึงหน้าจอคอมภายในห้องอีก 201 ใบ (Tutorial, Lobby, Dracula 1–4, Pirate 1–4, Space 1–3, Extra 1–2 และ Arctic) แสดงผลด้วยฟอนต์ IBM Plex Sans Thai แบบ SDFAA คมชัด สระและวรรณยุกต์วางถูกตำแหน่งครบถ้วน ไม่แก้ไขไฟล์ต้นฉบับของเกม (ทำงานผ่าน Unity Doorstop + Harmony)",
    "features": [
      "แปลข้อความเกมหลักครบ 100% (1,918 คีย์) — เมนูหลัก, ตั้งค่า, ปุ่มควบคุม, ล็อบบี้, ชื่อไอเทม, ข้อความหน้าโหลด และบทสอนเล่น",
      "แปลภาพปริศนาและโน้ตในห้อง 201 ใบ — ครอบคลุม Tutorial, Lobby, Dracula 1–4, Pirate 1–4, Space 1–3, Extra 1–2 และ Arctic (Extra 3)",
      "คงรหัสปริศนา ชื่อเฉพาะ ตัวเลข บาร์โค้ด และสัญลักษณ์ต้นฉบับครบ ไม่กระทบการไขปริศนา",
      "ฟอนต์ IBM Plex Sans Thai แบบ TextCore SDFAA คมชัดทุกความละเอียด พร้อมปรับขนาดอัตโนมัติกันข้อความตกบรรทัดกลางคำ",
      "คุมกรอบ UV และความสว่างของหน้าจอไม่ให้ Bloom ฟุ้งเบลอ ผ่านการทดสอบในเกมจริงครบทุกห้อง",
      "ไม่แก้ไขไฟล์ต้นฉบับของเกม ติดตั้งและถอนการติดตั้งได้สะอาด 100%"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ ES2_ThaiMod_v1.0.zip",
      "เปิดเข้าไปในโฟลเดอร์ ES2_ThaiMod แล้วลากไฟล์และโฟลเดอร์ทั้งหมดข้างใน (winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod) ไปวางไว้ในโฟลเดอร์หลักของเกม (ที่เดียวกับ Escape Simulator 2.exe)",
      "เปิดเกมตามปกติแล้วตั้งภาษาในเกมเป็น English ตัวเกมจะแสดงภาษาไทยให้อัตโนมัติ"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Escape Simulator 2\\\\",
    "uninstallNote": "ม็อดนี้ไม่แก้ไขไฟล์ต้นฉบับของเกม สามารถลบแค่ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod เพื่อคืนค่าเดิมได้ทันที",
    "credits": [
      {
        "role": "Thai Localization & Packaging",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium"
      },
      {
        "role": "Thai Font",
        "name": "IBM Plex Sans Thai (SIL OFL 1.1)"
      },
      {
        "role": "Loader",
        "name": "Unity Doorstop & Harmony (MIT License)"
      },
      {
        "role": "Original Game",
        "name": "Pine Studio"
      }
    ],
    "genres": [
      "ปริศนา",
      "ผจญภัย",
      "Co-op"
    ],
    "releasedOrder": "2026-12-19",
    "nexusDownloads": 0,
    "estimatedPriceThb": 329,
    "tags": [
      "แปลภาษาไทย 100%",
      "Escape Simulator 2",
      "แปลภาพปริศนา",
      "IBM Plex Sans Thai",
      "Unity 6",
      "Steam"
    ],
    "seoKeywords": [
      "Escape Simulator 2 ม็อดไทย",
      "Escape Simulator 2 แปลไทย",
      "Escape Simulator 2 ม็อดภาษาไทย",
      "ม็อดภาษาไทย Escape Simulator 2",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/escapesimulator2/mods/2",
    "featured": true,
    "media": {
      "header": "/mods/escape-simulator-2/header.webp",
      "cover": "/mods/escape-simulator-2/cover.webp",
      "ogImage": "/mods/escape-simulator-2/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/escape-simulator-2/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Escape Simulator 2",
          "caption": "ภาพปกม็อดภาษาไทย Escape Simulator 2 โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/escape-simulator-2/gallery-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทย Escape Simulator 2",
          "caption": "หน้าไตเติลและเมนูหลักภาษาไทย คมชัดด้วยฟอนต์ IBM Plex Sans Thai SDFAA",
          "tag": "Title"
        },
        {
          "src": "/mods/escape-simulator-2/gallery-02.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Escape Simulator 2",
          "caption": "หน้าตั้งค่ากราฟิก เสียง และการควบคุมภาษาไทยครบทุกหัวข้อบนจอ 21:9",
          "tag": "Settings"
        },
        {
          "src": "/mods/escape-simulator-2/gallery-03.webp",
          "alt": "หน้าเลือกห้องปริศนาภาษาไทย Escape Simulator 2",
          "caption": "หน้าเลือกห้องปริศนา แปลครบทั้งชื่อห้องและป้ายภาพปกห้อง",
          "tag": "Rooms"
        },
        {
          "src": "/mods/escape-simulator-2/gallery-04.webp",
          "alt": "กล่องปริศนาในห้อง Tutorial ภาษาไทย",
          "caption": "ป้ายไม้บนกล่องปริศนาในห้อง Tutorial แปลเป็นภาษาไทยกลมกลืนกับเนื้อไม้เดิม",
          "tag": "Puzzle Box"
        },
        {
          "src": "/mods/escape-simulator-2/gallery-05.webp",
          "alt": "หน้าจอคอมพิวเตอร์ยานอวกาศภาษาไทย Escape Simulator 2",
          "caption": "หน้าจอควบคุมยานอวกาศภาษาไทย คมชัดไม่ฟุ้งเบลอ คงชื่อดวงดาวต้นฉบับครบ",
          "tag": "Terminal"
        },
        {
          "src": "/mods/escape-simulator-2/gallery-06.webp",
          "alt": "ใบปลิวคำใบ้ภาษาไทย Escape Simulator 2",
          "caption": "ใบปลิวและไอเทมคำใบ้ในห้องแปลเป็นภาษาไทยพร้อมคงรหัสหมายเลขปริศนา",
          "tag": "Item Clue"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium",
      "fontUsed": "IBM Plex Sans Thai (SDFAA PUA)",
      "translatedLines": "1,918 ข้อความ + ภาพปริศนา 201 ใบ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6000.3.13f1 Mono (Doorstop + Harmony)",
      "fileSize": "161.21 MB",
      "releasedAt": "19 ธ.ค. 2026",
      "updatedAt": "19 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / PC (Arctic Update)"
    },
    "critics": {
      "metacriticScore": 80,
      "openCriticScore": 83,
      "openCriticTier": "Strong"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2879840/",
        "steamAppId": 2879840
      }
    ],
    "files": [
      {
        "id": "es2-thaimod-v1-0",
        "fileName": "ES2_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทยครบชุด v1.0 — Escape Simulator 2",
        "version": "v1.0",
        "size": "161.21 MB",
        "uploadedAt": "19 ธ.ค. 2026",
        "sha256": "3c16468c1f5a6bc1f891e10cd31d5b0bec33e4ae183e6823b33fbf665bc06ce6",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/escape-simulator-2-v1.0/ES2_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "เข้าไปในโฟลเดอร์ ES2_ThaiMod แล้วลาก winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางที่โฟลเดอร์หลักของเกมได้เลย"
      }
    ],
    "fallbackSteam": {
      "name": "Escape Simulator 2",
      "releaseDate": "2026",
      "developers": [
        "Pine Studio"
      ],
      "publishers": [
        "Pine Studio"
      ],
      "genres": [
        "ปริศนา",
        "ผจญภัย",
        "Co-op"
      ],
      "shortDescription": "ภาคต่อของเกมไขปริศนาห้องหลบหนีสุดฮิตจาก Pine Studio มาพร้อมห้องปริศนาใหม่ทั้งแบบเล่นเดี่ยวและ Co-op พร้อมตัวสร้างห้อง",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        }
      ]
    }
  },
  {
    "slug": "fate-extra-record-demo",
    "modType": "thaimod",
    "gameTitle": "Fate/EXTRA Record DEMO ver.",
    "thaiTitle": "Fate/EXTRA Record DEMO ver. ม็อดภาษาไทย",
    "shortDescription": "Fate/EXTRA Record DEMO - ม็อดภาษาไทย 100% แปลครบ 18,512 บรรทัด (ญี่ปุ่นล้วน) | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยสำหรับ Fate/EXTRA Record DEMO ver. แปลตรงจากต้นฉบับภาษาญี่ปุ่น (ja/Game.locres) สไตล์อนิเมะไทย ครอบคลุมทุกส่วนที่เล่นได้ในตัวเดโมรวม 18,512 คีย์ (16,969 ข้อความ) ทั้งเมนู UI ระบบต่อสู้ สกิล ไอเทม บทนำ เนื้อเรื่องรอบแรก บทสนทนา NPC และซับเสียงพากย์ อิงชื่อและศัพท์ทางการของซีรีส์ Fate พร้อมคำเรียกญี่ปุ่น ใช้ฟอนต์ IBM Plex Sans Thai แบบ Precomposed GPOS PUA ให้สระและวรรณยุกต์ไทย 4 ชั้นคมชัดสมบูรณ์ และปรับลด LetterSpacing ในฉากกวีและบทสนทนาให้อ่านสบายตา มาในรูปแบบไฟล์ .pak เดียว ไม่มีไฟล์ .dll หรือไฟล์แก้ระบบเกม",
    "features": [
      "แปลครบทุกส่วนที่เล่นได้ในตัวเดโม 18,512 คีย์ / 16,969 ข้อความ — เมนู UI, ระบบต่อสู้, สกิล, ไอเทม, บทนำ, เนื้อเรื่องรอบแรก, บทสนทนา NPC และซับเสียงพากย์",
      "แปลตรงจากต้นฉบับภาษาญี่ปุ่นสไตล์อนิเมะไทย อิงชื่อและศัพท์ทางการของซีรีส์ Fate พร้อมคงคำเรียกญี่ปุ่น ซัง / จัง / คุง / ท่าน / รุ่นพี่ / อาจารย์",
      "ฟอนต์ IBM Plex Sans Thai แบบ Precomposed GPOS PUA ทำให้สระและวรรณยุกต์ไทยทั้ง 4 ชั้นแสดงผลคมชัดสมบูรณ์",
      "ปรับลด LetterSpacing ในฉากกวีและบทสนทนา 81 จุด จาก 9 วิดเจ็ต ให้อ่านง่ายเป็นธรรมชาติ",
      "แพ็กเป็นไฟล์ .pak ไฟล์เดียว ไม่มีไฟล์ .dll ปลอดภัยไม่กระทบเซฟเกม และไม่เผยแพร่ข้อความเนื้อเรื่องส่วนเกมเต็ม"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ FateEXTRARecord_Demo_TH_v1.0.zip",
      "คัดลอกโฟลเดอร์ Record จากไฟล์ที่แตกออกมา ไปวางรวมในโฟลเดอร์หลักของตัวเกม (ตำแหน่งเดียวกับ Record.exe)",
      "ตรวจสอบว่าไฟล์อยู่ที่ Record\\Content\\Paks\\~mods\\FateEXTRARecord_TH_P.pak",
      "เปิดเกม เลือกภาษาเป็น English หรือ ภาษาไทย ในหน้าตั้งค่า แล้วเล่นได้เลย"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Fate EXTRA Record Demo\\",
    "uninstallNote": "ลบเฉพาะไฟล์ FateEXTRARecord_TH_P.pak ออกจากโฟลเดอร์ Record\\Content\\Paks\\~mods\\ (ไม่ควรลบทั้งโฟลเดอร์ ~mods หากมีม็อดอื่นติดตั้งร่วมด้วย)",
    "credits": [
      {
        "role": "Thai Localization & Packaging",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Thai Font",
        "name": "IBM Plex Sans Thai (SIL OFL 1.1)"
      },
      {
        "role": "Original Game",
        "name": "TYPE-MOON / studio BB / Bandai Namco"
      }
    ],
    "genres": [
      "RPG",
      "ผจญภัย",
      "เล่นฟรี"
    ],
    "releasedOrder": "2026-12-19",
    "nexusDownloads": 0,
    "estimatedPriceThb": 0,
    "tags": [
      "แปลภาษาไทย 100%",
      "Fate/EXTRA Record",
      "DEMO",
      "อนิเมะ",
      "แปลจากญี่ปุ่น",
      "IBM Plex Sans Thai",
      "Unreal Engine 4",
      "ไม่มี .dll",
      "Steam"
    ],
    "seoKeywords": [
      "Fate EXTRA Record ม็อดไทย",
      "Fate EXTRA Record DEMO ม็อดภาษาไทย",
      "Fate/EXTRA Record แปลไทย",
      "ม็อดภาษาไทย Fate EXTRA Record",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/2?game_id=11620",
    "featured": true,
    "media": {
      "header": "/mods/fate-extra-record-demo/header.webp",
      "cover": "/mods/fate-extra-record-demo/cover.webp",
      "ogImage": "/mods/fate-extra-record-demo/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/fate-extra-record-demo/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Fate/EXTRA Record DEMO ver.",
          "caption": "ภาพปกม็อดภาษาไทย Fate/EXTRA Record DEMO ver.",
          "tag": "Cover"
        },
        {
          "src": "/mods/fate-extra-record-demo/gallery-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทยใน Fate/EXTRA Record DEMO ver.",
          "caption": "หน้าไตเติลและเมนูหลักภาษาไทย ฟอนต์ IBM Plex Sans Thai คมชัด",
          "tag": "Title"
        },
        {
          "src": "/mods/fate-extra-record-demo/gallery-02.webp",
          "alt": "หน้าปรับความสว่างภาษาไทยใน Fate/EXTRA Record DEMO ver.",
          "caption": "หน้าปรับความสว่าง 3D แสดงสระและวรรณยุกต์ไทย 4 ชั้นสมบูรณ์บนจอ 21:9",
          "tag": "Settings"
        },
        {
          "src": "/mods/fate-extra-record-demo/gallery-03.webp",
          "alt": "ฉากข้อความกวีเปิดตัวภาษาไทยใน Fate/EXTRA Record DEMO ver.",
          "caption": "ฉากบทนำและคำอ่าน <ruby> พร้อมระยะห่างตัวอักษรที่ปรับให้อ่านสบายตา",
          "tag": "Prologue"
        },
        {
          "src": "/mods/fate-extra-record-demo/gallery-04.webp",
          "alt": "ฉากคัตซีนเนื้อเรื่องภาษาไทยใน Fate/EXTRA Record DEMO ver.",
          "caption": "ซับไตเติลคัตซีนเนื้อเรื่อง แปลตรงจากญี่ปุ่นสไตล์อนิเมะไทย",
          "tag": "Cutscene"
        },
        {
          "src": "/mods/fate-extra-record-demo/gallery-05.webp",
          "alt": "หน้าจอการต่อสู้ภาษาไทยใน Fate/EXTRA Record DEMO ver.",
          "caption": "UI การต่อสู้ การ์ดสกิล และปุ่มคำสั่งภาษาไทยครบทุกจุด",
          "tag": "Battle"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "IBM Plex Sans Thai (PUA)",
      "translatedLines": "16,969 ข้อความ (เดโม 100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 4.27 (.pak เดียว ไม่มี .dll)",
      "fileSize": "2.76 MB",
      "releasedAt": "19 ธ.ค. 2026",
      "updatedAt": "19 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / PC (Build 26911277)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC — เดโมเล่นฟรี)",
        "url": "https://store.steampowered.com/app/4379410/",
        "steamAppId": 4379410
      }
    ],
    "files": [
      {
        "id": "fate-extra-record-demo-v1-0",
        "fileName": "FateEXTRARecord_Demo_TH_v1.0.zip",
        "label": "ม็อดภาษาไทยเดโม 100% — Fate/EXTRA Record DEMO ver.",
        "version": "v1.0",
        "size": "2.76 MB",
        "uploadedAt": "19 ธ.ค. 2026",
        "sha256": "f32aa912435f86aad7c25dcaceecfd93d153d35469532b51c62556d8c9e6fde1",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/fate-extra-record-demo-v1.0/FateEXTRARecord_Demo_TH_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์ ZIP แล้ววางโฟลเดอร์ Record รวมในโฟลเดอร์เกมหลักได้เลย (.pak เดียว ไม่มี .dll)"
      }
    ],
    "fallbackSteam": {
      "name": "Fate/EXTRA Record DEMO ver.",
      "releaseDate": "18 ธ.ค. 2026",
      "developers": [
        "TYPE-MOON studio BB"
      ],
      "publishers": [
        "TYPE-MOON",
        "Bandai Namco Entertainment"
      ],
      "genres": [
        "RPG",
        "ผจญภัย",
        "เล่นฟรี"
      ],
      "shortDescription": "เวอร์ชันทดลองเล่นของ Fate/EXTRA Record เกม RPG ฉบับรีเมกที่สร้างโลกใหม่ด้วย Unreal Engine ให้ผู้เล่นได้สัมผัสเนื้อเรื่องบทนำและการต่อสู้รอบแรก",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        }
      ]
    }
  },
  {
    "slug": "disturbing-fears-workplace",
    "modType": "thaimod",
    "gameTitle": "DISTURBING FEARS - Workplace",
    "thaiTitle": "DISTURBING FEARS - Workplace ม็อดภาษาไทย",
    "shortDescription": "DISTURBING FEARS - Workplace - ม็อดภาษาไทย 100% แปลครบ 407 ข้อความ (ฟอนต์สารบรรณ) | รองรับ : PC (Steam)",
    "overview": "ม็อดแปลภาษาไทยสมบูรณ์แบบ 100% สำหรับเกมสยองขวัญเชิงจิตวิทยา DISTURBING FEARS - Workplace (ตอนที่ 1) แปลครบทุก 407 ข้อความ (2,575 คำ) ทั้งบทบรรยายเปิด-ปิดเรื่องของเอ็มม่า แชตมือถือ อีเมลจากหัวหน้า บทสนทนาเลือกตอบ ความคิดในใจ ปุ่มแอ็กชัน เมนู หน้าตั้งค่า Options และหน้าปรับเทียบไมโครโฟน/กล้อง ใช้ฟอนต์สารบรรณ (Sarabun PUA) พร้อมตัดคำภาษาไทยอัตโนมัติ ทำงานผ่าน Unity Doorstop + Harmony แบบไม่แก้ไขไฟล์ต้นฉบับของเกม",
    "features": [
      "แปลภาษาไทยครบ 100% (407 ข้อความ / 2,575 คำ) ครอบคลุมเนื้อเรื่อง แชตมือถือ อีเมล บทสนทนาเลือกตอบ ความคิดในใจ ปุ่มแอ็กชัน และหน้าตั้งค่าทั้งหมด",
      "สำนวนสยองขวัญและบทแชตเพื่อนร่วมงานเป็นธรรมชาติ ผ่านการตรวจอักขรวิธีและแท็กครบ 7 เสาหลัก (0 Errors)",
      "ฟอนต์ สารบรรณ (Sarabun PUA) แก้สระลอยและวรรณยุกต์ซ้อน 4 ชั้น พร้อมตัดคำภาษาไทยและจัดบรรทัดแชตอัตโนมัติ",
      "ติดตั้งง่ายผ่าน Unity Doorstop + Harmony ไม่แตะไฟล์ต้นฉบับของเกม พร้อมเพิ่มตัวเลือก \"ภาษาไทย\" ใน Dropdown เมนูภาษา"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ DFW_EP1_ThaiMod_v1.0.zip แล้วเปิดเข้าไปในโฟลเดอร์ DISTURBING FEARS - Workplace/",
      "คัดลอกไฟล์ทั้งหมดภายในโฟลเดอร์ (winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod/)",
      "นำไปวางในโฟลเดอร์ติดตั้งเกมหลักของ DISTURBING FEARS - Workplace (ตำแหน่งเดียวกับ DISTURBING FEARS - Workplace.exe)",
      "เข้าเล่นเกมตามปกติ ระบบจะเลือก \"ภาษาไทย\" ให้อัตโนมัติทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\DISTURBING FEARS - Workplace\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์เกม (ไฟล์ต้นฉบับของเกมไม่ถูกแก้ไขใดๆ)",
    "credits": [
      {
        "role": "Thai Localization & Runtime Hook",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Sarabun PUA (Cadson Demak — SIL OFL 1.1)"
      },
      {
        "role": "Original Game",
        "name": "Horribilia"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "อินดี้",
      "เล่นฟรี"
    ],
    "releasedOrder": "2026-12-16",
    "nexusDownloads": 0,
    "estimatedPriceThb": 0,
    "tags": [
      "แปลภาษาไทย 100%",
      "DISTURBING FEARS",
      "สยองขวัญ",
      "สารบรรณ PUA",
      "Unity Mono",
      "Doorstop",
      "Steam"
    ],
    "seoKeywords": [
      "DISTURBING FEARS Workplace ม็อดไทย",
      "DISTURBING FEARS Workplace แปลไทย",
      "DISTURBING FEARS ภาษาไทย",
      "ม็อดภาษาไทย DISTURBING FEARS",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11591",
    "featured": true,
    "media": {
      "header": "/mods/disturbing-fears-workplace/header.webp",
      "cover": "/mods/disturbing-fears-workplace/cover.webp",
      "ogImage": "/mods/disturbing-fears-workplace/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/disturbing-fears-workplace/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย DISTURBING FEARS - Workplace",
          "caption": "ภาพปกม็อดภาษาไทย DISTURBING FEARS - Workplace",
          "tag": "Cover"
        },
        {
          "src": "/mods/disturbing-fears-workplace/gallery-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทยใน DISTURBING FEARS - Workplace",
          "caption": "หน้าเมนูหลักพร้อมตัวเลือก \"ภาษาไทย\" ใน Dropdown มุมซ้ายบน",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/disturbing-fears-workplace/gallery-02.webp",
          "alt": "หน้าเลือกตอนภาษาไทยใน DISTURBING FEARS - Workplace",
          "caption": "หน้าเลือกตอนและคำอธิบายซีรีส์ DISTURBING FEARS ภาษาไทย",
          "tag": "Episodes"
        },
        {
          "src": "/mods/disturbing-fears-workplace/gallery-03.webp",
          "alt": "คำบรรยายความคิดตัวละครในห้องทำงานภาษาไทย",
          "caption": "ซับไตเติลความคิดตัวละครหน้าโต๊ะทำงาน ฟอนต์สารบรรณคมชัดบนจอ 21:9",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/disturbing-fears-workplace/gallery-04.webp",
          "alt": "ซับไตเติลระหว่างสำรวจห้องเก็บแฟ้มภาษาไทย",
          "caption": "ซับไตเติลระหว่างสำรวจห้องเก็บแฟ้ม ฟอนต์สารบรรณ PUA สระ-วรรณยุกต์เรียงถูกต้อง",
          "tag": "File Room"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "สารบรรณ PUA (Sarabun)",
      "translatedLines": "407 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 Mono (Doorstop + Harmony)",
      "fileSize": "846 KB",
      "releasedAt": "16 ธ.ค. 2026",
      "updatedAt": "16 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / PC (Build 25288566)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC — เล่นฟรี)",
        "url": "https://store.steampowered.com/app/4540090/DISTURBING_FEARS__Workplace/",
        "steamAppId": 4540090
      }
    ],
    "files": [
      {
        "id": "dfw-ep1-thaimod-v1-0",
        "fileName": "DFW_EP1_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — DISTURBING FEARS - Workplace",
        "version": "v1.0",
        "size": "846 KB",
        "uploadedAt": "16 ธ.ค. 2026",
        "sha256": "c337a076a8237eee5c3983522c8db609206d114486b90cb2c8e76b90cb2c246",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/disturbing-fears-workplace-v1.0/DFW_EP1_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์ ZIP แล้วคัดลอกไฟล์ทั้งหมดภายในโฟลเดอร์ DISTURBING FEARS - Workplace ไปวางในโฟลเดอร์เกมหลักได้เลย",
        "backupUrl": "https://drive.google.com/file/d/1_XhE3PJz49bMPBW3vMMQLkr1VVC2LPLh/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "DISTURBING FEARS - Workplace",
      "releaseDate": "4 ส.ค. 2026",
      "developers": [
        "Horribilia"
      ],
      "publishers": [
        "Horribilia"
      ],
      "genres": [
        "ผจญภัย",
        "แคชชวล",
        "อินดี้",
        "เล่นฟรี"
      ],
      "shortDescription": "DISTURBING FEARS เป็นซีรีส์เกมสยองขวัญเชิงจิตวิทยาแบบแบ่งตอนที่สร้างจากเค้าโครงเรื่องจริง พาผู้เล่นดำดิ่งสู่เรื่องราวชวนขนลุกของผู้รอดชีวิต",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel i5 / AMD Ryzen 5"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GeForce GTX 950 / Radeon HD 7970"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 4 GB"
        },
        {
          "label": "หมายเหตุเพิ่มเติม",
          "value": "รองรับไมโครโฟนและเว็บแคมเพื่อประสบการณ์ที่สมจริงยิ่งขึ้น"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        }
      ]
    }
  },
  {
    "slug": "citystate-metropolis",
    "modType": "thaifix",
    "gameTitle": "Citystate Metropolis",
    "thaiTitle": "Citystate Metropolis ม็อดแก้ภาษาไทย (ThaiFix)",
    "shortDescription": "Citystate Metropolis (ThaiFix) - ม็อดแก้ภาษาไทย 100% เปิดไทยทันที + แก้สระลอย PUA 1,592 บรรทัด | PC",
    "overview": "ม็อดแก้ภาษาไทยสมบูรณ์แบบ (ThaiFix) สำหรับเกมสร้างเมือง Citystate Metropolis (รองรับ Early Access Patch 1.2) ตัวเกมต้นฉบับมีไฟล์ภาษาไทยแฝงอยู่แต่ไม่มีเมนูให้เปิดใช้งาน อีกทั้งยังมีปัญหาสระลอย/วรรณยุกต์ซ้อน (ใช้แท็ก <voffset> แก้ขัด), ตัดคำฉีกกลางพยางค์ และตกหล่นข้อความใหม่ของ Patch 1.1–1.2 ม็อดนี้จึงปลดล็อกให้เข้าเกมเป็นภาษาไทยทันที พร้อมแก้ฟอนต์ Chakra Petch ฝัง PUA แท้ แปลและเกลาสำนวนใหม่ครบทุก 1,592 ข้อความ และจัดตัดคำไทยตามพจนานุกรมอย่างถูกต้อง",
    "features": [
      "เปิดภาษาไทยอัตโนมัติทันทีที่เข้าเกม — ไม่ต้องตั้งค่า Steam หรือแก้ไฟล์หลักของเกม (เปิด-ปิดแยกส่วนได้ในหน้า Mods > Installed > Options)",
      "แก้สระลอยและวรรณยุกต์ซ้อน 100% — สร้างฟอนต์ Chakra Petch ฝังรูปสระและวรรณยุกต์ 4 ชั้น (PUA) ลงในตัวฟอนต์โดยตรง คงอารมณ์ฟอนต์เดิมของเกมแต่อ่านคมชัดทุกขนาด",
      "แปลและเกลาสำนวนใหม่ครบ 100% (1,592 ข้อความ) — เติมข้อความ Patch 1.1–1.2 ที่ตกหล่น 27 รายการ ปรับศัพท์บริหารเมืองเป็นมาตรฐานเดียวกัน เกลาข่าวปั่นและคำแนะนำให้อ่านลื่นหู",
      "ตัดคำภาษาไทยตามพจนานุกรม — แก้ปัญหาคำฉีกกลางพยางค์ และกันเครื่องหมายวรรคตอนหลุดไปขึ้นบรรทัดใหม่"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ CSM_ThaiFix_v1.0.zip ออกมาจะได้โฟลเดอร์ CitystateMetropolis_TH/",
      "เปิดโฟลเดอร์ม็อดของเกมที่ %USERPROFILE%\\AppData\\LocalLow\\Andy Sztark\\Citystate Metropolis\\Mods\\ (หรือกด Open Folder จากหน้า Mods ในเกม)",
      "นำโฟลเดอร์ CitystateMetropolis_TH/ ไปวางไว้ในโฟลเดอร์ Mods\\",
      "เปิดเกมใหม่ ตัวเกมจะสลับเป็นภาษาไทยให้อัตโนมัติทันที"
    ],
    "installPathExample": "%USERPROFILE%\\AppData\\LocalLow\\Andy Sztark\\Citystate Metropolis\\Mods\\",
    "uninstallNote": "ปิดการใช้งานในหน้า Mods > Installed ของเกม แล้วรีสตาร์ตเกม หรือลบเฉพาะโฟลเดอร์ CitystateMetropolis_TH ออกจาก Mods\\",
    "credits": [
      {
        "role": "ThaiFix Code Mod & Localization",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Chakra Petch PUA (Cadson Demak — SIL OFL 1.1)"
      }
    ],
    "genres": [
      "จำลองสถานการณ์",
      "กลยุทธ์",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-16",
    "nexusDownloads": 0,
    "estimatedPriceThb": 499,
    "tags": [
      "ThaiFix",
      "แปลภาษาไทย 100%",
      "Citystate Metropolis",
      "แก้สระลอย PUA",
      "Chakra Petch",
      "Unity Mono",
      "Steam"
    ],
    "seoKeywords": [
      "Citystate Metropolis ม็อดไทย",
      "Citystate Metropolis ThaiFix",
      "Citystate Metropolis ภาษาไทย",
      "Citystate Metropolis แก้สระลอย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/citystatemetropolis/mods/1",
    "featured": true,
    "media": {
      "header": "/mods/citystate-metropolis/header.webp",
      "cover": "/mods/citystate-metropolis/cover.webp",
      "ogImage": "/mods/citystate-metropolis/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/citystate-metropolis/cover.webp",
          "alt": "ภาพปกม็อดแก้ภาษาไทย Citystate Metropolis ThaiFix",
          "caption": "ภาพปกม็อดแก้ภาษาไทย Citystate Metropolis (ThaiFix)",
          "tag": "Cover"
        },
        {
          "src": "/mods/citystate-metropolis/gallery-01.webp",
          "alt": "หน้าต่างบทสอนการคลังสาธารณะภาษาไทยใน Citystate Metropolis",
          "caption": "หน้าต่างบทสอนและระบบการคลังสาธารณะ ฟอนต์ Chakra Petch PUA สระ-วรรณยุกต์เรียง 4 ชั้นคมชัด",
          "tag": "Tutorial & HUD"
        },
        {
          "src": "/mods/citystate-metropolis/gallery-02.webp",
          "alt": "แผงเครื่องมือจัดโซนภาษาไทยใน Citystate Metropolis",
          "caption": "แผงเครื่องมือจัดโซนและคำอธิบายภาษาไทยบนจอ Ultrawide 21:9",
          "tag": "Zoning UI"
        },
        {
          "src": "/mods/citystate-metropolis/gallery-03.webp",
          "alt": "หน้าตั้งค่ากราฟิกภาษาไทยครบทุกตัวเลือกใน Citystate Metropolis",
          "caption": "หน้าตั้งค่ากราฟิกแปลครบทุกตัวเลือก รวมคีย์ใหม่ Patch 1.2 อย่าง จำกัด FPS",
          "tag": "Settings"
        },
        {
          "src": "/mods/citystate-metropolis/gallery-04.webp",
          "alt": "เครื่องมือออกแบบถนนและทางเท้าภาษาไทยใน Citystate Metropolis",
          "caption": "หน้าต่างเครื่องมือออกแบบถนนและคำแนะนำการวางถนนสายหลักภาษาไทย",
          "tag": "Road Designer"
        },
        {
          "src": "/mods/citystate-metropolis/gallery-05.webp",
          "alt": "วิวเมืองและแถบเครื่องมือภาษาไทยใน Citystate Metropolis",
          "caption": "แถบสถิติและเมนูเครื่องมือสร้างเมืองภาษาไทยอ่านง่ายชัดเจน",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Chakra Petch PUA",
      "translatedLines": "1,592 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity Mono (SGCodeMod + Harmony)",
      "fileSize": "336 KB",
      "releasedAt": "16 ธ.ค. 2026",
      "updatedAt": "16 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / PC (Early Access v1.2)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2828020/Citystate_Metropolis/",
        "steamAppId": 2828020
      }
    ],
    "files": [
      {
        "id": "citystate-metropolis-thaifix-v1-0",
        "fileName": "CSM_ThaiFix_v1.0.zip",
        "label": "ม็อดแก้ภาษาไทย ThaiFix 100% (Early Access v1.2)",
        "version": "v1.0",
        "size": "336 KB",
        "uploadedAt": "16 ธ.ค. 2026",
        "sha256": "cab57c8b507b2c73d9381f1ae78b6b1614efb8e7196d8d3fdf216ef0c461940b",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/citystate-metropolis-v1.0/CSM_ThaiFix_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์ ZIP แล้วนำโฟลเดอร์ CitystateMetropolis_TH ไปวางใน AppData\\LocalLow\\Andy Sztark\\Citystate Metropolis\\Mods\\ แล้วเข้าเกมได้เลย",
        "backupUrl": "https://drive.google.com/file/d/1m65awh5P6zb2Tef34CXdr4uIb7MQKwBz/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Citystate Metropolis",
      "releaseDate": "10 ธ.ค. 2026",
      "developers": [
        "Andy Sztark"
      ],
      "publishers": [
        "Andy Sztark"
      ],
      "genres": [
        "จำลองสถานการณ์",
        "กลยุทธ์",
        "อินดี้"
      ],
      "shortDescription": "เกมสร้างเมืองที่สร้างสรรค์ ใช้งานได้จริง และไร้ขีดจำกัด รังสรรค์ผลงานชิ้นเอกด้านการออกแบบเมือง เมืองเล็กๆ ที่ยั่งยืน หรือมหานครแห่งอนาคต ด้วยอาคารที่สร้างอัตโนมัติ การแบ่งโซนแบบไร้ตาราง และเครื่องมือแก้ไขที่ทรงพลัง",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64 Bit / Windows 11"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel i3-10300 / AMD Ryzen 5 3600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 12 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GTX 1060 (6GB) / AMD RX 5600XT (6GB)"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 10 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64 Bit / Windows 11"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel i5-12400 / AMD Ryzen 5 7600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA RTX 3060ti (8GB) / AMD RX 6600 XT (8GB)"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 10 GB"
        }
      ]
    }
  },
  {
    "slug": "gearsmith",
    "gameTitle": "GEARSMITH",
    "thaiTitle": "GEARSMITH ม็อดภาษาไทย",
    "shortDescription": "GEARSMITH - ม็อดภาษาไทย 100% แปลครบ 12,164 ข้อความ + เลือกฟอนต์ได้ 3 แบบ | รองรับ : Steam / PC",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกมแอ็กชันโร้กไลค์ตีเหล็ก GEARSMITH (รองรับเกมเวอร์ชัน v1.1.4) แปลครบทุกข้อความทั้งหมด 12,164 รายการ ครอบคลุมเนื้อเรื่อง บทสนทนาสไตล์ภาพยนตร์แฟนตาซียุคกลาง (ข้า/เจ้า) เมนูหลัก ตั้งค่า สารานุกรม สมุดบันทึกเตาหลอม คำอธิบายไอเทม รวมถึงป้ายชื่อแท่น/สถานที่ใน Hub และดันเจียน โดยคงชื่ออาวุธ สกิล และชื่อเฉพาะเป็นภาษาอังกฤษเดิม พร้อมระบบเปลี่ยนฟอนต์ไทย 3 รูปแบบ (พิกเซล TA 8 bit / สวยงาม Aksaramatee / อ่านง่าย IBM Plex Thai Looped) ปรับเปลี่ยนได้ทันทีจากหน้าม็อดและหน้าตั้งค่า และแก้ไขการเว้นวรรคชื่อบอสให้แสดงผลถูกต้องสวยงาม",
    "features": [
      "แปลภาษาไทยครบ 100% จำนวน 12,164 ข้อความ — ครอบคลุมบทสนทนา เมนู ตั้งค่า สารานุกรม สมุดบันทึกเตาหลอม คำอธิบายไอเทม และป้ายสถานที่ในเกม",
      "สำนวนภาพยนตร์แฟนตาซียุคกลางอ่านง่าย — ปรับบทพูดช่างตีเหล็กเฒ่าและตัวละคร (ข้า/เจ้า) ให้อ่านลื่นไหล พร้อมคงชื่ออาวุธ สกิล และชื่อเฉพาะภาษาอังกฤษเดิม",
      "ระบบเปลี่ยนฟอนต์ไทย 3 สไตล์ในตัวเกม — เลือกสลับระหว่าง 1. พิกเซล (TA 8 bit), 2. สวยงาม (Aksaramatee) และ 3. อ่านง่าย (IBM Plex) ได้ตลอดเวลาทั้งในหน้าม็อดและหน้าตั้งค่า",
      "เพิ่มช่องภาษาไทยแยกต่างหาก (ลำดับที่ 11) และเปิดใช้งานอัตโนมัติ — คงภาษาต้นฉบับครบ 10 ภาษาและไม่กระทบระบบ Co-op",
      "แก้ไขบั๊กช่องว่างชื่อบอสและชื่อพื้นที่ — ป้องกันตัวอักษรแยกจนขึ้นวงกลมประในหน้าแนะนำบอสและชื่อเขต"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ GEARSMITH_ThaiMod_v1.0.zip ออกมาจะได้โฟลเดอร์ GEARSMITH/",
      "เปิดโฟลเดอร์หลักของตัวเกม (ตำแหน่งเดียวกับ GEARSMITH.exe) และสำรองไฟล์ GEARSMITH.pck เดิมเก็บไว้ก่อน",
      "คัดลอกไฟล์ GEARSMITH.pck จากในโฟลเดอร์ GEARSMITH/ ของม็อดไปวางทับในโฟลเดอร์หลักของตัวเกม",
      "เปิดเกมได้ทันที ตัวเกมจะเปิดภาษาไทยให้อัตโนมัติ (สลับฟอนต์ได้ในหน้าม็อด หรือ Esc → ตั้งค่า → หน้าจอ)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\GEARSMITH\\",
    "uninstallNote": "นำไฟล์ GEARSMITH.pck ต้นฉบับที่สำรองไว้กลับมาวางทับคืน หรือกด Verify integrity of game files บน Steam",
    "credits": [
      {
        "role": "Thai Localization & Font Switcher",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Fonts",
        "name": "TA 8 bit (TA Font), Aksaramatee & IBM Plex Sans Thai Looped (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "แอ็กชัน",
      "โร้กไลค์",
      "สวมบทบาท",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-15",
    "nexusDownloads": 0,
    "estimatedPriceThb": 169,
    "tags": [
      "แปลภาษาไทย 100%",
      "GEARSMITH",
      "เลือกฟอนต์ 3 แบบ",
      "TA 8 bit",
      "Aksaramatee",
      "IBM Plex Sans Thai Looped",
      "Godot 4.6",
      "Steam"
    ],
    "seoKeywords": [
      "GEARSMITH ม็อดไทย",
      "GEARSMITH ม็อดภาษาไทย",
      "GEARSMITH แปลไทย",
      "เกียร์สมิธ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11571",
    "featured": true,
    "media": {
      "header": "/mods/gearsmith/header.webp",
      "cover": "/mods/gearsmith/cover.webp",
      "ogImage": "/mods/gearsmith/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/gearsmith/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย GEARSMITH",
          "caption": "ภาพปกม็อดภาษาไทย GEARSMITH",
          "tag": "Cover"
        },
        {
          "src": "/mods/gearsmith/gallery-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทยในเกม GEARSMITH",
          "caption": "หน้าเมนูหลักภาษาไทยพร้อมฟอนต์พิกเซล TA 8 bit บนจอ Ultrawide 21:9",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/gearsmith/gallery-02.webp",
          "alt": "หน้าม็อดพร้อมปุ่มเปลี่ยนฟอนต์ภาษาไทย 3 แบบในเกม GEARSMITH",
          "caption": "หน้าเมนูม็อดแสดงปุ่มสลับฟอนต์ไทย 3 รูปแบบ (พิกเซล / สวยงาม / อ่านง่าย)",
          "tag": "Font Switcher"
        },
        {
          "src": "/mods/gearsmith/gallery-03.webp",
          "alt": "หน้าตั้งค่าการแสดงผลและการเลือกฟอนต์ภาษาไทยในเกม GEARSMITH",
          "caption": "หน้าตั้งค่าการแสดงผล ปรับเปลี่ยนฟอนต์และภาษาไทย-อังกฤษได้ตลอดเวลา",
          "tag": "Settings"
        },
        {
          "src": "/mods/gearsmith/gallery-04.webp",
          "alt": "บทสนทนาช่างตีเหล็กเฒ่าและป้ายสถานที่ภาษาไทยใน Hub ของเกม GEARSMITH",
          "caption": "บทสนทนาช่างตีเหล็กเฒ่าสไตล์แฟนตาซียุคกลาง พร้อมป้ายแท่นตีเหล็กและเตาหลอมภาษาไทยครบทุกจุด",
          "tag": "Hub & Dialogue"
        },
        {
          "src": "/mods/gearsmith/gallery-05.webp",
          "alt": "คำอธิบายอาวุธและค่าพลังภาษาไทยในเกม GEARSMITH",
          "caption": "หน้าต่างรายละเอียดอาวุธแปลค่าพลังเป็นภาษาไทย คงชื่ออาวุธและสกิลภาษาอังกฤษเดิม",
          "tag": "Item Tooltip"
        },
        {
          "src": "/mods/gearsmith/gallery-06.webp",
          "alt": "บทพูดแนะนำบอสภาษาไทยในเกม GEARSMITH",
          "caption": "ฉากแนะนำบอสและบทพูดภาษาไทย ช่องว่างและสระวรรณยุกต์เรียงตัวสวยงาม",
          "tag": "Boss Intro"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "TA 8 bit / Aksaramatee / IBM Plex Thai",
      "translatedLines": "12,164 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Godot 4.6 (PCK)",
      "fileSize": "213.37 MB",
      "releasedAt": "15 ธ.ค. 2026",
      "updatedAt": "15 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / PC (v1.1.4)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/5467120/GEARSMITH/",
        "steamAppId": 5467120
      }
    ],
    "files": [
      {
        "id": "gearsmith-thaimod-v1-0",
        "fileName": "GEARSMITH_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (GEARSMITH v1.1.4)",
        "version": "v1.0",
        "size": "213.37 MB",
        "uploadedAt": "15 ธ.ค. 2026",
        "sha256": "f89a51ae2879ff9369a1ba1953786680de2bb5bd45732fcc932620e5404fe7e7",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/gearsmith-v1.0/GEARSMITH_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์ ZIP สำรอง GEARSMITH.pck เดิมไว้ก่อน แล้วนำ GEARSMITH.pck ในโฟลเดอร์ GEARSMITH ไปวางทับในโฟลเดอร์หลักของตัวเกม",
        "backupUrl": "https://drive.google.com/file/d/1-LJO_tnlZePLvBUpvtH6ao5ApjToO1ih/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "GEARSMITH",
      "releaseDate": "11 ธ.ค. 2026",
      "developers": [
        "Starwick Studio"
      ],
      "publishers": [
        "Starwick Studio"
      ],
      "genres": [
        "แอ็กชัน",
        "โร้กไลค์",
        "สวมบทบาท",
        "อินดี้"
      ],
      "shortDescription": "ผจญภัยเกมแอ็กชันโร้กไลค์ตีเหล็กใน GEARSMITH เล่นคนเดียวหรือร่วมทีม Co-op สูงสุด 4 คน ออกลุยจากห้องใต้ดินสู่ทะเลทรายพร้อมอาวุธกว่า 50 ชนิด นำเกียร์ที่หาได้มาหลอม ฝังรูน และอัปเกรดเป็นอาร์ติแฟกต์ระดับตำนาน",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Dual-core 2.0 GHz"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "OpenGL 3.3 (Intel HD Graphics 4000 ขึ้นไป)"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 1 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10/11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Quad-core 3.0 GHz"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GeForce GTX 750 / Radeon R7 260X ขึ้นไป"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 1 GB"
        }
      ]
    }
  },
  {
    "slug": "blind-descent",
    "gameTitle": "Blind Descent",
    "thaiTitle": "Blind Descent ม็อดภาษาไทย (ดิ่งลึก พิภพแดง)",
    "shortDescription": "Blind Descent (ดิ่งลึก พิภพแดง) - ม็อดภาษาไทย 100% แปลครบ 5,703 รายการ | รองรับ : Steam / Epic / GOG",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกมเอาตัวรอดไซไฟใต้พิภพดาวอังคาร Blind Descent (ดิ่งลึก พิภพแดง) จากทีมพัฒนา Pokuch แปลครบทุกข้อความในเกมทั้งหมด 5,703 รายการ (5,192 ข้อความเฉพาะ) ครอบคลุมหน้าเมนูหลัก, ตั้งค่า, สารานุกรมโคเด็กซ์, บันทึกภารกิจ, ระบบคราฟต์, ไอเทม, มิวเทชันซิมไบโอซิส, เทปเสียง และซับไตเติลบทพูดทั้งเกม พร้อมคุมโทน AI โฮโลวอตช์ให้สื่อสารด้วยภาษาสุภาพ (ผม / คุณ / ครับ) แยกขาดจากบทสนทนาของลูกเรือ ใช้ชุดฟอนต์ไทย Hybrid (จักรเพชร + IBM Plex Sans Thai + มะลิ) พร้อมตัดคำอัตโนมัติ (ZWSP/WJ) และโลโก้ภาษาไทย ดิ่งลึก พิภพแดง สำหรับ Unreal Engine 5.6 IoStore",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งหมด 5,703 รายการ (5,192 ข้อความเฉพาะ): เมนูหลัก ตั้งค่า โคเด็กซ์ เควสต์ ระบบคราฟต์ ไอเทม มิวเทชัน เทปเสียง และซับไตเติล",
      "แยกน้ำเสียงและสรรพนามตรงตามบทบาท — AI โฮโลวอตช์ใช้โทนสุภาพ (ผม / คุณ / ครับ) ส่วนลูกเรือสื่อสารเป็นธรรมชาติระดับ HoYoverse",
      "ชุดฟอนต์ไทย Hybrid 3 ตระกูล: จักรเพชร (Chakra Petch) สำหรับหัวข้อ/HUD, IBM Plex Sans Thai สำหรับเนื้อหา/โคเด็กซ์/ซับไตเติล และ มะลิ (Mali) สำหรับโน้ตลายมือ",
      "ผ่านการตรวจ QA 7 เสาหลัก 100% พร้อมฝัง Glyph ตัดคำอัตโนมัติ (U+200B / U+2060) รองรับหน้าจอ Ultrawide 21:9 โดยไม่สระลอยหรือคำขาดกลางบรรทัด",
      "ออกแบบโลโก้เกมภาษาไทย 'ดิ่งลึก พิภพแดง' สไตล์ไซไฟบนพื้นหลังโปร่งแสงพร้อมตรา MaTaReaL และเครดิตม็อดไทยในหน้า End Credits"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ BD_ThaiMod_v1.0.zip ออกมา จะได้โฟลเดอร์ BlindDescent/",
      "คัดลอกโฟลเดอร์ BlindDescent/ ไปวางทับในโฟลเดอร์หลักของตัวเกม (ตำแหน่งเดียวกับ BlindDescentSteam.exe) แล้วกดผสาน/วางทับโฟลเดอร์",
      "เปิดเกมและตั้งค่าภาษาในเกมเป็น English ตัวม็อดจะแสดงผลเป็นภาษาไทยทั้งหมดทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Blind Descent\\",
    "uninstallNote": "เข้าไปที่โฟลเดอร์ BlindDescent\\Content\\Paks\\~mods\\ แล้วลบเฉพาะไฟล์ BlindDescent_TH_P.pak, BlindDescent_TH_P.utoc และ BlindDescent_TH_P.ucas ออก",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Fonts",
        "name": "Chakra Petch, IBM Plex Sans Thai & Mali (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "เอาชีวิตรอด",
      "ไซไฟ",
      "โอเพนเวิลด์",
      "ผจญภัย"
    ],
    "releasedOrder": "2026-12-14",
    "nexusDownloads": 0,
    "estimatedPriceThb": 330,
    "tags": [
      "แปลภาษาไทย 100%",
      "Blind Descent",
      "ดิ่งลึก พิภพแดง",
      "เอาชีวิตรอดไซไฟ",
      "Chakra Petch",
      "IBM Plex Sans Thai",
      "Unreal Engine 5.6",
      "Steam"
    ],
    "seoKeywords": [
      "Blind Descent ม็อดไทย",
      "Blind Descent ม็อดภาษาไทย",
      "Blind Descent แปลไทย",
      "ดิ่งลึก พิภพแดง ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/blinddescent/mods/10",
    "featured": true,
    "media": {
      "header": "/mods/blind-descent/header.webp",
      "cover": "/mods/blind-descent/cover.webp",
      "ogImage": "/mods/blind-descent/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/blind-descent/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Blind Descent ดิ่งลึก พิภพแดง",
          "caption": "ภาพปกม็อดภาษาไทย Blind Descent (ดิ่งลึก พิภพแดง)",
          "tag": "Cover"
        },
        {
          "src": "/mods/blind-descent/gallery-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทยในเกม Blind Descent",
          "caption": "หน้าเมนูหลักภาษาไทย (เล่นคนเดียว, เล่นหลายคน, ตั้งค่า, เครดิต)",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/blind-descent/gallery-02.webp",
          "alt": "หน้าจอเลือกตัวละครภาษาไทยในเกม Blind Descent",
          "caption": "หน้าจอเลือกตัวละครและประวัติผู้บุกเบิกภาษาไทย",
          "tag": "Character"
        },
        {
          "src": "/mods/blind-descent/gallery-03.webp",
          "alt": "หน้าตั้งค่าวิดีโอและกราฟิกภาษาไทยในเกม Blind Descent",
          "caption": "เมนูตั้งค่าวิดีโอและคุณภาพกราฟิกภาษาไทยครบทุกหัวข้อ",
          "tag": "Settings"
        },
        {
          "src": "/mods/blind-descent/gallery-04.webp",
          "alt": "ซับไตเติลคัตซีนเปิดเรื่องภาษาไทยในเกม Blind Descent",
          "caption": "ซับไตเติลคัตซีนบทพูดระหว่างทีมสำรวจดิ่งลงใต้พิภพดาวอังคาร",
          "tag": "Cutscene"
        },
        {
          "src": "/mods/blind-descent/gallery-05.webp",
          "alt": "หน้าจอแผนที่และคำอธิบายสัญลักษณ์ภาษาไทยในเกม Blind Descent",
          "caption": "หน้าจอแผนที่และคำอธิบายสัญลักษณ์ภาษาไทยคมชัดบนจอ Ultrawide 21:9",
          "tag": "Map"
        },
        {
          "src": "/mods/blind-descent/gallery-06.webp",
          "alt": "เมนูหยุดชั่วคราวภาษาไทยในเกม Blind Descent",
          "caption": "เมนูหยุดชั่วคราว (เล่นต่อ, แจ้งบั๊ก, แก้ติดค้าง, ตั้งค่า, คู่มือแนะนำ)",
          "tag": "Pause Menu"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Chakra Petch + IBM Plex Sans Thai + Mali",
      "translatedLines": "5,703 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.6 (IoStore)",
      "fileSize": "3.75 MB",
      "releasedAt": "14 ธ.ค. 2026",
      "updatedAt": "14 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / Epic / GOG (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1209970/Blind_Descent/",
        "steamAppId": 1209970
      },
      {
        "platform": "gog",
        "label": "GOG (PC)",
        "url": "https://www.gog.com/en/game/blind_descent"
      }
    ],
    "files": [
      {
        "id": "blind-descent-v1-0",
        "fileName": "BD_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (Blind Descent)",
        "version": "v1.0",
        "size": "3.75 MB",
        "uploadedAt": "14 ธ.ค. 2026",
        "sha256": "88cd3a9164486d6216069d26d938c333ea505e6a126417593794af1d55a695fa",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/blind-descent-v1.0/BD_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์ ZIP แล้วคัดลอกโฟลเดอร์ BlindDescent ไปวางทับในโฟลเดอร์หลักของตัวเกม (ตั้งภาษาเกมเป็น English)",
        "backupUrl": "https://drive.google.com/file/d/1baFVoijl14VVncvdVdyHLD6A9fHBWd-V/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Blind Descent",
      "releaseDate": "2 ธ.ค. 2026",
      "developers": [
        "Pokuch"
      ],
      "publishers": [
        "META Publishing"
      ],
      "genres": [
        "เอาชีวิตรอด",
        "ไซไฟ",
        "ผจญภัย"
      ],
      "shortDescription": "ผจญภัยเอาตัวรอดในโลกเปิดใต้พิภพดาวอังคารใน Blind Descent เล่นคนเดียวหรือร่วมทีมสูงสุด 4 คน เพื่อตามหาลูกเรือที่หายไป สร้างอุปกรณ์ อัปเกรดฐาน และกลายพันธุ์ปรับตัวสู่ระบบนิเวศต่างดาวสุดลึกลับ",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i3"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "DirectX 12 GPU (VRAM 4 GB)"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 42 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5 ขึ้นไป"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 32 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "DirectX 12 GPU (VRAM 6 GB)"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 42 GB"
        }
      ]
    }
  },
  {
    "slug": "stage-tour",
    "gameTitle": "STAGE TOUR",
    "thaiTitle": "STAGE TOUR ม็อดภาษาไทย",
    "shortDescription": "STAGE TOUR - ม็อดภาษาไทย 100% แปลครบ 3,486 ข้อความ พร้อมฟอนต์ IBM Plex Sans Thai | รองรับ : Steam (PC)",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกมดนตรีริทึมร็อก STAGE TOUR จาก RedOctane Games แปลครบทุกข้อความในเกมทั้งหมด 3,486 ข้อความ ครอบคลุมหน้าเมนูหลัก, โหมดทัวร์ (Tour Mode), เล่นด่วน, วัดความแม่นยำ, ปาร์ตี้, คาราโอเกะ, ฝึกซ้อม, การปรับแต่งคอนโทรลเลอร์และกีตาร์, ระบบตั้งค่า, บทสนทนาในเกม, เควสต์, ชื่อมอดิฟายเออร์ และไอเทมสะสม คงทับศัพท์ชื่อเพลงและชื่อศิลปินลิขสิทธิ์ต้นฉบับเพื่ออรรถรส ใช้ฟอนต์ IBM Plex Sans Thai ปรับแต่งระยะสระ-วรรณยุกต์ (PUA) สำหรับ Unity 6 ให้อ่านคมชัด ตัดคำภาษาไทยอัตโนมัติ ไม่มีสระลอยหรือวรรณยุกต์ทับซ้อน",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งหมด 3,486 ข้อความ ครอบคลุมทุกโหมดการเล่น (โหมดทัวร์, เล่นด่วน, วัดความแม่นยำ, ปาร์ตี้, คาราโอเกะ, ฝึกซ้อม), เมนู UI, ตั้งค่า, เควสต์ และมอดิฟายเออร์",
      "เกลาสำนวนภาษาไทยสไตล์เกมดนตรีร็อกสมัยใหม่ กระชับ ชัดเจน ทรงพลัง พร้อมคงชื่อเพลง ชื่อวง และแบรนด์เครื่องดนตรีลิขสิทธิ์ต้นฉบับ",
      "ฟอนต์ IBM Plex Sans Thai (Medium / SemiBold / Bold) ปรับแต่ง PUA สำหรับ Unity 6 คาลิเบรตสระบน-วรรณยุกต์และหางพยัญชนะไม่ซ้อนทับและไม่หลุดขอบ",
      "ระบบตัดคำภาษาไทยอัตโนมัติ (ZWSP) รองรับการขึ้นบรรทัดใหม่ในป้ายข้อความและระบบผันตัวเลข Plural ได้อย่างถูกต้อง",
      "ติดตั้งง่ายเพียงวางโฟลเดอร์ StageTour_Data/ ทับในโฟลเดอร์เกม รองรับการเล่นครบทุกโหมดทั้งโซโล่และเล่นกับเพื่อน"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ STAGE_TOUR_ThaiMod_v1.0.zip",
      "เปิดเข้าไปในโฟลเดอร์ STAGE_TOUR_ThaiMod/ แล้วนำโฟลเดอร์ StageTour_Data/ ไปวางทับในโฟลเดอร์หลักของเกม (ตำแหน่งเดียวกับ StageTour.exe) และกดยืนยันวางทับไฟล์",
      "เปิดเกมและเลือกภาษาในตั้งค่าเป็น English ก็พร้อมแสดงผลภาษาไทยทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\STAGE TOUR\\",
    "uninstallNote": "ใน Steam คลิกขวาที่เกม → คุณสมบัติ → ไฟล์ที่ติดตั้ง → กด ตรวจสอบความสมบูรณ์ของไฟล์เกม (Verify integrity of game files) เพื่อคืนค่าไฟล์เกมต้นฉบับ",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "IBM Plex Sans Thai (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "แอ็กชัน",
      "ดนตรี",
      "จังหวะ"
    ],
    "releasedOrder": "2026-12-14",
    "estimatedPriceThb": 1079,
    "tags": [
      "แปลภาษาไทย 100%",
      "STAGE TOUR",
      "เกมดนตรี",
      "IBM Plex Sans Thai",
      "Unity 6 IL2CPP",
      "Steam"
    ],
    "seoKeywords": [
      "STAGE TOUR ม็อดไทย",
      "STAGE TOUR ม็อดภาษาไทย",
      "STAGE TOUR แปลไทย",
      "Stage Tour Thai Mod",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/7?game_id=11496",
    "featured": true,
    "media": {
      "header": "/mods/stage-tour/header.webp",
      "cover": "/mods/stage-tour/cover.webp",
      "ogImage": "/mods/stage-tour/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/stage-tour/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย STAGE TOUR",
          "caption": "ภาพปกม็อดภาษาไทย STAGE TOUR",
          "tag": "Cover"
        },
        {
          "src": "/mods/stage-tour/gallery-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทยในเกม STAGE TOUR",
          "caption": "หน้าเมนูหลักภาษาไทย (เล่นเลย, ฝึกซ้อม, ปาร์ตี้, คอลเลกชัน, ตั้งค่า, ออกจากเกม)",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/stage-tour/gallery-02.webp",
          "alt": "หน้าต่างตั้งค่าผู้เล่นภาษาไทยในเกม STAGE TOUR",
          "caption": "หน้าต่างแนะนำการตั้งค่าผู้เล่นและเมนูตั้งค่าทั่วไปภาษาไทย",
          "tag": "Settings"
        },
        {
          "src": "/mods/stage-tour/gallery-03.webp",
          "alt": "หน้าเมนูตั้งค่าภาพและกราฟิกภาษาไทยในเกม STAGE TOUR",
          "caption": "เมนูตั้งค่าวิดีโอและคุณภาพกราฟิกภาษาไทยครบทุกตัวเลือก",
          "tag": "Graphics"
        },
        {
          "src": "/mods/stage-tour/gallery-04.webp",
          "alt": "เมนูตั้งค่าส่วนตัวผู้เล่นและหน้าเครดิตในเกม STAGE TOUR",
          "caption": "แถบตั้งค่าส่วนตัวผู้เล่น (ความเร็วไฮเวย์, คอนโทรลเลอร์, ไมโครโฟน) และหน้าเครดิต",
          "tag": "Profile"
        },
        {
          "src": "/mods/stage-tour/gallery-05.webp",
          "alt": "หน้าจอเลือกเพลงโหมดเล่นด่วนภาษาไทยในเกม STAGE TOUR",
          "caption": "หน้าจอเลือกเพลงในโหมดเล่นด่วน (Quickplay) แสดงรายละเอียดเพลงภาษาไทย",
          "tag": "Quickplay"
        },
        {
          "src": "/mods/stage-tour/gallery-06.webp",
          "alt": "หน้าจอเลือกเครื่องดนตรีและระดับความยากภาษาไทยในเกม STAGE TOUR",
          "caption": "หน้าเลือกเครื่องดนตรี ระดับความยาก และความยากเฉลี่ยของเพลงในโหมดเล่นด่วน",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "IBM Plex Sans Thai",
      "translatedLines": "3,486 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 (IL2CPP)",
      "fileSize": "161.96 MB",
      "releasedAt": "14 ธ.ค. 2026",
      "updatedAt": "14 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/4452700/STAGE_TOUR/",
        "steamAppId": 4452700
      }
    ],
    "files": [
      {
        "id": "stage-tour-v1-0",
        "fileName": "STAGE_TOUR_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (STAGE TOUR)",
        "version": "v1.0",
        "size": "161.96 MB",
        "uploadedAt": "14 ธ.ค. 2026",
        "sha256": "7f23bdb599651eef854159a88776ce26cfaf447f0a666ea9373186b4d2129700",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/stage-tour-v1.0/STAGE_TOUR_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิดโฟลเดอร์ STAGE_TOUR_ThaiMod จากนั้นนำโฟลเดอร์ StageTour_Data ไปวางทับในโฟลเดอร์หลักของเกม (ตั้งภาษาในเกมเป็น English)",
        "backupUrl": "https://drive.google.com/file/d/1S0HDkO6daT4JSUK12VIoR8gVRTDgIt8y/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "STAGE TOUR",
      "releaseDate": "9 ธ.ค. 2026",
      "developers": [
        "RedOctane Games"
      ],
      "publishers": [
        "RedOctane Games"
      ],
      "genres": [
        "แอ็กชัน"
      ],
      "shortDescription": "สร้างวงดนตรี ขึ้นเวที และออกทัวร์ใน Stage Tour วิวัฒนาการขั้นต่อไปของเกมริทึมดนตรี บรรเลงเพลงลิขสิทธิ์กว่า 90 แทร็ก ปลดล็อกกีตาร์แท้จาก Gibson®, Epiphone® และ Kramer® กว่า 180 รุ่น พร้อม 5 โหมดการเล่นรวมถึงโหมดทัวร์สไตล์โร้กไลต์",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Pentium Dual-Core G620 / FX-4100 X4"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GeForce GTX 460 / Radeon HD 7770"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 15 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Core i3-8100 / Ryzen 3 1200"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GeForce GTX 1050 Ti / Radeon R9 380"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 15 GB"
        }
      ]
    }
  },
  {
    "slug": "we-were-here-tomorrow",
    "gameTitle": "We Were Here Tomorrow",
    "thaiTitle": "We Were Here Tomorrow ม็อดภาษาไทย (พรุ่งนี้ ที่เคยอยู่ด้วยกัน)",
    "shortDescription": "We Were Here Tomorrow (พรุ่งนี้ ที่เคยอยู่ด้วยกัน) - ม็อดภาษาไทย 100% แปลครบ 2,113 รายการ + โลโก้ไทย | รองรับ : Steam (PC)",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกมผจญภัย Co-op ไขปริศนาข้ามเวลา We Were Here Tomorrow (พรุ่งนี้ ที่เคยอยู่ด้วยกัน) แปลครบทั้งหมด 2,113 รายการ (UI/เมนู เอกสาร แฟกซ์ อีเมล ปริศนา 905 รายการ และซับไตเติลบทพูดทั้ง 385 ไฟล์ 1,208 บล็อก) คงเอกลักษณ์สรรพนามและน้ำเสียงตัวละครหลักทุกตัว (อลาร์ด, ผู้อำนวยการนอร์เชก, ดร. เมอร์เรย์, ดร. โรดริเกซ, ดร. แคทลีน โบว์ และรามา) พร้อมฟอนต์ IBM Plex Sans Thai Looped ปรับ PUA และโลโก้ภาษาไทย “พรุ่งนี้ ที่เคยอยู่ด้วยกัน” ภายในเกม",
    "features": [
      "แปลภาษาไทยครบ 100% (2,113 รายการ): เมนูหลัก การตั้งค่า ระบบ Co-op เอกสาร แฟกซ์ อีเมล ปริศนา และซับไตเติลบทพูดตลอดทั้งเกม",
      "สำนวนแปลธรรมชาติระดับ HoYoverse แยกน้ำเสียงและสรรพนามตรงตามบุคลิกของตัวละครหลักทุกตัว",
      "ฟอนต์ภาษาไทย IBM Plex Sans Thai Looped ปรับแต่ง PUA สำหรับ Unity 6 พร้อมตัดคำอัตโนมัติ ไม่มีสระลอยหรือวรรณยุกต์ซ้อน",
      "โลโก้เกมภาษาไทย “พรุ่งนี้ ที่เคยอยู่ด้วยกัน” สไตล์ Retro-Chrome แทนที่โลโก้เดิมในหน้าเมนูหลักและหน้าเข้าเกม",
      "ติดตั้งง่ายแบบ Drag & Drop พร้อมตราประทับ MaTaReaL ในเมนูหลักและเครดิตภาษาไทย"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ WWHT_ThaiMod_v1.0.zip ออกมาให้เรียบร้อย",
      "เปิดเข้าไปในโฟลเดอร์ WWHT_ThaiMod แล้วคัดลอกไฟล์และโฟลเดอร์ทั้งหมดข้างในไปวางทับในโฟลเดอร์หลักของเกม (ตำแหน่งเดียวกับ We Were Here Tomorrow.exe)",
      "เปิดเข้าเกมตามปกติ — ครั้งแรกหลังติดตั้งจะใช้เวลาสร้าง Interop ประมาณ 20–40 วินาที และตั้งค่าภาษาในเกมเป็น English ตัวม็อดจะแสดงเป็นภาษาไทยทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\We Were Here Tomorrow\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, .doorstop_version, doorstop_config.ini รวมถึงโฟลเดอร์ BepInEx และ dotnet ออกจากโฟลเดอร์เกม แล้วกด Verify integrity of game files ใน Steam",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "IBM Plex Sans Thai Looped (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "ผจญภัย",
      "แคชชวล",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "we-were-here-tomorrow",
      "metacriticScore": 70,
      "openCriticScore": 74,
      "openCriticTier": "Fair"
    },
    "releasedOrder": "2026-12-13",
    "estimatedPriceThb": 369,
    "tags": [
      "แปลภาษาไทย 100%",
      "โลโก้ไทยในเกม",
      "Co-op ไขปริศนา",
      "IBM Plex Sans Thai",
      "Unity 6",
      "Steam"
    ],
    "seoKeywords": [
      "We Were Here Tomorrow ม็อดไทย",
      "We Were Here Tomorrow ม็อดภาษาไทย",
      "พรุ่งนี้ ที่เคยอยู่ด้วยกัน ม็อดไทย",
      "We Were Here Tomorrow แปลไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/wewereheretomorrow/mods/3",
    "featured": true,
    "media": {
      "header": "/mods/we-were-here-tomorrow/header.webp",
      "cover": "/mods/we-were-here-tomorrow/cover.webp",
      "ogImage": "/mods/we-were-here-tomorrow/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/we-were-here-tomorrow/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย We Were Here Tomorrow พรุ่งนี้ ที่เคยอยู่ด้วยกัน",
          "caption": "ภาพปกม็อดภาษาไทย We Were Here Tomorrow — พรุ่งนี้ ที่เคยอยู่ด้วยกัน",
          "tag": "Cover"
        },
        {
          "src": "/mods/we-were-here-tomorrow/gallery/01.webp",
          "alt": "หน้าเมนูหลักและโลโก้ภาษาไทย พรุ่งนี้ ที่เคยอยู่ด้วยกัน",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย “พรุ่งนี้ ที่เคยอยู่ด้วยกัน” และเมนู Co-op ภาษาไทย",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/we-were-here-tomorrow/gallery/02.webp",
          "alt": "หน้าต่างรายชื่อเพื่อนภาษาไทยในเกม We Were Here Tomorrow",
          "caption": "หน้าต่างรายชื่อเพื่อนและระบบชวนเล่นออนไลน์ภาษาไทย",
          "tag": "Menu"
        },
        {
          "src": "/mods/we-were-here-tomorrow/gallery/03.webp",
          "alt": "หน้าเมนูตั้งค่าการเล่นภาษาไทย",
          "caption": "เมนูตั้งค่าการเล่น ภาษา และขนาดคำบรรยายภาษาไทย",
          "tag": "Settings"
        },
        {
          "src": "/mods/we-were-here-tomorrow/gallery/04.webp",
          "alt": "หน้าเมนูตั้งค่าวิดีโอภาษาไทย",
          "caption": "เมนูตั้งค่าวิดีโอ ความละเอียดหน้าจอ และ DLSS ภาษาไทย",
          "tag": "Settings"
        },
        {
          "src": "/mods/we-were-here-tomorrow/gallery/05.webp",
          "alt": "หน้าจอแจ้งเตือนระบบแชทเสียงภาษาไทย",
          "caption": "หน้าจอแจ้งเตือนระบบแชทเสียงภายในเกมพร้อมฟอนต์ IBM Plex Sans Thai Looped",
          "tag": "UI"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Hydrogen",
      "fontUsed": "IBM Plex Sans Thai Looped",
      "translatedLines": "2,113 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 (IL2CPP)",
      "fileSize": "33.62 MB",
      "releasedAt": "13 ธ.ค. 2026",
      "updatedAt": "13 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2315050/We_Were_Here_Tomorrow/",
        "steamAppId": 2315050
      }
    ],
    "files": [
      {
        "id": "we-were-here-tomorrow-v1-0",
        "fileName": "WWHT_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% + โลโก้ไทย (Steam PC)",
        "version": "v1.0",
        "size": "33.62 MB",
        "uploadedAt": "13 ธ.ค. 2026",
        "sha256": "c62b2072a1caf0ec35b436b4766b83e08abbce4d1f903a59ebe3ebce00ecf1fc",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/wwht-v1.0/WWHT_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิดโฟลเดอร์ WWHT_ThaiMod จากนั้นคัดลอกไฟล์และโฟลเดอร์ทั้งหมดข้างในไปวางทับในโฟลเดอร์หลักของเกม",
        "backupUrl": "https://drive.google.com/file/d/1zwt3vpntugYlXPF49bNyJDGSoWy_LSNr/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "We Were Here Tomorrow",
      "releaseDate": "20 ต.ค. 2026",
      "developers": [
        "Total Mayhem Games"
      ],
      "publishers": [
        "Total Mayhem Games"
      ],
      "genres": [
        "แอ็กชัน",
        "ผจญภัย",
        "แคชชวล",
        "อินดี้"
      ],
      "shortDescription": "ก้าวเข้าสู่ศูนย์วิจัยกาลเวลานอร์เชกในแอนตาร์กติกา ร่วมมือกับคู่หูไขปริศนาข้ามเวลาด้วยอุปกรณ์ต้นแบบและวิทยุสื่อสารเพื่อหยุดยั้งภัยพิบัติควอนตัม",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Ryzen 5 3600 or equivalent"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Nvidia GTX 1660Ti 6 GB or equivalent"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 25 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Ryzen 5 5600X or equivalent"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Nvidia GeForce RTX 3060 or equivalent"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 25 GB"
        }
      ]
    }
  },
  {
    "slug": "waltz-and-jam",
    "gameTitle": "Waltz and Jam",
    "thaiTitle": "Waltz and Jam ม็อดภาษาไทย (วอลซ์กับแจม)",
    "shortDescription": "Waltz and Jam (วอลซ์กับแจม) - ม็อดภาษาไทย 100% แปลครบ 6,850 แถว + โลโก้ไทย | รองรับ : Steam (PC)",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกมแอ็กชันผจญภัย Waltz and Jam (วอลซ์กับแจม) แปลครบทุกข้อความในเกม 6,850 แถว ครอบคลุมบทสนทนา เนื้อเรื่อง เควสต์ บันทึกของ G ไอเทม หินโฮลี่โมลี่ เมนู และคำอธิบายทั้งหมด อ้างอิงความหมายจากทั้งต้นฉบับภาษาเกาหลีและภาษาอังกฤษ เกลาสำนวนการ์ตูนวัยรุ่นอ่านสนุกและคงอารมณ์นิ่งกินใจในฉากสำคัญ พร้อมโลโก้เกมภาษาไทย “วอลซ์กับแจม” หน้าไตเติล เปลี่ยนชื่อป้ายเลือกภาษาเป็น “ภาษาไทย” และใช้ฟอนต์ FC Lamoon (เอฟซี ละมุน) ที่ปรับตำแหน่งสระ-วรรณยุกต์ครบ 4 ชั้น",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งเกม (6,850 แถว) ครอบคลุมบทสนทนา เนื้อเรื่อง เควสต์ บันทึกของ G ไอเทม หินโฮลี่โมลี่ และเมนูตั้งค่า",
      "อ้างอิงทั้งต้นฉบับเกาหลีและอังกฤษ เกลาสำนวนการ์ตูนวัยรุ่นอ่านเพลิน พร้อมล็อกศัพท์เฉพาะตัวละครและสถานที่ตรงกันทั้งเกม",
      "จัดทำโลโก้เกมภาษาไทย “วอลซ์กับแจม” บนหน้าหลัก พร้อมตราประทับ MaTaReaL และเครดิตภาษาไทย",
      "ใช้ฟอนต์ FC Lamoon (เอฟซี ละมุน) ปรับ PUA ครบทุกตำแหน่ง สระไม่ลอย วรรณยุกต์ไม่ซ้อน พร้อมตัดคำไทยอัตโนมัติ",
      "เปลี่ยนชื่อตัวเลือกภาษาในเมนูตั้งค่าเป็น “ภาษาไทย” ชัดเจน ติดตั้งง่ายแค่วางทับโฟลเดอร์ WaltzAndJam_Data"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ WaltzAndJam_ThaiMod_v1.0.zip",
      "คัดลอกโฟลเดอร์ WaltzAndJam_Data ไปวางทับในโฟลเดอร์หลักของเกม (ตำแหน่งเดียวกับ WaltzAndJam.exe)",
      "เปิดเกม เข้า ตั้งค่า > ภาษา แล้วเลือก ภาษาไทย เพื่อใช้งาน"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Waltz and Jam\\",
    "uninstallNote": "บน Steam คลิกขวาที่เกม Waltz and Jam > Properties > Installed Files > กด Verify integrity of game files เพื่อคืนไฟล์ต้นฉบับ",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "FC Lamoon (Fontcraft)"
      }
    ],
    "genres": [
      "แอ็กชัน",
      "ผจญภัย",
      "แคชชวล",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "waltz-and-jam",
      "metacriticScore": 85,
      "metacriticUrl": "https://www.metacritic.com/game/pc/waltz-and-jam"
    },
    "releasedOrder": "2026-12-12",
    "estimatedPriceThb": 625,
    "tags": [
      "แปลภาษาไทย 100%",
      "โลโก้ไทยในเกม",
      "แอ็กชันผจญภัย",
      "FC Lamoon",
      "Unity 6",
      "Steam"
    ],
    "seoKeywords": [
      "Waltz and Jam ม็อดไทย",
      "Waltz and Jam ม็อดภาษาไทย",
      "วอลซ์กับแจม ม็อดไทย",
      "Waltz and Jam แปลไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11519",
    "featured": true,
    "media": {
      "header": "/mods/waltz-and-jam/header.webp",
      "cover": "/mods/waltz-and-jam/cover.webp",
      "ogImage": "/mods/waltz-and-jam/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/waltz-and-jam/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Waltz and Jam วอลซ์กับแจม",
          "caption": "ภาพปกม็อดภาษาไทย Waltz and Jam (วอลซ์กับแจม)",
          "tag": "Cover"
        },
        {
          "src": "/mods/waltz-and-jam/gallery-01.webp",
          "alt": "หน้าไตเติลและโลโก้ภาษาไทย วอลซ์กับแจม",
          "caption": "หน้าไตเติลพร้อมโลโก้ภาษาไทย วอลซ์กับแจม และเมนูภาษาไทย",
          "tag": "Title"
        },
        {
          "src": "/mods/waltz-and-jam/gallery-02.webp",
          "alt": "หน้าตั้งค่าและการเลือกภาษาไทยในเกม",
          "caption": "เมนูตั้งค่าพร้อมป้ายเลือกภาษา “ภาษาไทย”",
          "tag": "Menu"
        },
        {
          "src": "/mods/waltz-and-jam/gallery-03.webp",
          "alt": "หน้าจอเลือกโหมดการเล่นภาษาไทย",
          "caption": "หน้าเลือกโหมดปกติและโหมดช่วยเหลือภาษาไทย",
          "tag": "UI"
        },
        {
          "src": "/mods/waltz-and-jam/gallery-04.webp",
          "alt": "ฉากคัตซีนเปิดเกมภาษาไทย",
          "caption": "คัตซีนเปิดเกมพร้อมบทพูดภาษาไทยสไตล์การ์ตูน",
          "tag": "Cutscene"
        },
        {
          "src": "/mods/waltz-and-jam/gallery-05.webp",
          "alt": "บทสนทนาผู้เฝ้าสุสานภาษาไทย",
          "caption": "บทสนทนาในเกมพร้อมฟอนต์ FC Lamoon สระ-วรรณยุกต์ตรงตำแหน่ง",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/waltz-and-jam/gallery-06.webp",
          "alt": "หน้าจอจุดคืนชีพและข้อความระบบภาษาไทย",
          "caption": "ข้อความแจ้งเตือนจุดคืนชีพและระบบเกมภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Hydrogen",
      "fontUsed": "FC Lamoon",
      "translatedLines": "6,850 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 (IL2CPP)",
      "fileSize": "180.19 MB",
      "releasedAt": "12 ธ.ค. 2026",
      "updatedAt": "12 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2686570/",
        "steamAppId": 2686570
      }
    ],
    "files": [
      {
        "id": "waltz-and-jam-v1-0",
        "fileName": "WaltzAndJam_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% + โลโก้ไทย (Steam PC)",
        "version": "v1.0",
        "size": "180.19 MB",
        "uploadedAt": "12 ธ.ค. 2026",
        "sha256": "0F785C093D139EFDD6F5E83A3E6BA44565441E581EF0F60464817B3238E67C71",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/waltz-and-jam-v1.0/WaltzAndJam_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ WaltzAndJam_Data ไปวางทับในโฟลเดอร์หลักของเกม เลือกภาษาเป็น ภาษาไทย",
        "backupUrl": "https://drive.google.com/file/d/18Q3OCm1pH3vQtfasVynW_unrodEsIn33/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Waltz and Jam",
      "releaseDate": "2 ธ.ค. 2026",
      "developers": [
        "Flyway Games, Inc."
      ],
      "publishers": [
        "Flyway Games, Inc.",
        "KRAFTON, Inc."
      ],
      "genres": [
        "แอ็กชัน",
        "ผจญภัย",
        "แคชชวล"
      ],
      "shortDescription": "ผจญภัยไปกับวอลซ์ ดวงวิญญาณผู้ตื่นขึ้นท่ามกลางสุสาน และแจม ลูกสุนัขคู่ใจแสนซน ผ่านดินแดนแห่งบาปทั้งเจ็ดเพื่อไขความลับและฝ่าฟันปริศนาสุดสร้างสรรค์",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5 / AMD Ryzen 5"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10/11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i7 / AMD Ryzen 7"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        }
      ]
    }
  },
  {
    "slug": "professor-layton-and-the-new-world-of-steam",
    "gameTitle": "Professor Layton and the New World of Steam",
    "thaiTitle": "Professor Layton and the New World of Steam ม็อดภาษาไทย (ศาสตราจารย์เลตัน กับโลกใหม่แห่งไอน้ำ)",
    "shortDescription": "Professor Layton and the New World of Steam (ศาสตราจารย์เลตัน กับโลกใหม่แห่งไอน้ำ) - ม็อดภาษาไทย 100% แปลครบ 11,576 แถว | รองรับ : Steam / PC",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกมผจญภัยไขปริศนา Professor Layton and the New World of Steam (ศาสตราจารย์เลตัน กับโลกใหม่แห่งไอน้ำ) แปลครบทุกข้อความในเกม 11,576 แถว (9,040 ข้อความไม่ซ้ำ) ครอบคลุมเนื้อเรื่อง บทสนทนา โจทย์ปริศนา คำใบ้ เมนู และคำอธิบายไอเทม อ้างอิงความหมายและน้ำเสียงตัวละครจากทั้งต้นฉบับภาษาอังกฤษและภาษาญี่ปุ่น พร้อมโลโก้เกมภาษาไทยและปุ่มเริ่มเกมภาษาไทย ใช้ฟอนต์ Sarabun อ่านโจทย์ปริศนายาวๆ ได้คมชัดสบายตา",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งเกม (11,576 แถว) ครอบคลุมเนื้อเรื่อง บทสนทนา โจทย์ปริศนา คำใบ้ เมนู และสารานุกรมปริศนา",
      "อ้างอิงทั้งต้นฉบับอังกฤษและญี่ปุ่น ให้สำนวนตัวละครเป็นธรรมชาติและเงื่อนไขโจทย์ปริศนาแม่นยำครบถ้วน",
      "จัดทำโลโก้เกมภาษาไทย “ศาสตราจารย์เลตัน กับโลกใหม่แห่งไอน้ำ” หน้าไตเติลและฉากเปิด พร้อมปุ่มเริ่มเกมภาษาไทยและตราประทับ MaTaReaL",
      "ใช้ฟอนต์ Sarabun (สารบรรณ) พร้อมแพตช์ Glyph ตัดคำอัตโนมัติ (สระ-วรรณยุกต์ตรงตำแหน่ง 100%)",
      "แพ็กแบบ UE5.8 IoStore ครบ 3 ไฟล์คู่กัน (pak / utoc / ucas) วางใน ~mods ไม่ทับไฟล์ต้นฉบับเกม"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ PL_NWoS_ThaiMod_v1.0.zip",
      "คัดลอกโฟลเดอร์ L5LT_UE ไปวางรวมในโฟลเดอร์หลักของเกม (โฟลเดอร์เดียวกับที่มีไฟล์ LaytonGame.exe)",
      "เข้าเกมแล้วตั้งค่าภาษาเป็น English (US) หรือ English (UK) เพื่อใช้งานภาษาไทย"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Professor Layton and the New World of Steam\\",
    "uninstallNote": "ลบเฉพาะไฟล์ม็อด 3 ไฟล์ (L5LT_UE_TH_P.pak, L5LT_UE_TH_P.utoc, L5LT_UE_TH_P.ucas) ออกจาก L5LT_UE\\Content\\Paks\\~mods\\",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Sarabun (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "ผจญภัย",
      "ไขปริศนา",
      "สืบสวน",
      "เนื้อเรื่อง"
    ],
    "releasedOrder": "2026-12-11",
    "estimatedPriceThb": 2177,
    "tags": [
      "แปลภาษาไทย 100%",
      "โลโก้ไทยในเกม",
      "ไขปริศนา",
      "Sarabun",
      "Unreal Engine 5.8",
      "Steam"
    ],
    "seoKeywords": [
      "Professor Layton and the New World of Steam ม็อดไทย",
      "Professor Layton and the New World of Steam ม็อดภาษาไทย",
      "ศาสตราจารย์เลตัน กับโลกใหม่แห่งไอน้ำ ม็อดไทย",
      "Layton New World of Steam แปลไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11507",
    "featured": true,
    "media": {
      "header": "/mods/professor-layton-and-the-new-world-of-steam/header.webp",
      "cover": "/mods/professor-layton-and-the-new-world-of-steam/cover.webp",
      "ogImage": "/mods/professor-layton-and-the-new-world-of-steam/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/professor-layton-and-the-new-world-of-steam/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Professor Layton and the New World of Steam",
          "caption": "ภาพปกม็อดภาษาไทย ศาสตราจารย์เลตัน กับโลกใหม่แห่งไอน้ำ",
          "tag": "Cover"
        },
        {
          "src": "/mods/professor-layton-and-the-new-world-of-steam/gallery-01.webp",
          "alt": "หน้าไตเติลและโลโก้ภาษาไทยในเกม",
          "caption": "โลโก้เกมภาษาไทย ศาสตราจารย์เลตัน กับโลกใหม่แห่งไอน้ำ บนหน้าไตเติล",
          "tag": "Title"
        },
        {
          "src": "/mods/professor-layton-and-the-new-world-of-steam/gallery-02.webp",
          "alt": "หน้าเลือกภาษาและเมนูภาษาไทย",
          "caption": "หน้าเลือกภาษาและการตั้งค่าภาษาไทย",
          "tag": "Menu"
        },
        {
          "src": "/mods/professor-layton-and-the-new-world-of-steam/gallery-03.webp",
          "alt": "ซับไตเติลบทสนทนาภาษาไทยฉากเปิดเกม",
          "caption": "ซับไตเติลบทสนทนาภาษาไทยคมชัด สระ-วรรณยุกต์ตรงตำแหน่ง",
          "tag": "Story"
        },
        {
          "src": "/mods/professor-layton-and-the-new-world-of-steam/gallery-04.webp",
          "alt": "ฉากคัตซีนและบทสนทนาภาษาไทย",
          "caption": "ฉากคัตซีนภาษาไทยสไตล์ HoYoverse",
          "tag": "Cutscene"
        },
        {
          "src": "/mods/professor-layton-and-the-new-world-of-steam/gallery-05.webp",
          "alt": "บรรยากาศเมืองสตีมไบซันพร้อมซับไตเติลไทย",
          "caption": "เมืองสตีมไบซันกับคำบรรยายภาษาไทย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/professor-layton-and-the-new-world-of-steam/gallery-06.webp",
          "alt": "บทสนทนาศาสตราจารย์เลตันและลุคภาษาไทย",
          "caption": "บทสนทนาศาสตราจารย์เลตันและลุคในเมืองสตีมไบซัน",
          "tag": "Dialogue"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Sarabun",
      "translatedLines": "11,576 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.8 (IoStore)",
      "fileSize": "7.06 MB",
      "releasedAt": "11 ธ.ค. 2026",
      "updatedAt": "11 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3384600/",
        "steamAppId": 3384600
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/th-th/search/professor%20layton%20and%20the%20new%20world%20of%20steam"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch / Switch 2",
        "url": "https://www.nintendo.com/us/search/#q=Professor+Layton+and+the+New+World+of+Steam"
      }
    ],
    "files": [
      {
        "id": "pl-nwos-v1-0",
        "fileName": "PL_NWoS_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% + โลโก้ไทย (Steam PC)",
        "version": "v1.0",
        "size": "7.06 MB",
        "uploadedAt": "11 ธ.ค. 2026",
        "sha256": "64B89EA796149F2BD24BB4D087053CEC9513793C24FCAC61AD520774C97CF44D",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/professor-layton-nwos-v1.0/PL_NWoS_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ L5LT_UE ไปวางรวมในโฟลเดอร์หลักของเกม ตั้งภาษาเป็น English",
        "backupUrl": "https://drive.google.com/file/d/1X_fo2oJLOuTk-lYL80MjVsLn5xBQqbxa/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Professor Layton and the New World of Steam",
      "releaseDate": "9 ธ.ค. 2026",
      "developers": [
        "LEVEL5 Inc."
      ],
      "publishers": [
        "LEVEL5 Inc."
      ],
      "genres": [
        "ผจญภัย",
        "ไขปริศนา",
        "สืบสวน"
      ],
      "shortDescription": "ร่วมเดินทางไปกับศาสตราจารย์เลตันและลุคสู่เมืองจักรกลไอน้ำ สตีมไบซัน เพื่อไขปริศนาลึกลับครั้งใหม่ที่เต็มไปด้วยกลไกสุดท้าทาย",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5 / AMD Ryzen 5"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10/11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i7 / AMD Ryzen 7"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        }
      ]
    }
  },
  {
    "slug": "nobody-wants-to-die",
    "gameTitle": "Nobody Wants To Die",
    "thaiTitle": "Nobody Wants To Die ม็อดภาษาไทย (ไม่มีใครอยากตาย)",
    "shortDescription": "Nobody Wants To Die (ไม่มีใครอยากตาย) - ม็อดภาษาไทย 100% แปลครบ 8,748 แถว | รองรับ : PC (Steam / Epic)",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกมสืบสวนไซเบอร์พังก์แนว Neo-Noir ปี ค.ศ. 2329 อย่าง Nobody Wants To Die (ไม่มีใครอยากตาย) แปลครบทุกข้อความในเกม 8,748 แถว ครอบคลุมหน้าเมนูหลัก, การตั้งค่า, บทสนทนาทั้งหมด, ตัวเลือกตัดสินใจ, ซับไตเติล, กระดานสืบสวน, เอกสาร/หนังสือพิมพ์ และคำอธิบายอุปกรณ์สืบสวน พร้อมโลโก้หลอดไฟนีออนภาษาไทยหน้าเมนูหลัก ใช้ฟอนต์ IBM Plex Sans Thai อ่านง่ายสบายตา และแก้ค่า LetterSpacing ใน UI เพื่อไม่ให้ตัวอักษรไทยแยกห่าง",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งเกม (8,748 แถว) ครอบคลุมเมนูหลัก, การตั้งค่า, บทสนทนา, ตัวเลือก, ซับไตเติล, กระดานสืบสวน และเอกสารในเกม",
      "เกลาสำนวนแนว Neo-Noir 2329 ให้เป็นธรรมชาติ คุมคู่สรรพนามตัวละครและคำศัพท์เฉพาะ (ไอคอไรต์, แอมโบรเซีย, คลังความทรงจำ, เครื่องจำลองเหตุการณ์) ตรงกันทั้งเรื่อง",
      "เปลี่ยนโลโก้หลอดไฟนีออนหน้าเมนูหลักเป็นภาษาไทย “ไม่มีใครอยากตาย” พร้อมตราประทับ MaTaReaL เข้าธีมต้นฉบับ",
      "ใช้ฟอนต์ IBM Plex Sans Thai พร้อมแก้ปัญหา LetterSpacing ตัวอักษรแยกทั้ง 22 ไฟล์ UI และฝัง Glyph ตัดคำอัตโนมัติ (รองรับทั้ง 16:9 และ 21:9 Ultrawide)",
      "แพ็กแบบ UE5.3 IoStore ครบ 3 ไฟล์คู่กัน (pak / utoc / ucas) วางใน ~mods ไม่ทับไฟล์ต้นฉบับเกม"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ NWTD_ThaiMod_v1.0.zip",
      "คัดลอกโฟลเดอร์ detnoir ไปวางรวมในโฟลเดอร์หลักของเกม (โฟลเดอร์เดียวกับที่มีไฟล์ detnoir.exe)",
      "เข้าเกมแล้วตั้งค่าภาษาในเกมเป็น English เพื่อใช้งานภาษาไทย"
    ],
    "installPathExample": "X:\\Epic Games\\NobodyWantsToDie\\ หรือ Steam\\steamapps\\common\\Nobody Wants to Die\\",
    "uninstallNote": "ลบเฉพาะไฟล์ม็อด 3 ไฟล์ (NobodyWantsToDie_TH_P.pak, NobodyWantsToDie_TH_P.utoc, NobodyWantsToDie_TH_P.ucas) ออกจาก detnoir\\Content\\Paks\\~mods\\",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "IBM Plex Sans Thai (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "ผจญภัย",
      "สืบสวน",
      "ไซไฟ",
      "เนื้อเรื่อง"
    ],
    "releasedOrder": "2026-12-10",
    "estimatedPriceThb": 593,
    "critics": {
      "metacriticSlug": "nobody-wants-to-die",
      "metacriticScore": 75,
      "metacriticUrl": "https://www.metacritic.com/game/nobody-wants-to-die/",
      "openCriticScore": 77,
      "openCriticTier": "Strong",
      "openCriticUrl": "https://opencritic.com/game/17004/nobody-wants-to-die"
    },
    "tags": [
      "แปลภาษาไทย 100%",
      "โลโก้ไทยในเกม",
      "Neo-Noir",
      "IBM Plex Sans Thai",
      "Unreal Engine 5.3",
      "Steam / Epic"
    ],
    "seoKeywords": [
      "Nobody Wants To Die ม็อดไทย",
      "Nobody Wants To Die ม็อดภาษาไทย",
      "Nobody Wants To Die แปลไทย",
      "ไม่มีใครอยากตาย ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/nobodywantstodie/mods/20",
    "featured": true,
    "media": {
      "header": "/mods/nobody-wants-to-die/header.webp",
      "cover": "/mods/nobody-wants-to-die/cover.webp",
      "ogImage": "/mods/nobody-wants-to-die/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/nobody-wants-to-die/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Nobody Wants To Die (ไม่มีใครอยากตาย)",
          "caption": "ภาพปกม็อดภาษาไทย Nobody Wants To Die (ไม่มีใครอยากตาย)",
          "tag": "Cover"
        },
        {
          "src": "/mods/nobody-wants-to-die/gallery-01.webp",
          "alt": "หน้าเมนูหลักและโลโก้นีออนภาษาไทย Nobody Wants To Die",
          "caption": "หน้าเมนูหลักและโลโก้นีออนภาษาไทย ไม่มีใครอยากตาย",
          "tag": "Title"
        },
        {
          "src": "/mods/nobody-wants-to-die/gallery-02.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Nobody Wants To Die",
          "caption": "หน้าตั้งค่ากราฟิกและการควบคุมภาษาไทยคมชัด",
          "tag": "Settings"
        },
        {
          "src": "/mods/nobody-wants-to-die/gallery-03.webp",
          "alt": "ซับไตเติลบทสนทนาภาษาไทยในเกม Nobody Wants To Die",
          "caption": "ซับไตเติลบทสนทนาภาษาไทยสไตล์ Neo-Noir",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/nobody-wants-to-die/gallery-04.webp",
          "alt": "ข่าวหนังสือพิมพ์และเอกสารภาษาไทยในเกม Nobody Wants To Die",
          "caption": "หน้าเอกสารและข่าวหนังสือพิมพ์ภาษาไทยในเกม",
          "tag": "Document"
        },
        {
          "src": "/mods/nobody-wants-to-die/gallery-05.webp",
          "alt": "ฉากเข้าสู่ไทม์สแควร์ภาษาไทยในเกม Nobody Wants To Die",
          "caption": "ชื่อสถานที่และบรรยากาศเมืองนิวยอร์กปี 2329 ภาษาไทย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/nobody-wants-to-die/gallery-06.webp",
          "alt": "ซับไตเติลฉากเปิดเกม Nobody Wants To Die",
          "caption": "ซับไตเติลภาพยนตร์โฆษณาชวนเชื่อเปิดเกมภาษาไทย",
          "tag": "Story"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "IBM Plex Sans Thai",
      "translatedLines": "8,748 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.3 (IoStore)",
      "fileSize": "18.94 MB",
      "releasedAt": "10 ธ.ค. 2026",
      "updatedAt": "10 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / Epic Games (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1939970/Nobody_Wants_to_Die/",
        "steamAppId": 1939970
      },
      {
        "platform": "xbox",
        "label": "Xbox Series X|S",
        "url": "https://www.xbox.com/th-th/games/store/nobody-wants-to-die/9MW8S0G6V2K4"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/th-th/search/nobody%20wants%20to%20die"
      },
      {
        "platform": "epic",
        "label": "Epic Games Store",
        "url": "https://store.epicgames.com/th/p/nobody-wants-to-die-90b543"
      }
    ],
    "files": [
      {
        "id": "nwtd-v1-0",
        "fileName": "NWTD_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% + โลโก้ไทย (Steam / Epic PC)",
        "version": "v1.0",
        "size": "18.94 MB",
        "uploadedAt": "10 ธ.ค. 2026",
        "sha256": "e3f89641977626bb431792c78f624e0daad7d6d5929669bc5f528752287402b8",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/nobody-wants-to-die-v1.0/NWTD_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ detnoir ไปวางรวมในโฟลเดอร์หลักของเกม ตั้งภาษาเป็น English",
        "backupUrl": "https://drive.google.com/file/d/11VjUvzSNb0x3H4d9Ke6EScepL7F8W3wU/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Nobody Wants to Die",
      "releaseDate": "17 ก.ค. 2024",
      "developers": [
        "Critical Hit Games"
      ],
      "publishers": [
        "PLAION",
        "Deep Silver"
      ],
      "genres": [
        "ผจญภัย",
        "สืบสวน",
        "ไซไฟ"
      ],
      "shortDescription": "สวมบทนักสืบ เจมส์ คาร์รา ในมหานครนิวยอร์กปี 2329 ที่มนุษยชาติซื้อความเป็นอมตะได้ ด้วยการสืบสวนคดีฆาตกรรมปริศนาเหนือธรรมชาติแนว Neo-Noir",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i3-8100 or AMD Ryzen 5 2600X"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GTX 1660 Super / AMD RX Vega 56 / Intel Arc A750"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 30 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10/11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-10400 or AMD Ryzen 5 3600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA RTX 3070 Ti / AMD RX 6750 XT"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 30 GB (SSD)"
        }
      ]
    }
  },
  {
    "slug": "lego-party",
    "gameTitle": "LEGO® Party!",
    "thaiTitle": "LEGO® Party! ม็อดภาษาไทย",
    "shortDescription": "LEGO® Party! - ม็อดภาษาไทย 100% แปลครบ 20,639 ข้อความ พร้อมฟอนต์มิตร PUA | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกม LEGO® Party! เกมปาร์ตี้ 4 ผู้เล่นสุดป่วนในธีมตัวต่อ LEGO® แปลครบทั้ง 21 ตารางข้อความ — 20,639 ข้อความจริง ทั้งบทพากย์พิธีกร เท็ด ทอล์กเกอร์ & เพจ เทิร์นเนอร์, ตัวละครในชาเลนจ์โซน, เมนู UI, ตั้งค่า, วิธีเล่น, มินิเกมกว่า 60 เกม, ความสำเร็จ และชิ้นส่วนมินิฟิก 3,382 ชิ้น เกลาสำนวนสไตล์รายการเกมโชว์สนุกสนาน ใช้ฟอนต์มิตร (Mitr SemiBold) ปรับแต่ง PUA สระ-วรรณยุกต์ตรงแกนไม่ลอย พร้อมระบบตัดคำภาษาไทยอัตโนมัติ (ZWSP) รองรับตัวเกมเวอร์ชัน v1.7.16",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้ง 21 ตารางข้อความ (20,639 ข้อความจริง) ครอบคลุมบทพากย์พิธีกร, ชาเลนจ์โซน, มินิเกม, เมนู, วิธีเล่น และชิ้นส่วนมินิฟิก 3,382 ชิ้น",
      "เกลาสำนวนพากย์ไทยสไตล์เกมโชว์สุดป่วนเป็นธรรมชาติ อ่านสนุก ทันมุกตลกของ เท็ด และ เพจ พร้อมระบบตัดคำภาษาไทยอัตโนมัติ (ZWSP)",
      "ใช้ฟอนต์ไทย มิตร (Mitr SemiBold) คาลิเบรต PUA และปรับขอบดำ (Outline) ให้คมชัดเข้ากับธีม LEGO® สระ-วรรณยุกต์วางถูกตำแหน่ง 100%",
      "แสดงผลภาษาไทยทันทีเมื่อตั้งค่าภาษาในเกมเป็น English — แนะนำเปิดคำบรรยาย (Subtitles) ในตั้งค่าเพื่ออ่านบทพากย์ครบทุกช็อต",
      "รองรับการเล่นทั้งโหมดปาร์ตี้บนกระดาน, มินิเกมรัช, ล่าคะแนน, ห้องแต่งตัวมินิฟิก และโหมดออนไลน์"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ LEGO_Party_ThaiMod_v1.0.zip",
      "เปิดโฟลเดอร์ที่ติดตั้งเกม LEGO® Party! ใน Steam แล้วนำโฟลเดอร์ LEGO Party_Data ไปวางทับลงในโฟลเดอร์หลักของเกม (กดยืนยันวางทับ 2 ไฟล์)",
      "เข้าเกมโดยตั้งค่าภาษาเป็น English ก็เล่นภาษาไทยได้ทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\LEGO Party\\",
    "uninstallNote": "ใน Steam คลิกขวาที่เกม → คุณสมบัติ → ไฟล์ที่ติดตั้ง → กด ตรวจสอบความสมบูรณ์ของไฟล์เกม (Verify integrity of game files) หรือวางไฟล์ .bundle ต้นฉบับที่สำรองไว้กลับคืน",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Mitr (มิตร) โดย Cadson Demak — SIL OFL 1.1"
      }
    ],
    "genres": [
      "ปาร์ตี้",
      "ครอบครัว",
      "แคชชวล",
      "แอ็กชัน"
    ],
    "releasedOrder": "2026-12-10",
    "estimatedPriceThb": 749,
    "critics": {
      "metacriticSlug": "lego-party",
      "metacriticScore": 82,
      "metacriticUrl": "https://www.metacritic.com/game/lego-party/"
    },
    "tags": [
      "แปลภาษาไทย 100%",
      "LEGO Party",
      "เกมปาร์ตี้",
      "Mitr",
      "Unity 6 IL2CPP",
      "Steam PC"
    ],
    "seoKeywords": [
      "LEGO Party ม็อดไทย",
      "LEGO Party ม็อดภาษาไทย",
      "LEGO Party แปลไทย",
      "เลโก้ ปาร์ตี้ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11495",
    "featured": true,
    "media": {
      "header": "/mods/lego-party/header.webp",
      "cover": "/mods/lego-party/cover.webp",
      "ogImage": "/mods/lego-party/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/lego-party/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย LEGO® Party!",
          "caption": "ภาพปกม็อดภาษาไทย LEGO® Party!",
          "tag": "Cover"
        },
        {
          "src": "/mods/lego-party/gallery-01.webp",
          "alt": "หน้าเมนูเข้าเกมภาษาไทย LEGO® Party!",
          "caption": "หน้าเมนูหลักภาษาไทยพร้อมฟอนต์มิตรขอบดำคมชัด",
          "tag": "Title"
        },
        {
          "src": "/mods/lego-party/gallery-02.webp",
          "alt": "หน้าตั้งค่าเสียงภาษาไทยในเกม LEGO® Party!",
          "caption": "เมนูตั้งค่าภาษาไทยครบทุกหัวข้อและคำอธิบาย",
          "tag": "Settings"
        },
        {
          "src": "/mods/lego-party/gallery-03.webp",
          "alt": "ห้องแต่งตัวมินิฟิกเกอร์ภาษาไทยในเกม LEGO® Party!",
          "caption": "ห้องแต่งตัวและชื่อชิ้นส่วนมินิฟิกเกอร์ภาษาไทย",
          "tag": "Wardrobe"
        },
        {
          "src": "/mods/lego-party/gallery-04.webp",
          "alt": "หน้าห้องล็อบบี้เตรียมตัวผู้เล่นในเกม LEGO® Party!",
          "caption": "หน้าห้องเตรียมตัวผู้เล่นและการเพิ่มบอท CPU",
          "tag": "Lobby"
        },
        {
          "src": "/mods/lego-party/gallery-05.webp",
          "alt": "คำบรรยายบทพากย์พิธีกร เท็ด ในเกม LEGO® Party!",
          "caption": "คำบรรยายบทพากย์พิธีกร เท็ด สไตล์เกมโชว์",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/lego-party/gallery-06.webp",
          "alt": "มินิเกมและคำบรรยายพิธีกร เพจ ในเกม LEGO® Party!",
          "caption": "UI มินิเกมและคำบรรยายพิธีกร เพจ ระหว่างแข่ง",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Mitr",
      "translatedLines": "20,639 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 IL2CPP",
      "fileSize": "21.38 MB",
      "releasedAt": "10 ธ.ค. 2026",
      "updatedAt": "10 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1969370/LEGO_Party/",
        "steamAppId": 1969370
      }
    ],
    "files": [
      {
        "id": "lego-party-v1-0",
        "fileName": "LEGO_Party_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (LEGO® Party!)",
        "version": "v1.0",
        "size": "21.38 MB",
        "uploadedAt": "10 ธ.ค. 2026",
        "sha256": "8ec9a7d34ccbeb862cd81de1c94cd0162f4af3bcab36b22c54aa5f5176aa69fc",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/lego-party-v1.0/LEGO_Party_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ LEGO Party_Data ไปวางทับในโฟลเดอร์หลักของเกม (ตั้งภาษาในเกมเป็น English)",
        "backupUrl": "https://drive.google.com/file/d/1T8Z-2K7piKfiXU3qikTW3nto61cTHl3Y/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "LEGO® Party!",
      "releaseDate": "30 ก.ย. 2025",
      "developers": [
        "SMG Studio"
      ],
      "publishers": [
        "Fictions"
      ],
      "genres": [
        "ปาร์ตี้",
        "ครอบครัว",
        "แคชชวล",
        "แอ็กชัน"
      ],
      "shortDescription": "LEGO® Party! เกมปาร์ตี้ 4 ผู้เล่นที่ฉีกทุกกฎเดิมๆ แข่งขันกับเพื่อนในชาเลนจ์โซนสุดฮาและมินิเกมกว่า 60 เกมจากธีม LEGO® สุดโปรดทั้งโจรสลัด, อวกาศ และ NINJAGO®",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core 2 Quad Q6600 หรือ AMD Phenom II X4 965"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 6 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GT 1030 (2 GB) หรือ AMD Radeon R7 250 (2 GB)"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 10 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-2300 หรือ AMD FX-8350"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GT 1030 (2 GB) หรือ AMD Radeon R7 250 (2 GB)"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 10 GB"
        }
      ]
    }
  },
  {
    "slug": "oboro-no-ichi",
    "gameTitle": "Oboro no Ichi",
    "thaiTitle": "Oboro no Ichi ม็อดภาษาไทย (โอโบโระ โนะ อิจิ)",
    "shortDescription": "Oboro no Ichi (โอโบโระ โนะ อิจิ) - ม็อดภาษาไทย 100% แปลครบ 830 ข้อความ | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกม Oboro no Ichi (โอโบโระ โนะ อิจิ) เกมสร้างและบริหารตลาดวิญญาณญี่ปุ่นอันแสนอบอุ่น แปลครบทุกส่วน 830 ข้อความ (~10,861 คำ) ทั้ง UI เมนู, บทแนะนำ, เมนูอาหารญี่ปุ่น, สิ่งปลูกสร้าง, บทสนทนาวิญญาณลูกค้า 58 ประโยค, หนังสือหอสมุด 7 เล่ม, ประวัติวิญญาณ 14 เผ่า, เซียมซีโอมิคุจิ 50 ใบ และซับไตเติลฉากเปิดเกม เพิ่มสล็อต “ภาษาไทย” แท้ในเมนูตั้งค่า ใช้ฟอนต์นิรมิต (Niramit Regular & Bold) ปรับสระ-วรรณยุกต์ตรงแกนพร้อมระบบตัดคำไทยอัตโนมัติ และโลโก้หน้าเมนูภาษาไทย โอโบโระ โนะ อิจิ โดยไม่แตะไฟล์ต้นฉบับของเกม",
    "features": [
      "แปลข้อความครบทั้งเกม 100% (830 ข้อความ / ~10,861 คำ) ครบทั้ง UI, บทแนะนำ, อาหารญี่ปุ่น, อาคาร, บทสนทนา, หนังสือหอสมุด 7 เล่ม, ประวัติวิญญาณ 14 เผ่า, เซียมซี 50 ใบ และซับฉากเปิด",
      "เพิ่มสล็อต “ภาษาไทย” แท้ในเกม สลับเป็นภาษาไทยอัตโนมัติเมื่อเปิดเกมครั้งแรก และสลับกลับภาษาอื่นได้ตลอดใน ตั้งค่า → ภาษา",
      "ฟอนต์ไทย นิรมิต (Niramit Regular & Bold) คาลิเบรต PUA สระ-วรรณยุกต์ตรงแกนไม่ลอย พร้อมตัดคำไทยอัตโนมัติ (ZWSP) ไม่ฉีกคำกลางบรรทัด",
      "โลโก้หน้าเมนูภาษาไทย “โอโบโระ โนะ อิจิ” สีทองเส้นบางเข้ากับดีไซน์ต้นฉบับ พร้อมคง – 朧 の 市 –",
      "โหลดข้อมูลจากโฟลเดอร์แยกผ่าน Doorstop + Harmony ไม่แก้ไขไฟล์ต้นฉบับของเกม รองรับการอัปเดต Early Access และถอนการติดตั้งได้สะอาด"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ ONI_ThaiMod_v1.0.zip",
      "เปิดโฟลเดอร์ OboroNoIchi_ThaiMod แล้วคัดลอก winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์เกมที่มี Oboro No Ichi.exe",
      "เปิดเกมตามปกติ ระบบจะสลับเป็นภาษาไทยให้อัตโนมัติ (เปลี่ยนกลับได้ใน ตั้งค่า → ภาษา)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Oboro No Ichi\\",
    "uninstallNote": "ลบเฉพาะไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์เกม (ไฟล์ต้นฉบับเกมไม่ถูกแก้ไขใดๆ)",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Fonts",
        "name": "Niramit & Maitree โดย Cadson Demak (SIL OFL 1.1)"
      },
      {
        "role": "Runtime Tools",
        "name": "Unity Doorstop & Lib.Harmony (MIT License)"
      }
    ],
    "genres": [
      "แคชชวล",
      "จำลองสถานการณ์",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-10",
    "estimatedPriceThb": 239,
    "tags": [
      "แปลภาษาไทย 100%",
      "Oboro no Ichi",
      "โลโก้ไทยในเกม",
      "Niramit",
      "Unity 6 Mono",
      "Steam PC"
    ],
    "seoKeywords": [
      "Oboro no Ichi ม็อดไทย",
      "Oboro no Ichi ม็อดภาษาไทย",
      "Oboro no Ichi แปลไทย",
      "โอโบโระ โนะ อิจิ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11491",
    "featured": true,
    "media": {
      "header": "/mods/oboro-no-ichi/header.webp",
      "cover": "/mods/oboro-no-ichi/cover.webp",
      "ogImage": "/mods/oboro-no-ichi/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/oboro-no-ichi/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Oboro no Ichi (โอโบโระ โนะ อิจิ)",
          "caption": "ภาพปกม็อดภาษาไทย Oboro no Ichi (โอโบโระ โนะ อิจิ)",
          "tag": "Cover"
        },
        {
          "src": "/mods/oboro-no-ichi/gallery-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทยพร้อมโลโก้ โอโบโระ โนะ อิจิ",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทยและตรา MaTaReaL",
          "tag": "Title"
        },
        {
          "src": "/mods/oboro-no-ichi/gallery-02.webp",
          "alt": "บทแนะนำและหน้าต่างการผลิตภาษาไทยในเกม Oboro no Ichi",
          "caption": "บทแนะนำและระบบจัดการการผลิตภาษาไทย ตัดคำอัตโนมัติ",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/oboro-no-ichi/gallery-03.webp",
          "alt": "บรรยากาศตลาดวิญญาณยามค่ำคืนในเกม Oboro no Ichi",
          "caption": "บรรยากาศตลาดวิญญาณยามค่ำคืน",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/oboro-no-ichi/gallery-04.webp",
          "alt": "หน้าสมุดวิญญาณภาษาไทย แสดงประวัติอาโอนิ",
          "caption": "สมุดวิญญาณและเนื้อเรื่องภาษาไทยฉบับสมบูรณ์",
          "tag": "Lore"
        },
        {
          "src": "/mods/oboro-no-ichi/gallery-05.webp",
          "alt": "หน้าตั้งค่าภาษาไทยครบทุกหัวข้อในเกม Oboro no Ichi",
          "caption": "หน้าตั้งค่าภาษาไทยครบทุกตัวเลือก",
          "tag": "Settings"
        },
        {
          "src": "/mods/oboro-no-ichi/gallery-06.webp",
          "alt": "หน้าข้อความจากผู้พัฒนาและแผนพัฒนาเกมภาษาไทย",
          "caption": "หน้าข้อความจากผู้พัฒนาและแผนพัฒนาเกม",
          "tag": "Extra"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Niramit",
      "translatedLines": "830 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 Mono",
      "fileSize": "1.00 MB",
      "releasedAt": "10 ธ.ค. 2026",
      "updatedAt": "10 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/4559930/Oboro_no_Ichi/",
        "steamAppId": 4559930
      }
    ],
    "files": [
      {
        "id": "oboro-no-ichi-v1-0",
        "fileName": "ONI_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (Oboro no Ichi)",
        "version": "v1.0",
        "size": "1.00 MB",
        "uploadedAt": "10 ธ.ค. 2026",
        "sha256": "e5737414d448fda5acbd1b31cb37b8f3480e242ac1cac08439ca5177d83c69b6",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/oboro-no-ichi-v1.0/ONI_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์เปิดโฟลเดอร์ OboroNoIchi_ThaiMod แล้วคัดลอก winhttp.dll, doorstop_config.ini และ ThaiMod ไปวางในโฟลเดอร์เกมที่มี Oboro No Ichi.exe",
        "backupUrl": "https://drive.google.com/file/d/1tvCxiTGJI9wXOlo31BvAFaQzjL09wPMq/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Oboro no Ichi",
      "releaseDate": "9 พ.ย. 2026",
      "developers": [
        "TheLaba"
      ],
      "publishers": [
        "TheLaba"
      ],
      "genres": [
        "แคชชวล",
        "อินดี้",
        "จำลองสถานการณ์"
      ],
      "shortDescription": "สร้างและบริหารตลาดวิญญาณญี่ปุ่นกลางผืนป่าลึกใต้แสงโคมไฟ ต้อนรับเหล่าดวงวิญญาณพเนจรและช่วยพวกเขาคลายความทรงจำที่ยังค้างคา",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i3-2100 หรือ AMD FX-6300"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 660 / AMD Radeon HD 7850 (2GB VRAM)"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 5 GB"
        }
      ],
      "recommendedSpecs": []
    }
  },
  {
    "slug": "aot3",
    "gameTitle": "Attack on Titan 3",
    "thaiTitle": "Attack on Titan 3 ม็อดภาษาไทย (ผ่าพิภพไททัน 3)",
    "shortDescription": "Attack on Titan 3 (ผ่าพิภพไททัน 3) - ม็อดภาษาไทย 100% แปลครบ 42,013 ประโยค พร้อมโลโก้ไทยและฟอนต์ไทย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกม Attack on Titan 3 (ผ่าพิภพไททัน 3) แปลตรงจากสคริปต์ภาษาญี่ปุ่นต้นฉบับครบ 42,013 ประโยคไม่ซ้ำ (726 ไฟล์ข้อความ) ด้วยสำนวนอนิเมะทางการ คงความเข้มข้นและเอกลักษณ์ตัวละครครบถ้วน พร้อมเพิ่มตัวเลือก “ภาษาไทย” แยกในหน้า Display Language โดยไม่ทับภาษาอังกฤษหรือญี่ปุ่นเดิม โลโก้หน้าไตเติลภาษาไทย “ผ่าพิภพไททัน 3” ป้ายแจ้งเตือนฉากรบภาษาไทย ฟอนต์ Kanit SDF คาลิเบรตสระ-วรรณยุกต์ตรงแกนไม่ลอย ตัดคำไทยระหว่างคำอัตโนมัติ และพิมพ์ตั้งชื่อตัวละครภาษาไทยจากคีย์บอร์ดได้ทันที",
    "features": [
      "แปลข้อความครบทั้งเกม 100% (42,013 ประโยคไม่ซ้ำ / 726 ไฟล์ข้อความ) แปลตรงจากต้นฉบับภาษาญี่ปุ่นด้วยสำนวนอนิเมะทางการ",
      "เพิ่มตัวเลือก “ภาษาไทย” ในเมนู Display Language แยกต่างหาก (ใช้สล็อตภาษาอิตาลี ไม่ทับภาษาอังกฤษหรือญี่ปุ่นเดิม)",
      "ฟอนต์ไทย Kanit SDF คาลิเบรตตำแหน่งสระและวรรณยุกต์ตรงแกน พร้อมระบบหลบหางตัวอักษรสูง (ป ฝ ฟ ฬ)",
      "ระบบตัดคำไทยอัตโนมัติระหว่างคำไม่ฉีกกลางคำ และรองรับการพิมพ์ตั้งชื่อตัวละครเป็นภาษาไทยจากคีย์บอร์ด",
      "โลโก้หน้าไตเติลภาษาไทย “ผ่าพิภพไททัน 3” และป้ายแจ้งเตือนฉากรบภาษาไทยครบชุด"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ AOT3_Full_ThaiMod_v1.4.2_Kanit.zip (หรือไฟล์ Sarabun)",
      "นำโฟลเดอร์ asset และไฟล์ dinput8.dll ไปวางทับลงในโฟลเดอร์หลักของเกมที่มีไฟล์ AOT3.exe",
      "เข้าเกมไปที่ Option → Display Language แล้วเลือก “ภาษาไทย” ได้ทันที"
    ],
    "installPathExample": "X:\\SteamLibrary\\steamapps\\common\\AOT3\\",
    "uninstallNote": "ลบไฟล์ dinput8.dll, z_thai.arc และ 0xffe00001.fdata ออกจากโฟลเดอร์เกม แล้วกด Verify integrity of game files ใน Steam เพื่อคืนค่าไฟล์ต้นฉบับ",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Fonts",
        "name": "Kanit, Sarabun, Chonburi, Maitree & IBM Plex Sans Thai (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "แอ็คชัน",
      "ผจญภัย",
      "เนื้อเรื่อง"
    ],
    "critics": {
      "metacriticSlug": "attack-on-titan-3",
      "metacriticScore": 73,
      "metacriticUrl": "https://www.metacritic.com/game/attack-on-titan-3/",
      "openCriticScore": 78,
      "openCriticTier": "Strong",
      "openCriticUrl": "https://opencritic.com/game/20269/attack-on-titan-3"
    },
    "releasedOrder": "2026-12-08",
    "estimatedPriceThb": 2100,
    "tags": [
      "แปลภาษาไทย 100%",
      "Attack on Titan 3",
      "โลโก้ไทยในเกม",
      "Kanit SDF",
      "Sarabun SDF",
      "Katana Engine",
      "Steam PC"
    ],
    "seoKeywords": [
      "Attack on Titan 3 ม็อดไทย",
      "Attack on Titan 3 ม็อดภาษาไทย",
      "Attack on Titan 3 แปลไทย",
      "ผ่าพิภพไททัน 3 ม็อดไทย",
      "AOT 3 ม็อดภาษาไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/attackontitan3/mods/5",
    "featured": true,
    "media": {
      "header": "/mods/aot3/header.webp",
      "cover": "/mods/aot3/cover.webp",
      "ogImage": "/mods/aot3/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/aot3/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Attack on Titan 3 (ผ่าพิภพไททัน 3)",
          "caption": "ภาพปกม็อดภาษาไทย Attack on Titan 3 (ผ่าพิภพไททัน 3)",
          "tag": "Cover"
        },
        {
          "src": "/mods/aot3/gallery-09.webp",
          "alt": "ภาพเปรียบเทียบฟอนต์จริงในเกม Kanit กับ Sarabun — Attack on Titan 3",
          "caption": "ฟอนต์ Sarabun อ่านง่ายขึ้น ใช้ได้เหมือนกันครับ ลงอันไหนก็ได้",
          "tag": "เปรียบเทียบฟอนต์",
          "showCaption": true
        },
        {
          "src": "/mods/aot3/gallery-01.webp",
          "alt": "หน้าไตเติลเกม Attack on Titan 3 พร้อมโลโก้ภาษาไทย ผ่าพิภพไททัน 3",
          "caption": "หน้าไตเติลเกมพร้อมโลโก้ภาษาไทย",
          "tag": "Title"
        },
        {
          "src": "/mods/aot3/gallery-02.webp",
          "alt": "หน้าเมนูหลักภาษาไทยในเกม Attack on Titan 3",
          "caption": "หน้าเมนูหลักภาษาไทย",
          "tag": "Menu"
        },
        {
          "src": "/mods/aot3/gallery-03.webp",
          "alt": "คัตซีนและซับไตเติลภาษาไทยในเกม Attack on Titan 3",
          "caption": "ซับไตเติลคัตซีนภาษาไทย",
          "tag": "Cutscene"
        },
        {
          "src": "/mods/aot3/gallery-04.webp",
          "alt": "ฉากต่อสู้พร้อมบทสนทนาและข้อความแนะนำภาษาไทย",
          "caption": "บทสนทนาและข้อความแนะนำฉากรบ",
          "tag": "Combat"
        },
        {
          "src": "/mods/aot3/gallery-05.webp",
          "alt": "หน้าจอการใช้อุปกรณ์เคลื่อนย้ายสามมิติและ UI ภาษาไทย",
          "caption": "UI อุปกรณ์เคลื่อนย้ายสามมิติภาษาไทย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/aot3/gallery-06.webp",
          "alt": "หน้าตั้งค่าทั่วไปภาษาไทยในเกม Attack on Titan 3",
          "caption": "หน้าตั้งค่าทั่วไปภาษาไทย",
          "tag": "Settings"
        },
        {
          "src": "/mods/aot3/gallery-07.webp",
          "alt": "หน้าตั้งค่าการช่วยการเข้าถึงภาษาไทย",
          "caption": "หน้าตั้งค่าการช่วยการเข้าถึง",
          "tag": "Accessibility"
        },
        {
          "src": "/mods/aot3/gallery-08.webp",
          "alt": "หน้าจอกรอกชื่อตัวละครภาษาไทยจากคีย์บอร์ด",
          "caption": "พิมพ์ตั้งชื่อตัวละครภาษาไทยได้ทันที",
          "tag": "Character"
        }
      ]
    },
    "specs": {
      "version": "v1.4.2",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Kanit SDF / Sarabun SDF",
      "translatedLines": "42,013 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Katana Engine",
      "fileSize": "22.3 MB",
      "releasedAt": "8 ธ.ค. 2026",
      "updatedAt": "16 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "latestUpdate": {
      "version": "v1.4.2",
      "previousVersion": "v1.4.1",
      "dateIso": "2026-12-16",
      "dateLabel": "16 ธ.ค. 2026",
      "summary": "แก้ชื่อตัวละคร “ไมค์” → “มิเกะ ซาคาเรียส”, “ทอม ซาเวอร์” → “ทอม คูซาเวอร์” และรวบชื่อ-นามสกุลตัวละครทุกไฟล์ให้ตรงมาตรฐานเดียวกันทั้งเกม"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2916700/Attack_on_Titan_3__AOT_3/",
        "steamAppId": 2916700
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/en-th/search/attack%20on%20titan%203"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch 2",
        "url": "https://www.nintendo.com/us/search/#q=Attack+on+Titan+3"
      }
    ],
    "files": [
      {
        "id": "aot3-v1-4-2-kanit",
        "fileName": "AOT3_Full_ThaiMod_v1.4.2_Kanit.zip",
        "label": "ฟอนต์หลัก Kanit — ม็อดแปลไทย 100%",
        "version": "v1.4.2",
        "size": "22.3 MB",
        "uploadedAt": "16 ธ.ค. 2026",
        "sha256": "d360590f3f7ecd9c7cc69a59789466e7ed9b8dbe38e0d0cbbc14ce2e66a330cf",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/aot3-v1.4.2/AOT3_Full_ThaiMod_v1.4.2_Kanit.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "v1.4.2: แก้ชื่อตัวละคร “ไมค์” → “มิเกะ ซาคาเรียส”, “ทอม ซาเวอร์” → “ทอม คูซาเวอร์” และปรับชื่อ-นามสกุลตัวละครให้ตรงมาตรฐานเดียวกันทั้งเกม — แตกไฟล์นำ asset และ dinput8.dll วางทับในโฟลเดอร์เกมที่มี AOT3.exe",
        "backupUrl": "https://drive.google.com/open?id=1filXGBRoPIw5HNw5jf7oVFlneaDXV_am",
        "backupHost": "Google Drive"
      },
      {
        "id": "aot3-v1-4-2-sarabun",
        "fileName": "AOT3_Full_ThaiMod_v1.4.2_Sarabun.zip",
        "label": "ทางเลือก ฟอนต์ Sarabun (มีหัว อ่านง่าย)",
        "version": "v1.4.2",
        "size": "22.3 MB",
        "uploadedAt": "16 ธ.ค. 2026",
        "sha256": "ed0b6d4c439339aeb249156f45c7954bc04e00097ef408295ce4d2017389fca8",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/aot3-v1.4.2/AOT3_Full_ThaiMod_v1.4.2_Sarabun.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "v1.4.2 (ฟอนต์ Sarabun มีหัว อ่านง่ายขึ้น): เนื้อหาคำแปลและตัวแก้ชื่อตัวละครเดียวกับเวอร์ชันหลัก 100% ลงอันไหนก็ได้ — แตกไฟล์นำ asset และ dinput8.dll วางทับในโฟลเดอร์เกมที่มี AOT3.exe",
        "backupUrl": "https://drive.google.com/open?id=1GgmTi19yAcdL09vdRPq8VIgN00zoDmkN",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Attack on Titan 3 / A.O.T. 3",
      "releaseDate": "9 ธ.ค. 2026",
      "developers": [
        "KOEI TECMO GAMES CO., LTD."
      ],
      "publishers": [
        "KOEI TECMO GAMES CO., LTD."
      ],
      "genres": [
        "แอ็คชัน"
      ],
      "shortDescription": "สานต่อเรื่องราวจากจุดเริ่มต้นสู่บทสรุปของมหาสงครามผ่าพิภพไททัน สัมผัสการต่อสู้ด้วยอุปกรณ์เคลื่อนย้ายสามมิติอันเร้าใจและการเผชิญหน้ากับพลังแห่งเก้าไททันอย่างเต็มรูปแบบ",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-10600K | AMD Ryzen 5 2600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 1660 SUPER 6GB | AMD Radeon RX 5700 XT 8GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 125 GB (ต้องใช้ SSD)"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i7-10700K | AMD Ryzen 7 5700X"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce RTX 3060 Ti 8GB | AMD Radeon RX 7700 XT 12GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 125 GB (แนะนำ NVMe SSD)"
        }
      ]
    }
  },
  {
    "slug": "terrors-to-unveil-intrusion",
    "gameTitle": "Terrors to Unveil - Intrusion",
    "thaiTitle": "Terrors to Unveil - Intrusion ม็อดภาษาไทย (เผยปมสยอง : ผู้บุกรุกมรณะ)",
    "shortDescription": "Terrors to Unveil - Intrusion (เผยปมสยอง : ผู้บุกรุกมรณะ) - ม็อดภาษาไทย 100% แปลครบ 247 ข้อความ พร้อมโลโก้ไทยและฟอนต์ Sarabun + ตัวเสริมตั้งค่าและหยุดเกม ESC | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกมสยองขวัญจิตวิทยา Terrors to Unveil - Intrusion (เผยปมสยอง : ผู้บุกรุกมรณะ) แปลครบทุกซีน 247 ข้อความ ครอบคลุมบทนำ แชทมือถือกับเจค มินิมาร์ท คุณคาร์ลา ฉากหนีผู้บุกรุก และบทสรุปตอนจบด้วยสำนวนไทยที่เป็นธรรมชาติ พร้อมโลโก้ไทยในเกมและฟอนต์มีหัว Sarabun จัดวางสระ-วรรณยุกต์ตรงตามอักขรวิธีไทย ติดตั้งแบบไม่ทับไฟล์เกม และมีม็อดเสริมปลดล็อกปุ่มตั้งค่า + เมนูหยุดเกม ESC (สลับจอ 16:9 / 21:9 และกลับหน้าเมนูหลัก) ให้โหลดใช้คู่กันในแท็บไฟล์",
    "features": [
      "แปลภาษาไทยครบ 100% (247 ข้อความ) ครอบคลุมบทนำ, แชทมือถือ, มินิมาร์ท, บทสนทนาเพื่อนบ้าน, ฉากไล่ล่า และฉากจบ",
      "โลโก้เกมภาษาไทย 'เผยปมสยอง : ผู้บุกรุกมรณะ' และป้ายชื่อตอนหน้าเมนูหลักครบทุกตอน (ผู้บุกรุกมรณะ / วันหยุดที่ไม่ได้พัก / ร่องรอยสุดท้าย)",
      "ใช้ฟอนต์มีหัว Sarabun พร้อมระบบ PUA จัดตำแหน่งสระ-วรรณยุกต์ตรงแนวอักขรวิธีไทยทั้ง Legacy UI และ TextMeshPro",
      "ทำงานแบบ Non-Overwriting ผ่าน Unity Doorstop + Harmony ไม่แก้ไฟล์ต้นฉบับเกมและถอนการติดตั้งได้สะอาด",
      "มีไฟล์เสริม Settings & ESC Pause Fix (ปลดล็อกปุ่มตั้งค่าบนเมนูหลัก + เมนู ESC หยุดเกม/กลับหน้าหลัก + สลับจอ 16:9 / 21:9) ให้ใช้งานคู่กันในแท็บไฟล์"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ TTU_Ep1_ThaiMod_v1.0.zip จะพบโฟลเดอร์ TTU_Ep1_ThaiMod",
      "เปิดเข้าไปในโฟลเดอร์ TTU_Ep1_ThaiMod แล้วนำไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที (หากต้องการปลดล็อกปุ่มตั้งค่าและเมนูหยุดเกม ESC ให้โหลดไฟล์เสริม Settings & ESC Fix ในแท็บไฟล์มาวางทับในโฟลเดอร์เดียวกันได้ทันที)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Terrors to Unveil - Intrusion\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของเกม ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Fonts",
        "name": "Sarabun (SIL Open Font License 1.1)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "จิตวิทยา",
      "อินดี้",
      "ผจญภัย"
    ],
    "series": {
      "id": "terrors-to-unveil",
      "name": "Terrors to Unveil",
      "thaiName": "เผยปมสยอง (ซีรีส์สยองขวัญจิตวิทยา)",
      "description": "ซีรีส์สยองขวัญจิตวิทยาแบบตอนสั้นจาก Psycho ถ่ายทอดค่ำคืนธรรมดาที่พลิกผันเป็นฝันร้าย",
      "order": 1,
      "badgeLabel": "EP.1"
    },
    "releasedOrder": "2026-12-07",
    "estimatedPriceThb": 0,
    "tags": [
      "แปลภาษาไทย 100%",
      "Terrors to Unveil",
      "โลโก้ไทยในเกม",
      "ฟอนต์ Sarabun",
      "Steam PC"
    ],
    "seoKeywords": [
      "Terrors to Unveil Intrusion ม็อดไทย",
      "Terrors to Unveil Intrusion ม็อดภาษาไทย",
      "Terrors to Unveil แปลไทย",
      "เผยปมสยอง ผู้บุกรุกมรณะ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11443",
    "media": {
      "header": "/mods/terrors-to-unveil-intrusion/header.webp",
      "cover": "/mods/terrors-to-unveil-intrusion/cover.webp",
      "ogImage": "/mods/terrors-to-unveil-intrusion/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/terrors-to-unveil-intrusion/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Terrors to Unveil - Intrusion (เผยปมสยอง : ผู้บุกรุกมรณะ)",
          "caption": "ภาพปกม็อดภาษาไทย Terrors to Unveil - Intrusion (เผยปมสยอง : ผู้บุกรุกมรณะ)",
          "tag": "Cover"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Sarabun",
      "translatedLines": "247 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 (Mono + Doorstop)",
      "fileSize": "1.23 MB",
      "releasedAt": "7 ธ.ค. 2026",
      "updatedAt": "7 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3716700/",
        "steamAppId": 3716700
      }
    ],
    "files": [
      {
        "id": "ttu-ep1-thai-v1-0",
        "fileName": "TTU_Ep1_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (EP.1)",
        "version": "v1.0",
        "size": "1.23 MB",
        "uploadedAt": "7 ธ.ค. 2026",
        "sha256": "2cbdb3a56bac2e80624a4c82ed76254dcff7b77c539a680c21731dbfacaf2a74",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ttu-ep1-v1.0/TTU_Ep1_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิดเข้าโฟลเดอร์ TTU_Ep1_ThaiMod นำ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของเกม",
        "backupUrl": "https://drive.google.com/file/d/1a422nTb1gaAiQC9zUnke9Vht2OKm5OWb/view?usp=sharing",
        "backupHost": "Google Drive"
      },
      {
        "id": "ttu-ep1-settings-esc-v1-0",
        "fileName": "TTU_Ep1_SettingsEscFix_v1.0.zip",
        "label": "ม็อดเสริม (ไม่บังคับ) — ปลดล็อกตั้งค่า & เมนูหยุดเกม ESC (16:9 / 21:9)",
        "optional": true,
        "version": "v1.0",
        "size": "753 KB",
        "uploadedAt": "7 ธ.ค. 2026",
        "sha256": "3768d1bccf3fedb81132b4534ff2befbfcd7bf92eabf44c93a5c8283467a63b8",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ttu-ep1-v1.0/TTU_Ep1_SettingsEscFix_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "ม็อดเสริมปลดล็อกปุ่มตั้งค่าบนหน้าเมนูหลัก + เพิ่มเมนูหยุดเกม ESC เพื่อกลับหน้าหลักและสลับจอ 16:9 / 21:9 (วางทับร่วมกับม็อดไทยได้ทันที)",
        "backupUrl": "https://drive.google.com/file/d/1YKS1uSVIe3BPJWofeUZRbpfwgY7XJ-4v/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Terrors to Unveil - Intrusion",
      "releaseDate": "22 พ.ค. 2025",
      "developers": [
        "Psycho"
      ],
      "publishers": [
        "Psycho"
      ],
      "genres": [
        "ผจญภัย",
        "แคชชวล",
        "อินดี้",
        "เล่นฟรี"
      ],
      "shortDescription": "เดวิด ฮอปสเตอร์ นักเรียนมัธยมวัย 15 ปี ที่ต้องอยู่บ้านคนเดียวช่วงสุดสัปดาห์ระหว่างที่พ่อแม่ไปต่างจังหวัด ทุกอย่างดูเหมือนปกติ... จนกระทั่งค่ำคืนนั้นเริ่มผิดเพี้ยนไป",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-2300 | AMD FX-6350"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 650 Ti 2 GB | AMD Radeon R7 360 2 GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 4 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5 / Ryzen 5 ขึ้นไป"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GTX 1060 6GB or AMD Radeon RX 580 8GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 4 GB"
        }
      ]
    }
  },
  {
    "slug": "doki-doki-literature-club-plus",
    "gameTitle": "Doki Doki Literature Club Plus!",
    "thaiTitle": "Doki Doki Literature Club Plus! ม็อดภาษาไทย (ชมรมวรรณกรรมตึกตัก! พลัส)",
    "shortDescription": "Doki Doki Literature Club Plus! (ชมรมวรรณกรรมตึกตัก! พลัส) - ม็อดภาษาไทย 100% ครบเนื้อเรื่องเสริม บทกวีพิเศษ เพลงจบ และจดหมาย | รองรับ : Epic Games",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกม Doki Doki Literature Club Plus! (ชมรมวรรณกรรมตึกตัก! พลัส) เวอร์ชัน Epic Games (Ren'Py 8.3.4) แปลภาษาไทยครบทั้งเกมจำนวน 16,735 รายการ จากต้นฉบับภาษาญี่ปุ่นเพื่อรักษาคาแร็กเตอร์และระดับความสนิทสนมของ ซาโยริ, นัตสึกิ, ยูริ และโมนิก้า ได้แม่นยำ ครอบคลุมเนื้อเรื่องหลักทุกองก์, Side Stories ทั้ง 6 ตอน และตอนลับ, ภาพบทกวีพิเศษและจดหมายความละเอียด 1080p ครบ 25 ไฟล์, เนื้อเพลง Your Reality พร้อมซับไตเติลบทพูดโมนิก้า 41 วินาที, เมลในเดสก์ท็อปจำลอง, แกลเลอรี และเมนูตั้งค่าทั้งหมด ใช้ฟอนต์ FC Lamoon Bold คู่กับฟอนต์ลายมือเฉพาะตัวทั้ง 4 ตัวละครและปลดล็อกการพิมพ์ตั้งชื่อตัวเอกเป็นภาษาไทย พร้อมระบบเรนเดอร์ HarfBuzz และแก้บั๊กสระ-วรรณยุกต์แยกตัวอัตโนมัติ ติดตั้งแบบ Zero Overwrite ไม่ทับไฟล์หลักของเกม",
    "features": [
      "แปลภาษาไทยครบ 100% จำนวน 16,735 รายการ — เนื้อเรื่องหลักทุกองก์, Side Stories ทั้ง 6 ตอน, เมลลับเดสก์ท็อปจำลอง, บทกวี และระบบเกมทั้งหมด",
      "จัดทำภาพภาษาไทย 1080p พร้อมภาพย่อแกลเลอรีครบ 25 ไฟล์ — บทกวีพิเศษทุกแผ่น, จดหมายโมนิก้าและ Dan Salvato, จอฟ้า BSOD รวมถึงแปลเนื้อเพลง Your Reality และซับไตเติลบทพูดโมนิก้าครบถ้วน (v1.2)",
      "รองรับฟอนต์ลายมือภาษาไทยแยกตามคาแร็กเตอร์ทั้ง 4 สาว — ซาโยริ (Itim), นัตสึกิ (Mali), ยูริ (Charm), โมนิก้า (Playpen Sans Thai) และฟอนต์สยองขวัญช่วงท้ายเกม",
      "พิมพ์ตั้งชื่อตัวเอกเป็นภาษาไทยได้ทันที พร้อมปลดล็อกตัวเลือก 'ภาษาไทย' ในเมนูตั้งค่าและตั้งค่าเริ่มต้นเป็นภาษาไทยอัตโนมัติ",
      "แก้ปัญหา ANGLE2 บน Epic Games ได้ง่าย: หากเมาส์ครึ่งบนกดไม่ติด ให้เปิดตรงผ่าน DDLC.exe หรือกด Shift+G แล้วเปลี่ยนเป็น OpenGL ก่อน 1 ครั้ง"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ DDLC_Plus_Epic_ThaiMod_v1.2.zip",
      "เปิดโฟลเดอร์หลักของเกม Doki Doki Literature Club Plus! บน Epic Games (ตำแหน่งเดียวกับไฟล์ DDLC.exe)",
      "คัดลอกโฟลเดอร์ game/ จากไฟล์ที่แตกออกมา ไปวางรวมกับโฟลเดอร์ game/ เดิมของตัวเกม",
      "เข้าเกมผ่าน DDLC.exe เพื่อเล่นทันที หรือสลับตัวเรนเดอร์เป็น OpenGL 1 ครั้ง (Shift+G) หากต้องการเปิดเล่นผ่าน Epic Games Launcher"
    ],
    "installPathExample": "C:\\Program Files\\Epic Games\\DokiDokiLiteratureClubPlus\\",
    "uninstallNote": "เข้าไปในโฟลเดอร์ game/ ของตัวเกม แล้วลบโฟลเดอร์ game/tl/thai/ (รวมภาพบทกวีพิเศษทั้งหมด), game/fonts_th/, ไฟล์ game/zz_thai_activate.rpy (รวม .rpyc ถ้ามี) และรูปโลโก้ใน game/gui/ และ game/images/ ออก ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization, Font Shaping & Packaging",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "FC Lamoon Bold, Playpen Sans Thai, Itim, Mali, Charm, KRR KanFroy, KC Nightmare & Chakra Petch"
      }
    ],
    "genres": [
      "นิยายภาพ",
      "อินดี้",
      "จิตวิทยา",
      "สยองขวัญ",
      "เนื้อเรื่อง"
    ],
    "series": {
      "id": "doki-doki-literature-club",
      "name": "Doki Doki Literature Club",
      "thaiName": "ชมรมวรรณกรรมตึกตัก!",
      "order": 2,
      "badgeLabel": "Plus!",
      "description": "วิชวลโนเวลแนวจิตวิทยาสยองขวัญในชมรมวรรณกรรมสุดป่วนจาก Team Salvato"
    },
    "critics": {
      "metacriticSlug": "doki-doki-literature-club-plus",
      "metacriticScore": 85,
      "metacriticUrl": "https://www.metacritic.com/game/doki-doki-literature-club-plus/",
      "openCriticScore": 87,
      "openCriticTier": "Mighty",
      "openCriticUrl": "https://opencritic.com/game/11608/doki-doki-literature-club-plus-"
    },
    "releasedOrder": "2026-12-07",
    "estimatedPriceThb": 355,
    "tags": [
      "แปลภาษาไทย 100%",
      "16,735 รายการ",
      "25 ภาพบทกวีพิเศษ",
      "ฟอนต์ลายมือ 4 ตัวละคร",
      "Ren'Py 8.3.4",
      "Epic Games"
    ],
    "seoKeywords": [
      "Doki Doki Literature Club Plus ม็อดไทย",
      "Doki Doki Literature Club Plus ม็อดภาษาไทย",
      "DDLC Plus แปลไทย",
      "ชมรมวรรณกรรมตึกตัก พลัส ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/dokidokiliteratureclubplus/mods/8",
    "media": {
      "header": "/mods/doki-doki-literature-club-plus/header.webp",
      "cover": "/mods/doki-doki-literature-club-plus/cover.webp",
      "ogImage": "/mods/doki-doki-literature-club-plus/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/doki-doki-literature-club-plus/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Doki Doki Literature Club Plus! (ชมรมวรรณกรรมตึกตัก! พลัส)",
          "caption": "ภาพปกม็อดภาษาไทย Doki Doki Literature Club Plus! (ชมรมวรรณกรรมตึกตัก! พลัส)",
          "tag": "Cover"
        }
      ]
    },
    "specs": {
      "version": "v1.2",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "FC Lamoon Bold + ฟอนต์ลายมือ 4 ตัวละคร + Chakra Petch",
      "translatedLines": "16,735 ข้อความ + 25 ภาพ (100%)",
      "coveragePercent": 100,
      "engine": "Ren'Py 8.3.4 (HarfBuzz OpenType)",
      "fileSize": "9.87 MB",
      "releasedAt": "7 ธ.ค. 2026",
      "updatedAt": "20 ธ.ค. 2026",
      "supportedGamePlatform": "Epic Games (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1388880/Doki_Doki_Literature_Club_Plus/",
        "steamAppId": 1388880
      },
      {
        "platform": "epic",
        "label": "Epic Games Store (PC)",
        "url": "https://store.epicgames.com/p/doki-doki-literature-club-plus"
      }
    ],
    "files": [
      {
        "id": "ddlc-plus-epic-v1-2",
        "fileName": "DDLC_Plus_Epic_ThaiMod_v1.2.zip",
        "label": "Epic Games PC (v1.2)",
        "version": "v1.2",
        "size": "9.87 MB",
        "uploadedAt": "20 ธ.ค. 2026",
        "sha256": "FDDCA4D3AA0EB669B58BCF66E2DDD55D15D77FC9F9FFA210C92F10267516FDC3",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ddlc-plus-epic-v1.2/DDLC_Plus_Epic_ThaiMod_v1.2.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์ ZIP แล้วนำโฟลเดอร์ game/ ไปวางรวมลงในโฟลเดอร์หลักของเกมที่มีไฟล์ DDLC.exe ได้เลย",
        "knownNotice": "รองรับเฉพาะเวอร์ชัน Epic Games (Ren'Py 8.3.4) ในขณะนี้ — เวอร์ชัน Steam (Unity รุ่นเก่า) พักการพัฒนาชั่วคราวระหว่างรอผู้พัฒนาย้ายมาใช้ Ren'Py เหมือน Epic; หากเปิดผ่าน Epic แล้วเมาส์ครึ่งบนกดตั้งค่าไม่ได้ ให้เปิดตรงผ่าน DDLC.exe หรือกด Shift+G เปลี่ยนเป็น OpenGL ก่อน 1 ครั้ง"
      }
    ],
    "fallbackSteam": {
      "name": "Doki Doki Literature Club Plus!",
      "releaseDate": "30 มิ.ย. 2021",
      "developers": [
        "Team Salvato"
      ],
      "publishers": [
        "Serenity Forge"
      ],
      "genres": [
        "นิยายภาพ",
        "อินดี้",
        "จิตวิทยา"
      ],
      "shortDescription": "ยินดีต้อนรับสู่ชมรมวรรณกรรมอีกครั้งในฉบับ Plus! ที่มาพร้อมภาพคมชัดระดับ HD, เนื้อเรื่องเสริม Side Stories ใหม่ 6 ตอนเกี่ยวกับมิตรภาพของสมาชิกชมรม, เพลงประกอบเพิ่มเติม และเดสก์ท็อปจำลองแสนลึกลับ",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 7 64-bit ขึ้นไป"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "1.8 GHz Dual-Core CPU"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Integrated Graphics"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 3 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "1.8 GHz Dual-Core CPU ขึ้นไป"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Integrated Graphics"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 3 GB"
        }
      ]
    }
  },
  {
    "slug": "doki-doki-literature-club",
    "gameTitle": "Doki Doki Literature Club!",
    "thaiTitle": "Doki Doki Literature Club! ม็อดภาษาไทย (ชมรมวรรณกรรมตึกตัก!)",
    "shortDescription": "Doki Doki Literature Club! (ชมรมวรรณกรรมตึกตัก!) - ม็อดภาษาไทย 100% ครบเนื้อเรื่อง บทกวีพิเศษ เพลงจบ และจดหมาย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกม Doki Doki Literature Club! (ชมรมวรรณกรรมตึกตัก!) ภาคหลักดั้งเดิม (Steam / Ren'Py 6.99) แปลภาษาไทยครบทั้งเกมจำนวน 12,348 รายการ จากต้นฉบับภาษาญี่ปุ่นเพื่อคงคาแร็กเตอร์ น้ำเสียง และเอกลักษณ์การพูดคุยของ ซาโยริ, นัตสึกิ, ยูริ และโมนิก้า อย่างเที่ยงตรง ครอบคลุมเนื้อเรื่องหลักทุกองก์, เกมแต่งบทกวี, ภาพบทกวีพิเศษและจดหมายตอนจบครบ 18 ไฟล์, เนื้อเพลง Your Reality พร้อมเพิ่มซับไตเติลภาษาไทยให้บทพูด 41 วินาทีของโมนิก้าก่อนเพลงจบ และหน้าเมนูตั้งค่าทั้งหมด แก้ปัญหาสระลอย-วรรณยุกต์ซ้อนของ Ren'Py รุ่นเก่าด้วยฟอนต์ PUA ที่จัดตำแหน่งสระ-วรรณยุกต์โดยเฉพาะ พร้อมฟอนต์ลายมือแยก 4 ตัวละคร รองรับการพิมพ์ตั้งชื่อตัวเอกเป็นภาษาไทยเต็มรูปแบบ คงการเปลี่ยนสีหน้า-ท่าทางตัวละครครบทุกฉาก และไม่แก้ไขไฟล์ scripts.rpa เดิมของตัวเกม",
    "features": [
      "แปลภาษาไทยครบ 100% จำนวน 12,348 รายการ — เนื้อเรื่องหลักทุกองก์, บทกวีครบทั้ง 21 บท, เมนูเลือกให้บทกวี, อีสเตอร์เอ็ก และระบบเกมทั้งหมด",
      "จัดทำภาพภาษาไทยครบ 18 ไฟล์ — บทกวีพิเศษทุกแผ่นรวมบทกวีซาโยริก่อนฉากแขวนคอ, จดหมายโมนิก้าและ Dan Salvato, จอฟ้า BSOD พร้อมแปลเนื้อเพลง Your Reality และเพิ่มซับไตเติลบทพูดโมนิก้า 41 วินาที (v1.2)",
      "แก้ปัญหาสระลอย-วรรณยุกต์ซ้อนใน Ren'Py 6.99 ด้วยชุดฟอนต์ FC Lamoon Bold (PUA ปรับจูนสระตรงตำแหน่ง) และฟอนต์ลายมือแยก 4 ตัวละคร",
      "รองรับการพิมพ์ตั้งชื่อตัวเอกเป็นภาษาไทยผ่านระบบ Input Hook ของ Ren'Py พร้อมโลโก้เกมภาษาไทย 'ชมรมวรรณกรรมตึกตัก!' และตราประทับ MaTaReaL",
      "ติดตั้งแบบ Zero Overwrite ไม่ทับไฟล์ scripts.rpa เดิมของตัวเกม"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ DDLC_Original_ThaiMod_v1.2.zip",
      "เปิดโฟลเดอร์หลักของเกม Doki Doki Literature Club! ใน Steam (ตำแหน่งเดียวกับไฟล์ DDLC.exe)",
      "คัดลอกโฟลเดอร์ game/ จากไฟล์ที่แตกออกมา ไปวางรวมกับโฟลเดอร์ game/ เดิมของตัวเกม",
      "เปิดเล่นเกมผ่าน Steam หรือ DDLC.exe เป็นภาษาไทยได้ทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Doki Doki Literature Club\\",
    "uninstallNote": "เข้าไปในโฟลเดอร์ game/ ของตัวเกม แล้วลบโฟลเดอร์ game/tl/thai/, game/fonts_th/, game/images/poem_special/, ไฟล์ game/zz_thai_activate.rpy (รวม .rpyc ถ้ามี) และไฟล์ภาพของม็อดใน game/gui/ และ game/images/ ออก ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization, PUA Font Shaping & Packaging",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "FC Lamoon Bold, Playpen Sans Thai, Itim, Mali, Charm, KRR KanFroy, KC Nightmare & Chakra Petch"
      }
    ],
    "genres": [
      "นิยายภาพ",
      "อินดี้",
      "จิตวิทยา",
      "สยองขวัญ"
    ],
    "series": {
      "id": "doki-doki-literature-club",
      "name": "Doki Doki Literature Club",
      "thaiName": "ชมรมวรรณกรรมตึกตัก!",
      "order": 1,
      "badgeLabel": "ภาคหลัก",
      "description": "วิชวลโนเวลแนวจิตวิทยาสยองขวัญในชมรมวรรณกรรมสุดป่วนจาก Team Salvato"
    },
    "critics": {
      "metacriticSlug": "doki-doki-literature-club",
      "metacriticScore": 78,
      "metacriticUrl": "https://www.metacritic.com/game/doki-doki-literature-club/"
    },
    "releasedOrder": "2026-12-07",
    "estimatedPriceThb": 0,
    "tags": [
      "แปลภาษาไทย 100%",
      "12,348 รายการ",
      "18 ภาพบทกวีพิเศษ",
      "ฟอนต์ PUA ตรงสระ",
      "Ren'Py 6.99",
      "Steam"
    ],
    "seoKeywords": [
      "Doki Doki Literature Club ม็อดไทย",
      "Doki Doki Literature Club ม็อดภาษาไทย",
      "DDLC แปลไทย",
      "ชมรมวรรณกรรมตึกตัก ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/dokidokiliteratureclub/mods/43",
    "media": {
      "header": "/mods/doki-doki-literature-club/header.webp",
      "cover": "/mods/doki-doki-literature-club/cover.webp",
      "ogImage": "/mods/doki-doki-literature-club/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/doki-doki-literature-club/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Doki Doki Literature Club! (ชมรมวรรณกรรมตึกตัก!)",
          "caption": "ภาพปกม็อดภาษาไทย Doki Doki Literature Club! (ชมรมวรรณกรรมตึกตัก!)",
          "tag": "Cover"
        }
      ]
    },
    "specs": {
      "version": "v1.2",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "FC Lamoon Bold (PUA) + ฟอนต์ลายมือ 4 ตัวละคร + Chakra Petch",
      "translatedLines": "12,348 ข้อความ + 18 ภาพ (100%)",
      "coveragePercent": 100,
      "engine": "Ren'Py 6.99.12.4 (Python 2)",
      "fileSize": "7.41 MB",
      "releasedAt": "7 ธ.ค. 2026",
      "updatedAt": "20 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/698780/Doki_Doki_Literature_Club/",
        "steamAppId": 698780
      }
    ],
    "files": [
      {
        "id": "ddlc-original-v1-2",
        "fileName": "DDLC_Original_ThaiMod_v1.2.zip",
        "label": "Steam / PC Original (v1.2)",
        "version": "v1.2",
        "size": "7.41 MB",
        "uploadedAt": "20 ธ.ค. 2026",
        "sha256": "2DBFAE83E11BC999977792B75736BFC976079A2BC60FA362A2206D77FC825306",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ddlc-original-v1.2/DDLC_Original_ThaiMod_v1.2.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์ ZIP แล้วนำโฟลเดอร์ game/ ไปวางรวมลงในโฟลเดอร์หลักของเกมที่มีไฟล์ DDLC.exe ได้เลย"
      }
    ],
    "fallbackSteam": {
      "name": "Doki Doki Literature Club!",
      "releaseDate": "6 ต.ค. 2017",
      "developers": [
        "Team Salvato"
      ],
      "publishers": [
        "Team Salvato"
      ],
      "genres": [
        "นิยายภาพ",
        "อินดี้",
        "จิตวิทยา"
      ],
      "shortDescription": "ชมรมวรรณกรรมตึกตัก! วิชวลโนเวลสุดหักมุมจาก Team Salvato เมื่อตัวเอกยอมเข้าร่วมชมรมวรรณกรรมของเพื่อนสมัยเด็ก และได้พบกับสมาชิกสาวทั้งสี่คนท่ามกลางบทกวีและความลับอันน่าขนลุก",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 7"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "1.8GHz Dual-Core CPU"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Integrated Graphics"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 350 MB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "1.8GHz Dual-Core CPU ขึ้นไป"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Integrated Graphics"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 350 MB"
        }
      ]
    }
  },
  {
    "slug": "scrutinized",
    "gameTitle": "Scrutinized",
    "thaiTitle": "Scrutinized ม็อดภาษาไทย (สครูติไนซ์)",
    "shortDescription": "Scrutinized (สครูติไนซ์) - ม็อดภาษาไทย 100% แปลครบ 8,068 ข้อความ + โลโก้ไทย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกมสืบสวนสยองขวัญ Scrutinized (สครูติไนซ์) จาก Reflect Studios แปลภาษาไทยครบทั้งเกมจำนวน 8,068 รายการ (121,705 คำ) ครอบคลุมเมนูหลัก, หน้าตั้งค่า, คู่มือการเล่นในเกม, ซับไตเติลบทนำและฉากจบ, อีเมล, แฟ้มคดีผู้ต้องสงสัย 201 เคส, รายงานตำรวจ, แชทมือถือ, โพสต์โซเชียล, ประวัติค้นหา, ใบเสร็จร้านค้า รวมถึงภาพเอกสารรายงานและบัตรประจำตัวประชาชนภาษาไทย คงชื่อ-นามสกุลผู้ต้องสงสัยและชื่อระบบหลักเป็นภาษาอังกฤษเพื่อให้พิมพ์ค้นหาในฐานข้อมูล DMV / Police Records / Social Spy ได้สะดวก ใช้ฟอนต์ IBM Plex Sans Thai (PUA ปรับจูนสระ-วรรณยุกต์ตรงตำแหน่ง) พร้อมตัดคำไทยอัตโนมัติ เปลี่ยนโลโก้เกมภาษาไทย 'สครูติไนซ์' และทำงานแบบ Runtime Injection ผ่าน Unity Doorstop + Harmony โดยไม่แก้ไขไฟล์ต้นฉบับของเกม",
    "features": [
      "แปลภาษาไทยครบ 100% จำนวน 8,068 รายการ (121,705 คำ): เมนู, คู่มือวิธีเล่น, ซับไตเติลอินโทร/ฉากจบ, แฟ้มคดี 201 เคส, รายงานตำรวจ, แชทมือถือ, โพสต์โซเชียล, ประวัติค้นหา และใบเสร็จ",
      "เปลี่ยนข้อความบนภาพกระดาษรายงานบุคคลต้องสงสัย, รายงานตำรวจ และบัตรประจำตัวประชาชนเป็นภาษาไทยคมชัด",
      "โลโก้เกมภาษาไทย 'สครูติไนซ์' ในหน้าเมนูหลักและเอนด์เครดิต พร้อมตราประทับ MaTaReaL",
      "ฟอนต์ IBM Plex Sans Thai (PUA ปรับจูนเฉพาะทาง) สระบน-ล่างตรงตำแหน่งไม่สระลอย พร้อมตัดคำไทยอัตโนมัติ",
      "คงชื่อ-นามสกุลผู้ต้องสงสัยและคำค้นหลักเป็นอังกฤษเพื่อค้นหาใน DMV / Police Records / Social Spy ได้แม่นยำ และติดตั้งแบบ Runtime ไม่ทับไฟล์เกม (รองรับเวอร์ชันล่าสุด)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ SCRUT_ThaiMod_v1.0.zip แล้วเปิดเข้าไปในโฟลเดอร์ Scrutinized_ThaiMod/",
      "เปิดโฟลเดอร์หลักของเกม Scrutinized (ตำแหน่งเดียวกับไฟล์ Scrutinized.exe)",
      "คัดลอกไฟล์และโฟลเดอร์ทั้งหมดข้างใน Scrutinized_ThaiMod/ (winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod/) ไปวางลงในโฟลเดอร์หลักของเกม",
      "เปิดเล่นเกมผ่าน Steam ได้ทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Scrutinized\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของเกม ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization, Programming & Packaging",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "IBM Plex Sans Thai (SIL OFL 1.1)"
      },
      {
        "role": "Runtime Hook Libraries",
        "name": "Unity Doorstop (LGPL-2.1) & Harmony (MIT)"
      }
    ],
    "genres": [
      "สืบสวน",
      "สยองขวัญ",
      "จำลองสถานการณ์",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "scrutinized",
      "metacriticUrl": "https://www.metacritic.com/game/scrutinized/"
    },
    "releasedOrder": "2026-12-06",
    "estimatedPriceThb": 220,
    "tags": [
      "แปลภาษาไทย 100%",
      "8,068 ข้อความ",
      "โลโก้ภาษาไทย",
      "Unity Mono",
      "Steam"
    ],
    "seoKeywords": [
      "Scrutinized ม็อดไทย",
      "Scrutinized ม็อดภาษาไทย",
      "Scrutinized แปลไทย",
      "สครูติไนซ์ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/scrutinized/mods/2",
    "media": {
      "header": "/mods/scrutinized/header.webp",
      "cover": "/mods/scrutinized/cover.webp",
      "ogImage": "/mods/scrutinized/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/scrutinized/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Scrutinized (สครูติไนซ์)",
          "caption": "ภาพปกม็อดภาษาไทย Scrutinized (สครูติไนซ์)",
          "tag": "Cover"
        },
        {
          "src": "/mods/scrutinized/gallery_02.webp",
          "alt": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย สครูติไนซ์ และตราประทับ MaTaReaL",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย สครูติไนซ์",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/scrutinized/gallery_03.webp",
          "alt": "หน้าตั้งค่าเมนูเกม การแสดงผล และกราฟิกภาษาไทย",
          "caption": "หน้าตั้งค่าภาษาไทยครบทุกหัวข้อ",
          "tag": "Settings"
        },
        {
          "src": "/mods/scrutinized/gallery_04.webp",
          "alt": "ฉากเปิดเรื่องพร้อมคำบรรยายไทยและปุ่มกดข้าม",
          "caption": "ฉากเปิดเรื่องพร้อมคำบรรยายไทยคมชัด",
          "tag": "Intro"
        },
        {
          "src": "/mods/scrutinized/gallery_05.webp",
          "alt": "คำบรรยายความคิดตัวเอกลูน่าในห้องทำงาน",
          "caption": "คำบรรยายในฉากห้องทำงาน",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/scrutinized/gallery_06.webp",
          "alt": "หน้าจอคอมพิวเตอร์สืบสวน พร้อมเอกสารรายงานบุคคลต้องสงสัยและอีเมลภาษาไทย",
          "caption": "หน้าจอคอมพิวเตอร์สืบสวนคดีภาษาไทยเต็มรูปแบบ",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/scrutinized/gallery_07.webp",
          "alt": "หน้าต่างฐานข้อมูล DMV, บัตรประจำตัวประชาชน และรายการใบเสร็จภาษาไทย",
          "caption": "ฐานข้อมูล DMV บัตรประจำตัวประชาชน และใบเสร็จภาษาไทย",
          "tag": "Database"
        },
        {
          "src": "/mods/scrutinized/gallery_08.webp",
          "alt": "หน้าต่าง Social Spy, ประวัติค้นหา และรายการอัปเกรดภาษาไทย",
          "caption": "Social Spy และรายการสินค้าใบเสร็จภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "IBM Plex Sans Thai (PUA + ZWSP)",
      "translatedLines": "8,068 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 2019.4.7f1 (Mono)",
      "fileSize": "1.70 MB",
      "releasedAt": "6 ธ.ค. 2026",
      "updatedAt": "6 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1384770/Scrutinized/",
        "steamAppId": 1384770
      }
    ],
    "files": [
      {
        "id": "scrutinized-thaimod-v1-0",
        "fileName": "SCRUT_ThaiMod_v1.0.zip",
        "label": "Steam PC (v1.0)",
        "version": "v1.0",
        "size": "1.70 MB",
        "uploadedAt": "6 ธ.ค. 2026",
        "sha256": "36b11b1ee81ab6392b0f037b025f0d560d2299097856fdf6c42f9de0756cee6f",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/scrutinized-v1.0/SCRUT_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1cTEOu4XAZbKHcevH6qCX95mskym6UhAj",
        "backupHost": "Google Drive",
        "installNote": "เปิดเข้าไปในโฟลเดอร์ Scrutinized_ThaiMod/ แล้วนำไฟล์ทั้งหมดข้างในไปวางลงในโฟลเดอร์หลักของเกม (ที่มีไฟล์ Scrutinized.exe) ได้เลย"
      }
    ],
    "fallbackSteam": {
      "name": "Scrutinized",
      "releaseDate": "5 ส.ค. 2020",
      "developers": [
        "Reflect Studios"
      ],
      "publishers": [
        "Reflect Studios"
      ],
      "genres": [
        "อินดี้",
        "จำลองสถานการณ์"
      ],
      "shortDescription": "รับบทลูน่า นักวิเคราะห์คดีที่ต้องสืบค้นเบาะแสผู้ต้องสงสัยจากรายงาน ฐานข้อมูลตำรวจ โซเชียลมีเดีย และแชทมือถือในยามค่ำคืน พร้อมเอาชีวิตรอดจากฆาตกรที่ลอบเข้ามาในบ้าน",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 7 / 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "2.4 GHz Quad-Core CPU"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GTX 970 / เทียบเท่า 4 GB"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 4 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5 / i7 3.0 GHz ขึ้นไป"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GTX 1060 ขึ้นไป"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 4 GB"
        }
      ]
    }
  },
  {
    "slug": "return-to-ash",
    "gameTitle": "Return to Ash",
    "thaiTitle": "Return to Ash ม็อดภาษาไทย (คืนสู่ เถ้าธุลี)",
    "shortDescription": "Return to Ash (คืนสู่ เถ้าธุลี) - ม็อดภาษาไทย 100% แปลครบ 4,160 ข้อความ + โลโก้ไทย | รองรับ : Steam / Epic Games",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกม Return to Ash (คืนสู่ เถ้าธุลี) นิยายภาพแนวจิตวิทยาในโลกหลังความตายสุดซาบซึ้งจาก Serenity Forge แปลภาษาไทยครบทั้งเกมจำนวน 4,160 รายการ ครอบคลุมเนื้อเรื่องทุกเส้นทาง (แอช, สการ์เล็ต, เซลาดอน, ความตาย/มอฟ, รูจ), ฉากจบทั้งหมด, เมนูหลัก, หน้าตั้งค่า, ข้อมูลตัวละคร, เนื้อหาเสริม, บันทึกจากผู้พัฒนา, มินิเกมไพ่มรณะ และเอนด์เครดิต พร้อมคุมสรรพนามและเพศตัวละครแม่นยำตามต้นฉบับ ใช้ฟอนต์ Mitr (Regular / Medium / SemiBold) คู่กับระบบเรนเดอร์ HarfBuzz แท้ของ Ren'Py 8.4.1 สระและวรรณยุกต์ตรงตำแหน่งไม่สระลอย ไม่ทับซ้อน พร้อมตัดคำภาษาไทยอัตโนมัติ เปลี่ยนโลโก้เกมภาษาไทย 'คืนสู่ เถ้าธุลี' และเพิ่มตัวเลือก 'ภาษาไทย' ในเมนู Language โดยไม่แก้ไขไฟล์ archive.rpa เดิมของตัวเกม",
    "features": [
      "แปลภาษาไทยครบ 100% จำนวน 4,160 รายการ: เนื้อเรื่องและตัวเลือกทุกเส้นทาง, ฉากจบทั้งหมด, เมนูหลัก, ข้อมูลตัวละคร, บันทึกผู้พัฒนา, มินิเกมไพ่มรณะ และเอนด์เครดิต",
      "โลโก้เกมภาษาไทย 'คืนสู่ เถ้าธุลี' พร้อมตราประทับ MaTaReaL ในหน้าเมนูหลักและช่วงต้นเอนด์เครดิต",
      "ฟอนต์ Mitr (Regular / Medium / SemiBold) ทำงานร่วมกับ HarfBuzz แท้ของ Ren'Py 8.4.1 สระ-วรรณยุกต์ตรงตำแหน่ง ตัดคำไทยอัตโนมัติ และปรับตำแหน่งสัญลักษณ์ ▷ ท้ายประโยคให้ตรงกลางบรรทัด",
      "ปลดล็อกเมนู 'ภาษาไทย' ในหน้าตั้งค่า Options → Language สามารถสลับภาษาไทยและอังกฤษได้ตลอดเวลา",
      "ติดตั้งแบบ Zero Overwrite ไม่แก้ไขไฟล์หลัก archive.rpa ของเกม รองรับทั้ง Steam และ Epic Games (PC)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ ReturnToAsh_ThaiMod_v1.0.zip แล้วเปิดเข้าไปในโฟลเดอร์ ReturnToAsh_ThaiMod/",
      "เปิดโฟลเดอร์หลักของเกม Return to Ash (ตำแหน่งเดียวกับไฟล์ returntoash.exe)",
      "คัดลอกโฟลเดอร์ game/ ข้างใน ReturnToAsh_ThaiMod/ ไปวางทับลงในโฟลเดอร์หลักของเกมแล้วกด Merge / วางรวมกัน",
      "เข้าเกมได้เลย (หากยังแสดงภาษาอังกฤษ ให้เข้า Options → Language → เลือก 'ภาษาไทย')"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Return to Ash\\ หรือ C:\\Program Files\\Epic Games\\ReturnToAsh\\",
    "uninstallNote": "เข้าไปในโฟลเดอร์ game/ ของตัวเกม แล้วลบไฟล์ zz_thai_mod.rpy (และ zz_thai_mod.rpyc ถ้ามี) รวมถึงลบโฟลเดอร์ game/tl/thai/ ออก ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization, Testing & Packaging",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Mitr (Cadson Demak — SIL OFL 1.1)"
      }
    ],
    "genres": [
      "นิยายภาพ",
      "อินดี้",
      "ผจญภัย",
      "เนื้อเรื่อง",
      "จิตวิทยา"
    ],
    "releasedOrder": "2026-12-04",
    "estimatedPriceThb": 195,
    "tags": [
      "แปลภาษาไทย 100%",
      "4,160 ข้อความ",
      "โลโก้ภาษาไทย",
      "Ren'Py 8.4.1",
      "Steam",
      "Epic Games"
    ],
    "seoKeywords": [
      "Return to Ash ม็อดไทย",
      "Return to Ash ม็อดภาษาไทย",
      "Return to Ash แปลไทย",
      "คืนสู่ เถ้าธุลี ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11377",
    "media": {
      "header": "/mods/return-to-ash/header.webp",
      "cover": "/mods/return-to-ash/cover.webp",
      "ogImage": "/mods/return-to-ash/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/return-to-ash/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Return to Ash (คืนสู่ เถ้าธุลี)",
          "caption": "ภาพปกม็อดภาษาไทย Return to Ash (คืนสู่ เถ้าธุลี)",
          "tag": "Cover"
        },
        {
          "src": "/mods/return-to-ash/gallery_02.webp",
          "alt": "บทบรรยายเปิดเรื่องภาษาไทยในโหมด NVL พร้อมสัญลักษณ์ ▷ ตรงบรรทัด",
          "caption": "บทบรรยายเปิดเรื่องภาษาไทย สระ-วรรณยุกต์คมชัดและตัดคำอัตโนมัติ",
          "tag": "Intro"
        },
        {
          "src": "/mods/return-to-ash/gallery_03.webp",
          "alt": "บทพูดแอชในห้องพักผู้ป่วยภาษาไทย",
          "caption": "กล่องบทสนทนาตัวละครแอช ฟอนต์ Mitr อ่านสบายตา",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/return-to-ash/gallery_04.webp",
          "alt": "ฉากพบหญิงสาวมาดเนี้ยบที่โถงทางเดินโรงพยาบาล",
          "caption": "บทสนทนาตัวละครที่โถงทางเดินโรงพยาบาลในโลกหลังความตาย",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/return-to-ash/gallery_05.webp",
          "alt": "หน้าตัวเลือกบทสนทนาภาษาไทย Return to Ash",
          "caption": "ตัวเลือกบทสนทนาและการแสดงผลปุ่มลัดด้านข้างภาษาไทยครบถ้วน",
          "tag": "Choices"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Mitr Regular / Medium / SemiBold (HarfBuzz)",
      "translatedLines": "4,160 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Ren'Py 8.4.1 (Python 3.12)",
      "fileSize": "0.61 MB",
      "releasedAt": "4 ธ.ค. 2026",
      "updatedAt": "4 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / Epic Games (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3445830/Return_to_Ash/",
        "steamAppId": 3445830
      },
      {
        "platform": "epic",
        "label": "Epic Games Store (PC)",
        "url": "https://store.epicgames.com/p/return-to-ash"
      }
    ],
    "files": [
      {
        "id": "return-to-ash-thaimod-v1-0",
        "fileName": "ReturnToAsh_ThaiMod_v1.0.zip",
        "label": "Steam / Epic Games PC (v1.0)",
        "version": "v1.0",
        "size": "0.61 MB",
        "uploadedAt": "4 ธ.ค. 2026",
        "sha256": "ff79992d22e7a40c38b41be19f957c14b027813f33e2cfb487b7b3a8d5e5480e",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/return-to-ash-v1.0/ReturnToAsh_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1CtnOQBwNLDcFzOpyhpPkfhduW5EINMij",
        "backupHost": "Google Drive",
        "installNote": "เปิดเข้าไปในโฟลเดอร์ ReturnToAsh_ThaiMod/ แล้วนำโฟลเดอร์ game/ ไปวางทับรวมในโฟลเดอร์หลักของเกมได้เลย"
      }
    ],
    "fallbackSteam": {
      "name": "Return to Ash",
      "releaseDate": "10 ก.ค. 2025",
      "developers": [
        "Serenity Forge"
      ],
      "publishers": [
        "Serenity Forge"
      ],
      "genres": [
        "ผจญภัย",
        "อินดี้",
        "นิยายภาพ"
      ],
      "shortDescription": "เมื่อแอชตื่นขึ้นมาในห้องผู้ป่วยที่ว่างเปล่าไร้ความเจ็บปวดหลังต่อสู้กับโรคร้ายมานานเจ็ดปี เธอกลับพบว่าตัวเองติดอยู่ในโลกหลังความตายสีขาวอันเงียบสงัด และต้องเผชิญหน้ากับดวงวิญญาณดวงอื่นรวมถึงบททดสอบของความตาย",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 7 64-bit ขึ้นไป"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "1.8 GHz Dual-Core CPU"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Integrated Graphics"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 4 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Dual-Core 2.0 GHz ขึ้นไป"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Integrated Graphics"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 4 GB"
        }
      ]
    }
  },
  {
    "slug": "tales-beyond-the-tomb-pineville-night-stalker",
    "gameTitle": "Tales Beyond The Tomb - Pineville Night Stalker",
    "thaiTitle": "Tales Beyond The Tomb - Pineville Night Stalker ม็อดภาษาไทย (เรื่องเล่าจากหลุมศพ : สโตกเกอร์ แห่ง ไพน์วิลล์)",
    "shortDescription": "Tales Beyond The Tomb - Pineville Night Stalker (เรื่องเล่าจากหลุมศพ : สโตกเกอร์ แห่ง ไพน์วิลล์) - ม็อดภาษาไทย 100% แปลครบ 792 ข้อความ + โลโก้ไทย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับเกมสยองขวัญ Tales Beyond The Tomb - Pineville Night Stalker (เรื่องเล่าจากหลุมศพ : สโตกเกอร์ แห่ง ไพน์วิลล์) ตอนแรกของซีรีส์สยองขวัญที่หยิบยกคดีจริงสุดหลอนมาถ่ายทอด แปลภาษาไทยครบ 100% จำนวน 792 ข้อความ ครอบคลุมบทเล่าเรื่องเปิด-ปิดฉาก, บทสนทนาและตัวเลือกทุกด่าน, จดหมาย-บันทึก, เมนูหลัก, หน้าตั้งค่า, ไอเทม และเอนด์เครดิต พร้อมตรวจทานบริบทและเพศตัวละครทุกฉาก ใช้ฟอนต์ Niramit Bold (Static SDFAA + PUA) ที่ปรับสัดส่วนและระยะห่างบรรทัดให้พอดี สระบน-ล่างตรงตำแหน่งไม่สระลอย ไม่ทับซ้อนกัน เปลี่ยนโลโก้เกมและแผนผังปุ่มควบคุมเป็นภาษาไทยเต็มรูปแบบ พร้อมแก้แอนิเมชันพิมพ์ข้อความให้แสดงภาษาไทยตั้งแต่ตัวแรกและปรับจังหวะการอ่านให้พอดีทุกฉาก ทำงานผ่าน BepInEx 6 (IL2CPP) แบบ Runtime โดยไม่แก้ไขไฟล์ต้นฉบับ data.unity3d ของตัวเกม",
    "features": [
      "แปลภาษาไทยครบ 100% จำนวน 792 ข้อความ: บทเล่าเรื่อง บทสนทนาตัวเลือก จดหมาย-บันทึก เมนูหลัก หน้าตั้งค่า ไอเทม และเอนด์เครดิต ตรวจทานบริบทและเพศตัวละครครบทุกด่าน",
      "โลโก้เกมภาษาไทย 'เรื่องเล่าจากหลุมศพ : สโตกเกอร์ แห่ง ไพน์วิลล์' พร้อมผังปุ่มควบคุมภาษาไทยในเกม",
      "ฟอนต์ Niramit Bold (Static SDFAA + PUA) คมชัดทั้งระบบ TMP และ Legacy UI สระไม่ลอย ไม่ทับซ้อนบรรทัด พร้อมตัดคำภาษาไทยอัตโนมัติ",
      "ปรับปรุงแอนิเมชันพิมพ์ข้อความทีละตัวให้พิมพ์เป็นภาษาไทยตั้งแต่ตัวแรก แก้บัคปุ่มข้ามข้อความเด้งอัตโนมัติ และเพิ่มเวลาค้างข้อความแจ้งเตือนให้อ่านทันทุกประโยค",
      "ทำงานแบบ Runtime ผ่าน BepInEx 6 (IL2CPP) ไม่แก้ไขไฟล์ต้นฉบับ data.unity3d (4.35 GB) ปลอดภัยและถอนการติดตั้งได้ 100%"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ TBTT_PinevilleNightStalker_ThaiMod_v1.0.zip แล้วเปิดเข้าไปในโฟลเดอร์ TBTT_Pineville_ThaiMod",
      "เปิดโฟลเดอร์หลักของเกม (Steam: คลิกขวาเกม → จัดการ → เปิดหาไฟล์ภายในเครื่อง)",
      "คัดลอกไฟล์และโฟลเดอร์ทั้งหมดข้างใน TBTT_Pineville_ThaiMod (BepInEx, dotnet, winhttp.dll, doorstop_config.ini, .doorstop_version) ไปวางลงในโฟลเดอร์หลักของเกม",
      "เข้าเกมตามปกติได้เลย (การเปิดเกมครั้งแรกหลังลงม็อด BepInEx จะใช้เวลาสร้างแคชประมาณ 10-20 วินาที จากนั้นรอบต่อไปจะเข้าได้ทันที)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Tales Beyond The Tomb - Pineville Night Stalker\\",
    "uninstallNote": "ลบโฟลเดอร์ BepInEx, โฟลเดอร์ dotnet และไฟล์ winhttp.dll, doorstop_config.ini, .doorstop_version ออกจากโฟลเดอร์หลักของเกม ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization, Testing & Logo Design",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Niramit Bold (Cadson Demak — SIL OFL 1.1)"
      },
      {
        "role": "Runtime Mod Loader",
        "name": "BepInEx 6 (IL2CPP) & Unity Doorstop"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "อินดี้",
      "ผจญภัย",
      "ระทึกขวัญ",
      "เนื้อเรื่อง"
    ],
    "series": {
      "id": "tales-beyond-the-tomb",
      "name": "Tales Beyond The Tomb",
      "thaiName": "เรื่องเล่าจากหลุมศพ",
      "order": 1,
      "badgeLabel": "EP1",
      "description": "ซีรีส์สยองขวัญแนวเอาตัวรอดที่หยิบยกคดีและเรื่องจริงสุดหลอนมาถ่ายทอด"
    },
    "releasedOrder": "2026-12-03",
    "estimatedPriceThb": 0,
    "tags": [
      "แปลภาษาไทย 100%",
      "792 ข้อความ",
      "โลโก้ภาษาไทย",
      "Unity IL2CPP",
      "BepInEx 6",
      "เล่นฟรี",
      "Steam"
    ],
    "seoKeywords": [
      "Tales Beyond The Tomb Pineville Night Stalker ม็อดไทย",
      "Tales Beyond The Tomb ม็อดภาษาไทย",
      "Pineville Night Stalker แปลไทย",
      "เรื่องเล่าจากหลุมศพ สโตกเกอร์ แห่ง ไพน์วิลล์ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11370",
    "media": {
      "header": "/mods/tales-beyond-the-tomb-pineville-night-stalker/header.webp",
      "cover": "/mods/tales-beyond-the-tomb-pineville-night-stalker/cover.webp",
      "ogImage": "/mods/tales-beyond-the-tomb-pineville-night-stalker/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/tales-beyond-the-tomb-pineville-night-stalker/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Tales Beyond The Tomb - Pineville Night Stalker",
          "caption": "ภาพปกม็อดภาษาไทย Tales Beyond The Tomb - Pineville Night Stalker (เรื่องเล่าจากหลุมศพ : สโตกเกอร์ แห่ง ไพน์วิลล์)",
          "tag": "Cover"
        },
        {
          "src": "/mods/tales-beyond-the-tomb-pineville-night-stalker/gallery_02.webp",
          "alt": "หน้าเมนูหลักภาษาไทยพร้อมโลโก้ไทย เรื่องเล่าจากหลุมศพ",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย เรื่องเล่าจากหลุมศพ : สโตกเกอร์ แห่ง ไพน์วิลล์",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/tales-beyond-the-tomb-pineville-night-stalker/gallery_03.webp",
          "alt": "บทสนทนาภาษาไทยกับเลนนี่ในฉากบ้านไพน์วิลล์",
          "caption": "บทสนทนาและตัวเลือกภาษาไทยคมชัด สัดส่วนพอดีไม่ทับซ้อนบรรทัด",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/tales-beyond-the-tomb-pineville-night-stalker/gallery_04.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Tales Beyond The Tomb - Pineville Night Stalker",
          "caption": "หน้าตั้งค่าระบบและไมโครโฟนแปลภาษาไทยครบทุกเมนู",
          "tag": "Settings"
        },
        {
          "src": "/mods/tales-beyond-the-tomb-pineville-night-stalker/gallery_05.webp",
          "alt": "หน้าจอวันที่เปิดฉากภาษาไทย",
          "caption": "หน้าจอแสดงวันที่และเวลาเปิดฉากภาษาไทยสะอาดคมชัด",
          "tag": "Intro"
        },
        {
          "src": "/mods/tales-beyond-the-tomb-pineville-night-stalker/gallery_06.webp",
          "alt": "ข้อความความคิดตัวละครในออฟฟิศตอนดึก",
          "caption": "ซับข้อความความคิดตัวละครระหว่างสำรวจในฉากออฟฟิศ",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/tales-beyond-the-tomb-pineville-night-stalker/gallery_07.webp",
          "alt": "ข้อความโต้ตอบวัตถุภาษาไทยในเกม",
          "caption": "การแสดงผลข้อความโต้ตอบวัตถุภาษาไทยในเกมจริง",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Niramit Bold (Static SDFAA + PUA)",
      "translatedLines": "792 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 2023.1 (IL2CPP + BepInEx 6)",
      "fileSize": "32.90 MB",
      "releasedAt": "3 ธ.ค. 2026",
      "updatedAt": "3 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC — เล่นฟรี)",
        "url": "https://store.steampowered.com/app/3288180/Tales_Beyond_The_Tomb__Pineville_Night_Stalker/",
        "steamAppId": 3288180
      }
    ],
    "files": [
      {
        "id": "tbtt-pineville-thaimod-v1-0",
        "fileName": "TBTT_PinevilleNightStalker_ThaiMod_v1.0.zip",
        "label": "Steam PC (v1.0)",
        "version": "v1.0",
        "size": "32.90 MB",
        "uploadedAt": "3 ธ.ค. 2026",
        "sha256": "ae35c37f08364b3aa4668c4be834c0da0f55e78079f53d52fb5c2d84c1f052d7",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/tbtt-pineville-night-stalker-v1.0/TBTT_PinevilleNightStalker_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1azJdp1ZRcSaoufKTeVqLhc2XJxF0fux0",
        "backupHost": "Google Drive",
        "installNote": "เปิดเข้าไปในโฟลเดอร์ TBTT_Pineville_ThaiMod แล้วลากไฟล์และโฟลเดอร์ทั้งหมดข้างในไปวางลงในโฟลเดอร์หลักของเกมได้เลย"
      }
    ],
    "fallbackSteam": {
      "name": "Tales Beyond The Tomb - Pineville Night Stalker",
      "releaseDate": "20 พ.ย. 2024",
      "developers": [
        "616 GAMES"
      ],
      "publishers": [
        "616 GAMES"
      ],
      "genres": [
        "สยองขวัญ",
        "อินดี้",
        "ผจญภัย"
      ],
      "shortDescription": "หลังการเสียชีวิตอย่างกะทันหันของแม่ เมแกนได้รับข้อความเรื่องมรดกปริศนาที่เมืองไพน์วิลล์ เธอออกเดินทางพร้อมเลนนี่เพื่อนร่วมงาน ทว่าการเดินทางที่ควรจะเรียบง่ายกลับกลายเป็นฝันร้ายที่เต็มไปด้วยอันตรายและการหลอกลวง",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 8 64-bit ขึ้นไป"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Ryzen 5 4500 / Intel Core i3"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce RTX 2060"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 13 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Ryzen 7 5700 / Intel Core i5"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 12 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce RTX 3060"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 13 GB"
        }
      ]
    }
  },
  {
    "slug": "dome-keeper",
    "gameTitle": "Dome Keeper",
    "thaiTitle": "Dome Keeper ม็อดภาษาไทย (โดมคีปเปอร์)",
    "shortDescription": "Dome Keeper (โดมคีปเปอร์) - ม็อดภาษาไทย 100% แปลครบ 2,168 ข้อความ + โลโก้ไทย | รองรับ : Steam / GOG / Epic / Xbox Game Pass",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับเกม Dome Keeper (โดมคีปเปอร์) แปลครบ 100% จำนวน 2,168 รายการ ครอบคลุมเมนูหลัก, หน้าตั้งค่า, ชุดอุปกรณ์ (Loadout), โดมทั้ง 4 แบบ, ผู้พิทักษ์ทั้ง 4 สาย, อัปเกรดและอุปกรณ์เสริมทั้งหมด, ภารกิจกิลด์, โหมดล่าเรลิก, โหมดเกียรติยศ และโหมดปะทะ ใช้ฟอนต์ Aksaramatee ที่ติดมากับตัวเกมร่วมกับระบบเรนเดอร์ HarfBuzz ของ Godot 4.3 สระและวรรณยุกต์ตรงตำแหน่งสวยงาม พร้อมปรับแต่งโลโก้ภาษาไทย 'โดม คีปเปอร์' ทั้งหน้าเมนูหลักและหน้าสรุปผล หลังติดตั้งให้เข้าเมนู Options → Game → Languages แล้วเลือก 'ภาษาไทย'",
    "features": [
      "แปลครบ 100% จำนวน 2,168 รายการ: เมนูหลัก, หน้าตั้งค่า, ชุดอุปกรณ์, โดมทั้ง 4 แบบ, ผู้พิทักษ์ทั้ง 4 สาย, อัปเกรดทั้งหมด และโหมดการเล่นทุกโหมด",
      "ปลดล็อกเมนูภาษาไทยอย่างเป็นทางการในเกม สามารถสลับภาษาไทยและอังกฤษได้ตลอดเวลาผ่าน Options → Game → Languages",
      "ใช้ฟอนต์ Aksaramatee ในตัวเกมร่วมกับ HarfBuzz ของ Godot 4.3 สระและวรรณยุกต์ตรงเป๊ะ ไม่ลอยไม่ซ้อน",
      "โลโก้เกมภาษาไทย 'โดม คีปเปอร์' สไตล์โครเมียมทองอำพันเข้ากับต้นฉบับ ทั้งหน้า Title Screen และหน้าสรุปผล",
      "รองรับครบทุกแพลตฟอร์ม PC: Steam / GOG / Epic Games (ไฟล์เดียววางใน mods/ ไม่ทับไฟล์เกม) และ Xbox Game Pass (PC)"
    ],
    "installSteps": [
      "สำหรับ Steam / GOG / Epic: ดาวน์โหลด DK_PC_Steam_GOG_ThaiMod_v1.0.zip (ไม่ต้องแตกไฟล์) แล้วนำไปวางในโฟลเดอร์ mods ของตัวเกม",
      "สำหรับ Xbox Game Pass: แตกไฟล์ DK_XboxGamePass_ThaiMod_v1.0.zip สำรอง boot.hvp และ data.hvp เดิมไว้ก่อน แล้วลากโฟลเดอร์ Content จาก DomeKeeper_Xbox_ThaiMod มาวางทับโฟลเดอร์หลักของเกม",
      "เปิดเกม → เข้า Options → Game → Languages → เลือก 'ภาษาไทย' (ตัวเกมไม่ได้ตั้งภาษาไทยเป็นค่าเริ่มต้นอัตโนมัติ)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Dome Keeper\\mods\\ หรือ C:\\XboxGames\\Dome Keeper\\",
    "uninstallNote": "Steam / GOG / Epic: ลบไฟล์ DK_PC_Steam_GOG_ThaiMod_v1.0.zip ออกจากโฟลเดอร์ mods | Xbox Game Pass: นำ boot.hvp และ data.hvp ที่สำรองไว้กลับมาวางทับ หรือกด Verify and Repair ในแอป Xbox",
    "credits": [
      {
        "role": "Thai Localization & Logo Design",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Font",
        "name": "Aksaramatee (Built-in Game Font)"
      }
    ],
    "genres": [
      "อินดี้",
      "แอ็กชัน",
      "โร้กไลค์",
      "ขุดแร่",
      "ป้องกันฐาน"
    ],
    "critics": {
      "metacriticSlug": "dome-keeper",
      "metacriticScore": 76,
      "metacriticUrl": "https://www.metacritic.com/game/dome-keeper/",
      "openCriticScore": 78,
      "openCriticTier": "Strong",
      "openCriticUrl": "https://opencritic.com/game/13726/dome-keeper"
    },
    "releasedOrder": "2026-12-03",
    "estimatedPriceThb": 369,
    "tags": [
      "แปลภาษาไทย 100%",
      "2,168 ข้อความ",
      "โลโก้ภาษาไทย",
      "Godot 4.3",
      "Steam",
      "Xbox Game Pass"
    ],
    "seoKeywords": [
      "Dome Keeper ม็อดไทย",
      "Dome Keeper ม็อดภาษาไทย",
      "Dome Keeper แปลไทย",
      "โดมคีปเปอร์ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/domekeeper/mods/3",
    "media": {
      "header": "/mods/dome-keeper/header.webp",
      "cover": "/mods/dome-keeper/cover.webp",
      "ogImage": "/mods/dome-keeper/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/dome-keeper/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Dome Keeper",
          "caption": "ภาพปกม็อดภาษาไทย Dome Keeper (โดมคีปเปอร์)",
          "tag": "Cover"
        },
        {
          "src": "/mods/dome-keeper/gallery_02.webp",
          "alt": "หน้าเมนูหลักภาษาไทย Dome Keeper",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย โดม คีปเปอร์",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/dome-keeper/gallery_03.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Dome Keeper",
          "caption": "หน้าตั้งค่าและการเลือกภาษาไทยในเกม",
          "tag": "Settings"
        },
        {
          "src": "/mods/dome-keeper/gallery_04.webp",
          "alt": "หน้าตั้งค่าการควบคุมภาษาไทย Dome Keeper",
          "caption": "หน้าตั้งค่าการควบคุมภาษาไทยอ่านคมชัด",
          "tag": "Controls"
        },
        {
          "src": "/mods/dome-keeper/gallery_05.webp",
          "alt": "เมนูหยุดชั่วคราวภาษาไทย Dome Keeper",
          "caption": "เมนูหยุดชั่วคราวภาษาไทยครบทุกปุ่ม",
          "tag": "Pause Menu"
        },
        {
          "src": "/mods/dome-keeper/gallery_06.webp",
          "alt": "ภาพเกมเพลย์ภาษาไทย Dome Keeper",
          "caption": "การแสดงผลข้อความแนะนำภาษาไทยระหว่างเล่นจริง",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "Aksaramatee",
      "translatedLines": "2,168 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Godot 4.3 (ModLoader / Seaven HVP)",
      "fileSize": "2.97 MB (PC) / 573.92 MB (Xbox)",
      "releasedAt": "3 ธ.ค. 2026",
      "updatedAt": "3 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / GOG / Epic / Xbox Game Pass (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1637320/Dome_Keeper/",
        "steamAppId": 1637320
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-TH/games/store/dome-keeper/9P8XKV2D5DZ5"
      }
    ],
    "files": [
      {
        "id": "dk-pc-thaimod-v1-0",
        "fileName": "DK_PC_Steam_GOG_ThaiMod_v1.0.zip",
        "label": "Steam / GOG / Epic (v1.0)",
        "version": "v1.0",
        "size": "2.97 MB",
        "uploadedAt": "3 ธ.ค. 2026",
        "sha256": "144e99cca3fb346b4b392669db2ff0ea0bd36dc3cd4bff91806385eb8a170a42",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/dome-keeper-v1.0/DK_PC_Steam_GOG_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1gl4DdN3-3rsmTuevFNf-bsIKnFxjx4YC",
        "backupHost": "Google Drive",
        "installNote": "วางไฟล์ ZIP นี้ในโฟลเดอร์ mods ของตัวเกมได้เลย (ไม่ต้องแตกไฟล์) จากนั้นเข้า Options → Game → Languages เพื่อเลือก 'ภาษาไทย'"
      },
      {
        "id": "dk-xbox-thaimod-v1-0",
        "fileName": "DK_XboxGamePass_ThaiMod_v1.0.zip",
        "label": "Xbox Game Pass PC (v1.0)",
        "version": "v1.0",
        "size": "573.92 MB",
        "uploadedAt": "3 ธ.ค. 2026",
        "sha256": "9d6ba5f1a5b62499708503df7d91fb541f47d56edfb5639d2ed19ea9a2b50af3",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/dome-keeper-v1.0/DK_XboxGamePass_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1IqoBZ7t7J8j-4FNXGGRLWbgVaDbQ1B2O",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์แล้วลากโฟลเดอร์ Content จากใน DomeKeeper_Xbox_ThaiMod ไปวางทับในโฟลเดอร์หลักของเกม (สำรองไฟล์เดิมก่อน) จากนั้นเข้า Options → Game → Languages เพื่อเลือก 'ภาษาไทย'"
      }
    ],
    "fallbackSteam": {
      "name": "Dome Keeper",
      "releaseDate": "27 ก.ย. 2022",
      "developers": [
        "Bippinbits"
      ],
      "publishers": [
        "Raw Fury"
      ],
      "genres": [
        "อินดี้",
        "แอ็กชัน",
        "ผจญภัย"
      ],
      "shortDescription": "ขุดเจาะใต้พิภพต่างดาวเพื่อสะสมทรัพยากรล้ำค่า แล้วรีบกลับขึ้นมารับมือคลื่นมอนสเตอร์ที่บุกโจมตีโดมของคุณในเกมแอ็กชันโร้กไลค์สุดเข้มข้น",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 7 64-bit ขึ้นไป"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "2.5 GHz Dual Core"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "รองรับ OpenGL 3.3"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 1 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "3.0 GHz Quad Core"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "รองรับ OpenGL 3.3"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 1 GB"
        }
      ]
    }
  },
  {
    "slug": "high-on-life-2",
    "gameTitle": "High On Life 2",
    "thaiTitle": "High On Life 2 ม็อดภาษาไทย",
    "shortDescription": "High On Life 2 - ม็อดภาษาไทย 100% แปลครบ 52,618 ข้อความ | รองรับ : Steam / Xbox Game Pass",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับเกม High On Life 2 ครอบคลุมเนื้อหาทั้งหมด 52,618 ข้อความ (100%) ทั้งเมนู UI, หน้าตั้งค่า, กระเป๋า, อาวุธ/สกิล/อัปเกรด, เควสต์, ซับไตเติลบทพูดทั้งเกม 42,541 ข้อความ และซับพากย์ล้อหนังโรง RedLetterMedia 1,548 ข้อความ ออกแบบสำนวนตลกร้าย 18+ ให้เป็นธรรมชาติตรงโทนเกมจริงแบบซับภาพยนตร์โดยไม่ใช้คำว่า กู/มึง ทับศัพท์ชื่อตัวละครและปืนพูดได้ พร้อมแปลชื่อท่าและอัปเกรดให้สนุกกวนเข้าบรรยากาศเกม ใช้ฟอนต์ไทย 3 สไตล์ ได้แก่ Chakra Petch สำหรับ UI และหัวข้อ, Mitr สำหรับซับไตเติลอ่านสบายตา และ ZF #2ndPixelus สำหรับหน้าจอ Retro/Arcade พร้อมตัดคำไทยอัตโนมัติ แก้ไขระยะห่างตัวอักษรในหน้าเมนูหลัก (LetterSpacing) ให้ชิดสวยงามเท่ากันทุกปุ่ม และติดตั้งผ่านระบบ ~mods แบบไม่ทับไฟล์ต้นฉบับของตัวเกม",
    "features": [
      "แปลครบ 100% รวม 52,618 ข้อความ: ซับบทพูดทั้งเกม 42,541 ข้อความ, เมนู UI/ไอเทม/อาวุธ/สกิล/เควสต์/หัวข้อเครดิต 8,529 ข้อความ และซับพากย์ล้อหนังโรง RedLetterMedia 1,548 ข้อความ",
      "สำนวนภาษาไทย 18+ ตลกร้ายเป็นธรรมชาติตรงอารมณ์ต้นฉบับ (ไม่ใช้คำว่า กู/มึง) ทับศัพท์ชื่อตัวละครและปืนพูดได้ พร้อมแปลชื่อท่าและอัปเกรดให้สนุกกวนได้อารมณ์เกม",
      "คัดสรรฟอนต์ไทย 3 สไตล์: Chakra Petch (UI/หัวข้อ), Mitr (ซับไตเติล) และ ZF #2ndPixelus (จอ Retro/Arcade) สระไม่ลอย 100% พร้อมตัดคำไทยอัตโนมัติแบบปลอดภัยทุกแท็ก",
      "แก้ไขระยะห่างตัวอักษรเมนูหลัก (LetterSpacing) ใน Blueprint เมนูทั้ง 5 ไฟล์ ให้คำไทยทุกปุ่มชิดสวยงามเท่ากัน พร้อมแทรกเครดิตภาษาไทยช่วงต้น End Credits",
      "ติดตั้งง่ายแบบลากวางผ่านระบบ ~mods ครบชุด 3 ไฟล์ UE5 IoStore (.pak/.utoc/.ucas) ไม่แก้ไขไฟล์ต้นฉบับ รองรับทั้ง Steam และ Xbox Game Pass (PC)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ HOL2_ThaiMod_v1.0.zip แล้วเปิดเข้าไปในโฟลเดอร์ HighOnLife2_ThaiMod",
      "เปิดโฟลเดอร์หลักของเกม — Steam: จัดการ → เปิดหาไฟล์ภายในเครื่อง | Xbox Game Pass: จัดการ → ไฟล์ → เรียกดู แล้วเข้าโฟลเดอร์ Content",
      "นำโฟลเดอร์ HighOnLife2 ที่อยู่ข้างในไปวางรวมลงในโฟลเดอร์หลักของเกม (หน้าเดียวกับไฟล์ HighOnLife2.exe) แล้วกดยืนยันรวมโฟลเดอร์",
      "เข้าเกมด้วยภาษา English ค่าเริ่มต้น ตัวเกมจะแสดงผลภาษาไทยทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\High On Life 2\\ หรือ C:\\XboxGames\\High On Life 2\\Content\\",
    "uninstallNote": "ห้ามลบทั้งโฟลเดอร์ ~mods หากมีม็อดอื่นอยู่ ให้ลบเฉพาะ 3 ไฟล์ ได้แก่ pakchunk99-HighOnLife2Thai_P.pak, pakchunk99-HighOnLife2Thai_P.utoc และ pakchunk99-HighOnLife2Thai_P.ucas ในโฟลเดอร์ HighOnLife2\\Content\\Paks\\~mods\\",
    "credits": [
      {
        "role": "Thai Localization & Font Integration",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Fonts",
        "name": "Chakra Petch (SIL OFL 1.1), Mitr (SIL OFL 1.1), ZF #2ndPixelus"
      }
    ],
    "genres": [
      "แอ็กชัน",
      "ผจญภัย",
      "ชูตเตอร์",
      "ตลก"
    ],
    "critics": {
      "metacriticSlug": "high-on-life-2",
      "metacriticScore": 73,
      "metacriticUrl": "https://www.metacritic.com/game/high-on-life-2/",
      "openCriticScore": 73,
      "openCriticTier": "Fair"
    },
    "releasedOrder": "2026-12-03",
    "estimatedPriceThb": 669,
    "tags": [
      "แปลภาษาไทย 100%",
      "52,618 ข้อความ",
      "ฟอนต์จักรเพชร + มิตร",
      "Unreal Engine 5",
      "Steam",
      "Xbox Game Pass"
    ],
    "seoKeywords": [
      "High On Life 2 ม็อดไทย",
      "High On Life 2 ม็อดภาษาไทย",
      "High On Life 2 แปลไทย",
      "High On Life 2 ซับไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/highonlife2/mods/28",
    "media": {
      "header": "/mods/high-on-life-2/header.webp",
      "cover": "/mods/high-on-life-2/cover.webp",
      "ogImage": "/mods/high-on-life-2/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/high-on-life-2/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย High On Life 2",
          "caption": "ภาพปกม็อดภาษาไทย High On Life 2",
          "tag": "Cover"
        },
        {
          "src": "/mods/high-on-life-2/shot-01.webp",
          "alt": "หน้าเมนูหยุดชั่วคราวภาษาไทย High On Life 2",
          "caption": "หน้าเมนูหยุดชั่วคราว Suit-O แปลไทยครบทุกแท็บ ระบบ ช่องเก็บของ และของสะสม",
          "tag": "Pause Menu"
        },
        {
          "src": "/mods/high-on-life-2/shot-02.webp",
          "alt": "หน้าตั้งค่าการช่วยการเข้าถึงภาษาไทย High On Life 2",
          "caption": "หน้าตั้งค่าภาษาไทยด้วยฟอนต์ Chakra Petch อ่านคมชัด",
          "tag": "Settings"
        },
        {
          "src": "/mods/high-on-life-2/shot-03.webp",
          "alt": "ฉากสู้บอสพร้อมซับไตเติลภาษาไทย High On Life 2",
          "caption": "ฉากสู้บอสโครไกเกอร์พร้อมซับไตเติลฟอนต์ Mitr อ่านชัดสะใจตรงโทนเกม",
          "tag": "Combat"
        },
        {
          "src": "/mods/high-on-life-2/shot-04.webp",
          "alt": "คำแนะนำปุ่มควบคุมและซับไตเติลภาษาไทย High On Life 2",
          "caption": "หน้าต่างคำแนะนำปุ่มควบคุมพร้อมไอคอนปุ่มครบถ้วนและซับไตเติลของกัส",
          "tag": "Tutorial"
        },
        {
          "src": "/mods/high-on-life-2/shot-05.webp",
          "alt": "ฉากรายการทอล์กโชว์พร้อมซับภาษาไทย High On Life 2",
          "caption": "ซับไตเติลบทสนทนาในรายการทอล์กโชว์ สำนวนธรรมชาติอ่านลื่น",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/high-on-life-2/shot-06.webp",
          "alt": "บทสนทนากับสวีซี่ภาษาไทย High On Life 2",
          "caption": "บทสนทนาสุดกวนของปืนพูดได้สวีซี่และฝูงชนเอเลี่ยน",
          "tag": "Subtitles"
        },
        {
          "src": "/mods/high-on-life-2/shot-07.webp",
          "alt": "ฉากคฤหาสน์พร้อมซับไตเติลภาษาไทย High On Life 2",
          "caption": "บรรยากาศภารกิจในคฤหาสน์พร้อมซับไตเติลภาษาไทยครบถ้วน",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Chakra Petch + Mitr + ZF #2ndPixelus",
      "translatedLines": "52,618 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.5 (IoStore ~mods)",
      "fileSize": "5.69 MB",
      "releasedAt": "3 ธ.ค. 2026",
      "updatedAt": "3 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2069250/High_On_Life_2/",
        "steamAppId": 2069250
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-TH/games/store/high-on-life-2/9NF6XPSBTTGB"
      }
    ],
    "files": [
      {
        "id": "hol2-thaimod-v1-0",
        "fileName": "HOL2_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (v1.0)",
        "version": "v1.0",
        "size": "5.69 MB",
        "uploadedAt": "3 ธ.ค. 2026",
        "sha256": "2f01526e10f2bac7796c41a7747a8719608fb74d2c8bd8f528620df5a038b770",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/high-on-life-2-v1.0/HOL2_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1SQBaVTFWR5Fw6Ts4v03kPuyyaYhwuwZj",
        "backupHost": "Google Drive",
        "installNote": "เปิดเข้าไปในโฟลเดอร์ HighOnLife2_ThaiMod แล้วนำโฟลเดอร์ HighOnLife2 ไปวางรวมลงในโฟลเดอร์หลักของเกม (หน้าเดียวกับ HighOnLife2.exe) ได้ทันที"
      }
    ],
    "fallbackSteam": {
      "name": "High On Life 2",
      "releaseDate": "13 ก.พ. 2026",
      "developers": [
        "Squanch Games, Inc."
      ],
      "publishers": [
        "Squanch Games, Inc."
      ],
      "genres": [
        "แอ็กชัน",
        "ผจญภัย"
      ],
      "shortDescription": "ภาคต่อเกมชูตเตอร์ไซไฟตลกร้ายสุดปั่นจาก Squanch Games กลับมาพร้อมปืนพูดได้แก๊งใหม่ สเก็ตบอร์ดสุดซิ่ง และแผนสมคบคิดบริษัทยาเอเลี่ยนที่กำลังจะนำมนุษย์ไปอัดเม็ดขายทั่วกาแล็กซี",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i7-8700K / AMD Ryzen 5 1600X"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 1060 6 GB / AMD Radeon RX 5600 XT 6 GB"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 115 GB (SSD)"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i7-13700KF"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 32 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce RTX 4080 16 GB"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 115 GB (SSD)"
        }
      ]
    }
  },
  {
    "slug": "small-spaces",
    "gameTitle": "Small Spaces",
    "thaiTitle": "Small Spaces ม็อดภาษาไทย (พื้นที่เล็กๆ)",
    "shortDescription": "Small Spaces (พื้นที่เล็กๆ) - ม็อดภาษาไทย 100% แปลครบ 2,337 ข้อความ + โลโก้ไทย | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับเกม Small Spaces (พื้นที่เล็กๆ) ออกแบบและขัดเกลาสำนวนให้เป็นธรรมชาติ อ่านสบายตา และเข้ากับบรรยากาศอบอุ่นของเกมตกแต่งภายใน แปลครบทั้งหมด 2,337 รายการ (100%) ครอบคลุมเมนูหลัก ตั้งค่า ปุ่มควบคุม ชื่อเฟอร์นิเจอร์และของแต่งบ้าน 1,223 รายการ เรื่องราวผู้อยู่อาศัยทุกเมือง โหมดสร้างสรรค์ และด่านโหมดแกะกล่อง 30 ด่านพร้อมระดับความยาก ใช้ฟอนต์ไทย Mitr ครบ 3 น้ำหนักคู่กับฟอนต์ลายมือ Mali พร้อมออกแบบโลโก้ภาษาไทย “พื้นที่เล็กๆ” สไตล์เดียวกับต้นฉบับ และติดตั้งผ่านระบบ ~mods โดยไม่แก้ไขไฟล์ต้นฉบับของเกม",
    "features": [
      "แปลครบ 100% ทั้งหมด 2,337 รายการ: เมนูหลัก, ตั้งค่า, ปุ่มควบคุม/คอนโทรลเลอร์, เฟอร์นิเจอร์และของแต่งบ้าน 1,223 รายการ, เรื่องราวผู้อยู่อาศัยทุกเมือง, โหมดสร้างสรรค์ และด่านโหมดแกะกล่อง 30 ด่านพร้อมระดับความยาก",
      "สำนวนภาษาไทยอบอุ่นเป็นธรรมชาติ อ่านสบายตา เข้ากับบรรยากาศเกมตกแต่งภายในและชีวิตเมือง",
      "ออกแบบโลโก้เกมภาษาไทย “พื้นที่เล็กๆ” สไตล์เดียวกับต้นฉบับ ทั้งบนหน้าเมนูหลักและหน้าเปิดเกม",
      "ฟอนต์ไทยอ่านง่าย สระไม่ลอย 100%: ใช้ฟอนต์ Mitr ครบ 3 น้ำหนัก (Regular / Medium / SemiBold) สำหรับ UI หลัก คู่กับฟอนต์ลายมือ Mali สำหรับตัวหนังสือข้างกล่อง",
      "ติดตั้งแบบลากวางผ่านระบบ ~mods (UE5 IoStore ครบ 3 ไฟล์) ไม่เขียนทับไฟล์ต้นฉบับของเกม"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ SmallSpaces_ThaiMod_v1.0.zip แล้วเปิดเข้าไปในโฟลเดอร์ SmallSpaces_ThaiMod",
      "เปิดโฟลเดอร์หลักของเกมใน Steam: คลิกขวาที่เกม → จัดการ → เปิดหาไฟล์ภายในเครื่อง",
      "นำโฟลเดอร์ SmallSpaces ที่อยู่ข้างในไปวางรวมในโฟลเดอร์หลักของเกม (หน้าเดียวกับ SmallSpaces.exe)",
      "กดยืนยันรวมโฟลเดอร์แล้วเปิดเกมเล่นภาษาไทยได้ทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Small Spaces\\",
    "uninstallNote": "ห้ามลบทั้งโฟลเดอร์ ~mods หากมีม็อดอื่นอยู่ ให้ลบเฉพาะ 3 ไฟล์ ได้แก่ pakchunk99-SmallSpacesThai_P.pak, pakchunk99-SmallSpacesThai_P.utoc และ pakchunk99-SmallSpacesThai_P.ucas ในโฟลเดอร์ SmallSpaces\\Content\\Paks\\~mods\\",
    "credits": [
      {
        "role": "Thai Localization, Font & Logo",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Fonts",
        "name": "Mitr (SIL OFL 1.1), Mali (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "แคชชวล",
      "จำลองสถานการณ์",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-02",
    "estimatedPriceThb": 275,
    "tags": [
      "แปลภาษาไทย 100%",
      "2,337 ข้อความ",
      "โลโก้ไทย",
      "ฟอนต์มิตร + มะลิ",
      "Unreal Engine 5",
      "Steam"
    ],
    "seoKeywords": [
      "Small Spaces ม็อดไทย",
      "Small Spaces ม็อดภาษาไทย",
      "Small Spaces แปลไทย",
      "พื้นที่เล็กๆ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11352",
    "media": {
      "header": "/mods/small-spaces/header.webp",
      "cover": "/mods/small-spaces/cover.webp",
      "ogImage": "/mods/small-spaces/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/small-spaces/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Small Spaces (พื้นที่เล็กๆ)",
          "caption": "ภาพปกม็อดภาษาไทย Small Spaces (พื้นที่เล็กๆ)",
          "tag": "Cover"
        },
        {
          "src": "/mods/small-spaces/screen-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทย Small Spaces พร้อมโลโก้ พื้นที่เล็กๆ",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย พื้นที่เล็กๆ และเมนูภาษาไทยครบถ้วน",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/small-spaces/screen-02.webp",
          "alt": "หน้าตั้งค่าการควบคุมภาษาไทย Small Spaces",
          "caption": "หน้าตั้งค่าและการควบคุมภาษาไทยอ่านสบายตาด้วยฟอนต์มิตร",
          "tag": "Settings"
        },
        {
          "src": "/mods/small-spaces/screen-03.webp",
          "alt": "หน้าเลือกธีมเมืองภาษาไทย Small Spaces",
          "caption": "หน้าเลือกธีมเมืองต่างๆ นิวยอร์ก เบอร์ลิน โตเกียว ออฟกริด และซานฟรานซิสโก",
          "tag": "Themes"
        },
        {
          "src": "/mods/small-spaces/screen-04.webp",
          "alt": "หน้าเรื่องราวผู้อยู่อาศัยภาษาไทย Small Spaces",
          "caption": "หน้าแนะนำห้องและเรื่องราวผู้อยู่อาศัยแปลไทยสละสลวยเป็นธรรมชาติ",
          "tag": "Story"
        },
        {
          "src": "/mods/small-spaces/screen-05.webp",
          "alt": "โหมดแกะกล่องภาษาไทยในเกม Small Spaces",
          "caption": "โหมดแกะกล่องพร้อมรายการเฟอร์นิเจอร์และของแต่งบ้านภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Mitr + Mali",
      "translatedLines": "2,337 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5 (IoStore ~mods)",
      "fileSize": "2.21 MB",
      "releasedAt": "2 ธ.ค. 2026",
      "updatedAt": "2 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3151380/Small_Spaces/",
        "steamAppId": 3151380
      }
    ],
    "files": [
      {
        "id": "small-spaces-thaimod-v1-0",
        "fileName": "SmallSpaces_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (v1.0)",
        "version": "v1.0",
        "size": "2.21 MB",
        "uploadedAt": "2 ธ.ค. 2026",
        "sha256": "416dbcea51df1557c75b334b53b06fd659a3ea7d717fd9e4deb00665210a8607",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/small-spaces-v1.0/SmallSpaces_ThaiMod_v1.0.zip",
        "backupUrl": "https://drive.google.com/open?id=1DO5PBZdsshyYJ3kKdOAi1A1ZBH6b5_JZ",
        "backupHost": "Google Drive",
        "primaryHost": "GitHub Releases",
        "installNote": "เปิดเข้าไปในโฟลเดอร์ SmallSpaces_ThaiMod แล้วนำโฟลเดอร์ SmallSpaces ไปวางลงในโฟลเดอร์หลักของเกม (หน้าเดียวกับ SmallSpaces.exe) ได้ทันที"
      }
    ],
    "fallbackSteam": {
      "name": "Small Spaces",
      "releaseDate": "27 พ.ค. 2025",
      "developers": [
        "smilestone games"
      ],
      "publishers": [
        "Pretty Soon"
      ],
      "genres": [
        "แคชชวล",
        "จำลองสถานการณ์",
        "เล่นระหว่างพัฒนา"
      ],
      "shortDescription": "เกมตกแต่งภายในสุดผ่อนคลายที่ชวนคุณเนรมิตอพาร์ตเมนต์ขนาดกะทัดรัดในโตเกียว เบอร์ลิน นิวยอร์ก และซานฟรานซิสโก ให้กลายเป็นพื้นที่แสนอบอุ่น พร้อมโหมดสร้างสรรค์และโหมดแกะกล่อง",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i3-8100 / AMD Ryzen 3"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 1080 / AMD Radeon RX Vega 64"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 10 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-8600 / AMD Ryzen 5 3600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce RTX 2060 / AMD Radeon RX 5600"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 10 GB"
        }
      ]
    }
  },
  {
    "slug": "hela",
    "gameTitle": "Hela: of Mice & Magic",
    "thaiTitle": "Hela: of Mice & Magic ม็อดภาษาไทย (เฮลา: หนูและเวทมนตร์)",
    "shortDescription": "Hela: of Mice & Magic (เฮลา: หนูและเวทมนตร์) - ม็อดภาษาไทย 100% แปลครบ 3,723 ข้อความ สำนวนแฟนตาซีอ่านง่าย พร้อมโลโก้ไทยและฟอนต์ไมตรี+มะลิ | AI Model : Gemini 4 Neon | รองรับ : Steam / Xbox Game Pass",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับเกม Hela: of Mice & Magic แปลครบทั้งหมด 3,723 ข้อความ (100%) ออกแบบสำนวนแฟนตาซีให้อ่านง่ายเป็นธรรมชาติเหมือนเกมแนวแฟนตาซีทั่วไป คงสรรพนามตัวละครสม่ำเสมอตลอดทั้งเกม (ข้า / เจ้า / ท่าน / เขา / นาง) พร้อมปรับจังหวะความยาวซับไตเติลให้กระชับใกล้เคียงภาษาอังกฤษ เพื่อให้อ่านทันทุกฉากคัทซีนและบทสนทนา โลโก้ภาษาไทย “เฮลา” สไตล์ลายมือพู่กันตรงตามต้นฉบับ ฟอนต์ไทย Maitree ครบทุกน้ำหนักคู่กับ Mali สำหรับข้อความลายมือ พร้อมแทรกเครดิตผู้แปลภาษาไทยในหน้าเครดิตท้ายเกม และติดตั้งผ่านระบบ ~mods โดยไม่แก้ไขไฟล์ต้นฉบับของเกม",
    "features": [
      "แปลครบ 100% (3,723 ข้อความ): เนื้อเรื่องหลัก บทสนทนาแม่มดและผู้พิทักษ์พิธีกรรม จดหมาย เควสต์ เครื่องราง ยาวิเศษ คู่มือภาคสนาม เมนูทั้งหมด และคำแนะนำปุ่มควบคุม",
      "สำนวนแฟนตาซีอ่านง่ายสม่ำเสมอทั้งเกม (ข้า / เจ้า / ท่าน / เขา / นาง) รูปประโยคเป็นธรรมชาติ พร้อมปรับซับไตเติลให้กระชับอ่านทันทุกคัทซีน",
      "ออกแบบโลโก้เกมภาษาไทย “เฮลา” สไตล์ลายมือพู่กันตรงตามต้นฉบับ พร้อมคงตราสัญลักษณ์หนูครบถ้วน",
      "ฟอนต์ไทยอ่านง่าย สระไม่ลอย 100%: ใช้ฟอนต์ Maitree ครบทุกน้ำหนักสำหรับข้อความหลักและเมนู คู่กับฟอนต์ Mali สำหรับข้อความลายมือ",
      "ติดตั้งผ่านระบบ ~mods แบบไม่ทับไฟล์ต้นฉบับของเกม รองรับทั้ง Steam และ Xbox Game Pass (PC) รวมถึงโหมด Co-op ตามปกติ"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Hela_ThaiMod_v1.0.1.zip แล้วเปิดเข้าไปในโฟลเดอร์ Hela_ThaiMod",
      "เปิดโฟลเดอร์หลักของเกม: Steam เลือก จัดการ → เปิดหาไฟล์ภายในเครื่อง; Xbox Game Pass เลือก จัดการ → ไฟล์ → เรียกดู แล้วเข้าโฟลเดอร์ Content",
      "ลากโฟลเดอร์ Hela ที่อยู่ข้างในไปวางรวมในโฟลเดอร์หลักของเกม (กดวางทับหากระบบถาม)",
      "เข้าเกมและตั้งค่าภาษาเป็น English ตัวเกมจะแสดงผลภาษาไทยทันที"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Hela\\ หรือ C:\\XboxGames\\Hela\\Content\\",
    "uninstallNote": "ห้ามลบทั้งโฟลเดอร์ ~mods หากมีม็อดอื่นอยู่ ให้ลบเฉพาะ 3 ไฟล์ ได้แก่ pakchunk99-HelaThai_P.pak, pakchunk99-HelaThai_P.utoc และ pakchunk99-HelaThai_P.ucas ในโฟลเดอร์ Hela\\Content\\Paks\\~mods\\",
    "credits": [
      {
        "role": "Thai Localization, Font & Logo",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "Maitree (SIL OFL 1.1), Mali (SIL OFL 1.1), iannnnn-OWL"
      }
    ],
    "genres": [
      "ผจญภัย",
      "อินดี้",
      "แคชชวล",
      "แอ็กชัน"
    ],
    "critics": {
      "metacriticSlug": "hela-of-mice-and-magic",
      "metacriticScore": 76,
      "metacriticUrl": "https://www.metacritic.com/game/hela-of-mice-and-magic/"
    },
    "releasedOrder": "2026-12-01",
    "estimatedPriceThb": 729,
    "tags": [
      "แปลภาษาไทย 100%",
      "3,723 ข้อความ",
      "โลโก้ไทย",
      "ฟอนต์ไมตรี + มะลิ",
      "Unreal Engine 5",
      "Steam / Xbox Game Pass (PC)"
    ],
    "seoKeywords": [
      "Hela ม็อดไทย",
      "Hela ม็อดภาษาไทย",
      "Hela แปลไทย",
      "Hela ภาษาไทย",
      "Hela Thai Mod",
      "Hela of Mice and Magic ม็อดไทย",
      "Hela: of Mice & Magic แปลไทย",
      "Hela of Mice and Magic ภาษาไทย",
      "เฮลา ม็อดไทย",
      "เฮลา หนูและเวทมนตร์ ม็อดไทย",
      "วิธีลงม็อดไทย Hela",
      "Hela Game Pass ม็อดไทย",
      "Hela Xbox Game Pass แปลไทย",
      "Hela Co-op ม็อดไทย",
      "เกมหนู Hela แปลไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "seoTitle": "Hela: of Mice & Magic ม็อดไทย แปลไทย 100% (v1.0) โหลดฟรี",
    "seoDescription": "ดาวน์โหลดฟรี ม็อดภาษาไทย Hela: of Mice & Magic (เฮลา) แปลไทย 100% ครบ 3,723 ข้อความ + โลโก้ไทย ฟอนต์สวยสระไม่ลอย รองรับ Steam และ Xbox Game Pass (PC) พร้อมวิธีลง",
    "faqs": [
      {
        "question": "เกม Hela: of Mice & Magic มีภาษาไทยไหม?",
        "answer": "ตัวเกมหลัก Hela: of Mice & Magic ยังไม่มีภาษาไทยอย่างเป็นทางการจากผู้พัฒนา แต่สามารถดาวน์โหลดและติดตั้งม็อดภาษาไทยโดย MaTaReaL ได้ฟรี 100% ซึ่งแปลครบทั้งเกม 3,723 ข้อความ พร้อมโลโก้ภาษาไทยและฟอนต์ไทยสระไม่ลอย"
      },
      {
        "question": "วิธีลงม็อดภาษาไทย Hela: of Mice & Magic บน Steam และ Xbox Game Pass (PC) ทำอย่างไร?",
        "answer": "ดาวน์โหลดไฟล์ Hela_ThaiMod_v1.0.1.zip แล้วแตกไฟล์ จากนั้นเปิดเข้าไปในโฟลเดอร์ Hela_ThaiMod แล้วลากโฟลเดอร์ Hela ไปวางรวมในโฟลเดอร์หลักของเกม (สำหรับ Steam คือหน้าเดียวกับ Hela.exe ส่วน Xbox Game Pass ให้วางในโฟลเดอร์ Content) เข้าเกมและตั้งภาษาเป็น English ก็จะแสดงภาษาไทยทันที"
      },
      {
        "question": "ลงม็อดไทย Hela แล้วเล่นออนไลน์ Co-op กับเพื่อนได้ไหม?",
        "answer": "เล่นออนไลน์ Co-op ได้ตามปกติสูงสุด 4 คน ม็อดภาษาไทยทำงานผ่านระบบ ~mods ฝั่งเครื่องผู้เล่นเท่านั้น ไม่แก้ไขระบบออนไลน์และไม่กระทบเซฟเกม เพื่อนในห้องไม่จำเป็นต้องลงม็อดเหมือนกันก็สามารถจอยห้องเล่นด้วยกันได้"
      },
      {
        "question": "ม็อดไทย Hela แปลครบทั้งเกมไหม และใช้ฟอนต์อะไร?",
        "answer": "แปลครบ 100% ทั้งหมด 3,723 ข้อความ ครอบคลุมเนื้อเรื่องหลัก บทสนทนาแม่มดและผู้พิทักษ์พิธีกรรม เควสต์ จดหมาย เครื่องราง ยาวิเศษ คู่มือภาคสนาม เมนูทั้งหมด และปุ่มควบคุม ใช้ฟอนต์ Maitree (ไมตรี) คู่กับ Mali (มะลิ) อ่านง่าย สระไม่ลอย พร้อมโลโก้ภาษาไทย “เฮลา”"
      },
      {
        "question": "ม็อดภาษาไทย Hela ปลอดภัยและถอนการติดตั้งคืนค่าเดิมได้ไหม?",
        "answer": "ปลอดภัย 100% ไม่มีการเขียนทับไฟล์ต้นฉบับของเกม และสามารถถอนการติดตั้งคืนค่าเดิมได้ทุกเมื่อ เพียงลบ 3 ไฟล์ ได้แก่ pakchunk99-HelaThai_P.pak, pakchunk99-HelaThai_P.utoc และ pakchunk99-HelaThai_P.ucas ในโฟลเดอร์ Hela\\Content\\Paks\\~mods\\"
      }
    ],
    "nexusModUrl": "https://www.nexusmods.com/games/11339/mods/3",
    "featured": true,
    "trending": true,
    "media": {
      "header": "/mods/hela/header.webp",
      "cover": "/mods/hela/cover.webp",
      "ogImage": "/mods/hela/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/hela/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Hela: of Mice & Magic",
          "caption": "ภาพปกม็อดภาษาไทย Hela: of Mice & Magic (เฮลา: หนูและเวทมนตร์)",
          "tag": "Cover"
        },
        {
          "src": "/mods/hela/gallery-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทย Hela: of Mice & Magic",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย เฮลา และรายการเมนูภาษาไทยครบถ้วน",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/hela/gallery-02.webp",
          "alt": "หน้าช่องเก็บของภาษาไทย Hela: of Mice & Magic",
          "caption": "หน้าช่องเก็บของ วัตถุดิบ ดอกไม้ เห็ด และคำอธิบายภาษาไทยอ่านสบายตา",
          "tag": "UI"
        },
        {
          "src": "/mods/hela/gallery-03.webp",
          "alt": "หน้าคู่มือภาคสนามภาษาไทย Hela: of Mice & Magic",
          "caption": "คู่มือภาคสนามภาษาไทยพร้อมไอคอนปุ่มควบคุมและการจัดหน้าชัดเจน",
          "tag": "Field Guide"
        },
        {
          "src": "/mods/hela/gallery-04.webp",
          "alt": "หน้าตั้งค่าวิดีโอภาษาไทย Hela: of Mice & Magic",
          "caption": "หน้าตั้งค่าวิดีโอและคำอธิบายกราฟิกภาษาไทยครบทุกหัวข้อ",
          "tag": "Settings"
        },
        {
          "src": "/mods/hela/gallery-05.webp",
          "alt": "หน้าค้นหาห้องเกมออนไลน์ภาษาไทย Hela: of Mice & Magic",
          "caption": "หน้าค้นหาห้องเกมสาธารณะออนไลน์พร้อมโลโก้ เฮลา และฟอนต์ไมตรี",
          "tag": "Multiplayer"
        }
      ]
    },
    "specs": {
      "version": "v1.0.1",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "Maitree + Mali",
      "translatedLines": "3,723 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5 (IoStore ~mods)",
      "fileSize": "3.05 MB",
      "releasedAt": "1 ธ.ค. 2026",
      "updatedAt": "2 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (PC)"
    },
    "latestUpdate": {
      "version": "v1.0.1",
      "previousVersion": "v1.0",
      "dateIso": "2026-12-02",
      "dateLabel": "2 ธ.ค. 2026",
      "summary": "แก้ฟอนต์ภาษาไทยหน้าโหลดเกมให้แสดงผลสมบูรณ์ครบถ้วน"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3161310/Hela_of_Mice__Magic/",
        "steamAppId": 3161310
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-TH/games/store/hela/9nmbdprkk1xf"
      }
    ],
    "files": [
      {
        "id": "hela-thaimod-v1-0-1",
        "fileName": "Hela_ThaiMod_v1.0.1.zip",
        "label": "ม็อดแปลภาษาไทย 100% (v1.0.1 — แก้ฟอนต์หน้าโหลด)",
        "version": "v1.0.1",
        "size": "3.05 MB",
        "uploadedAt": "2 ธ.ค. 2026",
        "sha256": "a3b4aa1820f9ea355682e334c25794f7271027466117829b08bdb7a066202b01",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/hela-v1.0.1/Hela_ThaiMod_v1.0.1.zip",
        "backupUrl": "https://drive.google.com/open?id=1embcF0yUDxHxYEySjEoKjlQz0VPKWsB5",
        "backupHost": "Google Drive",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์ ZIP แล้วเปิดโฟลเดอร์ Hela_ThaiMod จากนั้นลากโฟลเดอร์ Hela ไปวางรวมในโฟลเดอร์หลักของเกม (Steam: หน้าแรกของเกม | Xbox: โฟลเดอร์ Content)"
      }
    ],
    "fallbackSteam": {
      "name": "Hela: of Mice & Magic",
      "releaseDate": "1 ธ.ค. 2026",
      "developers": [
        "Windup"
      ],
      "publishers": [
        "Knights Peak",
        "Boltray Games (China)",
        "Shochiku"
      ],
      "genres": [
        "แอ็คชัน",
        "ผจญภัย",
        "แคชชวล",
        "อินดี้"
      ],
      "shortDescription": "สวมบทหนูน้อยผู้กล้าหาญคู่หูของแม่มด ออกสำรวจดินแดนสวีเดนตอนเหนืออันแสนอบอุ่น แก้ปริศนา ปรุงยาวิเศษ และช่วยฟื้นฟูธรรมชาติในโหมดเล่นเดี่ยวหรือ Co-op สูงสุด 4 คน",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-8600K / AMD Ryzen 5 2600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 15 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i7-12700K / AMD Ryzen 7 7800X3D"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce RTX 3070 / AMD Radeon RX 6700 XT"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 15 GB"
        }
      ]
    }
  },
  {
    "slug": "terminus-day-zero",
    "gameTitle": "Terminus: Day Zero",
    "thaiTitle": "Terminus: Day Zero ม็อดภาษาไทย (เทอร์มินัส วันที่ศูนย์)",
    "shortDescription": "ม็อดภาษาไทย 100% สำหรับ Terminus: Day Zero แปลครบ 201 ข้อความ + ภาพวาด โน้ต และป้ายในแมพครบ 25 ภาพ พร้อมโลโก้ภาษาไทยและฟอนต์ 4 ชุด | AI Model : Gemini 4 Neon | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับเกม Terminus: Day Zero (ภาคปฐมบทเล่นฟรีของจักรวาล Terminus: Zombie Survivors) แปลและตรวจเกลาครบทั้ง 201 ข้อความหลัก (100%) เทียบกับสคริปต์เกาหลี อังกฤษ และญี่ปุ่น เพื่อให้สรรพนามและคำเรียกของน้องเดซี่เป็นธรรมชาติที่สุด พร้อมแปลและวาดทับข้อความภาษาไทยลงบนภาพวาด โน้ตแม่ แผนที่สีเทียน รูปถ่าย หน้าจอโหลด และป้ายชี้ของในแมพครบทั้ง 25 ภาพ โลโก้ภาษาไทย “เทอร์มินัส วันที่ศูนย์” และระบบฟอนต์ไทยแยกครบ 4 บทบาทตามอารมณ์ต้นฉบับ (แก้สระซ้อน 2 ชั้นและช่องว่างคั่นตัวอักษร 100%)",
    "features": [
      "แปลครบ 201 ข้อความหลัก (100%) เทียบสคริปต์เกาหลี อังกฤษ และญี่ปุ่น พร้อมปรับสรรพนามและคำเรียกให้ตรงวัยของเดซี่ (ลุงแฟรงก์, ลุงคริส, พี่สเตลล่า, น้าแนนซี่)",
      "แปลและวาดทับภาพวาด โน้ต และป้ายในแมพครบทุกภาพ (25 ภาพ): โน้ตลายมือแม่, แผนที่สีเทียนบ้านน้าทั้งในเกมและหน้าโหลด, รูปถ่ายพี่สเตลล่า, ป้ายตอนต่อไป, หน้าจอโหลดทั้ง 2 แบบ, ป้ายวิธีขว้าง และป้ายชื่อสิ่งของในแมพครบ 17 ชิ้น",
      "ออกแบบโลโก้เกมภาษาไทย “เทอร์มินัส วันที่ศูนย์” สไตล์บล็อกปูนขาวขัดถลอกและแปรงสีแดงตรงต้นฉบับ",
      "ระบบฟอนต์ไทยแยก 4 บทบาท: KRR KanFroy (หัวข้อสยองขวัญ), FC Crayon (ปุ่มเมนูสีเทียน), Mali Medium (ลายมือเด็ก) และ IBM Plex Sans Thai (คำอธิบายย่อย) แก้สระซ้อนและช่องไฟสมบูรณ์ 100%",
      "ทำงานผ่าน Unity Doorstop + Harmony ไม่แก้ไขไฟล์ต้นฉบับของเกม ถอนการติดตั้งคืนค่าเดิมได้ทันที"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ TDZ_ThaiMod_v1.0.zip แล้วเปิดเข้าไปในโฟลเดอร์ TDZ_ThaiMod",
      "เปิด Steam คลิกขวาที่เกม Terminus: Day Zero เลือก จัดการ → เปิดหาไฟล์ภายในเครื่อง",
      "คัดลอกไฟล์ winhttp.dll, ไฟล์ doorstop_config.ini และโฟลเดอร์ ThaiMod (รวม 3 รายการ) ไปวางลงในโฟลเดอร์หลักของเกม (หน้าเดียวกับ DayZero.exe)",
      "เข้าเกมได้ทันที (หากเมนูยังไม่เป็นไทย ให้ตั้งภาษาในเกมเป็น English)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Terminus Day Zero\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, ไฟล์ doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของเกม ตัวเกมจะกลับเป็นภาษาอังกฤษต้นฉบับทันที",
    "credits": [
      {
        "role": "Thai Localization, Font & Artwork",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "KRR KanFroy, FC Crayon, Mali (SIL OFL 1.1), IBM Plex Sans Thai (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "เอาชีวิตรอด",
      "ผจญภัย",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-01",
    "estimatedPriceThb": 0,
    "tags": [
      "แปลภาษาไทย 100%",
      "แปลภาพวาด & โน้ต 25 ภาพ",
      "โลโก้ไทย",
      "Unity 6 Mono",
      "Steam (PC)"
    ],
    "seoKeywords": [
      "Terminus Day Zero ม็อดไทย",
      "Terminus Day Zero ม็อดภาษาไทย",
      "Terminus Day Zero แปลไทย",
      "เทอร์มินัส วันที่ศูนย์ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/terminusdayzero/mods/2",
    "media": {
      "header": "/mods/terminus-day-zero/header.webp",
      "cover": "/mods/terminus-day-zero/cover.webp",
      "ogImage": "/mods/terminus-day-zero/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/terminus-day-zero/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Terminus: Day Zero",
          "caption": "ภาพปกม็อดภาษาไทย Terminus: Day Zero (เทอร์มินัส วันที่ศูนย์)",
          "tag": "Cover"
        },
        {
          "src": "/mods/terminus-day-zero/gallery-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทย Terminus: Day Zero",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ภาษาไทย เทอร์มินัส วันที่ศูนย์ และป้ายตอนต่อไป",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/terminus-day-zero/gallery-02.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Terminus: Day Zero",
          "caption": "หน้าตั้งค่าภาษาไทย ฟอนต์สยองขวัญชัดเจนไม่ซ้อนทับ",
          "tag": "UI"
        },
        {
          "src": "/mods/terminus-day-zero/gallery-03.webp",
          "alt": "โน้ตของแม่แปลภาษาไทย Terminus: Day Zero",
          "caption": "ภาพโน้ตลายมือแม่แปลไทยทับบนกระดาษเดิมอย่างเนียนตา",
          "tag": "Artwork"
        },
        {
          "src": "/mods/terminus-day-zero/gallery-04.webp",
          "alt": "แผนที่บ้านน้าแปลภาษาไทย Terminus: Day Zero",
          "caption": "ภาพวาดสีเทียนแผนที่บ้านน้าแปลภาษาไทยครบทุกจุด",
          "tag": "Artwork"
        },
        {
          "src": "/mods/terminus-day-zero/gallery-05.webp",
          "alt": "ป้ายชื่อของในแมพแปลภาษาไทย Terminus: Day Zero",
          "caption": "ป้ายชื่อสิ่งของในแมพแปลภาษาไทยครบทุกชิ้น",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/terminus-day-zero/gallery-06.webp",
          "alt": "บทสนทนาและเสียงโทรศัพท์ภาษาไทย Terminus: Day Zero",
          "caption": "บทสนทนาเดซี่และเอฟเฟกต์เสียงโทรศัพท์ในเกม",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/terminus-day-zero/gallery-07.webp",
          "alt": "ซับไตเติลสายเรียกเข้าจากพ่อภาษาไทย Terminus: Day Zero",
          "caption": "ซับไตเติลสายเรียกเข้าจากพ่อ ภาษาไทยลื่นไหลเป็นธรรมชาติ",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/terminus-day-zero/gallery-08.webp",
          "alt": "หน้าจอหมดสติภาษาไทย Terminus: Day Zero",
          "caption": "หน้าจอเมื่อเดซี่หมดสติพร้อมฟอนต์สยองขวัญเฉพาะตัว",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "KRR KanFroy + FC Crayon + Mali + IBM Plex Sans Thai",
      "translatedLines": "201 ข้อความ (100%) + ภาพวาด โน้ต และป้ายในแมพ 25 ภาพ",
      "coveragePercent": 100,
      "engine": "Unity 6 (Mono + Doorstop)",
      "fileSize": "19.93 MB",
      "releasedAt": "1 ธ.ค. 2026",
      "updatedAt": "1 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/4416390/Terminus_Day_Zero/",
        "steamAppId": 4416390
      }
    ],
    "files": [
      {
        "id": "tdz-thaimod-v1-0",
        "fileName": "TDZ_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (v1.0)",
        "version": "v1.0",
        "size": "19.93 MB",
        "uploadedAt": "1 ธ.ค. 2026",
        "sha256": "6f6d5d0dfdb14aeedbd6dfede0fb6ea1cc6fcc169f375195fc91dc3852e711ef",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/terminus-day-zero-v1.0/TDZ_ThaiMod_v1.0.zip",
        "backupUrl": "https://drive.google.com/file/d/1QS5Xn7QFUTat2hq1t505-g2YW88nI37h/view?usp=sharing",
        "backupHost": "Google Drive",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์ ZIP แล้วเปิดโฟลเดอร์ TDZ_ThaiMod จากนั้นนำ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของเกม (หน้าเดียวกับ DayZero.exe)"
      }
    ]
  },
  {
    "slug": "moving-out-2",
    "gameTitle": "Moving Out 2",
    "thaiTitle": "Moving Out 2 ม็อดภาษาไทย (ขนย้าย วายป่วง 2)",
    "shortDescription": "ม็อดภาษาไทย 100% สำหรับ Moving Out 2 แปลครบ 2,629 ข้อความ รวมเมนู ภารกิจ บทสนทนาและซับไตเติลเสียงพากย์ พร้อมโลโก้ไทยและฟอนต์ Mitr | Steam / Xbox Game Pass",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Moving Out 2 แปลครบ 2,629 ข้อความ ครอบคลุมเมนูหลัก การตั้งค่า โหมดช่วยเหลือ ภารกิจ บทสนทนา ซับไตเติลเสียงพากย์ หน้าโหลด และข้อตกลงการใช้งาน พร้อมโลโก้เกมภาษาไทยและฟอนต์ Mitr ที่ปรับแก้สระลอย วรรณยุกต์ซ้อน และระบบตัดคำอัตโนมัติ",
    "features": [
      "แปลครบ 2,629 ข้อความ (100%): ข้อความหลัก 2,091 รายการ และซับไตเติลเสียงพากย์ 538 บรรทัด",
      "ครอบคลุมเมนูหลัก การตั้งค่า โหมดช่วยเหลือ ภารกิจ บทสนทนา คำบรรยายเสียงพากย์ ประวัติพนักงานขนย้าย หน้าโหลด และข้อตกลงการใช้งาน",
      "ออกแบบโลโก้เกมภาษาไทย “ขนย้าย วายป่วง 2” สำหรับแสดงในเกม",
      "ใช้ฟอนต์ Mitr พร้อมแก้สระลอย วรรณยุกต์ซ้อน และตัดคำอัตโนมัติ",
      "ทำงานผ่านปลั๊กอินเสริม ไม่แก้ไขไฟล์หลักของเกม และเล่นออนไลน์ได้ตามปกติ"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ MO2_ThaiMod_v1.0.zip แล้วเปิดโฟลเดอร์ MovingOut2_ThaiMod",
      "เปิดโฟลเดอร์หลักของเกม: Steam เลือก จัดการ → เปิดหาไฟล์ภายในเครื่อง; Xbox Game Pass เลือก จัดการ → ไฟล์ → เรียกดู แล้วเข้าโฟลเดอร์ Content",
      "คัดลอก winhttp.dll, doorstop_config.ini, .doorstop_version, โฟลเดอร์ dotnet และ BepInEx ไปวางในโฟลเดอร์เดียวกับ MovingOut2.exe",
      "เปิดเกมและตั้งค่าภาษาเป็น English เพื่อแสดงภาษาไทย (การเปิดครั้งแรกอาจใช้เวลา 15–30 วินาทีเพื่อสร้างแคช)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Moving Out 2\\ หรือ C:\\XboxGames\\Moving Out 2\\Content\\",
    "uninstallNote": "ลบ winhttp.dll, doorstop_config.ini, .doorstop_version, โฟลเดอร์ dotnet และ BepInEx ออกจากโฟลเดอร์หลักของเกม",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Font",
        "name": "Mitr (SIL Open Font License 1.1)"
      }
    ],
    "genres": [
      "ปาร์ตี้",
      "แอ็กชัน",
      "จำลองสถานการณ์",
      "ผจญภัย"
    ],
    "critics": {
      "metacriticSlug": "moving-out-2",
      "metacriticScore": 80,
      "metacriticUrl": "https://www.metacritic.com/game/moving-out-2/",
      "openCriticScore": 81,
      "openCriticTier": "Strong",
      "openCriticUrl": "https://opencritic.com/game/15346/moving-out-2"
    },
    "releasedOrder": "2026-11-28",
    "estimatedPriceThb": 900,
    "tags": [
      "แปลภาษาไทย 100%",
      "2,629 ข้อความ",
      "ฟอนต์ Mitr",
      "Unity IL2CPP",
      "Steam / Xbox Game Pass (PC)"
    ],
    "seoKeywords": [
      "Moving Out 2 ม็อดไทย",
      "Moving Out 2 ม็อดภาษาไทย",
      "Moving Out 2 แปลไทย",
      "ขนย้าย วายป่วง 2 ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11278",
    "media": {
      "header": "/mods/moving-out-2/header.webp",
      "cover": "/mods/moving-out-2/cover.webp",
      "ogImage": "/mods/moving-out-2/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/moving-out-2/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Moving Out 2",
          "caption": "ภาพปกม็อดภาษาไทย Moving Out 2",
          "tag": "Cover"
        },
        {
          "src": "/mods/moving-out-2/gallery-01.webp",
          "alt": "ตัวอย่างเกม Moving Out 2 ภาษาไทย 1",
          "caption": "ตัวอย่างม็อดภาษาไทยในเกม",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/moving-out-2/gallery-02.webp",
          "alt": "ตัวอย่างเกม Moving Out 2 ภาษาไทย 2",
          "caption": "ตัวอย่างม็อดภาษาไทยในเกม",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/moving-out-2/gallery-03.webp",
          "alt": "ตัวอย่างเกม Moving Out 2 ภาษาไทย 3",
          "caption": "ตัวอย่างม็อดภาษาไทยในเกม",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/moving-out-2/gallery-04.webp",
          "alt": "ตัวอย่างเกม Moving Out 2 ภาษาไทย 4",
          "caption": "ตัวอย่างม็อดภาษาไทยในเกม",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/moving-out-2/gallery-05.webp",
          "alt": "ตัวอย่างเกม Moving Out 2 ภาษาไทย 5",
          "caption": "ตัวอย่างม็อดภาษาไทยในเกม",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "Mitr",
      "translatedLines": "2,629 ข้อความ (100%) — ข้อความหลัก 2,091 + ซับไตเติล 538",
      "coveragePercent": 100,
      "engine": "Unity (IL2CPP + BepInEx)",
      "fileSize": "34.94 MB",
      "releasedAt": "28 พ.ย. 2026",
      "updatedAt": "28 พ.ย. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1641700/Moving_Out_2/",
        "steamAppId": 1641700
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-TH/games/store/moving-out-2/9p88k6nqw12h"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5 / PS4)",
        "url": "https://store.playstation.com/en-th/product/EP4064-PPSA07433_00-MOVINGOUT2000000"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch",
        "url": "https://www.nintendo.com/us/store/products/moving-out-2-switch/"
      }
    ],
    "files": [
      {
        "id": "moving-out-2-thai-v1-0",
        "fileName": "MO2_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (v1.0)",
        "version": "v1.0",
        "size": "34.94 MB",
        "uploadedAt": "28 พ.ย. 2026",
        "sha256": "348a5151a5529348a98ad505f1ebcdaf2399da92a4400752dc2395666be8f781",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/moving-out-2-v1.0/MO2_ThaiMod_v1.0.zip",
        "backupUrl": "https://drive.google.com/file/d/1wiiDA2e-uJR7m1cWCAKwz5nTfzKjpBmH/view?usp=sharing",
        "backupHost": "Google Drive",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์ ZIP แล้วนำ winhttp.dll, doorstop_config.ini, .doorstop_version และโฟลเดอร์ dotnet กับ BepInEx ไปวางในโฟลเดอร์หลักของเกม"
      }
    ]
  },
  {
    "slug": "doom-the-dark-ages-revelations",
    "gameTitle": "DOOM: The Dark Ages — DLC: Revelations",
    "thaiTitle": "DOOM: The Dark Ages — DLC: Revelations ม็อดภาษาไทย (DLC_Only)",
    "shortDescription": "DOOM: The Dark Ages - DLC: Revelations ม็อดภาษาไทย 100% แปลครบ 8,804 บรรทัด (Drag & Drop + ตัวเลือกเสริม Atlan) | รองรับ : Steam / Xbox Game Pass (PC)",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับเนื้อหาเสริม DLC: Revelations ของเกม DOOM: The Dark Ages (เฉพาะเนื้อหา DLC และ UI หน้า DLC — ไม่จำเป็นต้องลงม็อดตัวเกมหลัก) แปลครบ 100% ทั้ง 8,804 บรรทัดด้วยสำนวนดาร์กแฟนตาซียุคกลางย้อนยุค (ข้า/เจ้า/ท่าน/ฝ่าบาท) ครอบคลุมเนื้อเรื่อง ซับไตเติลพร้อมแท็กชื่อผู้พูดสีทองชัดเจน บันทึกตำรา (Codex) ชื่อด่านและภารกิจทั้งหมด อาวุธใหม่รวมถึงหอกโซ่ (Chain Spear) รูนโล่ อัญมณี โบราณวัตถุ เมนูตั้งค่าทุกหมวด ปุ่มควบคุม และ UI ทั้งหมดที่ใช้งานใน DLC พร้อมระบบฟอนต์เวกเตอร์ Slug GPU Font คู่ (Chakra Petch + IBM Plex Sans Thai) จัดวางสระและวรรณยุกต์ไทย PUA 4 ชั้นคมชัดไม่ซ้อนทับ ไฟล์หลักเป็น Pure Drag & Drop ลากโฟลเดอร์ base วางทับเล่นได้ทันทีไม่ต้องลง Mod Loader และมีไฟล์เสริมเวอร์ชัน Atlan Mod Loader ให้เลือกสำหรับผู้ที่ลงร่วมกับม็อดอื่น",
    "features": [
      "แปลครบเนื้อหา DLC: Revelations เมนูตั้งค่า คลังแสง Codex และ UI ที่ใช้ร่วมกันใน DLC ทั้งหมด 8,804 บรรทัด (ซับไตเติลสไตล์โบราณย้อนยุค ข้า/เจ้า พร้อมแท็กชื่อ [ผู้พูด] แยกสีชัดเจน)",
      "ใช้งานเดี่ยวได้ทันที (DLC_Only Standalone) ไม่ต้องติดตั้งม็อดภาษาไทยตัวเกมหลัก ไม่แก้เนื้อหาแคมเปญหลัก คงชื่อเฉพาะ Ripatorium 3.0 และเนื้อหาใน Slaughter Mode เป็นภาษาอังกฤษ",
      "ไฟล์หลัก Pure Drag & Drop ลากโฟลเดอร์ base วางทับเล่นได้เลย ไม่ต้องลง AtlanModLoader ไม่แตะ DOOMTheDarkAges.exe รองรับทั้ง Steam และ Xbox Game Pass",
      "มีไฟล์เสริมเวอร์ชัน Atlan Mod Loader (Optional) วางทั้งไฟล์ ZIP ลงโฟลเดอร์ mods สำหรับผู้ที่ลงร่วมกับม็อดอื่นและต้องการรองรับการอัปเดตเกมในอนาคต",
      "ระบบฟอนต์เวกเตอร์ Slug GPU Font คู่คุณภาพสูง: Chakra Petch (หัวข้อและ HUD) + IBM Plex Sans Thai (บันทึกตำราและซับไตเติลขยายอ่านง่าย) พร้อมแก้สระ แอ/แ และสระวรรณยุกต์ 4 ชั้นสมบูรณ์",
      "เพิ่มเครดิตภาษาไทย โดย MaTaReaL ในหน้า Credits ของ DLC อย่างกลมกลืน"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ DOOM_TheDarkAges_Revelations_ThaiMod_v1.0.zip ออกมาก่อน จะได้โฟลเดอร์ชื่อ base",
      "เปิดโฟลเดอร์หลักของตัวเกม (Steam: จัดการ → เปิดหาไฟล์ในเครื่อง | Xbox Game Pass: จัดการ → ไฟล์ → เรียกดู → เข้าโฟลเดอร์ DOOM- The Ages\\Content)",
      "ลากโฟลเดอร์ base ที่แตกออกมาไปวางทับลงในหน้าโฟลเดอร์หลักของเกมได้ทันที (ยืนยันการรวม/แทนที่ไฟล์) แล้วเข้าเกมโดยตั้งค่าภาษาเป็น English (หากใช้ Atlan Mod Loader ให้โหลดไฟล์เสริมเวอร์ชัน Atlan แล้ววางทั้งไฟล์ ZIP ลงโฟลเดอร์ mods แทน)"
    ],
    "installPathExample": "SteamLibrary\\steamapps\\common\\DOOMTheDarkAges\\ | XboxGames\\DOOM- The Ages\\Content\\",
    "uninstallNote": "แบบ Drag & Drop: ลบโฟลเดอร์ base\\modarchives แล้วกด Verify integrity ใน Steam หรือซ่อมแซมไฟล์ในแอป Xbox เพื่อคืนไฟล์ต้นฉบับ | แบบ Atlan: ลบไฟล์ ZIP ออกจากโฟลเดอร์ mods แล้วรัน AtlanModLoader.exe อีกครั้ง",
    "credits": [
      {
        "role": "Thai Localization & Font Engineering",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen + OpenThai 2.0"
      },
      {
        "role": "Thai Font",
        "name": "Chakra Petch โดย Cadson Demak และ IBM Plex Sans Thai โดย IBM Corp. (SIL OFL 1.1)"
      },
      {
        "role": "Mod Loader",
        "name": "Atlan Mod Loader โดย FlavorfulGecko5"
      }
    ],
    "genres": [
      "แอ็กชัน",
      "ไซไฟ"
    ],
    "critics": {
      "metacriticSlug": "doom-the-dark-ages",
      "metacriticScore": 84,
      "metacriticUrl": "https://www.metacritic.com/game/doom-the-dark-ages/",
      "openCriticScore": 86,
      "openCriticTier": "Mighty",
      "openCriticUrl": "https://opencritic.com/game/18023/doom-the-dark-ages"
    },
    "releasedOrder": "2026-11-28",
    "nexusDownloads": 1,
    "estimatedPriceThb": 660,
    "tags": [
      "แปลภาษาไทย 100% (DLC_Only)",
      "Pure Drag & Drop",
      "Atlan Mod Loader (Optional)",
      "Slug GPU Font",
      "id Tech 8",
      "Steam / Xbox Game Pass"
    ],
    "seoKeywords": [
      "DOOM The Dark Ages Revelations ม็อดไทย",
      "DOOM The Dark Ages DLC ม็อดภาษาไทย",
      "DOOM Revelations แปลไทย",
      "DOOM The Dark Ages Thai Mod",
      "ม็อดภาษาไทย DOOM Revelations",
      "ดาวน์โหลดม็อดไทย DOOM The Dark Ages",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/doomthedarkages/mods/268?tab=description",
    "featured": true,
    "media": {
      "header": "/mods/doom-the-dark-ages-revelations/header.webp",
      "cover": "/mods/doom-the-dark-ages-revelations/cover.webp",
      "ogImage": "/mods/doom-the-dark-ages-revelations/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/doom-the-dark-ages-revelations/cover.webp",
          "alt": "ปกม็อดภาษาไทย DOOM: The Dark Ages — DLC: Revelations (DLC_Only)",
          "caption": "ภาพปกม็อดภาษาไทย DOOM: The Dark Ages — DLC: Revelations (DLC_Only)",
          "tag": "Cover"
        },
        {
          "src": "/mods/doom-the-dark-ages-revelations/gallery-01.webp",
          "alt": "หน้าเมนูตั้งค่าความยากและระบบช่วยต่อสู้ภาษาไทย",
          "caption": "เมนูตั้งค่าความยากและระบบช่วยต่อสู้ แปลไทยครบทุกตัวเลือกและคำอธิบาย",
          "tag": "Settings"
        },
        {
          "src": "/mods/doom-the-dark-ages-revelations/gallery-02.webp",
          "alt": "ซับไตเติลคาน เมเคอร์ พร้อมแท็กชื่อผู้พูดสีทอง",
          "caption": "ซับไตเติลสำนวนโบราณ (ข้า/เจ้า) พร้อมแท็กชื่อผู้พูดสีทองอ่านแยกง่ายชัดเจน",
          "tag": "Subtitles"
        },
        {
          "src": "/mods/doom-the-dark-ages-revelations/gallery-03.webp",
          "alt": "คัทซีนราชาโนวิกและสเลเยอร์ภาษาไทย",
          "caption": "คัทซีนเนื้อเรื่องพร้อมซับไตเติลฟอนต์ IBM Plex Sans Thai ขนาดใหญ่อ่านสบายตา",
          "tag": "Cutscene"
        },
        {
          "src": "/mods/doom-the-dark-ages-revelations/gallery-04.webp",
          "alt": "ซับไตเติลผู้บัญชาการธิราบนยานของสเลเยอร์",
          "caption": "ชื่อสถานที่ ด่าน และบทสนทนาของตัวละครหลักใน DLC ครบถ้วน",
          "tag": "Story"
        },
        {
          "src": "/mods/doom-the-dark-ages-revelations/gallery-05.webp",
          "alt": "หน้าเลือกช่องบันทึก DLC: Revelations",
          "caption": "หน้าเลือกแคมเปญ DLC: Revelations พร้อมเมนูระบบและคำใบ้ภาษาไทย",
          "tag": "DLC Menu"
        },
        {
          "src": "/mods/doom-the-dark-ages-revelations/gallery-06.webp",
          "alt": "เกมเพลย์ในด่านลานทดสอบ (Proving Grounds)",
          "caption": "เกมเพลย์จริงในด่านลานทดสอบ (Proving Grounds) พร้อมภารกิจและ HUD ภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen + OpenThai 2.0",
      "fontUsed": "Chakra Petch + IBM Plex Sans Thai (Slug GPU Font + PUA 4 ชั้น)",
      "translatedLines": "8,804 ข้อความ (DLC_Only 100%)",
      "coveragePercent": 100,
      "engine": "id Tech 8",
      "fileSize": "5.28 MB",
      "releasedAt": "28 พ.ย. 2026",
      "updatedAt": "2 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3469450/DOOM_The_Dark_Ages__Revelations/",
        "steamAppId": 3469450
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/en-US/games/doom-the-dark-ages"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/en-th/concept/10011504"
      }
    ],
    "files": [
      {
        "id": "doom-revelations-v1-0",
        "fileName": "DOOM_TheDarkAges_Revelations_ThaiMod_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — เฉพาะ DLC: Revelations (Drag & Drop)",
        "version": "v1.0",
        "size": "5.28 MB",
        "uploadedAt": "2 ธ.ค. 2026",
        "sha256": "64896bef664ad2c5dc74163a2be699d0e8a0ec5b36f49d6138270510afe8028d",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/doom-dark-ages-revelations-v1.0/DOOM_TheDarkAges_Revelations_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์ ZIP แล้วลากโฟลเดอร์ base ไปวางทับในโฟลเดอร์หลักของเกมได้ทันที ไม่ต้องลง Atlan (ตั้งค่าภาษาในเกมเป็น English)",
        "backupUrl": "https://drive.google.com/file/d/1ZxmFzU2hx3z8m9sBVplnjqORS0sskztH/view?usp=sharing",
        "backupHost": "Google Drive"
      },
      {
        "id": "doom-revelations-atlan-v1-0",
        "fileName": "DOOM_TheDarkAges_Revelations_ThaiMod_Atlan_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — เวอร์ชัน Atlan Mod Loader (สำหรับผู้ลงร่วมกับม็อดอื่น)",
        "version": "v1.0",
        "size": "9.32 MB",
        "uploadedAt": "2 ธ.ค. 2026",
        "sha256": "1c295449551ebae61029518d055986639e198c10ac5b93acc06a3109c012c3bf",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/doom-dark-ages-revelations-v1.0/DOOM_TheDarkAges_Revelations_ThaiMod_Atlan_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "วางทั้งไฟล์ ZIP (ห้ามแตกไฟล์) ลงในโฟลเดอร์ mods ของเกม แล้วเปิด AtlanModLoader.exe (ต้องติดตั้ง Atlan Mod Loader v10+ ก่อน — รองรับ Steam)",
        "backupUrl": "https://drive.google.com/file/d/1nl_Xl1AgzSvmvfzLCHvBIrVwctG7xLPG/view?usp=sharing",
        "backupHost": "Google Drive",
        "optional": true
      }
    ],
    "fallbackSteam": {
      "name": "DOOM: The Dark Ages | Revelations",
      "releaseDate": "7 ก.ค. 2026",
      "developers": [
        "id Software"
      ],
      "publishers": [
        "Bethesda Softworks"
      ],
      "genres": [
        "แอ็กชัน",
        "ไซไฟ"
      ],
      "shortDescription": "นรกถึงคราวเยือกแข็งใน DOOM: The Dark Ages | Revelations เมื่อ Slayer ถูกโยนเข้าสู่นรกอันโหดร้ายที่เขาจะรอดพ้นได้ก็ต่อเมื่อแข็งแกร่งขึ้นเท่านั้น ทั้งด่านใหม่ ปีศาจใหม่ และหอกโซ่สุดโหด",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Zen 2 หรือ Intel Gen 10 (8 คอร์ @3.2GHz ขึ้นไป)"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GPU รองรับ Hardware Raytracing VRAM 8GB (RTX 2060 SUPER / RX 6600)"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "NVMe SSD พื้นที่ว่าง 100 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Zen 3 หรือ Intel Gen 12 (8 คอร์ @3.2GHz ขึ้นไป)"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 32 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GPU รองรับ Hardware Raytracing VRAM 10GB (RTX 3080 / RX 6800)"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "NVMe SSD พื้นที่ว่าง 100 GB"
        }
      ]
    }
  },
  {
    "slug": "super-meat-boy-3d",
    "gameTitle": "Super Meat Boy 3D",
    "thaiTitle": "Super Meat Boy 3D ม็อดภาษาไทย (สุดยอดก้อนเนื้อคุง 3 มิติ)",
    "shortDescription": "Super Meat Boy 3D (สุดยอดก้อนเนื้อคุง 3 มิติ) - ม็อดภาษาไทย 100% แปลครบ 531 ข้อความ สายปั่นฮาๆ พร้อมโลโก้ 3 มิติไทยและฟอนต์ Google Sans แก้สระลอย 100% | AI Model : Gemini 4 Hydrogen | รองรับ : Steam / Xbox Game Pass / Epic Games (PC)",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Super Meat Boy 3D (สุดยอดก้อนเนื้อคุง 3 มิติ) แปลครบ 100% ทั้ง 531 ข้อความ ครอบคลุมเมนูหลัก การตั้งค่า ชื่อโลก ชื่อด่าน คำใบ้หน้าโหลด ประวัติตัวละคร เงื่อนไขปลดล็อก ความสำเร็จ และปุ่มควบคุมทั้งหมดในสำนวนสายปั่นกวนฮาเข้ากับแนวเกม พร้อมปั้นโมเดลโลโก้ภาษาไทย 3 มิติแท้จริง \"สุดยอด ก้อนเนื้อคุง 3 มิติ\" และโลโก้ 2D UI แทนที่ของเดิม ใช้ฟอนต์ Google Sans ปรับจูนแก้สระลอยและการตัดคำสำหรับ Unreal Engine 5.6 ทำงานแบบไฟล์แพตช์ (_P) ใน ~mods ปลอดภัย 100% (หมายเหตุ: วิดีโอคัทซีนในตัวเกมไม่มีระบบซับไตเติล)",
    "features": [
      "แปลข้อความในเกมครบ 100% (531 ข้อความ — SMB 346 + UIPlugin 185) ทั้งเมนู ตั้งค่า ชื่อด่าน คำใบ้หน้าโหลด และข้อมูลตัวละครสายปั่นฮาๆ",
      "โลโก้ภาษาไทย 3 มิติแท้จริงในเกม \"สุดยอด ก้อนเนื้อคุง 3 มิติ\" แทนที่โมเดลและพื้นผิว 3D หน้าเมนูหลัก พร้อมโลโก้ 2D UI",
      "ฟอนต์ Google Sans (Regular & Bold) ปรับจูนตัวคั่นคำ แก้ปัญหาสระลอย วรรณยุกต์ซ้อน และการตัดคำใน Unreal Engine 5.6 สมบูรณ์",
      "เพิ่มตราประทับ MaTaReaL แบบเรียบเนียนในหน้าเมนูหลักและหน้าเครดิตท้ายเกม",
      "แพ็กแบบ Unreal Engine 5.6 IoStore (.pak / .utoc / .ucas) ใน ~mods ไม่แก้ไขไฟล์เกมหลัก รองรับทั้ง Steam, Xbox Game Pass และ Epic Games Store (PC)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ SMB3D_ThaiMod_v1.0.zip จะพบโฟลเดอร์ชื่อ SMB3D_ThaiMod",
      "เปิดเข้าไปในโฟลเดอร์ SMB3D_ThaiMod แล้วคัดลอกโฟลเดอร์ SMB ไปวางรวมในโฟลเดอร์หลักของตัวเกม (Steam / Epic) หรือโฟลเดอร์ Content สำหรับ Xbox Game Pass",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที (รองรับภาษาไทยอัตโนมัติตาม Windows หรือเลือกใน ตั้งค่า -> ภาษา)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Super Meat Boy 3D\\ | C:\\XboxGames\\Super Meat Boy 3D\\Content\\ | Epic Games\\SuperMeatBoy3D\\",
    "uninstallNote": "เข้าไปที่โฟลเดอร์ SMB\\Content\\Paks\\~mods แล้วลบเฉพาะไฟล์ SMB_ThaiMod_P.pak, SMB_ThaiMod_P.utoc และ SMB_ThaiMod_P.ucas (ห้ามลบโฟลเดอร์ ~mods ทั้งโฟลเดอร์หากมีม็อดอื่น)",
    "credits": [
      {
        "role": "Thai Localization & 3D Logo",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Google Sans โดย The Google Sans Project Authors (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "แอ็กชัน",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "super-meat-boy-3d",
      "metacriticScore": 71,
      "metacriticUrl": "https://www.metacritic.com/game/super-meat-boy-3d/"
    },
    "releasedOrder": "2026-11-28",
    "nexusDownloads": 1,
    "estimatedPriceThb": 495,
    "tags": [
      "แปลภาษาไทย 100%",
      "โลโก้ 3 มิติไทย",
      "ฟอนต์ Google Sans",
      "Unreal Engine 5",
      "Steam / Xbox / Epic"
    ],
    "seoKeywords": [
      "Super Meat Boy 3D ม็อดไทย",
      "Super Meat Boy 3D ม็อดภาษาไทย",
      "สุดยอดก้อนเนื้อคุง 3 มิติ ม็อดไทย",
      "Super Meat Boy 3D แปลไทย",
      "Super Meat Boy 3D Thai Mod",
      "ดาวน์โหลดม็อดไทย Super Meat Boy 3D",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/supermeatboy3d/mods/6?tab=description",
    "featured": true,
    "media": {
      "header": "/mods/super-meat-boy-3d/header.webp",
      "cover": "/mods/super-meat-boy-3d/cover.webp",
      "ogImage": "/mods/super-meat-boy-3d/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/super-meat-boy-3d/cover.webp",
          "alt": "ปกม็อดภาษาไทย Super Meat Boy 3D (สุดยอดก้อนเนื้อคุง 3 มิติ)",
          "caption": "ภาพปกม็อดภาษาไทย Super Meat Boy 3D (สุดยอดก้อนเนื้อคุง 3 มิติ)",
          "tag": "Cover"
        },
        {
          "src": "/mods/super-meat-boy-3d/gallery-01.webp",
          "alt": "หน้าเมนูหลักและโลโก้ 3 มิติ สุดยอด ก้อนเนื้อคุง 3 มิติ",
          "caption": "หน้าเมนูหลักพร้อมโลโก้ 3 มิติ \"สุดยอด ก้อนเนื้อคุง 3 มิติ\" และเมนูภาษาไทย",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/super-meat-boy-3d/gallery-02.webp",
          "alt": "หน้าตั้งค่าภาษาไทยด้วยฟอนต์ Google Sans",
          "caption": "หน้าตั้งค่าภาษาไทยด้วยฟอนต์ Google Sans คมชัดอ่านง่าย",
          "tag": "Settings"
        },
        {
          "src": "/mods/super-meat-boy-3d/gallery-03.webp",
          "alt": "แผนที่โลก 1 ป่าดงดิบ พร้อมชื่อด่านภาษาไทยสายปั่น",
          "caption": "แผนที่โลก 1 ป่าดงดิบ และชื่อด่านแปลไทยสไตล์สายปั่นฮาๆ",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Hydrogen",
      "fontUsed": "Google Sans (Regular & Bold — MSDF + แก้สระลอย)",
      "translatedLines": "531 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.6",
      "fileSize": "4.28 MB",
      "releasedAt": "28 พ.ย. 2026",
      "updatedAt": "28 พ.ย. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass / Epic Games (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3288210/Super_Meat_Boy_3D/",
        "steamAppId": 3288210
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-th/games/store/super-meat-boy-3d/9nj67tqq51z0"
      },
      {
        "platform": "epic",
        "label": "Epic Games Store",
        "url": "https://store.epicgames.com/p/super-meat-boy-3d-1iblh"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/en-th/concept/10015730/"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch 2",
        "url": "https://www.nintendo.com/us/store/products/super-meat-boy-3d-switch-2/"
      }
    ],
    "files": [
      {
        "id": "smb3d-thaimod-v1-0",
        "fileName": "SMB3D_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (Steam / Xbox Game Pass / Epic)",
        "version": "v1.0",
        "size": "4.28 MB",
        "uploadedAt": "28 พ.ย. 2026",
        "sha256": "b92ba545e6bfc6c31348ba16c9fbfc526f7b51967db4d334daca2ccb0fdd9e4c",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/smb3d-v1.0/SMB3D_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิดเข้าโฟลเดอร์ SMB3D_ThaiMod นำโฟลเดอร์ SMB ไปวางรวมในโฟลเดอร์หลักของตัวเกม",
        "backupUrl": "https://drive.google.com/file/d/1F0BXLDeGnEEgr7IKXejZNgsz4r-okOtr/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Super Meat Boy 3D",
      "releaseDate": "31 มี.ค. 2026",
      "developers": [
        "Sluggerfly",
        "Team Meat"
      ],
      "publishers": [
        "Headup",
        "GCORES PUBLISHING"
      ],
      "genres": [
        "แอ็กชัน",
        "อินดี้"
      ],
      "shortDescription": "เกมตะลุยด่านความเร็วสูงระดับตำนานแห่งความหัวร้อน กลับมาทวงบัลลังก์อีกครั้งในรูปแบบ 3 มิติเต็มรูปแบบ",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Ryzen 3 3100 / Ryzen 5 2400G หรือ Intel Core i3-10100 / i5-9400"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GTX 1050 Ti / 1650 หรือ Intel Arc Graphics"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 10 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 (64-bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-13400 หรือ AMD Ryzen 5 7600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce RTX 2070 หรือ Intel Arc A580"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่าง 10 GB"
        }
      ]
    }
  },
  {
    "slug": "sea-of-solitude",
    "gameTitle": "Sea of Solitude",
    "thaiTitle": "Sea of Solitude ม็อดภาษาไทย (ทะเลแห่งความโดดเดี่ยว)",
    "shortDescription": "Sea of Solitude (ทะเลแห่งความโดดเดี่ยว) - ม็อดภาษาไทย 100% แปลครบ 1,434 ข้อความ พร้อมโลโก้เกมภาษาไทยและฟอนต์ Prompt 2048x2048 SDF แก้สระลอยสมบูรณ์ | AI Model : Gemini 4 Neon | รองรับ : Steam / EA App (PC)",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Sea of Solitude (ทะเลแห่งความโดดเดี่ยว) แปลครบ 100% ทั้ง 1,434 ข้อความ ครอบคลุมเมนูหลัก การตั้งค่า ปุ่มควบคุม ชื่อบททั้ง 13 บท ชื่อจุดเช็กพอยต์ จดหมายในขวด และคำบรรยายบทสนทนาทั้งหมด พร้อมโลโก้เกมภาษาไทย “ทะเลแห่งความโดดเดี่ยว” สไตล์คลื่นน้ำในเกม ฟอนต์ Prompt 2 น้ำหนัก (Medium & Bold) ความละเอียดสูง 2048×2048 SDF แก้สระลอยและปรับสมดุลช่องไฟทั้งเมนู ซับไตเติล และชื่อผู้พูดสมบูรณ์ ไม่มีการฉีด DLL ปลอดภัย 100%",
    "features": [
      "แปลข้อความในเกมครบ 100% (1,434 ข้อความ) ครอบคลุมเมนู UI การตั้งค่า ชื่อบท จุดเช็กพอยต์ จดหมายในขวด และซับไตเติลทั้ง 13 บท",
      "โลโก้เกมภาษาไทย “ทะเลแห่งความโดดเดี่ยว” ดีไซน์คลื่นผิวน้ำกลมกลืนต้นฉบับ แสดงผลจริงบนหน้าเมนูหลักในเกม",
      "ฟอนต์ไทย Prompt 2 น้ำหนัก (Medium & Bold) ความละเอียดสูง 2048×2048 SDF อ่านคมชัดสบายตาทุกขนาดจอ",
      "ปรับตำแหน่งสระและวรรณยุกต์ไทยด้วยระบบ PUA ครบชุด พร้อมปรับสมดุลระยะห่างตัวอักษรทั้งเมนู ซับไตเติล และชื่อตัวละครผู้พูด",
      "ม็อดแก้ไฟล์ Asset โดยตรง ไม่มีการฉีด DLL ใดๆ ปลอดภัย เสถียร และรองรับทั้ง Steam และ EA App (PC)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ SOS_ThaiMod_v1.0.zip จะพบโฟลเดอร์ชื่อ SOS_ThaiMod",
      "เปิดเข้าไปในโฟลเดอร์ SOS_ThaiMod แล้วคัดลอกโฟลเดอร์ SeaOfSolitude_Data ไปวางทับในโฟลเดอร์หลักของตัวเกม",
      "กดยืนยันการวางทับไฟล์ทั้งหมด จากนั้นเข้าเกมผ่านเมนูตั้งค่าภาษา (เลือกภาษาอังกฤษเดิมซึ่งแสดงผลเป็นภาษาไทย)"
    ],
    "installPathExample": "EA Games\\SeaOfSolitude\\ หรือ Steam\\steamapps\\common\\Sea of Solitude\\",
    "uninstallNote": "ใช้คำสั่งตรวจสอบความสมบูรณ์ของไฟล์เกมบน Steam หรือ ซ่อมแซม (Repair) บน EA App เพื่อคืนค่าต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Font",
        "name": "Prompt โดย Cadson Demak (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "ผจญภัย",
      "อินดี้",
      "เนื้อเรื่อง"
    ],
    "critics": {
      "metacriticSlug": "sea-of-solitude",
      "metacriticScore": 69,
      "metacriticUrl": "https://www.metacritic.com/game/sea-of-solitude/",
      "openCriticScore": 62,
      "openCriticTier": "Weak",
      "openCriticUrl": "https://opencritic.com/game/11087/sea-of-solitude-directors-cut"
    },
    "releasedOrder": "2026-11-27",
    "nexusDownloads": 10,
    "estimatedPriceThb": 109.8,
    "tags": [
      "แปลภาษาไทย 100%",
      "โลโก้ไทยในเกม",
      "ฟอนต์ Prompt HD",
      "แก้สระลอย PUA",
      "Steam / EA App"
    ],
    "seoKeywords": [
      "Sea of Solitude ม็อดไทย",
      "Sea of Solitude ม็อดภาษาไทย",
      "ทะเลแห่งความโดดเดี่ยว ม็อดไทย",
      "Sea of Solitude แปลไทย",
      "Sea of Solitude Thai Mod",
      "ดาวน์โหลดม็อดไทย Sea of Solitude",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/3?game_id=11258&tab=description",
    "featured": true,
    "media": {
      "header": "/mods/sea-of-solitude/header.webp",
      "cover": "/mods/sea-of-solitude/cover.webp",
      "ogImage": "/mods/sea-of-solitude/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/sea-of-solitude/cover.webp",
          "alt": "ปกม็อดภาษาไทย Sea of Solitude (ทะเลแห่งความโดดเดี่ยว)",
          "caption": "ภาพปกม็อดภาษาไทย Sea of Solitude (ทะเลแห่งความโดดเดี่ยว)",
          "tag": "Cover"
        },
        {
          "src": "/mods/sea-of-solitude/gallery-01.webp",
          "alt": "หน้าจอไตเติลและโลโก้ภาษาไทย ทะเลแห่งความโดดเดี่ยว",
          "caption": "หน้าจอไตเติลพร้อมโลโก้ภาษาไทย “ทะเลแห่งความโดดเดี่ยว” และเครดิต MaTaReaL",
          "tag": "Title"
        },
        {
          "src": "/mods/sea-of-solitude/gallery-02.webp",
          "alt": "หน้าเมนูหลักภาษาไทยพร้อมโลโก้ ทะเลแห่งความโดดเดี่ยว",
          "caption": "หน้าเมนูหลักภาษาไทยและโลโก้ “ทะเลแห่งความโดดเดี่ยว”",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/sea-of-solitude/gallery-03.webp",
          "alt": "ตัวอย่างซับไตเติลภาษาไทยช่วงเปิดเกมของเคย์",
          "caption": "คำบรรยายภาษาไทยและชื่อผู้พูด “เคย์” คมชัดจัดช่องไฟสมดุล",
          "tag": "Subtitles"
        },
        {
          "src": "/mods/sea-of-solitude/gallery-04.webp",
          "alt": "ตัวอย่างบทสนทนาภาษาไทยกับเด็กหญิงในฉากเปิดเรื่อง",
          "caption": "บทสนทนาภาษาไทยสำนวนธรรมชาติในฉากคัทซีน",
          "tag": "Cutscene"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "Prompt (Medium & Bold — SDF 2048×2048 + PUA)",
      "translatedLines": "1,434 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 2018.4 (IL2CPP)",
      "fileSize": "6.65 MB",
      "releasedAt": "27 พ.ย. 2026",
      "updatedAt": "27 พ.ย. 2026",
      "supportedGamePlatform": "Steam / EA App (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1225590/Sea_of_Solitude/",
        "steamAppId": 1225590
      },
      {
        "platform": "ea",
        "label": "EA App (PC)",
        "url": "https://www.ea.com/games/sea-of-solitude"
      },
      {
        "platform": "xbox",
        "label": "Xbox Store",
        "url": "https://www.xbox.com/th-th/games/store/sea-of-solitude/c4043400338g"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store",
        "url": "https://store.playstation.com/th-th/product/EP0006-CUSA14122_00-SEAOFSLTD0000000"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch (Director's Cut)",
        "url": "https://www.nintendo.com/us/store/products/sea-of-solitude-the-directors-cut-switch/"
      }
    ],
    "files": [
      {
        "id": "sos-thaimod-v1-0",
        "fileName": "SOS_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (Steam / EA App)",
        "version": "v1.0",
        "size": "6.65 MB",
        "uploadedAt": "27 พ.ย. 2026",
        "sha256": "eb441f7ef0124a8d36e3a05b79ec1b59949f56f152fed61c9589eb5b7a9e9409",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/sos-v1.0/SOS_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิดเข้าโฟลเดอร์ SOS_ThaiMod นำโฟลเดอร์ SeaOfSolitude_Data ไปวางทับในโฟลเดอร์หลักของตัวเกม",
        "backupUrl": "https://drive.google.com/file/d/11O73m6tttetD9TV9s6nl_-paOPQDVTlU/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Sea of Solitude",
      "releaseDate": "4 มิ.ย. 2020",
      "developers": [
        "Jo-Mei Games"
      ],
      "publishers": [
        "Electronic Arts"
      ],
      "genres": [
        "ผจญภัย",
        "อินดี้",
        "เนื้อเรื่อง"
      ],
      "shortDescription": "เมื่อมนุษย์อ้างว้างจนเกินจะรับไหว พวกเขาจะแปรเปลี่ยนเป็นอสุรกาย ออกล่องเรือฝ่ามหานครจมน้ำไปพร้อมกับเคย์เพื่อค้นหาความหมายของความเป็นมนุษย์",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Phenom II X4 965 or Equivalent/ i3 2120 or Equivalent"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Radeon HD 7850 or Equivalent/ GeForce GTX 660 or Equivalent"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 2 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Ryzen 3 1300X or Equivalent/ Intel i5 4690K or Equivalent"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Radeon R9 290 or Equivalent/ GeForce GTX 960 or Equivalent"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 2 GB"
        }
      ]
    }
  },
  {
    "slug": "fears-to-fathom-scratch-creek",
    "gameTitle": "Fears to Fathom - Scratch Creek",
    "thaiTitle": "Fears to Fathom - Scratch Creek ม็อดภาษาไทย (กลัวที่จะหยั่งรู้)",
    "shortDescription": "Fears to Fathom - Scratch Creek (กลัวที่จะหยั่งรู้) - ม็อดภาษาไทย 100% แปลครบ 1,608 ข้อความ + ซับเสียง/ทีวี 210 บรรทัด พร้อมระบบซับไตเติลพิเศษสำหรับคลิปเสียง วิทยุ และทีวีอีก 210 บรรทัด พร้อมโลโก้ไทยและฟอนต์มีหัว 3 ชุด | AI Model : Gemini 4 Neon | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Fears to Fathom - Scratch Creek แปลครบ 1,608 ข้อความ + ซับเสียง/ทีวี 210 บรรทัด (100%) พร้อมระบบซับไตเติลพิเศษสำหรับคลิปเสียง วิทยุ และทีวีอีก 210 บรรทัด ด้วยสำนวนภาษาไทยที่ลื่นไหลสมจริงในโทนภาพยนตร์สยองขวัญ พร้อมโลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” ในเกม แยกฟอนต์ไทยมีหัว 3 บทบาท (เมนู/ซับ, เอกสาร, แชทมือถือ) แก้สระลอย 100% และติดตั้งแบบไม่ทับไฟล์เกม",
    "features": [
      "แปลข้อความครบ 100% (1,608 ข้อความ + ซับเสียง/ทีวี 210 บรรทัด) ครอบคลุมบทสนทนา แชทมือถือ เอกสาร อินโทร/บทส่งท้าย เมนู และปุ่มควบคุม",
      "ระบบซับไตเติลพิเศษแบบ Real-Time สำหรับคลิปเสียง วิทยุ และรายการทีวีในเกมครบ 210 บรรทัด",
      "โลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” สไตล์ VHS ตรงตามต้นฉบับ พร้อมคงชื่อตอนภาษาอังกฤษ",
      "แยกฟอนต์ภาษาไทยแบบมีหัว 3 บทบาทชัดเจน (IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped) แก้สระลอยและวรรณยุกต์ซ้อน 100%",
      "ทำงานแบบ Non-Overwriting ไม่แก้ไฟล์ต้นฉบับเกม ลากวางใช้งานได้ทันทีและถอนการติดตั้งได้สะอาด 100%",
      "มีไฟล์เสริม Display & True 21:9 Ultrawide QoL Fix (กด F10 ตั้งค่าจอ/FOV) ให้ดาวน์โหลดใช้งานร่วมกันได้ในแท็บไฟล์"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ FTF_ScratchCreek_ThaiMod_v1.0.zip จะพบโฟลเดอร์ ThaiMod_ScratchCreek",
      "เปิดเข้าไปในโฟลเดอร์ ThaiMod_ScratchCreek แล้วนำไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที (หากต้องการโหมดจอ Ultrawide 21:9 / ปรับ FOV ให้โหลดไฟล์ Display QoL ในแท็บไฟล์มาใช้ร่วมกันได้)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Fears to Fathom - Scratch Creek\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของเกม ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "IBM Plex Sans Thai Looped, Sarabun, Noto Sans Thai Looped (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "อินดี้",
      "เนื้อเรื่อง"
    ],
    "series": {
      "id": "fears-to-fathom",
      "name": "Fears to Fathom",
      "thaiName": "กลัวที่จะหยั่งรู้ (ซีรีส์สยองขวัญครบทุกตอน)",
      "description": "ซีรีส์สยองขวัญจิตวิทยาแบบตอนสั้นอิงจากเรื่องเล่าจริงของ Rayll ครบทั้ง 5 ตอนและ Season 2",
      "order": 6,
      "badgeLabel": "S2 EP1"
    },
    "releasedOrder": "2026-11-26",
    "nexusDownloads": 3,
    "estimatedPriceThb": 165,
    "tags": [
      "แปลภาษาไทย 100%",
      "Fears to Fathom",
      "โลโก้ไทยในเกม",
      "ฟอนต์มีหัว 3 ชุด",
      "Steam PC"
    ],
    "seoKeywords": [
      "Fears to Fathom - Scratch Creek ม็อดไทย",
      "Fears to Fathom - Scratch Creek ม็อดภาษาไทย",
      "Fears to Fathom Scratch Creek แปลไทย",
      "Fears to Fathom ม็อดไทย",
      "กลัวที่จะหยั่งรู้ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/fearstofathomscratchcreek/mods/16",
    "media": {
      "header": "/mods/fears-to-fathom-scratch-creek/header.webp",
      "cover": "/mods/fears-to-fathom-scratch-creek/cover.webp",
      "ogImage": "/mods/fears-to-fathom-scratch-creek/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/fears-to-fathom-scratch-creek/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Fears to Fathom - Scratch Creek (กลัวที่จะหยั่งรู้ S2 EP1)",
          "caption": "ภาพปกม็อดภาษาไทย Fears to Fathom - Scratch Creek (กลัวที่จะหยั่งรู้ S2 EP1)",
          "tag": "Cover"
        },
        {
          "src": "/mods/fears-to-fathom-scratch-creek/gallery-01.webp",
          "alt": "หน้าจอหลักและโลโก้ภาษาไทยสไตล์ VHS — Fears to Fathom - Scratch Creek",
          "caption": "หน้าจอหลักและโลโก้ภาษาไทยสไตล์ VHS",
          "tag": "Title"
        },
        {
          "src": "/mods/fears-to-fathom-scratch-creek/gallery-02.webp",
          "alt": "ตัวอย่างเมนูและการตั้งค่าภาษาไทย — Fears to Fathom - Scratch Creek",
          "caption": "ตัวอย่างเมนูและการตั้งค่าภาษาไทย",
          "tag": "Settings"
        },
        {
          "src": "/mods/fears-to-fathom-scratch-creek/gallery-03.webp",
          "alt": "ตัวอย่างซับไตเติลภาษาไทยในเกม — Fears to Fathom - Scratch Creek",
          "caption": "ตัวอย่างซับไตเติลภาษาไทยในเกม",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped",
      "translatedLines": "1,608 ข้อความ + ซับเสียง/ทีวี 210 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity (Mono + Doorstop)",
      "fileSize": "1.37 MB",
      "releasedAt": "26 พ.ย. 2026",
      "updatedAt": "26 พ.ย. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/4121170/",
        "steamAppId": 4121170
      }
    ],
    "files": [
      {
        "id": "ftf-sc-thai-v1-0",
        "fileName": "FTF_ScratchCreek_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (S2 EP1)",
        "version": "v1.0",
        "size": "1.37 MB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "4dea90ffa87747818c5aa19779e836e90cee99b213686d429a180e562dae619a",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-sc-v1.0/FTF_ScratchCreek_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิดเข้าโฟลเดอร์ ThaiMod_ScratchCreek นำ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของเกม",
        "backupUrl": "https://drive.google.com/file/d/1tbWCIm_tvosOikiWz1KUe3EK-jN277o4/view?usp=sharing",
        "backupHost": "Google Drive"
      },
      {
        "id": "ftf-sc-qol-v1-0",
        "fileName": "FTF_ScratchCreek_DisplayQoL_v1.0.zip",
        "label": "ม็อดเสริม (ไม่บังคับ) — Display & Ultrawide 21:9 QoL (F10)",
        "optional": true,
        "version": "v1.0",
        "size": "859.7 KB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "88f207384c41f3f68ffd97ce34bbc3985937f4bec78f4172e0ad0b96a99933fc",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-sc-v1.0/FTF_ScratchCreek_DisplayQoL_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "ม็อดเสริมปรับความละเอียด โหมดไร้ขอบ (Borderless), True 21:9 Ultrawide UI และ FOV (กด F10 ในเกม) ใช้เดี่ยวหรือใช้ร่วมกับม็อดไทยได้ทันที",
        "backupUrl": "https://drive.google.com/file/d/1-00ZHMJCiWcpRWq7iSoy-x6TSmltltFT/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Fears to Fathom® - Scratch Creek",
      "releaseDate": "10 มิ.ย. 2026",
      "developers": [
        "Rayll"
      ],
      "publishers": [
        "Rayll Studios"
      ],
      "genres": [
        "สยองขวัญ",
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "ตอน S2 EP1 ในซีรีส์สยองขวัญจิตวิทยา Fears to Fathom สัมผัสเรื่องราวชวนขนลุกมุมมองบุคคลที่หนึ่งสไตล์เทป VHS",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 or later 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-6600K or AMD Ryzen R5 1600 processor"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 12 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 1050 Ti or AMD Radeon RX 580 or Intel Arc A380"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "เครือข่าย",
          "value": "การเชื่อมต่ออินเทอร์เน็ตแบบบรอดแบนด์"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 14 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 or later 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-9600K or AMD Ryzen 5"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce RTX 2070 or AMD Radeon RX 5700 XT or Intel Arc B570"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "เครือข่าย",
          "value": "การเชื่อมต่ออินเทอร์เน็ตแบบบรอดแบนด์"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 14 GB"
        }
      ]
    }
  },
  {
    "slug": "fears-to-fathom-woodbury-getaway",
    "gameTitle": "Fears to Fathom - Woodbury Getaway",
    "thaiTitle": "Fears to Fathom - Woodbury Getaway ม็อดภาษาไทย (กลัวที่จะหยั่งรู้)",
    "shortDescription": "Fears to Fathom - Woodbury Getaway (กลัวที่จะหยั่งรู้) - ม็อดภาษาไทย 100% แปลครบ 4,165 ข้อความ พร้อมโลโก้ไทยและฟอนต์มีหัว 3 ชุด | AI Model : Gemini 4 Neon | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Fears to Fathom - Woodbury Getaway แปลครบ 4,165 ข้อความ (100%) ด้วยสำนวนภาษาไทยที่ลื่นไหลสมจริงในโทนภาพยนตร์สยองขวัญ พร้อมโลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” ในเกม แยกฟอนต์ไทยมีหัว 3 บทบาท (เมนู/ซับ, เอกสาร, แชทมือถือ) แก้สระลอย 100% และติดตั้งแบบไม่ทับไฟล์เกม",
    "features": [
      "แปลข้อความครบ 100% (4,165 ข้อความ) ครอบคลุมบทสนทนา แชทมือถือ เอกสาร อินโทร/บทส่งท้าย เมนู และปุ่มควบคุม",
      "โลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” สไตล์ VHS ตรงตามต้นฉบับ พร้อมคงชื่อตอนภาษาอังกฤษ",
      "แยกฟอนต์ภาษาไทยแบบมีหัว 3 บทบาทชัดเจน (IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped) แก้สระลอยและวรรณยุกต์ซ้อน 100%",
      "ทำงานแบบ Non-Overwriting ไม่แก้ไฟล์ต้นฉบับเกม ลากวางใช้งานได้ทันทีและถอนการติดตั้งได้สะอาด 100%",
      "มีไฟล์เสริม Display & True 21:9 Ultrawide QoL Fix (กด F10 ตั้งค่าจอ/FOV) ให้ดาวน์โหลดใช้งานร่วมกันได้ในแท็บไฟล์"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ FTF_WoodburyGetaway_ThaiMod_v1.0.zip จะพบโฟลเดอร์ ThaiMod_EP5",
      "เปิดเข้าไปในโฟลเดอร์ ThaiMod_EP5 แล้วนำไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที (หากต้องการโหมดจอ Ultrawide 21:9 / ปรับ FOV ให้โหลดไฟล์ Display QoL ในแท็บไฟล์มาใช้ร่วมกันได้)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Fears to Fathom - Woodbury Getaway\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของเกม ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "IBM Plex Sans Thai Looped, Sarabun, Noto Sans Thai Looped (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "อินดี้",
      "เนื้อเรื่อง"
    ],
    "series": {
      "id": "fears-to-fathom",
      "name": "Fears to Fathom",
      "thaiName": "กลัวที่จะหยั่งรู้ (ซีรีส์สยองขวัญครบทุกตอน)",
      "description": "ซีรีส์สยองขวัญจิตวิทยาแบบตอนสั้นอิงจากเรื่องเล่าจริงของ Rayll ครบทั้ง 5 ตอนและ Season 2",
      "order": 5,
      "badgeLabel": "EP5"
    },
    "releasedOrder": "2026-11-26",
    "nexusDownloads": 3,
    "estimatedPriceThb": 220,
    "tags": [
      "แปลภาษาไทย 100%",
      "Fears to Fathom",
      "โลโก้ไทยในเกม",
      "ฟอนต์มีหัว 3 ชุด",
      "Steam PC"
    ],
    "seoKeywords": [
      "Fears to Fathom - Woodbury Getaway ม็อดไทย",
      "Fears to Fathom - Woodbury Getaway ม็อดภาษาไทย",
      "Fears to Fathom Woodbury Getaway แปลไทย",
      "Fears to Fathom ม็อดไทย",
      "กลัวที่จะหยั่งรู้ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/fearstofathomwoodburygetaway/mods/2",
    "media": {
      "header": "/mods/fears-to-fathom-woodbury-getaway/header.webp",
      "cover": "/mods/fears-to-fathom-woodbury-getaway/cover.webp",
      "ogImage": "/mods/fears-to-fathom-woodbury-getaway/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/fears-to-fathom-woodbury-getaway/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Fears to Fathom - Woodbury Getaway (กลัวที่จะหยั่งรู้ EP5)",
          "caption": "ภาพปกม็อดภาษาไทย Fears to Fathom - Woodbury Getaway (กลัวที่จะหยั่งรู้ EP5)",
          "tag": "Cover"
        },
        {
          "src": "/mods/fears-to-fathom-woodbury-getaway/gallery-01.webp",
          "alt": "หน้าจอหลักและโลโก้ภาษาไทย กลัวที่จะหยั่งรู้ — Fears to Fathom - Woodbury Getaway",
          "caption": "หน้าจอหลักและโลโก้ภาษาไทย กลัวที่จะหยั่งรู้",
          "tag": "Title"
        },
        {
          "src": "/mods/fears-to-fathom-woodbury-getaway/gallery-02.webp",
          "alt": "ตัวอย่างเมนูและการตั้งค่าภาษาไทย — Fears to Fathom - Woodbury Getaway",
          "caption": "ตัวอย่างเมนูและการตั้งค่าภาษาไทย",
          "tag": "Settings"
        },
        {
          "src": "/mods/fears-to-fathom-woodbury-getaway/gallery-03.webp",
          "alt": "ตัวอย่างคำบรรยายและบทสนทนาในเกม — Fears to Fathom - Woodbury Getaway",
          "caption": "ตัวอย่างคำบรรยายและบทสนทนาในเกม",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped",
      "translatedLines": "4,165 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity (Mono + Doorstop)",
      "fileSize": "1.34 MB",
      "releasedAt": "26 พ.ย. 2026",
      "updatedAt": "26 พ.ย. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2961530/",
        "steamAppId": 2961530
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store",
        "url": "https://store.playstation.com/th-th/search/fears%20to%20fathom"
      }
    ],
    "files": [
      {
        "id": "ftf-ep5-thai-v1-0",
        "fileName": "FTF_WoodburyGetaway_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (EP5)",
        "version": "v1.0",
        "size": "1.34 MB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "f93ba8ab7a91ef72a202708e6a100e31cddeb6893ef9026be4389034cc823133",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-ep5-v1.0/FTF_WoodburyGetaway_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิดเข้าโฟลเดอร์ ThaiMod_EP5 นำ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของเกม",
        "backupUrl": "https://drive.google.com/file/d/1cAMKW3LHTobsHkS8XDFnfpHkm1mDGFFH/view?usp=sharing",
        "backupHost": "Google Drive"
      },
      {
        "id": "ftf-ep5-qol-v1-0",
        "fileName": "FTF_WoodburyGetaway_DisplayQoL_v1.0.zip",
        "label": "ม็อดเสริม (ไม่บังคับ) — Display & Ultrawide 21:9 QoL (F10)",
        "optional": true,
        "version": "v1.0",
        "size": "859.6 KB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "a82d4723fca28146135e325e8eb6172bb3293a3930dae03d9aac6ba369a21b3d",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-ep5-v1.0/FTF_WoodburyGetaway_DisplayQoL_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "ม็อดเสริมปรับความละเอียด โหมดไร้ขอบ (Borderless), True 21:9 Ultrawide UI และ FOV (กด F10 ในเกม) ใช้เดี่ยวหรือใช้ร่วมกับม็อดไทยได้ทันที",
        "backupUrl": "https://drive.google.com/file/d/1GsOvV2gWtEuzZjjyhLyTZPCyZr7YvHb5/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Fears to Fathom - Woodbury Getaway",
      "releaseDate": "12 ก.ย. 2024",
      "developers": [
        "Rayll Studios"
      ],
      "publishers": [
        "Rayll Studios"
      ],
      "genres": [
        "สยองขวัญ",
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "ตอน EP5 ในซีรีส์สยองขวัญจิตวิทยา Fears to Fathom สัมผัสเรื่องราวชวนขนลุกมุมมองบุคคลที่หนึ่งสไตล์เทป VHS",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-2300 | AMD FX-6350"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 650 Ti, 2 GB | AMD Radeon R7 360, 2 GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 6 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-4670 | AMD Ryzen5 1600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GTX 1660Ti 6GB or AMD Radeon RX 580 8GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 6 GB"
        }
      ]
    }
  },
  {
    "slug": "fears-to-fathom-ironbark-lookout",
    "gameTitle": "Fears to Fathom - Ironbark Lookout",
    "thaiTitle": "Fears to Fathom - Ironbark Lookout ม็อดภาษาไทย (กลัวที่จะหยั่งรู้)",
    "shortDescription": "Fears to Fathom - Ironbark Lookout (กลัวที่จะหยั่งรู้) - ม็อดภาษาไทย 100% แปลครบ 1,553 ข้อความ พร้อมโลโก้ไทยและฟอนต์มีหัว 3 ชุด | AI Model : Gemini 4 Neon | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Fears to Fathom - Ironbark Lookout แปลครบ 1,553 ข้อความ (100%) ด้วยสำนวนภาษาไทยที่ลื่นไหลสมจริงในโทนภาพยนตร์สยองขวัญ พร้อมโลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” ในเกม แยกฟอนต์ไทยมีหัว 3 บทบาท (เมนู/ซับ, เอกสาร, แชทมือถือ) แก้สระลอย 100% และติดตั้งแบบไม่ทับไฟล์เกม",
    "features": [
      "แปลข้อความครบ 100% (1,553 ข้อความ) ครอบคลุมบทสนทนา แชทมือถือ เอกสาร อินโทร/บทส่งท้าย เมนู และปุ่มควบคุม",
      "โลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” สไตล์ VHS ตรงตามต้นฉบับ พร้อมคงชื่อตอนภาษาอังกฤษ",
      "แยกฟอนต์ภาษาไทยแบบมีหัว 3 บทบาทชัดเจน (IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped) แก้สระลอยและวรรณยุกต์ซ้อน 100%",
      "ทำงานแบบ Non-Overwriting ไม่แก้ไฟล์ต้นฉบับเกม ลากวางใช้งานได้ทันทีและถอนการติดตั้งได้สะอาด 100%",
      "มีไฟล์เสริม Display & True 21:9 Ultrawide QoL Fix (กด F10 ตั้งค่าจอ/FOV) ให้ดาวน์โหลดใช้งานร่วมกันได้ในแท็บไฟล์"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ FTF_IronbarkLookout_ThaiMod_v1.0.zip จะพบโฟลเดอร์ ThaiMod_EP4",
      "เปิดเข้าไปในโฟลเดอร์ ThaiMod_EP4 แล้วนำไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที (หากต้องการโหมดจอ Ultrawide 21:9 / ปรับ FOV ให้โหลดไฟล์ Display QoL ในแท็บไฟล์มาใช้ร่วมกันได้)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Fears to Fathom - Ironbark Lookout\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของเกม ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "IBM Plex Sans Thai Looped, Sarabun, Noto Sans Thai Looped (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "อินดี้",
      "เนื้อเรื่อง"
    ],
    "series": {
      "id": "fears-to-fathom",
      "name": "Fears to Fathom",
      "thaiName": "กลัวที่จะหยั่งรู้ (ซีรีส์สยองขวัญครบทุกตอน)",
      "description": "ซีรีส์สยองขวัญจิตวิทยาแบบตอนสั้นอิงจากเรื่องเล่าจริงของ Rayll ครบทั้ง 5 ตอนและ Season 2",
      "order": 4,
      "badgeLabel": "EP4"
    },
    "releasedOrder": "2026-11-26",
    "nexusDownloads": 2,
    "estimatedPriceThb": 220,
    "tags": [
      "แปลภาษาไทย 100%",
      "Fears to Fathom",
      "โลโก้ไทยในเกม",
      "ฟอนต์มีหัว 3 ชุด",
      "Steam PC"
    ],
    "seoKeywords": [
      "Fears to Fathom - Ironbark Lookout ม็อดไทย",
      "Fears to Fathom - Ironbark Lookout ม็อดภาษาไทย",
      "Fears to Fathom Ironbark Lookout แปลไทย",
      "Fears to Fathom ม็อดไทย",
      "กลัวที่จะหยั่งรู้ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/fearstofathomironbarklookout/mods/3",
    "media": {
      "header": "/mods/fears-to-fathom-ironbark-lookout/header.webp",
      "cover": "/mods/fears-to-fathom-ironbark-lookout/cover.webp",
      "ogImage": "/mods/fears-to-fathom-ironbark-lookout/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/fears-to-fathom-ironbark-lookout/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Fears to Fathom - Ironbark Lookout (กลัวที่จะหยั่งรู้ EP4)",
          "caption": "ภาพปกม็อดภาษาไทย Fears to Fathom - Ironbark Lookout (กลัวที่จะหยั่งรู้ EP4)",
          "tag": "Cover"
        },
        {
          "src": "/mods/fears-to-fathom-ironbark-lookout/gallery-01.webp",
          "alt": "หน้าจอหลักและโลโก้ภาษาไทย กลัวที่จะหยั่งรู้ — Fears to Fathom - Ironbark Lookout",
          "caption": "หน้าจอหลักและโลโก้ภาษาไทย กลัวที่จะหยั่งรู้",
          "tag": "Title"
        },
        {
          "src": "/mods/fears-to-fathom-ironbark-lookout/gallery-02.webp",
          "alt": "ตัวอย่างซับไตเติลและบทสนทนาในเกม — Fears to Fathom - Ironbark Lookout",
          "caption": "ตัวอย่างซับไตเติลและบทสนทนาในเกม",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/fears-to-fathom-ironbark-lookout/gallery-03.webp",
          "alt": "ตัวอย่างข้อความและการแสดงผลฟอนต์ไทย — Fears to Fathom - Ironbark Lookout",
          "caption": "ตัวอย่างข้อความและการแสดงผลฟอนต์ไทย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/fears-to-fathom-ironbark-lookout/gallery-04.webp",
          "alt": "ตัวอย่างฉากในเกมภาษาไทย — Fears to Fathom - Ironbark Lookout",
          "caption": "ตัวอย่างฉากในเกมภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped",
      "translatedLines": "1,553 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity (Mono + Doorstop)",
      "fileSize": "1.18 MB",
      "releasedAt": "26 พ.ย. 2026",
      "updatedAt": "26 พ.ย. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2506160/",
        "steamAppId": 2506160
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store",
        "url": "https://store.playstation.com/th-th/search/fears%20to%20fathom"
      }
    ],
    "files": [
      {
        "id": "ftf-ep4-thai-v1-0",
        "fileName": "FTF_IronbarkLookout_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (EP4)",
        "version": "v1.0",
        "size": "1.18 MB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "e0a65eff6cbde8675bd5fc525c5cce2d317417903ae1546ddd35a31ec69c1b06",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-ep4-v1.0/FTF_IronbarkLookout_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิดเข้าโฟลเดอร์ ThaiMod_EP4 นำ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของเกม",
        "backupUrl": "https://drive.google.com/file/d/1XE92KYYCmLtOMjG9unti0nIXqU2FU9n0/view?usp=sharing",
        "backupHost": "Google Drive"
      },
      {
        "id": "ftf-ep4-qol-v1-0",
        "fileName": "FTF_IronbarkLookout_DisplayQoL_v1.0.zip",
        "label": "ม็อดเสริม (ไม่บังคับ) — Display & Ultrawide 21:9 QoL (F10)",
        "optional": true,
        "version": "v1.0",
        "size": "859.6 KB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "03c9aab59f66683f370fe0ec4ad7b4b3f9efb60142dbc2b70b55d62017d2b1e9",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-ep4-v1.0/FTF_IronbarkLookout_DisplayQoL_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "ม็อดเสริมปรับความละเอียด โหมดไร้ขอบ (Borderless), True 21:9 Ultrawide UI และ FOV (กด F10 ในเกม) ใช้เดี่ยวหรือใช้ร่วมกับม็อดไทยได้ทันที",
        "backupUrl": "https://drive.google.com/file/d/1DMgLzY9ljMTcth3OpHeRvHl8sVz78NGm/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Fears to Fathom - Ironbark Lookout",
      "releaseDate": "20 ต.ค. 2023",
      "developers": [
        "Rayll Studios"
      ],
      "publishers": [
        "Rayll Studios"
      ],
      "genres": [
        "สยองขวัญ",
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "ตอน EP4 ในซีรีส์สยองขวัญจิตวิทยา Fears to Fathom สัมผัสเรื่องราวชวนขนลุกมุมมองบุคคลที่หนึ่งสไตล์เทป VHS",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-2300 | AMD FX-6350"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 650 Ti, 2 GB | AMD Radeon R7 360, 2 GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 5 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-4670 | AMD Ryzen5 1600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GTX 1060 6GB or AMD Radeon RX 580 8GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 5 GB"
        }
      ]
    }
  },
  {
    "slug": "fears-to-fathom-carson-house",
    "gameTitle": "Fears to Fathom - Carson House",
    "thaiTitle": "Fears to Fathom - Carson House ม็อดภาษาไทย (กลัวที่จะหยั่งรู้)",
    "shortDescription": "Fears to Fathom - Carson House (กลัวที่จะหยั่งรู้) - ม็อดภาษาไทย 100% แปลครบ 708 ข้อความ พร้อมโลโก้ไทยและฟอนต์มีหัว 3 ชุด | AI Model : Gemini 4 Neon | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Fears to Fathom - Carson House แปลครบ 708 ข้อความ (100%) ด้วยสำนวนภาษาไทยที่ลื่นไหลสมจริงในโทนภาพยนตร์สยองขวัญ พร้อมโลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” ในเกม แยกฟอนต์ไทยมีหัว 3 บทบาท (เมนู/ซับ, เอกสาร, แชทมือถือ) แก้สระลอย 100% และติดตั้งแบบไม่ทับไฟล์เกม",
    "features": [
      "แปลข้อความครบ 100% (708 ข้อความ) ครอบคลุมบทสนทนา แชทมือถือ เอกสาร อินโทร/บทส่งท้าย เมนู และปุ่มควบคุม",
      "โลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” สไตล์ VHS ตรงตามต้นฉบับ พร้อมคงชื่อตอนภาษาอังกฤษ",
      "แยกฟอนต์ภาษาไทยแบบมีหัว 3 บทบาทชัดเจน (IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped) แก้สระลอยและวรรณยุกต์ซ้อน 100%",
      "ทำงานแบบ Non-Overwriting ไม่แก้ไฟล์ต้นฉบับเกม ลากวางใช้งานได้ทันทีและถอนการติดตั้งได้สะอาด 100%",
      "มีไฟล์เสริม Display & True 21:9 Ultrawide QoL Fix (กด F10 ตั้งค่าจอ/FOV) ให้ดาวน์โหลดใช้งานร่วมกันได้ในแท็บไฟล์"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ FTF_CarsonHouse_ThaiMod_v1.0.zip จะพบโฟลเดอร์ ThaiMod_EP3",
      "เปิดเข้าไปในโฟลเดอร์ ThaiMod_EP3 แล้วนำไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที (หากต้องการโหมดจอ Ultrawide 21:9 / ปรับ FOV ให้โหลดไฟล์ Display QoL ในแท็บไฟล์มาใช้ร่วมกันได้)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Fears to Fathom - Carson House\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของเกม ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "IBM Plex Sans Thai Looped, Sarabun, Noto Sans Thai Looped (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "อินดี้",
      "เนื้อเรื่อง"
    ],
    "series": {
      "id": "fears-to-fathom",
      "name": "Fears to Fathom",
      "thaiName": "กลัวที่จะหยั่งรู้ (ซีรีส์สยองขวัญครบทุกตอน)",
      "description": "ซีรีส์สยองขวัญจิตวิทยาแบบตอนสั้นอิงจากเรื่องเล่าจริงของ Rayll ครบทั้ง 5 ตอนและ Season 2",
      "order": 3,
      "badgeLabel": "EP3"
    },
    "releasedOrder": "2026-11-26",
    "nexusDownloads": 3,
    "estimatedPriceThb": 115,
    "tags": [
      "แปลภาษาไทย 100%",
      "Fears to Fathom",
      "โลโก้ไทยในเกม",
      "ฟอนต์มีหัว 3 ชุด",
      "Steam PC"
    ],
    "seoKeywords": [
      "Fears to Fathom - Carson House ม็อดไทย",
      "Fears to Fathom - Carson House ม็อดภาษาไทย",
      "Fears to Fathom Carson House แปลไทย",
      "Fears to Fathom ม็อดไทย",
      "กลัวที่จะหยั่งรู้ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/fearstofathomcarsonhouse/mods/2",
    "media": {
      "header": "/mods/fears-to-fathom-carson-house/header.webp",
      "cover": "/mods/fears-to-fathom-carson-house/cover.webp",
      "ogImage": "/mods/fears-to-fathom-carson-house/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/fears-to-fathom-carson-house/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Fears to Fathom - Carson House (กลัวที่จะหยั่งรู้ EP3)",
          "caption": "ภาพปกม็อดภาษาไทย Fears to Fathom - Carson House (กลัวที่จะหยั่งรู้ EP3)",
          "tag": "Cover"
        },
        {
          "src": "/mods/fears-to-fathom-carson-house/gallery-01.webp",
          "alt": "หน้าจอหลักและโลโก้ภาษาไทย กลัวที่จะหยั่งรู้ — Fears to Fathom - Carson House",
          "caption": "หน้าจอหลักและโลโก้ภาษาไทย กลัวที่จะหยั่งรู้",
          "tag": "Title"
        },
        {
          "src": "/mods/fears-to-fathom-carson-house/gallery-02.webp",
          "alt": "ตัวอย่างหน้าเมนูและฟอนต์ไทยมีหัว — Fears to Fathom - Carson House",
          "caption": "ตัวอย่างหน้าเมนูและฟอนต์ไทยมีหัว",
          "tag": "In-Game"
        },
        {
          "src": "/mods/fears-to-fathom-carson-house/gallery-03.webp",
          "alt": "ตัวอย่างบทสนทนาและแชทมือถือภาษาไทย — Fears to Fathom - Carson House",
          "caption": "ตัวอย่างบทสนทนาและแชทมือถือภาษาไทย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/fears-to-fathom-carson-house/gallery-04.webp",
          "alt": "ตัวอย่างคำบรรยายในเกมภาษาไทย — Fears to Fathom - Carson House",
          "caption": "ตัวอย่างคำบรรยายในเกมภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped",
      "translatedLines": "708 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity (Mono + Doorstop)",
      "fileSize": "1.13 MB",
      "releasedAt": "26 พ.ย. 2026",
      "updatedAt": "26 พ.ย. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2120900/",
        "steamAppId": 2120900
      }
    ],
    "files": [
      {
        "id": "ftf-ep3-thai-v1-0",
        "fileName": "FTF_CarsonHouse_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (EP3)",
        "version": "v1.0",
        "size": "1.13 MB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "728432f92870e7a9ba9b580a5d428408483f981efcca9ed970821d10cac7e227",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-ep3-v1.0/FTF_CarsonHouse_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิดเข้าโฟลเดอร์ ThaiMod_EP3 นำ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของเกม",
        "backupUrl": "https://drive.google.com/file/d/1Rr71ELC7oVJxo9Xs2BQoY-maa_QP2cr0/view?usp=sharing",
        "backupHost": "Google Drive"
      },
      {
        "id": "ftf-ep3-qol-v1-0",
        "fileName": "FTF_CarsonHouse_DisplayQoL_v1.0.zip",
        "label": "ม็อดเสริม (ไม่บังคับ) — Display & Ultrawide 21:9 QoL (F10)",
        "optional": true,
        "version": "v1.0",
        "size": "859.6 KB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "122487a82ce65af1c875dddcf872e69549ce3e3ab86a1afc613e455d0c40202c",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-ep3-v1.0/FTF_CarsonHouse_DisplayQoL_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "ม็อดเสริมปรับความละเอียด โหมดไร้ขอบ (Borderless), True 21:9 Ultrawide UI และ FOV (กด F10 ในเกม) ใช้เดี่ยวหรือใช้ร่วมกับม็อดไทยได้ทันที",
        "backupUrl": "https://drive.google.com/file/d/1n7t6fqtLfYK2d9-1667B4-xUQViFYYYt/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Fears to Fathom - Carson House",
      "releaseDate": "9 ม.ค. 2023",
      "developers": [
        "Rayll"
      ],
      "publishers": [
        "Rayll"
      ],
      "genres": [
        "สยองขวัญ",
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "ตอน EP3 ในซีรีส์สยองขวัญจิตวิทยา Fears to Fathom สัมผัสเรื่องราวชวนขนลุกมุมมองบุคคลที่หนึ่งสไตล์เทป VHS",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-2300 | AMD FX-6350"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 650 Ti, 2 GB | AMD Radeon R7 360, 2 GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 6 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-4670 | AMD Ryzen5 1600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GTX 1060 6GB or AMD Radeon RX 580 8GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 6 GB"
        }
      ]
    }
  },
  {
    "slug": "fears-to-fathom-norwood-hitchhike",
    "gameTitle": "Fears to Fathom - Norwood Hitchhike",
    "thaiTitle": "Fears to Fathom - Norwood Hitchhike ม็อดภาษาไทย (กลัวที่จะหยั่งรู้)",
    "shortDescription": "Fears to Fathom - Norwood Hitchhike (กลัวที่จะหยั่งรู้) - ม็อดภาษาไทย 100% แปลครบ 581 ข้อความ พร้อมโลโก้ไทยและฟอนต์มีหัว 3 ชุด | AI Model : Gemini 4 Neon | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Fears to Fathom - Norwood Hitchhike แปลครบ 581 ข้อความ (100%) ด้วยสำนวนภาษาไทยที่ลื่นไหลสมจริงในโทนภาพยนตร์สยองขวัญ พร้อมโลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” ในเกม แยกฟอนต์ไทยมีหัว 3 บทบาท (เมนู/ซับ, เอกสาร, แชทมือถือ) แก้สระลอย 100% และติดตั้งแบบไม่ทับไฟล์เกม",
    "features": [
      "แปลข้อความครบ 100% (581 ข้อความ) ครอบคลุมบทสนทนา แชทมือถือ เอกสาร อินโทร/บทส่งท้าย เมนู และปุ่มควบคุม",
      "โลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” สไตล์ VHS ตรงตามต้นฉบับ พร้อมคงชื่อตอนภาษาอังกฤษ",
      "แยกฟอนต์ภาษาไทยแบบมีหัว 3 บทบาทชัดเจน (IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped) แก้สระลอยและวรรณยุกต์ซ้อน 100%",
      "ทำงานแบบ Non-Overwriting ไม่แก้ไฟล์ต้นฉบับเกม ลากวางใช้งานได้ทันทีและถอนการติดตั้งได้สะอาด 100%",
      "มีไฟล์เสริม Display & True 21:9 Ultrawide QoL Fix (กด F10 ตั้งค่าจอ/FOV) ให้ดาวน์โหลดใช้งานร่วมกันได้ในแท็บไฟล์"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ FTF_NorwoodHitchhike_ThaiMod_v1.0.zip จะพบโฟลเดอร์ ThaiMod_EP2",
      "เปิดเข้าไปในโฟลเดอร์ ThaiMod_EP2 แล้วนำไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที (หากต้องการโหมดจอ Ultrawide 21:9 / ปรับ FOV ให้โหลดไฟล์ Display QoL ในแท็บไฟล์มาใช้ร่วมกันได้)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Fears to Fathom - Norwood Hitchhike\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของเกม ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "IBM Plex Sans Thai Looped, Sarabun, Noto Sans Thai Looped (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "อินดี้",
      "เนื้อเรื่อง"
    ],
    "series": {
      "id": "fears-to-fathom",
      "name": "Fears to Fathom",
      "thaiName": "กลัวที่จะหยั่งรู้ (ซีรีส์สยองขวัญครบทุกตอน)",
      "description": "ซีรีส์สยองขวัญจิตวิทยาแบบตอนสั้นอิงจากเรื่องเล่าจริงของ Rayll ครบทั้ง 5 ตอนและ Season 2",
      "order": 2,
      "badgeLabel": "EP2"
    },
    "releasedOrder": "2026-11-26",
    "nexusDownloads": 3,
    "estimatedPriceThb": 115,
    "tags": [
      "แปลภาษาไทย 100%",
      "Fears to Fathom",
      "โลโก้ไทยในเกม",
      "ฟอนต์มีหัว 3 ชุด",
      "Steam PC"
    ],
    "seoKeywords": [
      "Fears to Fathom - Norwood Hitchhike ม็อดไทย",
      "Fears to Fathom - Norwood Hitchhike ม็อดภาษาไทย",
      "Fears to Fathom Norwood Hitchhike แปลไทย",
      "Fears to Fathom ม็อดไทย",
      "กลัวที่จะหยั่งรู้ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/fearstofathomnorwoodhitchhike/mods/2",
    "media": {
      "header": "/mods/fears-to-fathom-norwood-hitchhike/header.webp",
      "cover": "/mods/fears-to-fathom-norwood-hitchhike/cover.webp",
      "ogImage": "/mods/fears-to-fathom-norwood-hitchhike/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/fears-to-fathom-norwood-hitchhike/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Fears to Fathom - Norwood Hitchhike (กลัวที่จะหยั่งรู้ EP2)",
          "caption": "ภาพปกม็อดภาษาไทย Fears to Fathom - Norwood Hitchhike (กลัวที่จะหยั่งรู้ EP2)",
          "tag": "Cover"
        },
        {
          "src": "/mods/fears-to-fathom-norwood-hitchhike/gallery-01.webp",
          "alt": "หน้าจอหลักและโลโก้ภาษาไทย กลัวที่จะหยั่งรู้ — Fears to Fathom - Norwood Hitchhike",
          "caption": "หน้าจอหลักและโลโก้ภาษาไทย กลัวที่จะหยั่งรู้",
          "tag": "Title"
        },
        {
          "src": "/mods/fears-to-fathom-norwood-hitchhike/gallery-02.webp",
          "alt": "หน้าตั้งค่าภาษาไทย — Fears to Fathom - Norwood Hitchhike",
          "caption": "หน้าตั้งค่าภาษาไทย",
          "tag": "Settings"
        },
        {
          "src": "/mods/fears-to-fathom-norwood-hitchhike/gallery-03.webp",
          "alt": "ตัวอย่างซับไตเติลและบทสนทนาในเกม — Fears to Fathom - Norwood Hitchhike",
          "caption": "ตัวอย่างซับไตเติลและบทสนทนาในเกม",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped",
      "translatedLines": "581 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity (Mono + Doorstop)",
      "fileSize": "1.07 MB",
      "releasedAt": "26 พ.ย. 2026",
      "updatedAt": "26 พ.ย. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1763050/",
        "steamAppId": 1763050
      }
    ],
    "files": [
      {
        "id": "ftf-ep2-thai-v1-0",
        "fileName": "FTF_NorwoodHitchhike_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (EP2)",
        "version": "v1.0",
        "size": "1.07 MB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "ab3af078df38212bb7123049d9e87ca81df94023cabadad78aa74e647b2ddf04",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-ep2-v1.0/FTF_NorwoodHitchhike_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิดเข้าโฟลเดอร์ ThaiMod_EP2 นำ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของเกม",
        "backupUrl": "https://drive.google.com/file/d/1uiGFBMaLd5NgJAzYPRYga8i7CKauthqU/view?usp=sharing",
        "backupHost": "Google Drive"
      },
      {
        "id": "ftf-ep2-qol-v1-0",
        "fileName": "FTF_NorwoodHitchhike_DisplayQoL_v1.0.zip",
        "label": "ม็อดเสริม (ไม่บังคับ) — Display & Ultrawide 21:9 QoL (F10)",
        "optional": true,
        "version": "v1.0",
        "size": "859.6 KB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "ee7a0a210270f59608686def42f5990ada5eb924cbc1a3944c8df76cd8b6a1d9",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-ep2-v1.0/FTF_NorwoodHitchhike_DisplayQoL_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "ม็อดเสริมปรับความละเอียด โหมดไร้ขอบ (Borderless), True 21:9 Ultrawide UI และ FOV (กด F10 ในเกม) ใช้เดี่ยวหรือใช้ร่วมกับม็อดไทยได้ทันที",
        "backupUrl": "https://drive.google.com/file/d/1nv6SODck4plYHtTmcfH36OleDJKY6kHf/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Fears to Fathom - Norwood Hitchhike",
      "releaseDate": "6 ม.ค. 2022",
      "developers": [
        "Rayll"
      ],
      "publishers": [
        "Rayll"
      ],
      "genres": [
        "สยองขวัญ",
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "ตอน EP2 ในซีรีส์สยองขวัญจิตวิทยา Fears to Fathom สัมผัสเรื่องราวชวนขนลุกมุมมองบุคคลที่หนึ่งสไตล์เทป VHS",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Phenom II X4 965, 3.40 GHz / Intel Core i5-2300, 2.80 GHz"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 6 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "AMD Radeon™ HD 7730, NVIDIA GeForce® GT 640"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 7 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD FX-8350, 4.00 GHz / Intel Core i5-3470, 3.20 GHz"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Radeon RX 590, 8 GB / GeForce GTX 1060, 6 GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 7 GB"
        }
      ]
    }
  },
  {
    "slug": "fears-to-fathom-home-alone",
    "gameTitle": "Fears to Fathom - Home Alone",
    "thaiTitle": "Fears to Fathom - Home Alone ม็อดภาษาไทย (กลัวที่จะหยั่งรู้)",
    "shortDescription": "Fears to Fathom - Home Alone (กลัวที่จะหยั่งรู้) - ม็อดภาษาไทย 100% แปลครบ 203 ข้อความ พร้อมโลโก้ไทยและฟอนต์มีหัว 3 ชุด | AI Model : Gemini 4 Neon | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Fears to Fathom - Home Alone แปลครบ 203 ข้อความ (100%) ด้วยสำนวนภาษาไทยที่ลื่นไหลสมจริงในโทนภาพยนตร์สยองขวัญ พร้อมโลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” ในเกม แยกฟอนต์ไทยมีหัว 3 บทบาท (เมนู/ซับ, เอกสาร, แชทมือถือ) แก้สระลอย 100% และติดตั้งแบบไม่ทับไฟล์เกม",
    "features": [
      "แปลข้อความครบ 100% (203 ข้อความ) ครอบคลุมบทสนทนา แชทมือถือ เอกสาร อินโทร/บทส่งท้าย เมนู และปุ่มควบคุม",
      "โลโก้ภาษาไทย “กลัวที่จะหยั่งรู้” สไตล์ VHS ตรงตามต้นฉบับ พร้อมคงชื่อตอนภาษาอังกฤษ",
      "แยกฟอนต์ภาษาไทยแบบมีหัว 3 บทบาทชัดเจน (IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped) แก้สระลอยและวรรณยุกต์ซ้อน 100%",
      "ทำงานแบบ Non-Overwriting ไม่แก้ไฟล์ต้นฉบับเกม ลากวางใช้งานได้ทันทีและถอนการติดตั้งได้สะอาด 100%",
      "มีไฟล์เสริม Display & True 21:9 Ultrawide QoL Fix (กด F10 ตั้งค่าจอ/FOV) ให้ดาวน์โหลดใช้งานร่วมกันได้ในแท็บไฟล์"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ FTF_HomeAlone_ThaiMod_v1.0.zip จะพบโฟลเดอร์ ThaiMod_EP1",
      "เปิดเข้าไปในโฟลเดอร์ ThaiMod_EP1 แล้วนำไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของตัวเกม",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที (หากต้องการโหมดจอ Ultrawide 21:9 / ปรับ FOV ให้โหลดไฟล์ Display QoL ในแท็บไฟล์มาใช้ร่วมกันได้)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Fears to Fathom - Episode 1\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของเกม ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "IBM Plex Sans Thai Looped, Sarabun, Noto Sans Thai Looped (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "อินดี้",
      "เนื้อเรื่อง"
    ],
    "series": {
      "id": "fears-to-fathom",
      "name": "Fears to Fathom",
      "thaiName": "กลัวที่จะหยั่งรู้ (ซีรีส์สยองขวัญครบทุกตอน)",
      "description": "ซีรีส์สยองขวัญจิตวิทยาแบบตอนสั้นอิงจากเรื่องเล่าจริงของ Rayll ครบทั้ง 5 ตอนและ Season 2",
      "order": 1,
      "badgeLabel": "EP1"
    },
    "releasedOrder": "2026-11-26",
    "nexusDownloads": 5,
    "estimatedPriceThb": 0,
    "tags": [
      "แปลภาษาไทย 100%",
      "Fears to Fathom",
      "โลโก้ไทยในเกม",
      "ฟอนต์มีหัว 3 ชุด",
      "Steam PC"
    ],
    "seoKeywords": [
      "Fears to Fathom - Home Alone ม็อดไทย",
      "Fears to Fathom - Home Alone ม็อดภาษาไทย",
      "Fears to Fathom Home Alone แปลไทย",
      "Fears to Fathom ม็อดไทย",
      "กลัวที่จะหยั่งรู้ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/fearstofathomhomealone/mods/2",
    "media": {
      "header": "/mods/fears-to-fathom-home-alone/header.webp",
      "cover": "/mods/fears-to-fathom-home-alone/cover.webp",
      "ogImage": "/mods/fears-to-fathom-home-alone/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/fears-to-fathom-home-alone/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Fears to Fathom - Home Alone (กลัวที่จะหยั่งรู้ EP1)",
          "caption": "ภาพปกม็อดภาษาไทย Fears to Fathom - Home Alone (กลัวที่จะหยั่งรู้ EP1)",
          "tag": "Cover"
        },
        {
          "src": "/mods/fears-to-fathom-home-alone/gallery-01.webp",
          "alt": "ตัวอย่างหน้าจอเมนูและโลโก้ภาษาไทยในเกม — Fears to Fathom - Home Alone",
          "caption": "ตัวอย่างหน้าจอเมนูและโลโก้ภาษาไทยในเกม",
          "tag": "In-Game"
        },
        {
          "src": "/mods/fears-to-fathom-home-alone/gallery-02.webp",
          "alt": "ตัวอย่างข้อความและการตั้งค่าภาษาไทย — Fears to Fathom - Home Alone",
          "caption": "ตัวอย่างข้อความและการตั้งค่าภาษาไทย",
          "tag": "In-Game"
        },
        {
          "src": "/mods/fears-to-fathom-home-alone/gallery-03.webp",
          "alt": "ตัวอย่างซับไตเติลและบทสนทนาภาษาไทย — Fears to Fathom - Home Alone",
          "caption": "ตัวอย่างซับไตเติลและบทสนทนาภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "IBM Plex Sans Thai Looped / Sarabun / Noto Sans Thai Looped",
      "translatedLines": "203 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity (Mono + Doorstop)",
      "fileSize": "1.34 MB",
      "releasedAt": "26 พ.ย. 2026",
      "updatedAt": "26 พ.ย. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1671340/",
        "steamAppId": 1671340
      }
    ],
    "files": [
      {
        "id": "ftf-ep1-thai-v1-0",
        "fileName": "FTF_HomeAlone_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (EP1)",
        "version": "v1.0",
        "size": "1.34 MB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "e6ef04316a71e4e60fdfa061833bf2a84f163e6c7b94cdb741a5a30e0ae49a5e",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-ep1-v1.0/FTF_HomeAlone_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิดเข้าโฟลเดอร์ ThaiMod_EP1 นำ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของเกม",
        "backupUrl": "https://drive.google.com/file/d/1HMeRJ2iFkWnv5QVQlbiWCP7eFrn1cjT3/view?usp=sharing",
        "backupHost": "Google Drive"
      },
      {
        "id": "ftf-ep1-qol-v1-0",
        "fileName": "FTF_HomeAlone_DisplayQoL_v1.0.zip",
        "label": "ม็อดเสริม (ไม่บังคับ) — Display & Ultrawide 21:9 QoL (F10)",
        "optional": true,
        "version": "v1.0",
        "size": "859.6 KB",
        "uploadedAt": "26 พ.ย. 2026",
        "sha256": "d0024089a978f191b6312ef2965b830e195f228bce8fb80df9517ed0d5332532",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/ftf-ep1-v1.0/FTF_HomeAlone_DisplayQoL_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "ม็อดเสริมปรับความละเอียด โหมดไร้ขอบ (Borderless), True 21:9 Ultrawide UI และ FOV (กด F10 ในเกม) ใช้เดี่ยวหรือใช้ร่วมกับม็อดไทยได้ทันที",
        "backupUrl": "https://drive.google.com/file/d/1BvuA46tohuYOID29ED07LZn5eomTEl5p/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Fears to Fathom - Home Alone",
      "releaseDate": "2 ก.ค. 2021",
      "developers": [
        "Rayll"
      ],
      "publishers": [
        "Rayll"
      ],
      "genres": [
        "สยองขวัญ",
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "ตอน EP1 ในซีรีส์สยองขวัญจิตวิทยา Fears to Fathom สัมผัสเรื่องราวชวนขนลุกมุมมองบุคคลที่หนึ่งสไตล์เทป VHS",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ *",
          "value": "Windows 7 or later"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "2.6 GHz Quad Core or similar"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GeForce GTX 950 or Radeon HD 7970"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 4 GB"
        },
        {
          "label": "การ์ดเสียง",
          "value": "Yes"
        },
        {
          "label": "หมายเหตุเพิ่มเติม",
          "value": "Use microphone for enhanced experience"
        }
      ],
      "recommendedSpecs": []
    }
  },
  {
    "slug": "venus-vacation-prism-dead-or-alive-xtreme",
    "gameTitle": "Venus Vacation PRISM - DEAD OR ALIVE Xtreme",
    "thaiTitle": "Venus Vacation PRISM - DEAD OR ALIVE Xtreme ม็อดภาษาไทย",
    "shortDescription": "ม็อดแปลภาษาไทยสำหรับ Venus Vacation PRISM 100% แปลครบทั้งเนื้อเรื่อง แชท เมนู และชื่อชุด พร้อมโลโก้เกมภาษาไทย ฟอนต์ Mitr | Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Venus Vacation PRISM - DEAD OR ALIVE Xtreme เกลาสำนวนลื่นไหลเป็นธรรมชาติตามบุคลิกตัวละครทุกตัว คงคำลงท้ายภาษาญี่ปุ่น (ซัง / จัง / คุง / ท่าน) ตรงตามเสียงพากย์ต้นฉบับ พร้อมโลโก้หน้าหลักภาษาไทยแบบขยับครบ 277 เฟรม และฟอนต์ Mitr SDF ปรับจูนเฉพาะสำหรับ Katana Engine",
    "features": [
      "แปลภาษาไทยครบ 13,946 รายการ (จาก 14,475 บรรทัด) ครอบคลุมเนื้อเรื่องหลัก แชทสมาร์ทโฟน เมนู และชื่อชุดทั้งหมด",
      "โลโก้เกมภาษาไทย “วีนัส เวเคชัน - เดด ออร์ อะไลฟ์ เอ็กซ์ตรีม - ปริซึม” แทนที่ครบแอนิเมชัน 277 เฟรม",
      "ฟอนต์ไทย Mitr SDF ปรับพิกัดสระและวรรณยุกต์สำหรับ Katana Engine อ่านสบายตา ไม่มีสระลอย",
      "คงคำเรียกขานภาษาญี่ปุ่น (ซัง / จัง / คุง / ท่าน) และสรรพนามตรงตามเพศและบริบททุกตัวละคร",
      "แพ็กเกจสะอาด ปลอดภัย 100% ไม่มีไฟล์สคริปต์ (.bat / .exe) ลากวางทับใช้งานได้ทันที ไม่กระทบเซฟเกม"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ VenusVacationPRISM_ThaiMod_v1.0.zip",
      "นำโฟลเดอร์ archive และ fdata_package ไปวางทับลงในโฟลเดอร์หลักของเกม",
      "กดยืนยันวางทับทั้ง 4 ไฟล์ แล้วเปิดเกมเล่นเป็นภาษาไทยได้ทันที"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Venus Vacation PRISM - DEAD OR ALIVE Xtreme -\\",
    "uninstallNote": "เปิด Steam → คลิกขวาที่ตัวเกม → Properties → Installed Files → กด Verify integrity of game files ระบบจะคืนค่าไฟล์ต้นฉบับทั้ง 4 ไฟล์อัตโนมัติ",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Mitr (SIL Open Font License 1.1)"
      }
    ],
    "genres": [
      "จำลองสถานการณ์",
      "ผจญภัย",
      "เนื้อเรื่อง"
    ],
    "releasedOrder": "2026-11-24",
    "nexusDownloads": 80,
    "estimatedPriceThb": 660,
    "tags": [
      "แปลภาษาไทย 100%",
      "โลโก้ไทย 277 เฟรม",
      "Mitr SDF",
      "Katana Engine",
      "Steam PC"
    ],
    "seoKeywords": [
      "Venus Vacation PRISM - DEAD OR ALIVE Xtreme ม็อดไทย",
      "Venus Vacation PRISM ม็อดไทย",
      "Venus Vacation PRISM แปลไทย",
      "DEAD OR ALIVE Xtreme PRISM ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "featured": true,
    "media": {
      "header": "/mods/venus-vacation-prism/header.webp",
      "cover": "/mods/venus-vacation-prism/cover.webp",
      "ogImage": "/mods/venus-vacation-prism/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/venus-vacation-prism/gallery-01.webp",
          "alt": "ปกม็อดภาษาไทย Venus Vacation PRISM",
          "caption": "ภาพปกม็อดภาษาไทย",
          "tag": "Cover"
        },
        {
          "src": "/mods/venus-vacation-prism/gallery-02.webp",
          "alt": "ตัวอย่างม็อดภาษาไทยฉากคาเฟ่",
          "caption": "ตัวอย่างฉากคาเฟ่",
          "tag": "Showcase"
        },
        {
          "src": "/mods/venus-vacation-prism/gallery-03.webp",
          "alt": "หน้าหลักเกมและโลโก้ภาษาไทย",
          "caption": "หน้าหลักและโลโก้ภาษาไทย",
          "tag": "Title"
        },
        {
          "src": "/mods/venus-vacation-prism/gallery-04.webp",
          "alt": "เมนูตั้งค่าระบบภาษาไทย",
          "caption": "เมนูตั้งค่าระบบ",
          "tag": "Settings"
        },
        {
          "src": "/mods/venus-vacation-prism/gallery-05.webp",
          "alt": "โหมดถ่ายภาพชายหาด",
          "caption": "โหมดถ่ายภาพชายหาด",
          "tag": "Photo Mode"
        },
        {
          "src": "/mods/venus-vacation-prism/gallery-06.webp",
          "alt": "เมนูปรับค่ากล้องภาษาไทย",
          "caption": "เมนูปรับตั้งค่ากล้อง",
          "tag": "Camera"
        },
        {
          "src": "/mods/venus-vacation-prism/gallery-07.webp",
          "alt": "แชทสมาร์ทโฟนภาษาไทย",
          "caption": "แชทสมาร์ทโฟนและตัวเลือกบทสนทนา",
          "tag": "Chat"
        },
        {
          "src": "/mods/venus-vacation-prism/gallery-08.webp",
          "alt": "หน้าจอคัดเลือกภาพถ่าย",
          "caption": "หน้าจอคัดเลือกภาพถ่าย",
          "tag": "Gallery"
        },
        {
          "src": "/mods/venus-vacation-prism/gallery-09.webp",
          "alt": "โหมดถ่ายภาพคู่ริมสระ",
          "caption": "โหมดถ่ายภาพคู่",
          "tag": "Photo Mode"
        },
        {
          "src": "/mods/venus-vacation-prism/gallery-10.webp",
          "alt": "ตัวอย่างฟอนต์ Mitr SDF",
          "caption": "รายละเอียดฟอนต์ไทย Mitr SDF",
          "tag": "Font"
        },
        {
          "src": "/mods/venus-vacation-prism/gallery-11.webp",
          "alt": "ซับไตเติลบทสนทนาภายในห้อง",
          "caption": "ซับไตเติลบทสนทนา",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/venus-vacation-prism/gallery-12.webp",
          "alt": "ซับไตเติลบทสนทนาฉากชายหาด",
          "caption": "ซับไตเติลฉากชายหาด",
          "tag": "Dialogue"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Mitr SDF (ปรับพิกัดสระ Katana)",
      "translatedLines": "13,946 / 14,475 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Katana Engine",
      "fileSize": "82.0 MB",
      "releasedAt": "24 พ.ย. 2026",
      "updatedAt": "24 พ.ย. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3155730/Venus_Vacation_PRISM__DEAD_OR_ALIVE_Xtreme/",
        "steamAppId": 3155730
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5 / PS4)",
        "url": "https://store.playstation.com/en-th/search/venus%20vacation%20prism"
      }
    ],
    "files": [
      {
        "id": "vvp-v1-0",
        "fileName": "VenusVacationPRISM_ThaiMod_v1.0.zip",
        "label": "VenusVacationPRISM ThaiMod v1.0 (Main File)",
        "version": "v1.0",
        "size": "81.95 MB",
        "uploadedAt": "24 พ.ย. 2026",
        "sha256": "b35e7e7aa94baaabd9ce112200c44bc6084b840e619af78c69aadb76ed5076d0",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/vvp-v1.0/VenusVacationPRISM_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "นำโฟลเดอร์ archive และ fdata_package ไปวางทับในโฟลเดอร์หลักของเกม และกดยืนยันการแทนที่ไฟล์ทั้งหมด",
        "backupUrl": "https://drive.google.com/file/d/1cPwqsSi3ZWiqLzAw1sjABQgwx7AoSuxM/view?usp=sharing",
        "backupHost": "Google Drive",
        "knownNotice": "ไม่สามารถลง Nexus Mods ได้เนื่องจากไฟล์เอนจิน Katana (.lnk) ถูกระบบอัตโนมัติกักกัน จึงเปิดให้โหลดโดยตรงผ่านเว็บนี้ (ตัวอักษรขนาดเล็กมากบางจุดอาจมีตกบรรทัดบ้างเล็กน้อย)"
      }
    ],
    "fallbackSteam": {
      "name": "Venus Vacation PRISM - DEAD OR ALIVE Xtreme -",
      "releaseDate": "26 มี.ค. 2025",
      "developers": [
        "KOEI TECMO GAMES CO., LTD."
      ],
      "publishers": [
        "KOEI TECMO GAMES CO., LTD."
      ],
      "genres": [
        "ผจญภัย",
        "จำลองสถานการณ์"
      ],
      "shortDescription": "เกมโรแมนติกแอดเวนเจอร์เต็มรูปแบบภาคแรกในซีรีส์ DEAD OR ALIVE Xtreme สัมผัสเรื่องราวความรักและการถ่ายภาพบนเกาะวีนัสกับ 6 สาวสุดน่ารัก",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows® 10, Windows® 11 64bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-7400 or better, Ryzen 3 3200G or better"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GeForce GTX 1650（VRAM 4GB） or better, AMD Radeon RX 570（VRAM 4GB） or better"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "เครือข่าย",
          "value": "การเชื่อมต่ออินเทอร์เน็ตแบบบรอดแบนด์"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 32 GB"
        },
        {
          "label": "การ์ดเสียง",
          "value": "16-bit stereo with 48KHz playback"
        },
        {
          "label": "หมายเหตุเพิ่มเติม",
          "value": "SSD Recommended Based on &quot;Best Performance&quot; settings/type &quot;Bilinear&quot;/1280x720/30FPS *Frame rate may drop in certain situations"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows® 10, Windows® 11 64bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i7-8700 or better, AMD Ryzen 5 3600 XT or better"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce RTX2070（VRAM 8GB） or better, Radeon RX 5700 XT（VRAM 8GB） or better"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "เครือข่าย",
          "value": "การเชื่อมต่ออินเทอร์เน็ตแบบบรอดแบนด์"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 32 GB"
        },
        {
          "label": "การ์ดเสียง",
          "value": "16-bit stereo with 48KHz playback"
        },
        {
          "label": "หมายเหตุเพิ่มเติม",
          "value": "SSD Recommended Based on &quot;Standard&quot; settings/type &quot;AMD FSR 2&quot;/1920x1080/60FPS *Frame rate may drop in certain situations"
        }
      ]
    }
  },
  {
    "slug": "outbound",
    "gameTitle": "Outbound",
    "thaiTitle": "Outbound ม็อดภาษาไทย (เอาต์บาวด์)",
    "shortDescription": "ม็อดแปลภาษาไทย 100% สำหรับเกม Outbound (เอาต์บาวด์) แปลครบ 3,067 รายการ ทุกเมนู ภารกิจ บทสนทนา จดหมาย และไอเทม พร้อมโลโก้ภาษาไทยในเกม | Steam / Xbox Game Pass",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Outbound (เอาต์บาวด์) ครอบคลุมข้อความในเกมครบ 100% (3,067 รายการ) ทั้งเมนูหลัก การตั้งค่า ภารกิจ บทสนทนา จดหมาย ไอเทม ระบบคราฟต์ และพลังงานแสงอาทิตย์ พร้อมฟอนต์ “นิรมิต (Niramit)” ปรับจูน PUA เฉพาะสำหรับ Unity 6 และโลโก้ภาษาไทย “เอาต์บาวด์” ในกรอบหกเหลี่ยมลายพู่กันต้นฉบับ ทำงานผ่าน BepInEx 6 IL2CPP ไม่แตะไฟล์เดิมของเกมแม้แต่ไฟล์เดียว",
    "features": [
      "แปลครบ 100% (3,067 รายการ): เมนูหลัก, การตั้งค่า, ภารกิจหลัก/เสริม, บทสนทนา, จดหมาย, ชื่อไอเทม และระบบคราฟต์ทั้งหมด",
      "ฟอนต์ภาษาไทย “นิรมิต (Niramit)” พร้อมระบบจัดตำแหน่งสระ-วรรณยุกต์ (PUA) เฉพาะ Unity 6 ไม่มีสระลอยหรือซ้อนทับ",
      "โลโก้ภาษาไทยในเกม “เอาต์บาวด์” กรอบหกเหลี่ยมลายพู่กันตรงต้นฉบับ แทนที่ครบทุกหน้าจอ",
      "ปลอดภัย 100% ไม่ทับไฟล์ต้นฉบับของเกม (BepInEx 6 IL2CPP) ถอนการติดตั้งได้ทันที",
      "รองรับทั้ง Steam และ Xbox Game Pass (PC / WinGDK)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Outbound_Thai_Mod_v1.0.zip",
      "นำไฟล์และโฟลเดอร์ทั้งหมดข้างในไปวางไว้ในโฟลเดอร์หลักของตัวเกม (โฟลเดอร์ที่มี Outbound.exe หรือ gamelaunchhelper.exe)",
      "เปิดเข้าเกมตามปกติ (ครั้งแรกจะใช้เวลาเตรียมปลั๊กอิน ~10–20 วินาที ครั้งถัดไปเข้าได้เร็วปกติ)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Outbound\\ หรือ C:\\XboxGames\\Outbound\\Content\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, .doorstop_version, doorstop_config.ini รวมถึงโฟลเดอร์ BepInEx และ dotnet ออกจากโฟลเดอร์เกม ตัวเกมจะกลับเป็นต้นฉบับทันที",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Pro / Flash"
      },
      {
        "role": "Thai Font",
        "name": "Niramit & Mitr (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "จำลองสถานการณ์",
      "ผจญภัย",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "outbound",
      "metacriticScore": 64,
      "metacriticUrl": "https://www.metacritic.com/game/outbound/",
      "openCriticScore": 63,
      "openCriticTier": "Weak",
      "openCriticUrl": "https://opencritic.com/game/20234/outbound"
    },
    "releasedOrder": "2026-11-24",
    "nexusDownloads": 9,
    "estimatedPriceThb": 495,
    "tags": [
      "แปลภาษาไทย 100%",
      "โลโก้ไทยในเกม",
      "ฟอนต์ Niramit",
      "Unity 6",
      "Steam & Xbox"
    ],
    "seoKeywords": [
      "Outbound ม็อดไทย",
      "Outbound ม็อดภาษาไทย",
      "เอาต์บาวด์ ม็อดไทย",
      "Outbound แปลไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/outbound/mods/30",
    "media": {
      "header": "/mods/outbound/header.webp",
      "cover": "/mods/outbound/cover.webp",
      "ogImage": "/mods/outbound/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/outbound/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Outbound (เอาต์บาวด์)",
          "caption": "ภาพปกม็อดภาษาไทย Outbound (เอาต์บาวด์)",
          "tag": "Cover"
        },
        {
          "src": "/mods/outbound/gallery-01.webp",
          "alt": "หน้าจอหลักและโลโก้ภาษาไทย เอาต์บาวด์ — Outbound",
          "caption": "หน้าจอหลักและโลโก้ภาษาไทย เอาต์บาวด์",
          "tag": "Title"
        },
        {
          "src": "/mods/outbound/gallery-02.webp",
          "alt": "ตัวอย่างเมนูภาษาไทยฟอนต์นิรมิต — Outbound",
          "caption": "ตัวอย่างเมนูภาษาไทยฟอนต์นิรมิต",
          "tag": "Menu"
        },
        {
          "src": "/mods/outbound/gallery-03.webp",
          "alt": "ตัวอย่างภารกิจและบทสนทนาภาษาไทย — Outbound",
          "caption": "ตัวอย่างภารกิจและบทสนทนาภาษาไทย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/outbound/gallery-04.webp",
          "alt": "ตัวอย่างการคราฟต์และไอเทมภาษาไทย — Outbound",
          "caption": "ตัวอย่างการคราฟต์และไอเทมภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Pro / Flash",
      "fontUsed": "Niramit (PUA) / Mitr (โลโก้)",
      "translatedLines": "3,067 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 (IL2CPP + BepInEx 6)",
      "fileSize": "33.94 MB",
      "releasedAt": "24 พ.ย. 2026",
      "updatedAt": "24 พ.ย. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2681030/Outbound/",
        "steamAppId": 2681030
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-th/games/store/outbound/9p1v8t3d6j7r"
      },
      {
        "platform": "epic",
        "label": "Epic Games Store",
        "url": "https://store.epicgames.com/th/p/outbound"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/th-th/search/outbound"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch / Switch 2",
        "url": "https://www.nintendo.com/us/search/#q=Outbound"
      }
    ],
    "files": [
      {
        "id": "outbound-v1-0",
        "fileName": "Outbound_Thai_Mod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (Steam / Xbox Game Pass)",
        "version": "v1.0",
        "size": "33.94 MB",
        "uploadedAt": "24 พ.ย. 2026",
        "sha256": "441c255a83dcf8e8e0515e1736e0cc2b7da4ea5584da9bd0de974b6ef744b30c",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/outbound-v1.0/Outbound_Thai_Mod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำไฟล์และโฟลเดอร์ทั้งหมดไปวางในโฟลเดอร์หลักของตัวเกม (Steam หรือ XboxGames\\Outbound\\Content)",
        "backupUrl": "https://drive.google.com/file/d/1riyuveF3UisxHdV7YDm2xRBXss6OJWMm/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Outbound",
      "releaseDate": "11 พ.ค. 2026",
      "developers": [
        "Square Glade Games"
      ],
      "publishers": [
        "Square Glade Games"
      ],
      "genres": [
        "จำลองสถานการณ์",
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "ออกเดินทางใช้ชีวิตรถบ้านแคมป์เปอร์สุดอบอุ่น สร้างฐานเคลื่อนที่ ผลิตพลังงานสะอาด คราฟต์ของ และสำรวจธรรมชาติ",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10-64 bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i3 10100F | Ryzen 3 3100 or equivalent"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GTX 1050 | AMD RX 570 or equivalent"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 16 GB"
        },
        {
          "label": "การ์ดเสียง",
          "value": "DirectX Compatible Sound Card"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel i3-12100F | Ryzen 7 1700 or better"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA RTX 3060 | AMD RX 7600XT or better"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 16 GB"
        },
        {
          "label": "การ์ดเสียง",
          "value": "DirectX Compatible Sound Card"
        }
      ]
    }
  },
  {
    "slug": "farm-and-feast",
    "gameTitle": "Farm & Feast",
    "thaiTitle": "Farm & Feast ม็อดภาษาไทย (ฟาร์ม & ฟีสต์)",
    "shortDescription": "Farm & Feast (ฟาร์ม & ฟีสต์) - ม็อดภาษาไทย 100% แปลครบ 1,833 รายการ + 36 ภาพ | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Farm & Feast (รองรับ Patch 0.2.3) แปลและเกลาสำนวนภาษาไทยครบ 100% ครอบคลุมวัตถุดิบ เครื่องเทศ เมนูอาหาร เมล็ดพันธุ์ อุปกรณ์ร้าน ภารกิจ และรีวิวลูกค้า พร้อมเปลี่ยนสกุลเงินเป็นบาท (฿) ทั้งเกม โลโก้เกมภาษาไทย “ฟาร์ม & ฟีสต์” รองรับการพิมพ์ตั้งชื่อร้านภาษาไทย ฟอนต์ Mitr อ่านสบายตา และทำงานผ่าน BepInEx 6 แบบไม่ทับไฟล์เดิมของเกมแม้แต่ไฟล์เดียว",
    "features": [
      "แปลและเกลาสำนวนภาษาไทยครบ 100% (1,833 รายการ) รองรับตัวเกม Patch 0.2.3 ครบถ้วน",
      "แปลภาพป้าย ปุ่ม วัตถุ 3D ฉลากวัตถุดิบ และซองเมล็ดพันธุ์เป็นภาษาไทยรวม 36 ภาพ",
      "เปลี่ยนสกุลเงินจาก $ เป็นเงินบาท (฿) ทั้งเกม ครอบคลุมราคา ภารกิจ ป้ายจ้างพนักงาน ไอคอน HUD และแอนิเมชันเหรียญ 3 มิติ",
      "โลโก้เกมภาษาไทย “ฟาร์ม & ฟีสต์” พร้อมรองรับการพิมพ์ตั้งชื่อร้านอาหารภาษาไทยทั้งในเมนูและป้ายหน้าร้านจริง",
      "ฟอนต์ไทย Mitr แก้สระและวรรณยุกต์ทับซ้อนสมบูรณ์ พร้อมจัดระเบียบปุ่มจอย (PS / Xbox) ให้อยู่มุมขวาบนไม่บังตัวอักษร",
      "ไม่ทับไฟล์เดิมของเกมแม้แต่ไฟล์เดียว (100% Non-Overwriting) ผ่าน BepInEx 6 IL2CPP ถอนการติดตั้งได้ทันทีไม่กระทบเซฟเกม"
    ],
    "installSteps": [
      "เปิดโฟลเดอร์ไฟล์เกม (ใน Steam: คลิกขวาที่เกม Farm & Feast → Manage → Browse local files)",
      "แตกไฟล์ FarmAndFeast_TH_v1.2.zip แล้วเข้าไปในโฟลเดอร์ Mod_Files จากนั้นคัดลอกไฟล์และโฟลเดอร์ทั้งหมดข้างในไปวางในโฟลเดอร์หลักของเกม (ที่มีไฟล์ Farm & Feast.exe)",
      "เข้าเกมและตั้งค่าภาษาในเกมเป็น English (เข้าเกมครั้งแรกอาจรอ ~20–30 วินาทีเพื่อโหลดปลั๊กอิน)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Farm & Feast\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini, .doorstop_version และโฟลเดอร์ BepInEx, dotnet ออกจากโฟลเดอร์เกมได้ทันที ตัวเกมจะกลับเป็นต้นฉบับ 100%",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Mitr (SIL Open Font License 1.1)"
      }
    ],
    "genres": [
      "จำลองสถานการณ์",
      "อินดี้",
      "แคชชวล"
    ],
    "releasedOrder": "2026-11-22",
    "nexusDownloads": 538,
    "estimatedPriceThb": 279,
    "tags": [
      "แปลภาษาไทย 100%",
      "สกุลเงินบาท ฿",
      "ป้ายไทย 36 ภาพ",
      "Unity 6",
      "Steam PC"
    ],
    "seoKeywords": [
      "Farm & Feast ม็อดไทย",
      "Farm & Feast ม็อดภาษาไทย",
      "Farm & Feast แปลไทย",
      "ฟาร์ม & ฟีสต์ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/farmandfeast/mods/17",
    "featured": true,
    "media": {
      "header": "/mods/farm-and-feast/header.webp",
      "cover": "/mods/farm-and-feast/cover.webp",
      "ogImage": "/mods/farm-and-feast/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/farm-and-feast/gallery-01.webp",
          "alt": "ปกม็อดภาษาไทย Farm & Feast",
          "caption": "ภาพปกม็อดภาษาไทย Farm & Feast",
          "tag": "Cover"
        },
        {
          "src": "/mods/farm-and-feast/gallery-02.webp",
          "alt": "หน้าหลักเกมและโลโก้ภาษาไทย ฟาร์ม & ฟีสต์",
          "caption": "หน้าหลักเกมและโลโก้ภาษาไทย “ฟาร์ม & ฟีสต์”",
          "tag": "Title"
        },
        {
          "src": "/mods/farm-and-feast/gallery-03.webp",
          "alt": "ภาพการเล่นทำฟาร์มและ HUD เงินบาท",
          "caption": "หน้าจอทำฟาร์มและสกุลเงินบาท (฿)",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/farm-and-feast/gallery-04.webp",
          "alt": "หน้าต่างพิมพ์ตั้งชื่อร้านอาหารภาษาไทย",
          "caption": "รองรับการพิมพ์ตั้งชื่อร้านอาหารภาษาไทย",
          "tag": "Restaurant"
        },
        {
          "src": "/mods/farm-and-feast/gallery-05.webp",
          "alt": "ป้ายชื่อร้านอาหารภาษาไทยหน้าร้านจริง",
          "caption": "แสดงชื่อร้านภาษาไทยบนป้ายหน้าร้านจริง",
          "tag": "Store Sign"
        },
        {
          "src": "/mods/farm-and-feast/gallery-06.webp",
          "alt": "หน้าจัดการเมนูอาหารและราคาเงินบาท",
          "caption": "เมนูอาหารและราคาสกุลเงินบาท (฿)",
          "tag": "Menu"
        },
        {
          "src": "/mods/farm-and-feast/gallery-07.webp",
          "alt": "หน้าจัดการทีมพนักงานและอัปเกรด",
          "caption": "หน้าจัดการทีมพนักงานและอัปเกรดร้าน",
          "tag": "Team"
        },
        {
          "src": "/mods/farm-and-feast/gallery-08.webp",
          "alt": "รายการภารกิจและรางวัลเงินบาท",
          "caption": "รายการภารกิจภาษาไทยพร้อมรางวัลเงินบาท (฿)",
          "tag": "Quests"
        },
        {
          "src": "/mods/farm-and-feast/gallery-09.webp",
          "alt": "เมนูตั้งค่าระบบภาษาไทย",
          "caption": "เมนูตั้งค่ากราฟิกและระบบภาษาไทย",
          "tag": "Settings"
        }
      ]
    },
    "specs": {
      "version": "v1.2",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "Mitr (แก้สระ/วรรณยุกต์ PUA)",
      "translatedLines": "1,833 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 (IL2CPP)",
      "fileSize": "35.6 MB",
      "releasedAt": "19 พ.ย. 2026",
      "updatedAt": "6 ธ.ค. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "latestUpdate": {
      "version": "v1.2",
      "previousVersion": "v1.1",
      "dateIso": "2026-12-06",
      "dateLabel": "6 ธ.ค. 2026",
      "summary": "อัปเดตรองรับตัวเกม Patch 0.2.3 ครบทุกข้อความและ UI ใหม่"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/4521650/Farm__Feast/",
        "steamAppId": 4521650
      }
    ],
    "files": [
      {
        "id": "farm-and-feast-v1-2",
        "fileName": "FarmAndFeast_TH_v1.2.zip",
        "label": "Farm & Feast ThaiMod v1.2 (Patch 0.2.3)",
        "version": "v1.2",
        "size": "35.62 MB",
        "uploadedAt": "6 ธ.ค. 2026",
        "sha256": "d43ee19a59ff7a728ac1bcde7b976685c18416aba0470ab490654b504fe8186a",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/farm-and-feast-v1.2/FarmAndFeast_TH_v1.2.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "นำไฟล์ทั้งหมดในโฟลเดอร์ Mod_Files ไปวางในโฟลเดอร์หลักของเกมที่มีไฟล์ Farm & Feast.exe (รองรับ Patch 0.2.3)",
        "backupUrl": "https://drive.google.com/file/d/1b8AvVHZ3nbTkF__JYVHFo-nqFDMkV0SQ/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Farm & Feast",
      "releaseDate": "11 พ.ย. 2026",
      "developers": [
        "dummy dino"
      ],
      "publishers": [
        "dummy dino",
        "Gamersky Games"
      ],
      "genres": [
        "จำลองสถานการณ์",
        "อินดี้",
        "แคชชวล"
      ],
      "shortDescription": "ปลูกวัตถุดิบสด ๆ และบริหารร้านอาหารเล็ก ๆ ของคุณเอง วางแผนเมนูสด ๆ และทำให้ลูกค้ามีความสุข",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 or newer"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-7360U or better"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Intel UHD 630 or Better"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 5 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Ryzen 5600G"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GTX 1060 or better"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 5 GB"
        }
      ]
    }
  },
  {
    "slug": "control-im-not-coming-back",
    "gameTitle": "Control, I'm Not Coming Back",
    "thaiTitle": "Control, I'm Not Coming Back ม็อดภาษาไทย (ศูนย์ควบคุม... ผมจะไม่กลับไปแล้ว)",
    "shortDescription": "Control, I'm Not Coming Back - ม็อดภาษาไทย 100% แปลครบทุกบทสนทนา เมนู เครดิต และโลโก้เกมไทย (611 ข้อความ + 13 ชื่อตัวละคร) | AI Model : Gemini 4 Neon / Argon | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยสำหรับเกมอินดี้แนวไซไฟ-เนื้อเรื่อง Control, I'm Not Coming Back (“ศูนย์ควบคุม... ผมจะไม่กลับไปแล้ว”) แปลครบ 100% ทั้ง 611 ข้อความ + 13 ชื่อตัวละครและยานสำรวจ พร้อมโลโก้หน้าเมนูหลักภาษาไทยและฟอนต์ Chakra Petch ที่เข้ากับธีมหน้าจอสื่อสารอวกาศ แก้สระลอย 4 ระดับสมบูรณ์ เลือกภาษาไทยอัตโนมัติและทำงานแบบไม่ทับไฟล์เดิมของเกม",
    "features": [
      "แปลครบ 100% ทั้งเกม (611 ข้อความ + 13 ชื่อตัวละครและยานสำรวจ) ครอบคลุมเมนู การตั้งค่า เครดิต และบทสนทนาทั้งหมด",
      "โลโก้เกมภาษาไทย “ศูนย์ควบคุม — ผมจะไม่กลับไปแล้ว” แทนที่โลโก้หน้าเมนูหลักอย่างกลมกลืน",
      "ฟอนต์ Chakra Petch เข้าธีมจอสื่อสารอวกาศ ปรับแก้สระและวรรณยุกต์ไทย 4 ระดับ การตัดคำ และช่องไฟเรียบร้อย",
      "สลับเป็นภาษาไทยให้อัตโนมัติเมื่อเปิดเกมครั้งแรก และสลับกลับไปเล่นภาษาอื่นได้จากเมนูตั้งค่าตามปกติ",
      "ทำงานแบบ Non-Destructive ผ่าน Doorstop ไม่แก้ไขหรือทับไฟล์หลักของเกม"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Control_ImNotComingBack_ThaiMod_v1.0.zip",
      "นำไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางลงในโฟลเดอร์หลักของเกม (Steam)",
      "เปิดเกมเล่นเป็นภาษาไทยได้ทันที"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Control, I'm Not Coming Back\\",
    "uninstallNote": "ลบไฟล์ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ออกจากโฟลเดอร์หลักของเกมได้ทันที",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Argon"
      },
      {
        "role": "Thai Font",
        "name": "Chakra Petch (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "ผจญภัย",
      "อินดี้",
      "เนื้อเรื่อง"
    ],
    "releasedOrder": "2026-11-22",
    "nexusDownloads": 2,
    "estimatedPriceThb": 0,
    "tags": [
      "แปลภาษาไทย 100%",
      "เกมเล่นฟรี",
      "โลโก้ไทยในเกม",
      "ฟอนต์ Chakra Petch",
      "Steam PC"
    ],
    "seoKeywords": [
      "Control Im Not Coming Back ม็อดไทย",
      "Control, I'm Not Coming Back แปลไทย",
      "ศูนย์ควบคุม ผมจะไม่กลับไปแล้ว ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/controlimnotcomingback/mods/2",
    "media": {
      "header": "/mods/control-im-not-coming-back/header.webp",
      "cover": "/mods/control-im-not-coming-back/cover.webp",
      "ogImage": "/mods/control-im-not-coming-back/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/control-im-not-coming-back/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Control, I'm Not Coming Back (ศูนย์ควบคุม... ผมจะไม่กลับไปแล้ว)",
          "caption": "ภาพปกม็อดภาษาไทย Control, I'm Not Coming Back (ศูนย์ควบคุม... ผมจะไม่กลับไปแล้ว)",
          "tag": "Cover"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Argon",
      "fontUsed": "Chakra Petch (แก้สระลอย 4 ระดับ)",
      "translatedLines": "611 ข้อความ + 13 ชื่อตัวละคร (100%)",
      "coveragePercent": 100,
      "engine": "Unity 6 (Mono + Doorstop)",
      "fileSize": "859.1 KB",
      "releasedAt": "22 พ.ย. 2026",
      "updatedAt": "22 พ.ย. 2026",
      "supportedGamePlatform": "Steam (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/4515660/Control_Im_Not_Coming_Back/",
        "steamAppId": 4515660
      }
    ],
    "files": [
      {
        "id": "control-v1-0",
        "fileName": "Control_ImNotComingBack_ThaiMod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (Steam)",
        "version": "v1.0",
        "size": "859.1 KB",
        "uploadedAt": "22 พ.ย. 2026",
        "sha256": "57bc76786b65e2ae43836f87a3558147d96762ad1fe7d62ab18d60fb3da8c841",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/control-v1.0/Control_ImNotComingBack_ThaiMod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำ winhttp.dll, doorstop_config.ini และโฟลเดอร์ ThaiMod ไปวางในโฟลเดอร์หลักของตัวเกมบน Steam",
        "backupUrl": "https://drive.google.com/file/d/1mC-yHBt7tYyYVLIO16cfanUy_Dc-kT5A/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Control, I'm Not Coming Back",
      "releaseDate": "29 พ.ค. 2026",
      "developers": [
        "Desborde Games"
      ],
      "publishers": [
        "Desborde Games"
      ],
      "genres": [
        "ผจญภัย",
        "อินดี้",
        "เนื้อเรื่อง"
      ],
      "shortDescription": "เกมอินดี้แนวเล่าเรื่องไซไฟผ่านการสื่อสารวิทยุในห้วงอวกาศ (เปิดให้เล่นฟรีบน Steam)",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "i5-6300HQ"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GTX 560"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 500 MB"
        }
      ],
      "recommendedSpecs": []
    }
  },
  {
    "slug": "routine",
    "gameTitle": "ROUTINE",
    "thaiTitle": "ROUTINE ม็อดภาษาไทย (รูทีน)",
    "shortDescription": "ROUTINE - ม็อดภาษาไทย 100% แปลครบทุกเนื้อเรื่อง เมนู เทอร์มินัล CRT และซับไตเติล (1,543 ข้อความ) พร้อมลด Noise จอ CRT และโลโก้ไทยในเกม | AI Model : Gemini 4 Neon | Steam & Xbox",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับเกมสยองขวัญไซไฟ ROUTINE (รูทีน) แปลครบ 100% ทั้ง 1,543 ข้อความ ครอบคลุมเมนู การตั้งค่า ซับไตเติล บทพูด AI บันทึกเสียง อีเมล และเทอร์มินัล CRT พร้อมปรับจูนฟอนต์แยกหน้าจอ (IBM Plex Sans Thai Looped + Chakra Petch) และลด Noise/Scanline บนจอ CRT เพื่อให้อ่านภาษาไทยสบายตาขึ้นโดยยังคงบรรยากาศเรโทรไซไฟ พร้อมโลโก้ภาษาไทยในเกม",
    "features": [
      "แปลภาษาไทยครบ 100% ทั้งเกม (1,543 ข้อความ): เมนูหลัก, ซับไตเติล, บทพูด AI, บันทึกเสียง, อีเมล, ไดอารี่ และเทอร์มินัล CRT",
      "ฟอนต์ไทยคู่ปรับจูนแยกตามหน้าจอ: IBM Plex Sans Thai Looped (เอกสาร/ซับ/อีเมล) + Chakra Petch (เมนู/หัวข้อ)",
      "ปรับปรุงความคมชัดจอ CRT: ลด Noise, ขอบเบลอสี RGB และ Scanline ให้อ่านข้อความภาษาไทยได้ชัดสบายตา",
      "โลโก้เกมภาษาไทย “รูทีน (ROUTINE)” แสดงผลจริงภายในเกม",
      "ทำงานแบบแพตช์เสริมใน ~mods ไม่ทับไฟล์ต้นฉบับเกม รองรับทั้ง Steam และ Xbox Game Pass (PC)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ ROUTINE_Thai_Mod_v1.0.zip จะได้โฟลเดอร์ Routine",
      "ลากโฟลเดอร์ Routine ไปวางทับในโฟลเดอร์หลักของตัวเกม (Steam หรือ XboxGames\\Routine\\Content)",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที"
    ],
    "installPathExample": "Steam\\steamapps\\common\\ROUTINE\\ หรือ C:\\XboxGames\\Routine\\Content\\",
    "uninstallNote": "ลบไฟล์ Routine_TH_FontSplit_P.* (ทั้ง 3 ไฟล์) ออกจากโฟลเดอร์ Routine\\Content\\Paks\\~mods",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "IBM Plex Sans Thai Looped & Chakra Petch (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "ไซไฟ",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "routine",
      "metacriticScore": 79,
      "metacriticUrl": "https://www.metacritic.com/game/routine/",
      "openCriticScore": 79,
      "openCriticTier": "Strong",
      "openCriticUrl": "https://opencritic.com/game/19658/routine"
    },
    "releasedOrder": "2026-11-19",
    "nexusDownloads": 3,
    "estimatedPriceThb": 495,
    "tags": [
      "แปลภาษาไทย 100%",
      "โลโก้ไทยในเกม",
      "ปรับคมชัดจอ CRT",
      "Unreal Engine 5",
      "Steam & Xbox"
    ],
    "seoKeywords": [
      "ROUTINE ม็อดไทย",
      "ROUTINE ม็อดภาษาไทย",
      "ROUTINE แปลไทย",
      "รูทีน ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/routine/mods/21",
    "media": {
      "header": "/mods/routine/header.webp",
      "cover": "/mods/routine/cover.webp",
      "ogImage": "/mods/routine/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/routine/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย ROUTINE (รูทีน)",
          "caption": "ภาพปกม็อดภาษาไทย ROUTINE (รูทีน)",
          "tag": "Cover"
        },
        {
          "src": "/mods/routine/gallery-01.webp",
          "alt": "หน้าจอหลักและโลโก้ภาษาไทย รูทีน — ROUTINE",
          "caption": "หน้าจอหลักและโลโก้ภาษาไทย รูทีน",
          "tag": "Title"
        },
        {
          "src": "/mods/routine/gallery-02.webp",
          "alt": "ตัวอย่างหน้าจอเทอร์มินัล CRT ภาษาไทย — ROUTINE",
          "caption": "ตัวอย่างหน้าจอเทอร์มินัล CRT ภาษาไทย",
          "tag": "Terminal"
        },
        {
          "src": "/mods/routine/gallery-03.webp",
          "alt": "ตัวอย่างเมนูและการตั้งค่าภาษาไทย — ROUTINE",
          "caption": "ตัวอย่างเมนูและการตั้งค่าภาษาไทย",
          "tag": "Menu"
        },
        {
          "src": "/mods/routine/gallery-04.webp",
          "alt": "ตัวอย่างซับไตเติลและเอกสารในเกม — ROUTINE",
          "caption": "ตัวอย่างซับไตเติลและเอกสารในเกม",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/routine/gallery-05.webp",
          "alt": "ตัวอย่างบรรยากาศและข้อความภาษาไทย — ROUTINE",
          "caption": "ตัวอย่างบรรยากาศและข้อความภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon",
      "fontUsed": "IBM Plex Sans Thai Looped & Chakra Petch",
      "translatedLines": "1,543 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.5 (IoStore)",
      "fileSize": "602.1 KB",
      "releasedAt": "19 พ.ย. 2026",
      "updatedAt": "19 พ.ย. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/606160/ROUTINE/",
        "steamAppId": 606160
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-th/games/store/routine/9nq7k3x5r5x2"
      }
    ],
    "files": [
      {
        "id": "routine-v1-0",
        "fileName": "ROUTINE_Thai_Mod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% + ลด Noise CRT (Steam / Xbox)",
        "version": "v1.0",
        "size": "602.1 KB",
        "uploadedAt": "19 พ.ย. 2026",
        "sha256": "f8a44f7756bd9b9ba58b28bfcee6970e79e6dfb5a9efffd517a44bbdb8fdfa3d",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/routine-v1.0/ROUTINE_Thai_Mod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วลากโฟลเดอร์ Routine ไปวางทับในโฟลเดอร์หลักของตัวเกม (Steam หรือ XboxGames\\Routine\\Content)",
        "backupUrl": "https://drive.google.com/file/d/1Kk2Eu0ujN51R3l-yQMJLNghDCYUxgZW9/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "ROUTINE",
      "releaseDate": "4 ธ.ค. 2025",
      "developers": [
        "Lunar Software"
      ],
      "publishers": [
        "Raw Fury"
      ],
      "genres": [
        "สยองขวัญ",
        "ผจญภัย",
        "ไซไฟ"
      ],
      "shortDescription": "เกมสยองขวัญไซไฟมุมมองบุคคลที่หนึ่งบนฐานทัพดวงจันทร์สไตล์ยุค 80 ที่ถูกทิ้งร้าง เต็มไปด้วยบรรยากาศกดดันและจอ CRT",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-8600 / Ryzen 5 3600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Nvidia GeForce GTX 1060 / AMD Radeon RX 570"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 10 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-13600K / AMD Ryzen 5 7600X"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Nvidia GeForce RTX 2060 / Radeon RX 5700"
        }
      ]
    }
  },
  {
    "slug": "denshattack",
    "gameTitle": "Denshattack!",
    "thaiTitle": "Denshattack! ม็อดภาษาไทย (เดนชาแท็ก)",
    "shortDescription": "Denshattack! - ม็อดภาษาไทย 100% แปลครบทั้งบทสนทนา เมนู UI แฟนซีน และชื่อท่า (4,662 ข้อความ จากต้นฉบับญี่ปุ่น) | AI Model : Gemini 4 Hydrogen | Steam & Xbox Game Pass",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับเกมแอ็กชัน-ผาดโผนรถไฟสไตล์ญี่ปุ่น Denshattack! แปลครบทั้ง 4,662 ข้อความ (รวมบทสนทนา 2,349 บรรทัดแปลเทียบจากต้นฉบับญี่ปุ่น คุมสรรพนามและคำลงท้ายตามบุคลิกทุกตัวละคร) คงชื่อเฉพาะและชื่อแก๊งเท่ๆ ไว้ตามบริบท พร้อมฟอนต์ Chakra Petch ปรับ Vertical Metrics + ตัดคำภาษาไทยไม่ตกขอบ ทำงานแบบแพตช์เสริมใน ~mods รองรับทั้ง Steam และ Xbox Game Pass",
    "features": [
      "แปลครบ 100% (4,662 ข้อความ) รวมบทสนทนา 2,349 บรรทัดแปลอิงต้นฉบับภาษาญี่ปุ่น คุมบุคลิกและสรรพนามตัวละครครบถ้วน",
      "แปลครบทุกเมนู UI ร้านสติกเกอร์ แฟนซีน และชื่อท่าผาดโผน โดยคงชื่อแก๊ง/ชื่อเฉพาะสำคัญให้อ่านง่ายและเท่ตรงต้นฉบับ",
      "ฟอนต์ Chakra Petch ปรับแต่ง Vertical Metrics + Zero-Width Space (ZWSP) ตัดคำอัตโนมัติ ไม่มีสระลอยหรือโดนตัดขอบ",
      "ทำงานแบบ Patch Container (_P) ในโฟลเดอร์ ~mods ไม่ทับไฟล์หลักของเกม",
      "รองรับทั้ง Steam และ Xbox Game Pass (WinGDK)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Denshattack_Thai_Mod_v1.0.zip จะได้โฟลเดอร์ Denshattack_Proto",
      "นำโฟลเดอร์ Denshattack_Proto ไปวางทับลงในโฟลเดอร์หลักของตัวเกม (Steam หรือ XboxGames\\Denshattack!\\Content)",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Denshattack!\\ หรือ C:\\XboxGames\\Denshattack!\\Content\\",
    "uninstallNote": "ลบไฟล์ pakchunk99-DenshattackThai_P.* (ทั้ง 3 ไฟล์) ออกจากโฟลเดอร์ Denshattack_Proto\\Content\\Paks\\~mods",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Chakra Petch (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "แอ็กชัน",
      "ผจญภัย",
      "อาร์เคด"
    ],
    "critics": {
      "metacriticSlug": "denshattack",
      "metacriticScore": 88,
      "metacriticUrl": "https://www.metacritic.com/game/denshattack/",
      "openCriticScore": 87,
      "openCriticTier": "Mighty",
      "openCriticUrl": "https://opencritic.com/game/20193/denshattack"
    },
    "releasedOrder": "2026-11-18",
    "nexusDownloads": 6,
    "estimatedPriceThb": 359,
    "tags": [
      "แปลภาษาไทย 100%",
      "แปลจากญี่ปุ่น",
      "ฟอนต์ Chakra Petch",
      "Unreal Engine 5",
      "Steam & Xbox"
    ],
    "seoKeywords": [
      "Denshattack ม็อดไทย",
      "Denshattack ม็อดภาษาไทย",
      "Denshattack แปลไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/denshattack/mods/5",
    "media": {
      "header": "/mods/denshattack/header.webp",
      "cover": "/mods/denshattack/cover.webp",
      "ogImage": "/mods/denshattack/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/denshattack/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Denshattack!",
          "caption": "ภาพปกม็อดภาษาไทย Denshattack!",
          "tag": "Cover"
        },
        {
          "src": "/mods/denshattack/gallery-01.webp",
          "alt": "หน้าเมนูหลักภาษาไทยฟอนต์ Chakra Petch — Denshattack!",
          "caption": "หน้าเมนูหลักภาษาไทยฟอนต์ Chakra Petch",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/denshattack/gallery-02.webp",
          "alt": "ตัวอย่างบทสนทนาภาษาไทยแปลจากต้นฉบับญี่ปุ่น — Denshattack!",
          "caption": "ตัวอย่างบทสนทนาภาษาไทยแปลจากต้นฉบับญี่ปุ่น",
          "tag": "Dialogue"
        },
        {
          "src": "/mods/denshattack/gallery-03.webp",
          "alt": "ตัวอย่างร้านค้าสติกเกอร์และเมนูภาษาไทย — Denshattack!",
          "caption": "ตัวอย่างร้านค้าสติกเกอร์และเมนูภาษาไทย",
          "tag": "Shop"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Hydrogen",
      "fontUsed": "Chakra Petch (Vertical Metrics + ZWSP)",
      "translatedLines": "4,662 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.6 (IoStore)",
      "fileSize": "2.38 MB",
      "releasedAt": "18 พ.ย. 2026",
      "updatedAt": "18 พ.ย. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2524850/Denshattack/",
        "steamAppId": 2524850
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-th/search/games?q=Denshattack"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/th-th/search/denshattack"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch / Switch 2",
        "url": "https://www.nintendo.com/us/search/#q=Denshattack"
      }
    ],
    "files": [
      {
        "id": "denshattack-v1-0",
        "fileName": "Denshattack_Thai_Mod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (Steam / Xbox Game Pass)",
        "version": "v1.0",
        "size": "2.38 MB",
        "uploadedAt": "18 พ.ย. 2026",
        "sha256": "7674942b117d90cd2cb94cc537019e289135e6ba6be2c2f341cfa5e504a029ae",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/denshattack-v1.0/Denshattack_Thai_Mod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ Denshattack_Proto ไปวางทับในโฟลเดอร์หลักของเกม (Steam หรือ XboxGames\\Denshattack!\\Content)",
        "backupUrl": "https://drive.google.com/file/d/1MERfAU274LwSS9_vs_qB7CSE8FZajrx1/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Denshattack!",
      "releaseDate": "15 ก.ค. 2026",
      "developers": [
        "Undercoders"
      ],
      "publishers": [
        "Fireshine Games",
        "Boltray Games"
      ],
      "genres": [
        "แอ็กชัน",
        "ผจญภัย"
      ],
      "shortDescription": "ซิ่งรถไฟผาดโผนดริฟต์ตีลังกาข้ามญี่ปุ่นดิสโทเปียสไตล์อาร์เคดสุดมันส์",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-6600K (4 * 3500) or AMD Ryzen 3 2200G (4 * 3500)"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 12 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 1050 Ti (4096 MB) or AMD Radeon RX 570 (4096 MB)"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 8 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5-9600K (6 * 3700) or AMD Ryzen 5 1600 (6 * 3200)"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 1060 (6144 MB) or AMD Radeon RX 580 (8192 MB)"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 8 GB"
        }
      ]
    }
  },
  {
    "slug": "paw-patrol-dino-world",
    "gameTitle": "PAW Patrol™: Dino World",
    "thaiTitle": "PAW Patrol: Dino World ม็อดภาษาไทย",
    "shortDescription": "ม็อดแปลภาษาไทย 100% ครบทุกข้อความในเกม (1,506 รายการ) สำหรับเกม PAW Patrol™: Dino World ฟอนต์ Mitr อ่านง่ายสำหรับเด็กและครอบครัว | Steam & Xbox Game Pass",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% (1,506 รายการ ครบทั้ง 10 หมวด) สำหรับเกมผจญภัยครอบครัว PAW Patrol™: Dino World ใช้ภาษาไทยที่เป็นกันเอง อ่านสนุกเหมาะสำหรับเด็กและครอบครัว พร้อมฟอนต์ Mitr (Regular & Bold) ที่รองรับการเรนเดอร์สระและวรรณยุกต์ของ Unreal Engine 5 สมบูรณ์ แยกแพ็กเกจชัดเจนทั้งเวอร์ชัน Steam และ Xbox / PC Game Pass (WinGDK)",
    "features": [
      "แปลครบ 100% (1,506 รายการ / 10 หมวด): เมนูหลัก, การตั้งค่า, บทสนทนา, ภารกิจ, ระบบสอนเล่น, ความสำเร็จ และชื่อตัวละคร/สถานที่",
      "ฟอนต์ไทย Mitr (Regular & Bold) คมชัด อ่านง่าย สบายตา ไม่มีปัญหาสระลอยหรือกล่องสี่เหลี่ยม",
      "แยกไฟล์ให้เลือกโหลดตรงแพลตฟอร์มครบทั้ง Steam (388 KB) และ Xbox / PC Game Pass WinGDK (87.6 MB)"
    ],
    "installSteps": [
      "เลือกดาวน์โหลดไฟล์ให้ตรงแพลตฟอร์ม (Steam หรือ Xbox Game Pass) แล้วแตกไฟล์ ZIP จะได้โฟลเดอร์ PDW",
      "ลากโฟลเดอร์ PDW ไปวางรวม/ทับในโฟลเดอร์หลักของตัวเกม (Steam หรือ XboxGames\\PAW Patrol- Dino World\\Content) ได้ทันทีโดยไม่ต้องสร้างโฟลเดอร์เอง",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที (เวอร์ชัน Xbox แนะนำสำรองไฟล์ PDW-WinGDK.pak เดิมไว้ก่อน)"
    ],
    "installPathExample": "Steam: ...\\PAW Patrol Dino World\\PDW\\Content\\Paks\\~mods\\  |  Xbox: C:\\XboxGames\\PAW Patrol- Dino World\\Content\\PDW\\Content\\Paks\\",
    "uninstallNote": "Steam: ลบไฟล์ PDW_Thai_P.pak ออก | Xbox: นำไฟล์ PDW-WinGDK.pak ต้นฉบับที่สำรองไว้กลับมาวางทับ หรือกด Repair ในแอป Xbox",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Mitr (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "ครอบครัว",
      "ผจญภัย",
      "แอ็กชัน"
    ],
    "critics": {
      "metacriticSlug": "paw-patrol-dino-world",
      "metacriticScore": 76,
      "metacriticUrl": "https://www.metacritic.com/game/paw-patrol-dino-world/"
    },
    "releasedOrder": "2026-11-18",
    "nexusDownloads": 3,
    "estimatedPriceThb": 575.2,
    "tags": [
      "แปลภาษาไทย 100%",
      "เกมครอบครัว",
      "ฟอนต์ Mitr",
      "Unreal Engine 5",
      "Steam & Xbox"
    ],
    "seoKeywords": [
      "PAW Patrol Dino World ม็อดไทย",
      "PAW Patrol Dino World แปลไทย",
      "ขบวนการเจ้าตูบ ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/pawpatroldinoworld/mods/1",
    "media": {
      "header": "/mods/paw-patrol-dino-world/header.webp",
      "cover": "/mods/paw-patrol-dino-world/cover.webp",
      "ogImage": "/mods/paw-patrol-dino-world/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/paw-patrol-dino-world/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย PAW Patrol: Dino World",
          "caption": "ภาพปกม็อดภาษาไทย PAW Patrol: Dino World",
          "tag": "Cover"
        },
        {
          "src": "/mods/paw-patrol-dino-world/gallery-01.webp",
          "alt": "หน้าจอหลักเกม PAW Patrol: Dino World ภาษาไทย — PAW Patrol: Dino World",
          "caption": "หน้าจอหลักเกม PAW Patrol: Dino World ภาษาไทย",
          "tag": "Title"
        },
        {
          "src": "/mods/paw-patrol-dino-world/gallery-02.webp",
          "alt": "ตัวอย่างเมนูและฟอนต์ไทย Mitr — PAW Patrol: Dino World",
          "caption": "ตัวอย่างเมนูและฟอนต์ไทย Mitr",
          "tag": "Menu"
        },
        {
          "src": "/mods/paw-patrol-dino-world/gallery-03.webp",
          "alt": "ตัวอย่างบทสนทนาและภารกิจภาษาไทย — PAW Patrol: Dino World",
          "caption": "ตัวอย่างบทสนทนาและภารกิจภาษาไทย",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/paw-patrol-dino-world/gallery-04.webp",
          "alt": "ตัวอย่างคำแนะนำและระบบสอนเล่นภาษาไทย — PAW Patrol: Dino World",
          "caption": "ตัวอย่างคำแนะนำและระบบสอนเล่นภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Hydrogen",
      "fontUsed": "Mitr (Regular & Bold)",
      "translatedLines": "1,506 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5",
      "fileSize": "388 KB (Steam) / 87.6 MB (Xbox)",
      "releasedAt": "18 พ.ย. 2026",
      "updatedAt": "18 พ.ย. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3525790/PAW_Patrol_Dino_World/",
        "steamAppId": 3525790
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-th/search/games?q=PAW+Patrol+Dino+World"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5 / PS4)",
        "url": "https://store.playstation.com/th-th/search/paw%20patrol%20dino%20world"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch / Switch 2",
        "url": "https://www.nintendo.com/us/search/#q=PAW+Patrol+Dino+World"
      }
    ],
    "files": [
      {
        "id": "paw-steam-v1-0",
        "fileName": "PAW_Patrol_Dino_World_Thai_Steam_v1.0.zip",
        "label": "เวอร์ชัน Steam (PC Windows — ไฟล์เล็ก)",
        "version": "v1.0",
        "size": "387.9 KB",
        "uploadedAt": "18 พ.ย. 2026",
        "sha256": "f56612ceef57d7f75d70dece94acbb8b5eae4f5a54124122c9c439a0af36f064",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/paw-dino-v1.0/PAW_Patrol_Dino_World_Thai_Steam_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ PDW ไปวางรวมในโฟลเดอร์หลักของเกมบน Steam โดยไม่ต้องสร้างโฟลเดอร์ ~mods เพิ่มเติม",
        "backupUrl": "https://drive.google.com/file/d/1P-zpIbXr6fZ_Rx8DYv8UhQ04xsnPpTdx/view?usp=sharing",
        "backupHost": "Google Drive"
      },
      {
        "id": "paw-xbox-v1-0",
        "fileName": "PAW_Patrol_Dino_World_Thai_Xbox_v1.0.zip",
        "label": "เวอร์ชัน Xbox / PC Game Pass (WinGDK)",
        "version": "v1.0",
        "size": "87.61 MB",
        "uploadedAt": "18 พ.ย. 2026",
        "sha256": "39f6a60f8aeb670cd2fcf4f92d41d70d38aba1b6f44a679f20323076ac8aafde",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/paw-dino-v1.0/PAW_Patrol_Dino_World_Thai_Xbox_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วลากโฟลเดอร์ PDW ไปวางทับในโฟลเดอร์ Content ของเกมบน Xbox (แนะนำสำรอง PDW-WinGDK.pak เดิมไว้ก่อน)",
        "backupUrl": "https://drive.google.com/file/d/13bmBeintVLg6X0p-1ni7Z6NcMh9cYn15/view?usp=sharing",
        "backupHost": "Google Drive",
        "knownNotice": "ตัวเกมเวอร์ชัน Xbox (WinGDK) ไม่อ่านไฟล์ _P.pak แยก จึงต้องแพ็กเป็นไฟล์ PDW-WinGDK.pak เต็ม"
      }
    ],
    "fallbackSteam": {
      "name": "PAW Patrol™: Dino World",
      "releaseDate": "31 ก.ค. 2026",
      "developers": [
        "3DClouds"
      ],
      "publishers": [
        "Outright Games Ltd."
      ],
      "genres": [
        "ครอบครัว",
        "ผจญภัย"
      ],
      "shortDescription": "ร่วมผจญภัยช่วยเหล่าไดโนเสาร์บนเกาะไดโนเวิลด์ไปกับขบวนการเจ้าตูบ PAW Patrol",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-Bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Ryzen 3 3200G / Intel Core i3-10100"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "AMD Radeon R9 270 / Nvidia GTX 760"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 5 GB"
        },
        {
          "label": "การ์ดเสียง",
          "value": "DirectX Compatible Sound Card"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 64-Bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "AMD Ryzen 5 3600 / Intel Core i5-9600K"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "AMD Radeon RX 5700 XT / NVIDIA RTX 2070"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 10 GB"
        },
        {
          "label": "การ์ดเสียง",
          "value": "DirectX Compatible Sound Card"
        }
      ]
    }
  },
  {
    "slug": "forza-horizon-6",
    "gameTitle": "Forza Horizon 6",
    "thaiTitle": "Forza Horizon 6 ม็อดภาษาไทย (ซิ่งทะยาน สุดขอบฟ้า 6)",
    "shortDescription": "ม็อดแปลภาษาไทย Forza Horizon 6 ครบทั้งเมนู บทพูด ฟอนต์ไทย IBM Plex Sans Thai และโลโก้ภาษาไทยในเกม รองรับทั้ง Steam และ Xbox Game Pass (PC)",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Forza Horizon 6 แปลครอบคลุมทั้งหน้าเมนูหลัก การตั้งค่า บทสนทนา ซับไตเติล ภารกิจ และรายละเอียดรถ/การแต่งรถ คงชื่อรุ่นรถและคำศัพท์สากลบางส่วนตามบริบทเพื่อความเข้าใจง่าย พร้อมฟอนต์ Vector Font (IBM Plex Sans Thai) ครบ 4 น้ำหนัก และโลโก้ภาษาไทยในเกม (ซิ่งทะยาน สุดขอบฟ้า 6) รองรับทั้งเวอร์ชันตัวติดตั้งอัตโนมัติและแบบลากวาง",
    "features": [
      "แปลข้อความภายในเกม 47,072 รายการ ครบทั้ง 287 ไฟล์ (คงคำศัพท์เฉพาะ/ชื่อรุ่นรถภาษาอังกฤษตามบริบท 13,392 รายการ)",
      "ฟอนต์ไทย IBM Plex Sans Thai โครงสร้าง Vector Font สำหรับ ForzaTech ครบ 4 น้ำหนัก (Horizon_A–D) แก้สระลอยและวรรณยุกต์ซ้อน 100%",
      "โลโก้ชื่อเกมภาษาไทย “ซิ่งทะยาน สุดขอบฟ้า 6” ครบทั้งความละเอียดปกติและ Hi-Res",
      "เลือกโหลดได้ 2 แบบ: ตัวติดตั้งอัตโนมัติ (สำรองไฟล์และถอนติดตั้งคืนค่าเดิมด้วย SHA-256) หรือไฟล์แบบลากวางด้วยตนเอง",
      "รองรับทั้ง Steam และ Xbox Game Pass / Microsoft Store (PC) ไม่มีผลกระทบต่อเซฟเกม"
    ],
    "installSteps": [
      "ปิดเกม Forza Horizon 6 ให้เรียบร้อยก่อนดำเนินการ",
      "แบบตัวติดตั้ง (แนะนำ): แตกไฟล์ FH6_ThaiMod_v1.0_Setup.zip แล้วเปิด FH6_ThaiMod_Setup.exe เลือกโฟลเดอร์เกมและกดติดตั้ง (หรือเลือกโหลดไฟล์ FH6_ThaiMod.zip เพื่อวางทับโฟลเดอร์ media ด้วยตนเอง)",
      "เปิดเกมและตั้งค่าภาษาข้อความในเกมเป็น English เพื่อแสดงผลภาษาไทย"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Forza Horizon 6\\  หรือ  XboxGames\\Forza Horizon 6\\Content\\",
    "uninstallNote": "หากใช้ตัวติดตั้งให้เปิด FH6_ThaiMod_Setup.exe แล้วกด “ถอนติดตั้ง” เพื่อคืนไฟล์เดิมครบ 6 ไฟล์ด้วย SHA-256 หรือกด Verify ใน Steam / Xbox App",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Neon / Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "IBM Plex Sans Thai (SIL Open Font License 1.1)"
      }
    ],
    "genres": [
      "แข่งรถ",
      "จำลองสถานการณ์",
      "โอเพนเวิลด์"
    ],
    "series": {
      "id": "forza-horizon",
      "name": "Forza Horizon",
      "thaiName": "ซิ่งทะยาน สุดขอบฟ้า (ซีรีส์ Forza Horizon)",
      "order": 6,
      "badgeLabel": "ภาค 6",
      "description": "ซีรีส์เกมแข่งรถโอเพนเวิลด์ระดับตำนานจาก Playground Games"
    },
    "critics": {
      "metacriticSlug": "forza-horizon-6",
      "metacriticScore": 90,
      "metacriticUrl": "https://www.metacritic.com/game/forza-horizon-6/",
      "openCriticScore": 91,
      "openCriticTier": "Mighty",
      "openCriticUrl": "https://opencritic.com/game/19996/forza-horizon-6"
    },
    "releasedOrder": "2026-11-16",
    "nexusDownloads": 20,
    "estimatedPriceThb": 1499.25,
    "tags": [
      "แปลภาษาไทย",
      "Steam & Xbox",
      "ตัวติดตั้ง / ลากวาง",
      "ForzaTech",
      "IBM Plex Sans Thai"
    ],
    "seoKeywords": [
      "Forza Horizon 6 ม็อดไทย",
      "Forza Horizon 6 ม็อดภาษาไทย",
      "Forza Horizon 6 แปลไทย",
      "ซิ่งทะยาน สุดขอบฟ้า 6 ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/forzahorizon6/mods/2102",
    "featured": true,
    "trending": true,
    "media": {
      "header": "/mods/forza-horizon-6/header.webp",
      "cover": "/mods/forza-horizon-6/cover.webp",
      "ogImage": "/mods/forza-horizon-6/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/forza-horizon-6/gallery-01.webp",
          "alt": "ปกม็อดภาษาไทย Forza Horizon 6 ซากุระ",
          "caption": "ภาพปกม็อดภาษาไทย",
          "tag": "Cover"
        },
        {
          "src": "/mods/forza-horizon-6/gallery-02.webp",
          "alt": "ภาพโปรโมตจุดเด่นม็อดภาษาไทย Forza Horizon 6",
          "caption": "สรุปจุดเด่นม็อดภาษาไทย",
          "tag": "Showcase"
        },
        {
          "src": "/mods/forza-horizon-6/gallery-03.webp",
          "alt": "หน้าหลักเกม Forza Horizon 6 โลโก้ภาษาไทย",
          "caption": "โลโก้ภาษาไทยในเกม (ซิ่งทะยาน สุดขอบฟ้า 6)",
          "tag": "Title"
        },
        {
          "src": "/mods/forza-horizon-6/gallery-04.webp",
          "alt": "เมนูหลักและแผนที่โลกภาษาไทย Forza Horizon 6",
          "caption": "เมนูหลักและแผนที่โลกภาษาไทย",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/forza-horizon-6/gallery-05.webp",
          "alt": "หน้าอัปเดตซีรีส์และกิจกรรมภาษาไทย",
          "caption": "หน้าอัปเดตซีรีส์และไฮไลต์",
          "tag": "Festival"
        },
        {
          "src": "/mods/forza-horizon-6/gallery-06.webp",
          "alt": "เมนูโหมดการแข่งขันภาษาไทย",
          "caption": "โหมดแข่งขัน Street Race / Drift Attack / Drag Meet",
          "tag": "Events"
        },
        {
          "src": "/mods/forza-horizon-6/gallery-07.webp",
          "alt": "เมนูตั้งค่ากราฟิกภาษาไทย Forza Horizon 6",
          "caption": "เมนูตั้งค่ากราฟิกและระบบ",
          "tag": "Settings"
        },
        {
          "src": "/mods/forza-horizon-6/gallery-08.webp",
          "alt": "หน้ารายละเอียดรถและค่าสเปกภาษาไทย",
          "caption": "ข้อมูลรถและสเปกสมรรถนะภาษาไทย",
          "tag": "Garage"
        },
        {
          "src": "/mods/forza-horizon-6/gallery-09.webp",
          "alt": "หน้าร้านค้าและแพ็กเสริมภาษาไทย",
          "caption": "ร้านค้าและรายละเอียดแพ็กเสริม",
          "tag": "Store UI"
        },
        {
          "src": "/mods/forza-horizon-6/gallery-10.webp",
          "alt": "ภาพการขับขี่และชื่อภูมิภาคภาษาไทย",
          "caption": "การขับขี่และชื่อภูมิภาคในเกม",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/forza-horizon-6/gallery-11.webp",
          "alt": "ภาพการขับขี่บนถนนภูเขาและป้ายกิจกรรมภาษาไทย",
          "caption": "ป้ายกิจกรรมและ HUD ภาษาไทย",
          "tag": "HUD"
        },
        {
          "src": "/mods/forza-horizon-6/gallery-12.webp",
          "alt": "หน้าแต่งตัวละครภาษาไทย",
          "caption": "เมนูแต่งตัวละครภาษาไทย",
          "tag": "Customize"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Neon / Hydrogen",
      "fontUsed": "IBM Plex Sans Thai (Vector Font 4 น้ำหนัก)",
      "translatedLines": "47,072 ข้อความ (คงคำอังกฤษ 13,392 ข้อความ)",
      "coveragePercent": 100,
      "engine": "ForzaTech Engine",
      "fileSize": "143.3 MB / 160.8 MB",
      "releasedAt": "16 พ.ย. 2026",
      "updatedAt": "24 พ.ย. 2026",
      "supportedGamePlatform": "Steam / Xbox (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2483190/Forza_Horizon_6/",
        "steamAppId": 2483190
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-th/games/store/forza-horizon-6/9NR1R1XWLCNB"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/th-th/search/forza%20horizon%206"
      }
    ],
    "files": [
      {
        "id": "fh6-setup-v1-0",
        "fileName": "FH6_ThaiMod_v1.0_Setup.zip",
        "label": "เวอร์ชันตัวติดตั้งอัตโนมัติ (แนะนำ — Steam & Xbox Game Pass)",
        "version": "v1.0",
        "size": "143.34 MB",
        "uploadedAt": "24 พ.ย. 2026",
        "sha256": "c1f992c2e668b0a492ffb748837c8986660ab2a3d6c65123cc85113da02b5127",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/fh6-v1.0/FH6_ThaiMod_v1.0_Setup.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วเปิด FH6_ThaiMod_Setup.exe เลือกโฟลเดอร์เกมแล้วกดติดตั้ง (หรือถอนติดตั้ง) ได้ทันที",
        "backupUrl": "https://drive.google.com/file/d/1Ux3eGjAVnziVOq3vn5yA25-py_6td1OB/view?usp=sharing",
        "backupHost": "Google Drive",
        "knownNotice": "เวอร์ชันนี้ลง Nexus Mods ไม่ได้เนื่องจากเป็นไฟล์ EXE จึงเปิดให้โหลดโดยตรงผ่านเว็บนี้"
      },
      {
        "id": "fh6-manual-v1-0",
        "fileName": "FH6_ThaiMod.zip",
        "label": "เวอร์ชันลากวางด้วยตนเอง (Manual Drag & Drop)",
        "version": "v1.0",
        "size": "160.80 MB",
        "uploadedAt": "16 พ.ย. 2026",
        "sha256": "c227d3d7fa6aa8fa5879692dccfa1c59be8a800902f97cb8a7dd29bc449acabf",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/fh6-v1.0/FH6_ThaiMod.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ media ไปวางทับในโฟลเดอร์หลักของเกม (Steam หรือ XboxGames\\Forza Horizon 6\\Content)",
        "backupUrl": "https://drive.google.com/file/d/1BFpNUIhNQm1GwXhdNVGdynUu6CEr3-JD/view?usp=sharing",
        "backupHost": "Google Drive",
        "knownNotice": "เวอร์ชันนี้ลง Nexus Mods ไม่ได้เนื่องจากโครงสร้างไฟล์ของเกมเป็น .zip ซ้อน .zip จึงเปิดให้โหลดโดยตรงผ่านเว็บนี้"
      }
    ],
    "fallbackSteam": {
      "name": "Forza Horizon 6",
      "releaseDate": "18 พ.ค. 2026",
      "developers": [
        "Playground Games"
      ],
      "publishers": [
        "Xbox Game Studios"
      ],
      "genres": [
        "แข่งรถ",
        "จำลองสถานการณ์",
        "โอเพนเวิลด์"
      ],
      "shortDescription": "ออกสำรวจภูมิทัศน์อันงดงามของประเทศญี่ปุ่นในเทศกาล Horizon พร้อมรถให้สะสมและปรับแต่งกว่าหลายร้อยคัน",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 22H2 (version 19045) or higher"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel i5-8400 OR AMD Ryzen 5 1600"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Nvidia GTX 1650 OR AMD RX 6500 XT OR Intel Arc A380"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "เครือข่าย",
          "value": "การเชื่อมต่ออินเทอร์เน็ตแบบบรอดแบนด์"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 167 GB"
        },
        {
          "label": "หมายเหตุเพิ่มเติม",
          "value": "SSD Required"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 22H2 (version 19045) or higher"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel i5-12400F OR AMD Ryzen 5 5600X"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA RTX 3060 Ti OR AMD RX 6700 XT OR Intel Arc A580"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "เครือข่าย",
          "value": "การเชื่อมต่ออินเทอร์เน็ตแบบบรอดแบนด์"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 167 GB"
        },
        {
          "label": "หมายเหตุเพิ่มเติม",
          "value": "SSD Required"
        }
      ]
    }
  },
  {
    "slug": "aphelion",
    "gameTitle": "Aphelion",
    "thaiTitle": "Aphelion ม็อดภาษาไทย (ห้วงไกลตะวัน)",
    "shortDescription": "Aphelion (ห้วงไกลตะวัน) - ม็อดแปลภาษาไทยสมบูรณ์ แปลครบทั้งเนื้อเรื่อง บทสนทนา เมนู อินเทอร์เฟซ ไฟล์บันทึก และโลโก้ภาษาไทยในเกม | AI Model : Gemini 4 Hydrogen | Steam & Xbox Game Pass",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับเกมผจญภัยไซไฟจาก DON'T NOD เรื่อง Aphelion (“ห้วงไกลตะวัน”) แปลครบทั้งเนื้อเรื่อง บทสนทนา ซับไตเติล เมนู และไฟล์บันทึก พร้อมฟอนต์ Chakra Petch ตัดคำภาษาไทยอัตโนมัติซิงก์เวลาตรงเสียงพากย์ และโลโก้เกมภาษาไทย “ห้วงไกลตะวัน” ทั้งหน้าเมนูหลัก โหมดถ่ายภาพ และเครดิต รองรับทั้ง Steam และ Xbox / PC Game Pass",
    "features": [
      "แปลภาษาไทยครบทุกหมวด: เนื้อเรื่องหลัก, บทสนทนาซับไตเติล, เมนู UI, อินเทอร์เฟซ และไฟล์บันทึกทั้งหมด",
      "โลโก้เกมภาษาไทย “ห้วงไกลตะวัน” แสดงผลทั้งหน้าเมนูหลัก โหมดถ่ายภาพ และหน้าเครดิต",
      "ฟอนต์ภาษาไทย Chakra Petch อ่านสบายตา พร้อมตัดคำภาษาไทยและซิงก์เวลาซับไตเติลตรงเสียงพากย์",
      "ทำงานผ่านโฟลเดอร์ ~mods (Unreal Engine 5.5 IoStore) รองรับทั้ง Steam และ Xbox / PC Game Pass"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Aphelion_Thai_Mod.zip จะได้โฟลเดอร์ PIO",
      "คัดลอกโฟลเดอร์ PIO ไปวางทับลงในโฟลเดอร์หลักของตัวเกม (Steam หรือ C:\\XboxGames\\Aphelion\\Content)",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Aphelion\\ หรือ C:\\XboxGames\\Aphelion\\Content\\",
    "uninstallNote": "ลบไฟล์ pakchunk99-AphelionThai_P.* ทั้ง 3 ไฟล์ใน PIO\\Content\\Paks\\~mods\\ (หากต้องการคืนภาพ Splash ให้กด Verify / Repair)",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Hydrogen"
      },
      {
        "role": "Thai Font",
        "name": "Chakra Petch (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "ผจญภัย",
      "ไซไฟ",
      "แอ็กชัน",
      "เนื้อเรื่อง"
    ],
    "critics": {
      "metacriticSlug": "aphelion",
      "metacriticScore": 64,
      "metacriticUrl": "https://www.metacritic.com/game/aphelion/",
      "openCriticScore": 67,
      "openCriticTier": "Fair",
      "openCriticUrl": "https://opencritic.com/game/20233/aphelion"
    },
    "releasedOrder": "2026-11-15",
    "nexusDownloads": 12,
    "estimatedPriceThb": 1012,
    "tags": [
      "แปลภาษาไทย 100%",
      "โลโก้ไทยในเกม",
      "ฟอนต์ Chakra Petch",
      "Unreal Engine 5",
      "Steam & Xbox"
    ],
    "seoKeywords": [
      "Aphelion ม็อดไทย",
      "Aphelion ม็อดภาษาไทย",
      "ห้วงไกลตะวัน ม็อดไทย",
      "Aphelion แปลไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/aphelion/mods/7",
    "media": {
      "header": "/mods/aphelion/header.webp",
      "cover": "/mods/aphelion/cover.webp",
      "ogImage": "/mods/aphelion/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/aphelion/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Aphelion (ห้วงไกลตะวัน)",
          "caption": "ภาพปกม็อดภาษาไทย Aphelion (ห้วงไกลตะวัน)",
          "tag": "Cover"
        },
        {
          "src": "/mods/aphelion/gallery-01.webp",
          "alt": "หน้าจอหลักและโลโก้ภาษาไทย ห้วงไกลตะวัน — Aphelion",
          "caption": "หน้าจอหลักและโลโก้ภาษาไทย ห้วงไกลตะวัน",
          "tag": "Title"
        },
        {
          "src": "/mods/aphelion/gallery-02.webp",
          "alt": "ตัวอย่างซับไตเติลและเมนูภาษาไทย — Aphelion",
          "caption": "ตัวอย่างซับไตเติลและเมนูภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Hydrogen",
      "fontUsed": "Chakra Petch (ตัดคำอัตโนมัติ)",
      "translatedLines": "แปลครบทั้งเกม (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.5 (IoStore)",
      "fileSize": "5.92 MB",
      "releasedAt": "15 พ.ย. 2026",
      "updatedAt": "15 พ.ย. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1966410/Aphelion/",
        "steamAppId": 1966410
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-th/search/games?q=Aphelion"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5)",
        "url": "https://store.playstation.com/th-th/search/aphelion"
      }
    ],
    "files": [
      {
        "id": "aphelion-v1-0",
        "fileName": "Aphelion_Thai_Mod.zip",
        "label": "ม็อดแปลภาษาไทย 100% (Steam / Xbox Game Pass)",
        "version": "v1.0",
        "size": "5.92 MB",
        "uploadedAt": "15 พ.ย. 2026",
        "sha256": "8d95babe4348f98a5856a49c491f3e4d7bb32b4602dcd27292b01d022ba18f7c",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/aphelion-v1.0/Aphelion_Thai_Mod.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ PIO ไปวางทับในโฟลเดอร์หลักของตัวเกม (Steam หรือ XboxGames\\Aphelion\\Content)",
        "backupUrl": "https://drive.google.com/file/d/1ykqf9SyvCkSEediX2SzoHH8-t6YKj2li/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Aphelion",
      "releaseDate": "28 เม.ย. 2026",
      "developers": [
        "DON'T NOD"
      ],
      "publishers": [
        "DON'T NOD"
      ],
      "genres": [
        "ผจญภัย",
        "ไซไฟ",
        "แอ็กชัน"
      ],
      "shortDescription": "ออกสำรวจดาวเคราะห์น้ำแข็งสุดขอบระบบสุริยะในเกมผจญภัยไซไฟเน้นเนื้อเรื่องจาก DON'T NOD",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i7-8700K / AMD Ryzen 5 1600X"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce GTX 1060 6 GB / AMD Radeon RX 5600 XT 6 GB / Intel Arc A380 6 GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 55 GB"
        },
        {
          "label": "หมายเหตุเพิ่มเติม",
          "value": "SSD required. Minimum specs allow for 1080p 30FPS low settings gameplay. Requires a 64-bit processor and operating system"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i7-12700K / AMD Ryzen 7 5800X"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA GeForce RTX 3060 Ti 8 GB / AMD Radeon RX 6800 XT 16 GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 55 GB"
        },
        {
          "label": "หมายเหตุเพิ่มเติม",
          "value": "SSD required Requires a 64-bit processor and operating system"
        }
      ]
    }
  },
  {
    "slug": "terrible-lizards",
    "gameTitle": "Terrible Lizards",
    "thaiTitle": "Terrible Lizards ม็อดภาษาไทย (กิ้งก่า สยอง)",
    "shortDescription": "Terrible Lizards — ม็อดแปลภาษาไทย 100% (กิ้งก่า สยอง) แปลครบ 2,787 ข้อความ พร้อมปุ่มสลับโหมดภาษาไทย/อังกฤษในเกม | AI Model : Gemini 4 Hydrogen | Steam & Xbox Game Pass",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์สำหรับ Terrible Lizards (กิ้งก่า สยอง) แปลครบ 100% ทั้ง 2,787 ข้อความ ครอบคลุมเมนู UI บทสนทนา บันทึกเอกสาร และระบบเกมทั้งหมด พิเศษด้วยตัวเลือกสลับโหมดภาษาไทย/อังกฤษได้ทันทีในเมนูตั้งค่าเกม พร้อมชุดฟอนต์ Niramit, Chakra Petch และ Roboto Mono แพ็กแบบไฟล์เสริมใน ~mods รองรับทั้ง Steam และ Xbox / PC Game Pass",
    "features": [
      "แปลครบ 100% (2,787 / 2,787 ข้อความ): เมนู UI, ระบบเกม, บทสนทนา และบันทึกเอกสารทั้งหมด",
      "มีสวิตช์สลับโหมดม็อดภาษาไทย / ภาษาอังกฤษต้นฉบับ ได้โดยตรงจากเมนูตั้งค่าภายในเกม",
      "ชุดฟอนต์ฟรีถูกลิขสิทธิ์ 100% (SIL OFL 1.1): Niramit, Chakra Petch และ Roboto Mono",
      "แพ็กแบบ Patch (_P) ในโฟลเดอร์ ~mods ไม่มีไฟล์ .ini ทับคอนฟิกเกม รองรับทั้ง Steam และ Xbox Game Pass (WinGDK)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ TerribleLizards_Thai_Mod.zip แล้วเปิดเข้าโฟลเดอร์ TerribleLizards_Thai_P จะพบโฟลเดอร์ terrible_lizards",
      "ลากโฟลเดอร์ terrible_lizards ไปวางรวมในโฟลเดอร์หลักของเกม (Steam หรือ XboxGames\\Terrible Lizards\\Content)",
      "เข้าเกมเล่นเป็นภาษาไทยได้ทันที (สามารถสลับไทย/อังกฤษได้ในหน้าตั้งค่า)"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Terrible Lizards\\ หรือ C:\\XboxGames\\Terrible Lizards\\Content\\",
    "uninstallNote": "ลบไฟล์ TerribleLizards_Thai_P.pak, .utoc และ .ucas ออกจากโฟลเดอร์ terrible_lizards\\Content\\Paks\\~mods",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Hydrogen"
      },
      {
        "role": "Thai Fonts",
        "name": "Niramit, Chakra Petch & Roboto Mono (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "แอ็กชัน",
      "ผจญภัย",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "terrible-lizards",
      "metacriticScore": 75,
      "metacriticUrl": "https://www.metacritic.com/game/terrible-lizards/",
      "openCriticScore": 69,
      "openCriticTier": "Fair",
      "openCriticUrl": "https://opencritic.com/game/21613/terrible-lizards"
    },
    "releasedOrder": "2026-11-14",
    "nexusDownloads": 14,
    "estimatedPriceThb": 459,
    "tags": [
      "แปลภาษาไทย 100%",
      "สลับไทย/อังกฤษในเกม",
      "Unreal Engine 5",
      "Steam & Xbox"
    ],
    "seoKeywords": [
      "Terrible Lizards ม็อดไทย",
      "Terrible Lizards ม็อดภาษาไทย",
      "กิ้งก่า สยอง ม็อดไทย",
      "Terrible Lizards แปลไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/terriblelizards/mods/8",
    "media": {
      "header": "/mods/terrible-lizards/header.webp",
      "cover": "/mods/terrible-lizards/cover.webp",
      "ogImage": "/mods/terrible-lizards/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/terrible-lizards/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Terrible Lizards (กิ้งก่า สยอง)",
          "caption": "ภาพปกม็อดภาษาไทย Terrible Lizards (กิ้งก่า สยอง)",
          "tag": "Cover"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Hydrogen",
      "fontUsed": "Niramit / Chakra Petch / Roboto Mono",
      "translatedLines": "2,787 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.4 (IoStore)",
      "fileSize": "1.29 MB",
      "releasedAt": "14 พ.ย. 2026",
      "updatedAt": "14 พ.ย. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2920220/Terrible_Lizards/",
        "steamAppId": 2920220
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-th/search/games?q=Terrible+Lizards"
      }
    ],
    "files": [
      {
        "id": "terrible-lizards-v1-0",
        "fileName": "TerribleLizards_Thai_Mod.zip",
        "label": "ม็อดแปลภาษาไทย 100% (Steam / Xbox Game Pass)",
        "version": "v1.0",
        "size": "1.29 MB",
        "uploadedAt": "14 พ.ย. 2026",
        "sha256": "9be26a79c1ce0a158101fa163f31097d16b08d67745f0d94d93983f0f3c4f581",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/terrible-lizards-v1.0/TerribleLizards_Thai_Mod.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วลากโฟลเดอร์ terrible_lizards ไปวางในโฟลเดอร์หลักของตัวเกม (Steam หรือ XboxGames\\Terrible Lizards\\Content)",
        "backupUrl": "https://drive.google.com/file/d/1J1pgNEvsp0RX5Ah0ihOcM9gvWxRdctbN/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Terrible Lizards",
      "releaseDate": "29 ต.ค. 2026",
      "developers": [
        "WDR Studios LLC"
      ],
      "publishers": [
        "Digital Pajamas",
        "Behaviour Interactive Inc."
      ],
      "genres": [
        "สยองขวัญ",
        "แอ็กชัน",
        "ผจญภัย"
      ],
      "shortDescription": "เกมสยองขวัญผสานพาร์กัวร์เอาชีวิตรอดจากฝูงไดโนเสาร์ในสวนสนุกสุดหลอน",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel® Core™ i5-6400 / AMD Ryzen™ 3 1200"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 6 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA® GeForce® GTX 1050 2GB / AMD Radeon™ RX 560 2GB"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 25 GB"
        },
        {
          "label": "หมายเหตุเพิ่มเติม",
          "value": "Requires a 64-bit processor and operating system"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel® Core™ i3-10100F / AMD Ryzen™ 3 3100"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 12 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "NVIDIA® GeForce® RTX 2080 / AMD Radeon™ RX 6800XT"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 25 GB"
        },
        {
          "label": "หมายเหตุเพิ่มเติม",
          "value": "Requires a 64-bit processor and operating system"
        }
      ]
    }
  },
  {
    "slug": "hope-in-the-city",
    "gameTitle": "Hope in the City",
    "thaiTitle": "Hope in the City ม็อดภาษาไทย (ความหวังในเมือง)",
    "shortDescription": "Hope in the City — ม็อดภาษาไทย 100% แปลครบทุกข้อความและบทสนทนาในเกม ทำงานผ่าน Doorstop + Harmony ไม่แก้ไฟล์ DLL เกม | AI Model : Gemini 4 Hydrogen | Steam & Xbox Game Pass",
    "overview": "ม็อดแปลภาษาไทยฉบับสมบูรณ์ 100% สำหรับเกมผจญภัยเนื้อเรื่องอินดี้ Hope in the City ออกแบบด้วยระบบ Unity Doorstop + Harmony เพื่อฉีดฟอนต์ภาษาไทยขณะรันไทม์โดยไม่แก้ไขไฟล์ Assembly-CSharp.dll ของเกม จึงปลอดภัย ใช้งานร่วมกับม็อดอื่นได้ และรองรับครบทั้งเวอร์ชัน Steam และ Xbox Game Pass (PC)",
    "features": [
      "แปลครบทุกข้อความ บทสนทนา และเมนูในเกม 100% ด้วยสำนวนธรรมชาติอ่านสบายตา",
      "ฮุกเปลี่ยนฟอนต์ภาษาไทยตอนรันไทม์ผ่าน Unity Doorstop + Harmony ไม่แตะไฟล์ Assembly-CSharp.dll",
      "ติดตั้งง่ายแบบลากวาง ไม่ต้องรันไฟล์ .bat หรือ .exe ใดๆ",
      "รองรับทั้งเวอร์ชัน Steam และ Xbox Game Pass (PC)"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ HopeInTheCity_ThaiMod.zip",
      "นำไฟล์ winhttp.dll, doorstop_config.ini รวมถึงโฟลเดอร์ ThaiMod และ HITC_Data ไปวางทับในโฟลเดอร์หลักของตัวเกม (ที่มีไฟล์ HITC.exe)",
      "เข้าเล่นเกมเป็นภาษาไทยได้ทันที"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Hope in the City\\ หรือ C:\\XboxGames\\Hope in the City\\Content\\",
    "uninstallNote": "ลบ winhttp.dll, doorstop_config.ini, โฟลเดอร์ ThaiMod และ HITC_Data\\StreamingAssets\\ThaiFont.ttf แล้วกดซ่อมไฟล์เกมบน Steam/Xbox",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Hydrogen"
      },
      {
        "role": "Mod Injection",
        "name": "Unity Doorstop + Harmony"
      }
    ],
    "genres": [
      "ผจญภัย",
      "อินดี้",
      "เนื้อเรื่อง"
    ],
    "releasedOrder": "2026-11-13",
    "nexusDownloads": 8,
    "estimatedPriceThb": 319,
    "tags": [
      "แปลภาษาไทย 100%",
      "Unity Doorstop",
      "Harmony",
      "Steam & Xbox"
    ],
    "seoKeywords": [
      "Hope in the City ม็อดไทย",
      "Hope in the City ม็อดภาษาไทย",
      "Hope in the City แปลไทย",
      "ความหวังในเมือง ม็อดไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/hopeinthecity/mods/1",
    "media": {
      "header": "/mods/hope-in-the-city/header.webp",
      "cover": "/mods/hope-in-the-city/cover.webp",
      "ogImage": "/mods/hope-in-the-city/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/hope-in-the-city/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Hope in the City (ความหวังในเมือง)",
          "caption": "ภาพปกม็อดภาษาไทย Hope in the City (ความหวังในเมือง)",
          "tag": "Cover"
        },
        {
          "src": "/mods/hope-in-the-city/gallery-01.webp",
          "alt": "ตัวอย่างหน้าจอและบทสนทนาภาษาไทยในเกม — Hope in the City",
          "caption": "ตัวอย่างหน้าจอและบทสนทนาภาษาไทยในเกม",
          "tag": "Gameplay"
        },
        {
          "src": "/mods/hope-in-the-city/gallery-02.webp",
          "alt": "ตัวอย่างข้อความและเมนูภาษาไทย — Hope in the City",
          "caption": "ตัวอย่างข้อความและเมนูภาษาไทย",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Hydrogen",
      "fontUsed": "ThaiFont TTF (Harmony Runtime Hook)",
      "translatedLines": "แปลครบทั้งเกม (100%)",
      "coveragePercent": 100,
      "engine": "Unity (Mono + Doorstop)",
      "fileSize": "976.7 KB",
      "releasedAt": "13 พ.ย. 2026",
      "updatedAt": "13 พ.ย. 2026",
      "supportedGamePlatform": "Steam / Xbox Game Pass (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3610790/Hope_in_the_City/",
        "steamAppId": 3610790
      },
      {
        "platform": "xbox",
        "label": "Xbox / Game Pass (PC)",
        "url": "https://www.xbox.com/th-th/search/games?q=Hope+in+the+City"
      }
    ],
    "files": [
      {
        "id": "hope-v1-0",
        "fileName": "HopeInTheCity_ThaiMod.zip",
        "label": "ม็อดแปลภาษาไทย 100% (Steam / Xbox Game Pass)",
        "version": "v1.0",
        "size": "976.7 KB",
        "uploadedAt": "13 พ.ย. 2026",
        "sha256": "eabb40e5a164026a75a5d66af2406e7a6f35f6e48e699bfc4a8fd83bc8fdf30a",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/hope-v1.0/HopeInTheCity_ThaiMod.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำ winhttp.dll, doorstop_config.ini, ThaiMod และ HITC_Data ไปวางในโฟลเดอร์หลักของตัวเกม",
        "backupUrl": "https://drive.google.com/file/d/1dXhH_oorujO2CHN8JjtbCg2-B-8scBZJ/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Hope in the City",
      "releaseDate": "11 พ.ย. 2026",
      "developers": [
        "Lofty Sky Entertainment Inc."
      ],
      "publishers": [
        "Lofty Sky Entertainment Inc.",
        "NAGA Games"
      ],
      "genres": [
        "ผจญภัย",
        "อินดี้",
        "เนื้อเรื่อง"
      ],
      "shortDescription": "ออกสำรวจเมืองนีออนยามค่ำคืนและค้นหาความหวังในเกมผจญภัยเน้นเนื้อเรื่องสไตล์โลว์โพลี",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ *",
          "value": "Windows 7 (64 bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "i7 2600k"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GeForce GTX 560"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 9.0"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 3 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 (64 bit)"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "i5 10400F"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "GeForce GTX 1060"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 10 GB"
        }
      ]
    }
  },
  {
    "slug": "gori-cuddly-carnage",
    "gameTitle": "Gori: Cuddly Carnage",
    "thaiTitle": "Gori: Cuddly Carnage ม็อดภาษาไทย",
    "shortDescription": "Gori: Cuddly Carnage - ม็อดภาษาไทยสมบูรณ์แบบ 100% (3,195 รายการ) แปลครบทุกเมนู คอสตูม อัปเกรด คัตซีน และบทสนทนาทุกตัวละคร ฟอนต์ Kanit คมชัด | AI Model : Gemini 4 Argon | Steam & Epic",
    "overview": "ม็อดแปลภาษาไทยสมบูรณ์แบบ 100% สำหรับเกมแอ็กชันฟันแหลกบนโฮเวอร์บอร์ด Gori: Cuddly Carnage แปลครบ 3,195 รายการ ครอบคลุมเมนู UI 1,006 รายการ ไอเทม/สกิน 294 รายการ และบทพากย์ มุกตลก คำสบถสุดกวนของ Frank พร้อมฟอนต์ไทย Kanit คมชัด แก้ปัญหาสระลอย ตัวอักษรโปร่งใส และข้อความตกขอบสมบูรณ์ รองรับทั้งการลากวางและ Vortex",
    "features": [
      "แปลครบ 100% (3,195 รายการ): เมนูหลักและ UI (1,006), ไอเทม/สกิน/สถิติ (294) และบทพากย์/คัตซีนทุกตัวละคร",
      "ฟอนต์ภาษาไทย Kanit คมชัดสไตล์มินิมอล ปรับสเกลสัดส่วนสวยงาม อ่านง่าย",
      "แก้บัคสระลอย ตัวอักษรโปร่งใส ข้อความตกขอบ และจัดระเบียบหน้าแจ้งเตือนคอนโทรลเลอร์เรียบร้อย",
      "ทำงานแบบไฟล์แพตช์ (_P) ในโฟลเดอร์ ~mods ไม่ทับไฟล์เกมเดิม และรองรับการติดตั้งผ่าน Vortex"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Gori_Cuddly_Carnage_Thai_Mod_v1.0.zip จะพบโฟลเดอร์ GoriCuddlyCarnage",
      "คัดลอกโฟลเดอร์ GoriCuddlyCarnage ไปวางรวมในโฟลเดอร์หลักของตัวเกม (ที่มีไฟล์ Gori_Cuddly_Carnage.exe)",
      "เปิดเกมเล่นเป็นภาษาไทยได้ทันที"
    ],
    "installPathExample": "Steam\\steamapps\\common\\Gori Cuddly Carnage\\",
    "uninstallNote": "ลบไฟล์ Gori_Thai_P.pak, Gori_Thai_Fonts_P.pak, Gori_Thai_P.utoc และ Gori_Thai_P.ucas ออกจากโฟลเดอร์ ~mods",
    "credits": [
      {
        "role": "Thai Localization & Modding",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini 4 Argon"
      },
      {
        "role": "Thai Font",
        "name": "Kanit (SIL OFL 1.1)"
      }
    ],
    "genres": [
      "แอ็กชัน",
      "ผจญภัย",
      "อินดี้"
    ],
    "critics": {
      "metacriticSlug": "gori-cuddly-carnage",
      "metacriticScore": 78,
      "metacriticUrl": "https://www.metacritic.com/game/gori-cuddly-carnage/",
      "openCriticScore": 78,
      "openCriticTier": "Strong",
      "openCriticUrl": "https://opencritic.com/game/17205/gori-cuddly-carnage"
    },
    "releasedOrder": "2026-11-05",
    "nexusDownloads": 9,
    "estimatedPriceThb": 435.58,
    "tags": [
      "แปลภาษาไทย 100%",
      "ฟอนต์ Kanit",
      "Unreal Engine 5",
      "Steam / Epic"
    ],
    "seoKeywords": [
      "Gori Cuddly Carnage ม็อดไทย",
      "Gori Cuddly Carnage ม็อดภาษาไทย",
      "Gori Cuddly Carnage แปลไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/goricuddlycarnage/mods/1",
    "media": {
      "header": "/mods/gori-cuddly-carnage/header.webp",
      "cover": "/mods/gori-cuddly-carnage/cover.webp",
      "ogImage": "/mods/gori-cuddly-carnage/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/gori-cuddly-carnage/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Gori: Cuddly Carnage",
          "caption": "ภาพปกม็อดภาษาไทย Gori: Cuddly Carnage",
          "tag": "Cover"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini 4 Argon",
      "fontUsed": "Kanit (Unreal Engine 5)",
      "translatedLines": "3,195 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.1 (IoStore)",
      "fileSize": "3.13 MB",
      "releasedAt": "5 พ.ย. 2026",
      "updatedAt": "5 พ.ย. 2026",
      "supportedGamePlatform": "Steam / Epic (PC)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/1299690/Gori_Cuddly_Carnage/",
        "steamAppId": 1299690
      },
      {
        "platform": "epic",
        "label": "Epic Games Store",
        "url": "https://store.epicgames.com/th/p/gori-cuddly-carnage-57031b"
      },
      {
        "platform": "xbox",
        "label": "Xbox Store",
        "url": "https://www.xbox.com/th-th/games/store/gori-cuddly-carnage/9p8v3g7m8w2s"
      },
      {
        "platform": "playstation",
        "label": "PlayStation Store (PS5 / PS4)",
        "url": "https://store.playstation.com/th-th/search/gori%20cuddly%20carnage"
      },
      {
        "platform": "nintendo",
        "label": "Nintendo Switch",
        "url": "https://www.nintendo.com/us/store/products/gori-cuddly-carnage-switch/"
      }
    ],
    "files": [
      {
        "id": "gori-v1-0",
        "fileName": "Gori_Cuddly_Carnage_Thai_Mod_v1.0.zip",
        "label": "ม็อดแปลภาษาไทย 100% (Steam / Epic PC)",
        "version": "v1.0",
        "size": "3.13 MB",
        "uploadedAt": "5 พ.ย. 2026",
        "sha256": "f6aebded754b60cf9dd6fb1a3283ce57b07757188cb6c2f11667cab81a492b18",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/gori-v1.0/Gori_Cuddly_Carnage_Thai_Mod_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "installNote": "แตกไฟล์แล้วนำโฟลเดอร์ GoriCuddlyCarnage ไปวางรวมในโฟลเดอร์หลักของตัวเกม (รองรับการติดตั้งผ่าน Vortex ด้วย)",
        "backupUrl": "https://drive.google.com/file/d/1lJKsMd2KqSFhWzDMGnLdPGZxeLyLY4Xu/view?usp=sharing",
        "backupHost": "Google Drive"
      }
    ],
    "fallbackSteam": {
      "name": "Gori: Cuddly Carnage",
      "releaseDate": "29 ส.ค. 2024",
      "developers": [
        "Angry Demon Studio"
      ],
      "publishers": [
        "Wired Productions",
        "CouchPlay Interactive (Greater China)"
      ],
      "genres": [
        "แอ็กชัน",
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "สวมบทแมวเหมียวสุดโหดซิ่งโฮเวอร์บอร์ดมีชีวิตไล่เชือดกองทัพของเล่นกลายพันธุ์ในเมืองนีออนสุดบ้าคลั่ง",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i5 6th Gen or AMD Ryzen 3"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Nvidia GTX 1050, Intel Arc A380, AMD RX560"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 11"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 8 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "โปรเซสเซอร์",
          "value": "Intel Core i7 10th Gen or AMD Ryzen 5"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        },
        {
          "label": "กราฟิกส์",
          "value": "Nvidia GTX 2060, Intel Arc A750, AMD RX 5600xt"
        },
        {
          "label": "DirectX",
          "value": "เวอร์ชัน 12"
        },
        {
          "label": "พื้นที่จัดเก็บข้อมูล",
          "value": "พื้นที่ว่างที่พร้อมใช้งาน 8 GB"
        }
      ]
    }
  },
  {
    "slug": "enotria-the-last-song",
    "modType": "thaimod",
    "gameTitle": "Enotria: The Last Song",
    "thaiTitle": "Enotria: The Last Song ม็อดภาษาไทย (เอโนเทรีย: บทเพลงสุดท้าย)",
    "shortDescription": "Enotria: The Last Song (เอโนเทรีย: บทเพลงสุดท้าย) - ม็อดภาษาไทย 100% แปลครบ 3,858 บรรทัด | รองรับ : Steam, Epic Games",
    "overview": "ม็อดแปลภาษาไทยสมบูรณ์ 100% สำหรับเกมแอ็กชัน RPG สไตล์ Soulslike ธีมอิตาลีเรอเนสซองซ์ Enotria: The Last Song (รองรับ Update 1.011+ บน Unreal Engine 5.7.4) แปลครบทั้ง 3,858 บรรทัดใน 12 หมวดหมู่ ทั้งบทสนทนา สารานุกรม ไอเทม หน้ากาก อาวุธ บทหน้ากาก วิถีแห่งผู้ริเริ่ม บทสอน การตั้งค่า อินเทอร์เฟซ ชื่อตัวละคร/สถานที่ และค่าสถานะ คงศัพท์เฉพาะสำคัญอย่าง Ardore, Canovaccio, Memoria, Vis, Gratia, Malanno, Fatuo ไว้อย่างเป็นระบบ พร้อมโลโก้หน้า Title ภาษาไทยลายหินอ่อนสีเงินแทรกทอง และฟอนต์ Maitree ครบ 5 น้ำหนักที่ปรับระยะบรรทัดให้พอดีกรอบ UI เกม ไม่ซ้อนทับกัน",
    "features": [
      "แปลครบ 100% ทั้งเกม 3,858 บรรทัด (12 หมวดหมู่: บทสนทนา, สารานุกรม, ไอเทม/หน้ากาก, วิถีแห่งผู้ริเริ่ม, บทสอน, ตั้งค่า, UI, ชื่อตัวละคร และค่าสถานะ)",
      "โลโก้หน้า Title ภาษาไทยออกแบบใหม่ — เอโนเทรีย: บทเพลงสุดท้าย ลายหินอ่อนสีเงินแทรกทอง พร้อมตรา MaTaReaL",
      "ฟอนต์ไทย Maitree ครบ 5 น้ำหนัก ปรับ vertical metrics จาก 1650 เป็น 1230 UPM เทียบเท่าฟอนต์ต้นฉบับ Simoncini Garamond แก้ปัญหากล่องข้อความขยายซ้อนทับกัน",
      "ตัดคำภาษาไทยอัตโนมัติ (U+200B / U+2060) ปลอดภัยนอกแท็ก/ตัวแปร พร้อมฉีด Glyph กว้าง 0 ครบทุกไฟล์ฟอนต์รวมถึงหน้าโหลดเกม",
      "ผ่านการตรวจคุณภาพ 7 เสาหลัก — Coverage 100%, Error 0, Warning 0 และแพ็กครบ 3 ไฟล์ UE5.7 IoStore (.pak / .utoc / .ucas) ไม่มีไฟล์ .dll"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ EnotriaTheLastSong_ThaiMod_v1.0_MaTaReaL.zip",
      "คัดลอกโฟลเดอร์ Enotria/ จากไฟล์ที่แตกออกมา ไปวางรวมในโฟลเดอร์หลักของเกม (ตำแหน่งเดียวกับไฟล์ Enotria.exe)",
      "ตรวจสอบว่าไฟล์ทั้ง 3 ไฟล์อยู่ใน Enotria\\Content\\Paks\\~mods\\ ได้แก่ Enotria_Thai_Full_P.pak, Enotria_Thai_Full_P.utoc และ Enotria_Thai_Full_P.ucas",
      "เปิดเกมเล่นเป็นภาษาไทยได้ทันที (แทนที่ภาษาอังกฤษ en-US อัตโนมัติ)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Enotria The Last Song\\",
    "uninstallNote": "ลบเฉพาะไฟล์ Enotria_Thai_Full_P.pak, Enotria_Thai_Full_P.utoc และ Enotria_Thai_Full_P.ucas ออกจากโฟลเดอร์ Enotria\\Content\\Paks\\~mods\\ (ไม่ควรลบทั้งโฟลเดอร์ ~mods หากมีม็อดอื่นติดตั้งอยู่)",
    "credits": [
      {
        "role": "Thai Localization, Logo, Loader & Packaging",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Thai Font",
        "name": "Maitree (Cadson Demak — SIL OFL 1.1)"
      },
      {
        "role": "Original Game",
        "name": "Jyamma Games"
      }
    ],
    "genres": [
      "แอ็กชัน",
      "RPG",
      "ผจญภัย",
      "อินดี้"
    ],
    "releasedOrder": "2026-12-20",
    "nexusDownloads": 0,
    "estimatedPriceThb": 719,
    "critics": {
      "metacriticScore": 69,
      "openCriticScore": 69,
      "openCriticTier": "Fair"
    },
    "tags": [
      "แปลภาษาไทย 100%",
      "Enotria",
      "Soulslike",
      "โลโก้ภาษาไทย",
      "Maitree",
      "Unreal Engine 5",
      "IoStore",
      "Steam"
    ],
    "seoKeywords": [
      "Enotria The Last Song ม็อดไทย",
      "Enotria แปลไทย",
      "เอโนเทรีย บทเพลงสุดท้าย ม็อดภาษาไทย",
      "ม็อดภาษาไทย Enotria The Last Song",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/enotriathelastsong/mods/25",
    "featured": true,
    "media": {
      "header": "/mods/enotria-the-last-song/header.webp",
      "cover": "/mods/enotria-the-last-song/cover.webp",
      "ogImage": "/mods/enotria-the-last-song/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/enotria-the-last-song/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Enotria: The Last Song เอโนเทรีย: บทเพลงสุดท้าย",
          "caption": "ภาพปกม็อดภาษาไทย Enotria: The Last Song โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/enotria-the-last-song/shot-01.webp",
          "alt": "หน้าไตเติลและโลโก้ภาษาไทย เอโนเทรีย: บทเพลงสุดท้าย",
          "caption": "หน้าไตเติลโลโก้ไทยลายหินอ่อนสีเงินแทรกทอง พร้อมเมนูหลักและกล่องแจ้งเตือนระยะบรรทัดพอดีไม่ซ้อนทับ",
          "tag": "Title"
        },
        {
          "src": "/mods/enotria-the-last-song/shot-02.webp",
          "alt": "ซับไตเติลคัตซีนเปิดเรื่องภาษาไทย Enotria: The Last Song",
          "caption": "ซับไตเติลคัตซีนเปิดเรื่อง ฟอนต์ Maitree คมชัดกลมกลืนกับงานศิลป์เรอเนสซองซ์",
          "tag": "Cutscene"
        },
        {
          "src": "/mods/enotria-the-last-song/shot-03.webp",
          "alt": "ซับไตเติลตำนานทวยเทพภาษาไทย Enotria: The Last Song",
          "caption": "คำบรรยายตำนานและบทเกริ่นนำสำนวนวรรณกรรม Soulslike บนจอ 21:9",
          "tag": "Lore"
        },
        {
          "src": "/mods/enotria-the-last-song/shot-04.webp",
          "alt": "หน้าตั้งค่าระบบและกราฟิกภาษาไทย Enotria: The Last Song",
          "caption": "หน้าตั้งค่ากราฟิกและระบบภาษาไทยครบทุกหัวข้อบนจอ Ultrawide 21:9",
          "tag": "Settings"
        },
        {
          "src": "/mods/enotria-the-last-song/shot-05.webp",
          "alt": "หน้าสถานะตัวละครภาษาไทย Enotria: The Last Song",
          "caption": "หน้าตัวละคร คุณธรรม ค่าสถานะหลัก ธาตุ (Vis/Fatuo/Gratia/Malanno) และ Memoria",
          "tag": "Character"
        },
        {
          "src": "/mods/enotria-the-last-song/shot-06.webp",
          "alt": "หน้าบทสอนระบบ ARDORE ตื่นรู้ ภาษาไทย Enotria: The Last Song",
          "caption": "หน้าบทสอนระบบ Ardore และการคลี่คลายในเกมจริง อ่านง่ายสระและวรรณยุกต์คมชัด",
          "tag": "Tutorial"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "Maitree (5 น้ำหนัก — 1230 UPM)",
      "translatedLines": "3,858 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.7.4 (IoStore .pak/.utoc/.ucas)",
      "fileSize": "2.75 MB",
      "releasedAt": "20 ธ.ค. 2026",
      "updatedAt": "20 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / Epic Games"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/2102450/",
        "steamAppId": 2102450
      },
      {
        "platform": "epic",
        "label": "Epic Games Store",
        "url": "https://store.epicgames.com/p/enotria-the-last-song-e2e775"
      }
    ],
    "files": [
      {
        "id": "enotria-the-last-song-v1-0",
        "fileName": "EnotriaTheLastSong_ThaiMod_v1.0_MaTaReaL.zip",
        "label": "ม็อดภาษาไทย 100% — Enotria: The Last Song (v1.0)",
        "version": "v1.0",
        "size": "2.75 MB",
        "uploadedAt": "20 ธ.ค. 2026",
        "sha256": "7A354B2B48E564A56C112BB4D0B1C510CC25AE709E202D039F300130EDC28DCB",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/enotria-the-last-song-v1.0/EnotriaTheLastSong_ThaiMod_v1.0_MaTaReaL.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1phqLCyOQlYrX8bBhBIeQOGYZAUogqB4I",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์ ZIP แล้ววางโฟลเดอร์ Enotria/ รวมลงในโฟลเดอร์หลักของเกมที่มีไฟล์ Enotria.exe ได้เลย"
      }
    ],
    "fallbackSteam": {
      "name": "Enotria: The Last Song",
      "releaseDate": "16 ก.ย. 2024",
      "developers": [
        "Jyamma Games"
      ],
      "publishers": [
        "Jyamma Games"
      ],
      "genres": [
        "แอ็กชัน",
        "RPG",
        "ผจญภัย",
        "อินดี้"
      ],
      "shortDescription": "เกมแอ็กชัน RPG สไตล์ Soulslike ท่ามกลางแสงแดดเจิดจ้าของดินแดนเรอเนสซองซ์อิตาลี สวมหน้ากากหลากหลายบทบาทและปลดปล่อยพลัง Ardore เพื่อทำลาย Canovaccio อันไร้ที่สิ้นสุด",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        }
      ]
    }
  },
  {
    "slug": "hachishaku",
    "modType": "thaimod",
    "gameTitle": "Hachishaku",
    "thaiTitle": "Hachishaku ม็อดภาษาไทย (ฮาจิชาคุซามะ)",
    "shortDescription": "Hachishaku (ฮาจิชาคุซามะ) - ม็อดภาษาไทย 100% แปลครบ 634 ข้อความ | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยสมบูรณ์ 100% สำหรับเกมสยองขวัญญี่ปุ่น Hachishaku (ฮาจิชาคุซามะ) โดย MaTaReaL แปลครบ 634 ข้อความ ครอบคลุมทั้งเมนูหลัก หน้าตั้งค่า วิธีเล่น บันทึกผู้เฒ่าและชาวบ้าน คำสั่งเสีย บทพูดทุกโหมด (Story Mode, Gravure Mode และ Chado's Nightmare) เทียบต้นฉบับอังกฤษและญี่ปุ่นพร้อมคงคำเรียก ซัง / จัง / คุง / ซามะ และปรับทำโลโก้เกมภาษาไทย 八尺様 — ฮาจิชาคุซามะ — แสดงผลด้วยฟอนต์ Noto Serif Thai คมชัดครบ 4 ชั้น ไม่ลอย ไม่ตกขอบ แพ็กครบชุด Unreal Engine 5.6 IoStore (.pak / .utoc / .ucas)",
    "features": [
      "แปลครบ 100% ทั้งเกม 634 ข้อความ — เมนูหลัก, ตั้งค่า, วิธีเล่น, บันทึกตำนานหมู่บ้าน, จดหมายชาวบ้าน และบทสนทนาทุกโหมด",
      "เทียบต้นฉบับอังกฤษและญี่ปุ่น คงคำเรียก ซัง / จัง / คุง / ซามะ แยกโทนขลังหลอนในบันทึกผู้เฒ่าและสำนวนเป็นธรรมชาติในบทพูด",
      "โลโก้หน้า Title ภาษาไทยออกแบบใหม่ — 八尺様 — ฮาจิชาคุซามะ — สไตล์พู่กันหลอนสีขาวพร้อมตรา MaTaReaL",
      "ฟอนต์ Noto Serif Thai ปรับระยะบรรทัดและฉีด Glyph กว้าง 0 (U+200B / U+2060) สระและวรรณยุกต์คมชัดไม่ซ้อนลอย",
      "ผ่านการตรวจคุณภาพ 7 เสาหลัก — Coverage 100%, Error 0, Warning 0 และแพ็กครบ 3 ไฟล์ UE5.6 IoStore (.pak / .utoc / .ucas) ไม่มีไฟล์ .dll"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Hachishaku_TH_v1.0.zip",
      "นำโฟลเดอร์ Hachishaku/ จากไฟล์ที่แตกออกมา ไปวางรวมในโฟลเดอร์หลักของตัวเกม (ตำแหน่งเดียวกับไฟล์ Hachishaku.exe)",
      "ตรวจสอบว่ามีไฟล์ครบทั้ง 3 ไฟล์ใน Hachishaku\\Content\\Paks\\~mods\\ ได้แก่ Hachishaku_TH_P.pak, Hachishaku_TH_P.utoc และ Hachishaku_TH_P.ucas",
      "เปิดเกมเล่นเป็นภาษาไทยได้ทันที (แทนที่ช่องภาษาอังกฤษอัตโนมัติ)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Hachishaku\\",
    "uninstallNote": "ลบเฉพาะไฟล์ Hachishaku_TH_P.pak, Hachishaku_TH_P.utoc และ Hachishaku_TH_P.ucas ออกจากโฟลเดอร์ Hachishaku\\Content\\Paks\\~mods\\ (ไม่ควรลบทั้งโฟลเดอร์ ~mods หากมีม็อดอื่นติดตั้งอยู่)",
    "credits": [
      {
        "role": "Thai Localization, Logo, Loader & Packaging",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Hydrogen / Neon"
      },
      {
        "role": "Thai Font",
        "name": "Noto Serif Thai (SIL OFL 1.1)"
      },
      {
        "role": "Original Game",
        "name": "Trash Panda Games"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "ตลก",
      "อินดี้"
    ],
    "series": {
      "id": "hachishaku",
      "name": "Hachishaku",
      "thaiName": "ฮาจิชาคุซามะ",
      "order": 1,
      "badgeLabel": "ภาค 1",
      "description": "รวมม็อดภาษาไทยเกมสยองขวัญตำนานเมืองญี่ปุ่น ฮาจิชาคุซามะ (八尺様) ครบทั้ง 2 ภาค"
    },
    "releasedOrder": "2026-12-21",
    "nexusDownloads": 0,
    "estimatedPriceThb": 220,
    "tags": [
      "แปลภาษาไทย 100%",
      "Hachishaku",
      "ฮาจิชาคุซามะ",
      "สยองขวัญญี่ปุ่น",
      "โลโก้ภาษาไทย",
      "Noto Serif Thai",
      "Unreal Engine 5",
      "Steam"
    ],
    "seoKeywords": [
      "Hachishaku ม็อดไทย",
      "Hachishaku แปลไทย",
      "ฮาจิชาคุซามะ ม็อดภาษาไทย",
      "ม็อดภาษาไทย Hachishaku",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/hachishaku/mods/7",
    "featured": true,
    "media": {
      "header": "/mods/hachishaku/header.webp",
      "cover": "/mods/hachishaku/cover.webp",
      "ogImage": "/mods/hachishaku/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/hachishaku/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Hachishaku ฮาจิชาคุซามะ",
          "caption": "ภาพปกม็อดภาษาไทย Hachishaku (ฮาจิชาคุซามะ) โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/hachishaku/shot-01.webp",
          "alt": "หน้าเมนูหลักและโลโก้ภาษาไทย Hachishaku",
          "caption": "หน้าไตเติลและเมนูหลักภาษาไทย พร้อมโลโก้ 八尺様 — ฮาจิชาคุซามะ — บนจอ Ultrawide 21:9",
          "tag": "Title"
        },
        {
          "src": "/mods/hachishaku/shot-02.webp",
          "alt": "หน้าตั้งค่ากราฟิกภาษาไทย Hachishaku",
          "caption": "หน้าตั้งค่ากราฟิกและระบบภาษาไทยครบทุกหัวข้อ ฟอนต์ Noto Serif Thai คมชัด",
          "tag": "Settings"
        },
        {
          "src": "/mods/hachishaku/shot-03.webp",
          "alt": "ซับไตเติลคัตซีนคอมิกเปิดเรื่องภาษาไทย Hachishaku",
          "caption": "คัตซีนคอมิกเปิดเรื่องภาษาไทย อ่านง่าย สระและวรรณยุกต์วางถูกตำแหน่ง",
          "tag": "Story"
        },
        {
          "src": "/mods/hachishaku/shot-04.webp",
          "alt": "หน้าอ่านจดหมายและบันทึกภาษาไทย Hachishaku",
          "caption": "หน้าอ่านบันทึกและจดหมายในเกม จัดเรียงย่อหน้าอ่านสบายตา",
          "tag": "Notes"
        },
        {
          "src": "/mods/hachishaku/shot-05.webp",
          "alt": "หน้าแผนที่และเป้าหมายภารกิจภาษาไทย Hachishaku",
          "caption": "หน้าแผนที่ เป้าหมายภารกิจ เงินเยน และปุ่มห้องแต่งตัวฮาจิชาคุภาษาไทย",
          "tag": "Map & HUD"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Hydrogen / Neon",
      "fontUsed": "Noto Serif Thai (SIL OFL 1.1)",
      "translatedLines": "634 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.6 (IoStore .pak/.utoc/.ucas)",
      "fileSize": "2.60 MB",
      "releasedAt": "21 ธ.ค. 2026",
      "updatedAt": "21 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / PC (Build ver 3.0+)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/3572580/",
        "steamAppId": 3572580
      }
    ],
    "files": [
      {
        "id": "hachishaku-thaimod-v1-0",
        "fileName": "Hachishaku_TH_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Hachishaku (v1.0)",
        "version": "v1.0",
        "size": "2.60 MB",
        "uploadedAt": "21 ธ.ค. 2026",
        "sha256": "D038B25436FC5603CFC9B6C24EEFE4F305CEE769FA42A9D708A0542DD417D7E2",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/hachishaku-v1.0/Hachishaku_TH_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1w8vJWHeRQ-yuKLZ9cmPbEBwCH4PfRkOS",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์ ZIP แล้วนำโฟลเดอร์ Hachishaku/ ไปวางรวมในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ Hachishaku.exe ได้เลย"
      }
    ],
    "fallbackSteam": {
      "name": "Hachishaku",
      "releaseDate": "1 พ.ค. 2025",
      "developers": [
        "Trash Panda Games"
      ],
      "publishers": [
        "Trash Panda Games"
      ],
      "genres": [
        "สยองขวัญ",
        "ผจญภัย",
        "ตลก",
        "อินดี้"
      ],
      "shortDescription": "เกมสยองขวัญเอาชีวิตรอดที่ได้แรงบันดาลใจจากตำนานเมืองญี่ปุ่น ฮาจิชาคุซามะ สำรวจหมู่บ้านร้าง ค้นหาพระรูปจิโซศักดิ์สิทธิ์ทั้ง 5 องค์ และไขความลับเบื้องหลังคำสาป",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 8 GB"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 / 11 64-bit"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        }
      ]
    }
  },
  {
    "slug": "hachishakusama",
    "modType": "thaimod",
    "gameTitle": "Hachishakusama",
    "thaiTitle": "Hachishakusama ม็อดภาษาไทย (ฮาจิชาคุซามะ — ฤดูร้อนที่มีเธออยู่)",
    "shortDescription": "Hachishakusama (ฮาจิชาคุซามะ — ฤดูร้อนที่มีเธออยู่) - ม็อดภาษาไทย 100% แปลครบ 1,336 ข้อความ | รองรับ : Steam",
    "overview": "ม็อดแปลภาษาไทยสมบูรณ์ 100% สำหรับเกมสยองขวัญญี่ปุ่น Hachishakusama | 八尺様がいた夏休み (ฮาจิชาคุซามะ — ฤดูร้อนที่มีเธออยู่) โดย MaTaReaL แปลครบ 1,336 ข้อความ ครอบคลุมเนื้อเรื่องหลักทั้งหมด บทสนทนาครบ 87 ฉาก ภารกิจเนื้อเรื่อง หนังสือและบันทึกตำนานหมู่บ้านคิบุเสะ หน้าเมนูหลัก การตั้งค่า ระบบเซฟ/โหลด และฉากจบทุกแบบ เทียบต้นฉบับอังกฤษและญี่ปุ่นพร้อมคงคำเรียก ซัง / จัง / คุง / ท่าน และปรับทำโลโก้เกมภาษาไทย 八尺様がいた夏休み — ฮาจิชาคุซามะ ฤดูร้อนที่มีเธออยู่ แสดงผลด้วยฟอนต์ IBM Plex Sans Thai Looped แบบมีหัว คมชัดครบ 4 ชั้น ไม่ลอย ไม่ตกขอบ แพ็กครบชุด Unreal Engine 5.4 IoStore (.pak / .utoc / .ucas)",
    "features": [
      "แปลครบ 100% เนื้อเรื่องหลักทั้งหมด 1,336 ข้อความ — บทสนทนา 87 ฉาก, ภารกิจ, บันทึกตำนานหมู่บ้านคิบุเสะ, เมนู, ตั้งค่า และฉากจบทุกแบบ",
      "เทียบต้นฉบับอังกฤษและญี่ปุ่น คงคำเรียก ซัง / จัง / คุง / ท่าน และศัพท์เฉพาะต่อเนื่อง (ฮาจิชาคุซามะ, จิโซ, โอะฟุดะ, โอนิ)",
      "โลโก้หน้า Title ภาษาไทยออกแบบใหม่ — 八尺様がいた夏休み ฮาจิชาคุซามะ ฤดูร้อนที่มีเธออยู่ พร้อมตรา MaTaReaL",
      "ฟอนต์ IBM Plex Sans Thai Looped แบบมีหัว ปรับระยะบรรทัดและฉีด Glyph กว้าง 0 (U+200B / U+2060) สระและวรรณยุกต์คมชัดไม่ซ้อนลอย",
      "รองรับ Windows ภาษาไทยอัตโนมัติ (เพิ่มภาษา th / th-TH ใน .locmeta พร้อมรองรับทั้ง en / ja) แพ็กครบ 3 ไฟล์ UE5.4 IoStore (.pak / .utoc / .ucas) ไม่มีไฟล์ .dll"
    ],
    "installSteps": [
      "ดาวน์โหลดและแตกไฟล์ Hachishakusama_TH_v1.0.zip",
      "นำโฟลเดอร์ Hassyakusama/ จากไฟล์ที่แตกออกมา ไปวางรวมในโฟลเดอร์หลักของตัวเกม (ตำแหน่งเดียวกับไฟล์ Hassyakusama.exe)",
      "ตรวจสอบว่ามีไฟล์ครบทั้ง 3 ไฟล์ใน Hassyakusama\\Content\\Paks\\~mods\\ ได้แก่ Hassyakusama_TH_P.pak, Hassyakusama_TH_P.utoc และ Hassyakusama_TH_P.ucas",
      "เปิดเกมเล่นภาษาไทยได้ทันที (รองรับ Windows ภาษาไทยและภาษาอังกฤษอัตโนมัติ)"
    ],
    "installPathExample": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Hachishakusama\\",
    "uninstallNote": "ลบเฉพาะไฟล์ Hassyakusama_TH_P.pak, Hassyakusama_TH_P.utoc และ Hassyakusama_TH_P.ucas ออกจากโฟลเดอร์ Hassyakusama\\Content\\Paks\\~mods\\ (ไม่ควรลบทั้งโฟลเดอร์ ~mods หากมีม็อดอื่นติดตั้งอยู่)",
    "credits": [
      {
        "role": "Thai Localization, Logo, Loader & Packaging",
        "name": "MaTaReaL"
      },
      {
        "role": "AI Translation Model",
        "name": "Gemini Helium / Neon"
      },
      {
        "role": "Thai Fonts",
        "name": "IBM Plex Sans Thai Looped & Maitree (SIL OFL 1.1)"
      },
      {
        "role": "Original Game",
        "name": "Fukachi World"
      }
    ],
    "genres": [
      "สยองขวัญ",
      "ผจญภัย",
      "แคชชวล",
      "อินดี้"
    ],
    "series": {
      "id": "hachishaku",
      "name": "Hachishaku",
      "thaiName": "ฮาจิชาคุซามะ",
      "order": 2,
      "badgeLabel": "ภาค 2",
      "description": "รวมม็อดภาษาไทยเกมสยองขวัญตำนานเมืองญี่ปุ่น ฮาจิชาคุซามะ (八尺様) ครบทั้ง 2 ภาค"
    },
    "releasedOrder": "2026-12-21",
    "nexusDownloads": 0,
    "estimatedPriceThb": 237,
    "tags": [
      "แปลภาษาไทย 100%",
      "Hachishakusama",
      "ฮาจิชาคุซามะ",
      "สยองขวัญญี่ปุ่น",
      "โลโก้ภาษาไทย",
      "IBM Plex Sans Thai",
      "Unreal Engine 5",
      "Steam"
    ],
    "seoKeywords": [
      "Hachishakusama ม็อดไทย",
      "Hachishakusama แปลไทย",
      "ฮาจิชาคุซามะ ม็อดภาษาไทย",
      "八尺様がいた夏休み แปลไทย",
      "MaTaReaL ม็อดไทย"
    ],
    "nexusModUrl": "https://www.nexusmods.com/mods/1?game_id=11674",
    "featured": true,
    "media": {
      "header": "/mods/hachishakusama/header.webp",
      "cover": "/mods/hachishakusama/cover.webp",
      "ogImage": "/mods/hachishakusama/og-share.jpg",
      "gallery": [
        {
          "src": "/mods/hachishakusama/cover.webp",
          "alt": "ภาพปกม็อดภาษาไทย Hachishakusama ฮาจิชาคุซามะ ฤดูร้อนที่มีเธออยู่",
          "caption": "ภาพปกม็อดภาษาไทย Hachishakusama (ฮาจิชาคุซามะ — ฤดูร้อนที่มีเธออยู่) โดย MaTaReaL",
          "tag": "Cover"
        },
        {
          "src": "/mods/hachishakusama/shot-01.webp",
          "alt": "หน้าไตเติลและโลโก้ภาษาไทย Hachishakusama",
          "caption": "หน้าไตเติลภาษาไทยพร้อมโลโก้ 八尺様がいた夏休み ฮาจิชาคุซามะ ฤดูร้อนที่มีเธออยู่ และปุ่มกดปุ่มใดก็ได้",
          "tag": "Title"
        },
        {
          "src": "/mods/hachishakusama/shot-02.webp",
          "alt": "หน้าเมนูหลักภาษาไทย Hachishakusama",
          "caption": "หน้าเมนูหลักภาษาไทย ฟอนต์ IBM Plex Sans Thai Looped คมชัดอ่านง่ายบนจอ Ultrawide 21:9",
          "tag": "Main Menu"
        },
        {
          "src": "/mods/hachishakusama/shot-03.webp",
          "alt": "หน้าตั้งค่าภาษาไทย Hachishakusama",
          "caption": "หน้าตั้งค่าวิดีโอ กราฟิก เกมเพลย์ การควบคุม และเสียงภาษาไทยครบทุกหัวข้อ",
          "tag": "Settings"
        },
        {
          "src": "/mods/hachishakusama/shot-04.webp",
          "alt": "เมนูหยุดเกมและเป้าหมายภารกิจภาษาไทย Hachishakusama",
          "caption": "หน้าเมนูหยุดเกมและป้ายเป้าหมายภารกิจมุมขวาบนภาษาไทยในฉากเล่นจริง",
          "tag": "Gameplay"
        }
      ]
    },
    "specs": {
      "version": "v1.0",
      "aiModel": "Gemini Helium / Neon",
      "fontUsed": "IBM Plex Sans Thai Looped (SIL OFL 1.1)",
      "translatedLines": "1,336 ข้อความ (100%)",
      "coveragePercent": 100,
      "engine": "Unreal Engine 5.4 (IoStore .pak/.utoc/.ucas)",
      "fileSize": "1.75 MB",
      "releasedAt": "21 ธ.ค. 2026",
      "updatedAt": "21 ธ.ค. 2026",
      "supportedGamePlatform": "Steam / PC (v1.02+)"
    },
    "stores": [
      {
        "platform": "steam",
        "label": "Steam (PC)",
        "url": "https://store.steampowered.com/app/4689420/",
        "steamAppId": 4689420
      }
    ],
    "files": [
      {
        "id": "hachishakusama-thaimod-v1-0",
        "fileName": "Hachishakusama_TH_v1.0.zip",
        "label": "ม็อดภาษาไทย 100% — Hachishakusama (v1.0)",
        "version": "v1.0",
        "size": "1.75 MB",
        "uploadedAt": "21 ธ.ค. 2026",
        "sha256": "6DDBAE486BE7FEC6291A35E03012D5B3994DE12EDBC40F8E3C74FAC5C2A5FB74",
        "primaryUrl": "https://github.com/MaTaReaL/matareal-modthai-releases/releases/download/hachishakusama-v1.0/Hachishakusama_TH_v1.0.zip",
        "primaryHost": "GitHub Releases",
        "backupUrl": "https://drive.google.com/open?id=1I69c1h4cusALkj3f5IHzw4QzsI75Wncm",
        "backupHost": "Google Drive",
        "installNote": "แตกไฟล์ ZIP แล้วนำโฟลเดอร์ Hassyakusama/ ไปวางรวมในโฟลเดอร์หลักของตัวเกมที่มีไฟล์ Hassyakusama.exe ได้เลย"
      }
    ],
    "fallbackSteam": {
      "name": "Hachishakusama | 八尺様がいた夏休み",
      "releaseDate": "29 ก.ค. 2026",
      "developers": [
        "Fukachi World"
      ],
      "publishers": [
        "Fukachi World"
      ],
      "genres": [
        "ผจญภัย",
        "แคชชวล",
        "อินดี้"
      ],
      "shortDescription": "ชะตากรรมของฤดูร้อนหนึ่งครั้งกับเด็กชายที่ตกเป็นที่หมายปองของฮาจิชาคุซามะ เกมสยองขวัญญี่ปุ่นที่ทั้งหลอนระทึกและอบอุ่นหัวใจไปพร้อมกัน",
      "minimumSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 10 64-bit"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 4 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "NVIDIA GeForce GTX 1060"
        }
      ],
      "recommendedSpecs": [
        {
          "label": "ระบบปฏิบัติการ",
          "value": "Windows 11 64-bit"
        },
        {
          "label": "หน่วยความจำ",
          "value": "แรม 16 GB"
        },
        {
          "label": "การ์ดจอ",
          "value": "NVIDIA GeForce RTX 2070"
        }
      ]
    }
  }
];

export function getModBySlug(slug: string): ModEntry | undefined {
  return MODS.find((m) => m.slug === slug);
}

export function getAllModSlugs(): string[] {
  return MODS.map((m) => m.slug);
}

export function getModsBySeries(seriesId: string): ModEntry[] {
  return MODS.filter((m) => m.series?.id === seriesId).sort(
    (a, b) => (a.series?.order ?? 999) - (b.series?.order ?? 999)
  );
}
