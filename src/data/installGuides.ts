export interface InstallTreeNode {
  name: string;
  type: "dir" | "file";
  /**
   * "anchor" = existing game file/folder used as landmark (Sky blue)
   * "mod" = mod file/folder the player deploys here (Emerald green — always green)
   */
  role: "anchor" | "mod";
  badge?: string;
  note?: string;
}

export interface InstallGuidePlatform {
  platformLabel: string;
  howToOpen: string;
  rootFolderHint: string;
  /** Exact count of items to deploy (e.g. "1 โฟลเดอร์", "1 โฟลเดอร์ + 2 ไฟล์") */
  dragSummary: string;
  dragItems: { name: string; type: "dir" | "file" }[];
  tree: InstallTreeNode[];
}

export interface ModInstallGuide {
  /** Exact instruction of what to open inside the downloaded ZIP */
  zipSourceHint: string;
  platforms: InstallGuidePlatform[];
}

function makeFtfGuide(zipFolder: string, exeName: string, dataFolder: string): ModInstallGuide {
  return {
    zipSourceHint: `แตกไฟล์ ZIP แล้วเปิดโฟลเดอร์ ${zipFolder}/`,
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: `โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ ${exeName}`,
        dragSummary: "1 โฟลเดอร์ + 2 ไฟล์",
        dragItems: [
          { name: "ThaiMod/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
        ],
        tree: [
          { name: exeName, type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: dataFolder, type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "ThaiMod/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  };
}

function makeSingleFolderMergeGuide(
  modFolder: string,
  zipSourceHint: string,
  exeHint: string,
  hasXbox = true,
  mergeNote = "วางรวมกับโฟลเดอร์เดิมของเกม (Merge)"
): ModInstallGuide {
  const treeNodes: InstallTreeNode[] = [
    ...(exeHint ? [{ name: exeHint, type: "file" as const, role: "anchor" as const, badge: "จุดสังเกต" }] : []),
    {
      name: "Engine/",
      type: "dir",
      role: "anchor",
      badge: exeHint ? undefined : "จุดสังเกต",
      note: "โฟลเดอร์ต้นฉบับของเกม",
    },
    { name: `${modFolder}/`, type: "dir", role: "mod", badge: "ติดตั้งที่นี่", note: mergeNote },
  ];

  const dragItems = [{ name: `${modFolder}/`, type: "dir" as const }];

  const platforms: InstallGuidePlatform[] = [
    {
      platformLabel: "Steam (PC)",
      howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ → เปิดหาไฟล์ภายในเครื่อง",
      rootFolderHint: `โฟลเดอร์หลักของเกม — มีโฟลเดอร์ ${modFolder}/ อยู่ภายใน`,
      dragSummary: "1 โฟลเดอร์",
      dragItems,
      tree: treeNodes,
    },
  ];

  if (hasXbox) {
    platforms.push({
      platformLabel: "Xbox / Game Pass (PC)",
      howToOpen: "เปิดแอป Xbox → จุดสามจุด (...) → จัดการ → ไฟล์ → เรียกดู → เข้าโฟลเดอร์ Content",
      rootFolderHint: `โฟลเดอร์ Content/ — มีโฟลเดอร์ ${modFolder}/ อยู่ภายใน`,
      dragSummary: "1 โฟลเดอร์",
      dragItems,
      tree: treeNodes,
    });
  }

  return { zipSourceHint, platforms };
}

export const INSTALL_GUIDES: Record<string, ModInstallGuide> = {
  "fran-bow": makeFtfGuide("Fran Bow", "Fran Bow.exe", "Fran Bow_Data/"),
  "dragon-quest-monsters-the-withered-world": {
    "zipSourceHint": "แตกไฟล์ ZIP จะได้โฟลเดอร์ DragonQuestMonsters4 (ตัวเต็ม) หรือ DragonQuestMonsters4Demo (Demo) พร้อม dsound.dll และ ~mods ครบในตัว",
    "platforms": [
      {
        "platformLabel": "Steam — ตัวเต็ม (Full)",
        "howToOpen": "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        "rootFolderHint": "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับโฟลเดอร์ DragonQuestMonsters4/ และ Engine/",
        "dragSummary": "1 โฟลเดอร์ (วางรวม/ทับกับโฟลเดอร์เดิมของเกม)",
        "dragItems": [
          {
            "name": "DragonQuestMonsters4/",
            "type": "dir"
          }
        ],
        "tree": [
          {
            "name": "Engine/",
            "type": "dir",
            "role": "anchor",
            "badge": "จุดสังเกต",
            "note": "โฟลเดอร์ต้นฉบับของเกม"
          },
          {
            "name": "DragonQuestMonsters4/Binaries/Win64/DragonQuestMonsters4-Win64-Shipping.exe",
            "type": "file",
            "role": "anchor",
            "badge": "จุดสังเกต"
          },
          {
            "name": "DragonQuestMonsters4/Binaries/Win64/dsound.dll",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่",
            "note": "Signature Bypass สำหรับโหลดม็อด"
          },
          {
            "name": "DragonQuestMonsters4/Content/Paks/~mods/DQM4Thai_Core_P.*",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่",
            "note": "ไฟล์หลัก .pak / .utoc / .ucas (ฟอนต์ โลโก้ เนื้อเรื่อง UI)"
          },
          {
            "name": "DragonQuestMonsters4/Content/Paks/~mods/DQM4Thai_Names_P.*",
            "type": "file",
            "role": "mod",
            "badge": "เฉพาะตัวหลัก",
            "note": "แพ็กชื่อไทย 3,218 ชื่อ (ไม่มีในแพ็ก NoNames)"
          }
        ]
      },
      {
        "platformLabel": "Steam — ตัวทดลองเล่น (Demo)",
        "howToOpen": "คลิกขวาที่ตัว Demo ใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        "rootFolderHint": "โฟลเดอร์หลักของ Demo — ตำแหน่งเดียวกับโฟลเดอร์ DragonQuestMonsters4Demo/ และ Engine/",
        "dragSummary": "1 โฟลเดอร์ (วางรวม/ทับกับโฟลเดอร์เดิมของเกม)",
        "dragItems": [
          {
            "name": "DragonQuestMonsters4Demo/",
            "type": "dir"
          }
        ],
        "tree": [
          {
            "name": "Engine/",
            "type": "dir",
            "role": "anchor",
            "badge": "จุดสังเกต",
            "note": "โฟลเดอร์ต้นฉบับของเกม"
          },
          {
            "name": "DragonQuestMonsters4Demo/Binaries/Win64/DragonQuestMonsters4Demo-Win64-Shipping.exe",
            "type": "file",
            "role": "anchor",
            "badge": "จุดสังเกต"
          },
          {
            "name": "DragonQuestMonsters4Demo/Binaries/Win64/dsound.dll",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่",
            "note": "Signature Bypass สำหรับโหลดม็อด"
          },
          {
            "name": "DragonQuestMonsters4Demo/Content/Paks/~mods/DQM4ThaiDemo_Core_P.*",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่",
            "note": "ไฟล์หลัก .pak / .utoc / .ucas (รวมป้าย ❖ เดโม ❖)"
          },
          {
            "name": "DragonQuestMonsters4Demo/Content/Paks/~mods/DQM4ThaiDemo_Names_P.*",
            "type": "file",
            "role": "mod",
            "badge": "เฉพาะตัวหลัก",
            "note": "แพ็กชื่อไทย 2,545 ชื่อ (ไม่มีในแพ็ก NoNames)"
          }
        ]
      }
    ]
  },
  "the-quintessential-quintuplets-five-memories-spent-with-you": {
    "zipSourceHint": "แตกไฟล์ TQQ_FMSWY_ThaiMod_v1.0.zip แล้วคัดลอกโฟลเดอร์ windata/",
    "platforms": [
      {
        "platformLabel": "Steam (PC)",
        "howToOpen": "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        "rootFolderHint": "โฟลเดอร์หลักของเกม (goto02) — ตำแหน่งเดียวกับ 5toubun2_steam.exe",
        "dragSummary": "1 โฟลเดอร์ (วางทับไฟล์ที่ชื่อตรงกัน)",
        "dragItems": [
          {
            "name": "windata/",
            "type": "dir"
          }
        ],
        "tree": [
          {
            "name": "5toubun2_steam.exe",
            "type": "file",
            "role": "anchor",
            "badge": "จุดสังเกต"
          },
          {
            "name": "windata/image_body.bin",
            "type": "file",
            "role": "anchor",
            "note": "ไฟล์ภาพต้นฉบับของเกม (ไม่ต้องแก้ไข)"
          },
          {
            "name": "windata/",
            "type": "dir",
            "role": "mod",
            "badge": "ติดตั้งที่นี่",
            "note": "วางทับโฟลเดอร์ windata เดิม (10 ไฟล์: config, font, motion, patch, scenario)"
          }
        ]
      }
    ]
  },
  "the-quintessential-quintuplets-memories-of-a-quintessential-summer": {
    "zipSourceHint": "แตกไฟล์ TQQ_MOQS_ThaiMod_v1.0.zip แล้วคัดลอกโฟลเดอร์ windata/",
    "platforms": [
      {
        "platformLabel": "Steam (PC)",
        "howToOpen": "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        "rootFolderHint": "โฟลเดอร์หลักของเกม (goto01) — ตำแหน่งเดียวกับ 5toubun_steam.exe",
        "dragSummary": "1 โฟลเดอร์ (วางทับไฟล์ที่ชื่อตรงกัน)",
        "dragItems": [
          {
            "name": "windata/",
            "type": "dir"
          }
        ],
        "tree": [
          {
            "name": "5toubun_steam.exe",
            "type": "file",
            "role": "anchor",
            "badge": "จุดสังเกต"
          },
          {
            "name": "windata/image_body.bin",
            "type": "file",
            "role": "anchor",
            "note": "ไฟล์ภาพต้นฉบับของเกม (ไม่ต้องแก้ไข)"
          },
          {
            "name": "windata/",
            "type": "dir",
            "role": "mod",
            "badge": "ติดตั้งที่นี่",
            "note": "วางทับโฟลเดอร์ windata เดิม (10 ไฟล์: config, font, motion, patch, scenario)"
          }
        ]
      }
    ]
  },
  "summer-memories-plus": {
    "zipSourceHint": "แตกไฟล์ SMPlus_ThaiMod_v1.0.zip แล้วคัดลอกโฟลเดอร์ www/",
    "platforms": [
      {
        "platformLabel": "Steam / GOG (PC)",
        "howToOpen": "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files) หรือเปิดโฟลเดอร์เกมที่มี Game.exe",
        "rootFolderHint": "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Game.exe",
        "dragSummary": "1 โฟลเดอร์ (วางทับไฟล์ที่ชื่อตรงกัน)",
        "dragItems": [
          {
            "name": "www/",
            "type": "dir"
          }
        ],
        "tree": [
          {
            "name": "Game.exe",
            "type": "file",
            "role": "anchor",
            "badge": "ต้นฉบับ"
          },
          {
            "name": "package.json",
            "type": "file",
            "role": "mod",
            "badge": "ม็อดเสริม HDR",
            "note": "วางทับเฉพาะเมื่อลง HDR & GPU Fix"
          },
          {
            "name": "www/data/thai_dict.json",
            "type": "file",
            "role": "mod",
            "badge": "ม็อดไทย"
          },
          {
            "name": "www/fonts/Kodchasan-Medium.ttf",
            "type": "file",
            "role": "mod",
            "badge": "ฟอนต์ไทย"
          },
          {
            "name": "www/fonts/gamefont.css",
            "type": "file",
            "role": "mod",
            "badge": "ม็อดไทย"
          },
          {
            "name": "www/js/plugins/MaTaReaL_ThaiMod.js",
            "type": "file",
            "role": "mod",
            "badge": "ม็อดไทย"
          },
          {
            "name": "www/js/plugins/MaTaReaL_UpscaleMod.js",
            "type": "file",
            "role": "mod",
            "badge": "ม็อดเสริม Upscale",
            "note": "F6 สลับ ON / OFF"
          },
          {
            "name": "www/js/plugins.js",
            "type": "file",
            "role": "mod",
            "badge": "ม็อดไทย"
          },
          {
            "name": "www/img/pictures/title*.rpgmvp",
            "type": "file",
            "role": "mod",
            "badge": "หน้าไตเติลไทย"
          }
        ]
      }
    ]
  },
  "wrestlequest": {
    "zipSourceHint": "แตกไฟล์ ZIP แล้วเปิดโฟลเดอร์ WrestleQuest/",
    "platforms": [
      {
        "platformLabel": "Steam (PC)",
        "howToOpen": "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        "rootFolderHint": "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ WrestleQuest.exe",
        "dragSummary": "2 ไฟล์ + 1 โฟลเดอร์",
        "dragItems": [
          {
            "name": "winhttp.dll",
            "type": "file"
          },
          {
            "name": "doorstop_config.ini",
            "type": "file"
          },
          {
            "name": "ThaiMod",
            "type": "dir"
          }
        ],
        "tree": [
          {
            "name": "WrestleQuest.exe",
            "type": "file",
            "role": "anchor",
            "badge": "จุดสังเกต"
          },
          {
            "name": "WrestleQuest_Data",
            "type": "dir",
            "role": "anchor"
          },
          {
            "name": "winhttp.dll",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": "doorstop_config.ini",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": "ThaiMod",
            "type": "dir",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          }
        ]
      },
      {
        "platformLabel": "Epic Games (PC)",
        "howToOpen": "ใน Epic Games Launcher กด ... ที่เกม → จัดการ (Manage) → ไอคอนโฟลเดอร์ (Installation)",
        "rootFolderHint": "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ WrestleQuest.exe",
        "dragSummary": "2 ไฟล์ + 1 โฟลเดอร์",
        "dragItems": [
          {
            "name": "winhttp.dll",
            "type": "file"
          },
          {
            "name": "doorstop_config.ini",
            "type": "file"
          },
          {
            "name": "ThaiMod",
            "type": "dir"
          }
        ],
        "tree": [
          {
            "name": "WrestleQuest.exe",
            "type": "file",
            "role": "anchor",
            "badge": "จุดสังเกต"
          },
          {
            "name": "WrestleQuest_Data",
            "type": "dir",
            "role": "anchor"
          },
          {
            "name": "winhttp.dll",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": "doorstop_config.ini",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": "ThaiMod",
            "type": "dir",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          }
        ]
      },
      {
        "platformLabel": "GOG (PC)",
        "howToOpen": "ใน GOG Galaxy กดปุ่มตั้งค่าข้าง Play → จัดการการติดตั้ง (Manage installation) → แสดงโฟลเดอร์ (Show folder)",
        "rootFolderHint": "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ WrestleQuest.exe",
        "dragSummary": "2 ไฟล์ + 1 โฟลเดอร์",
        "dragItems": [
          {
            "name": "winhttp.dll",
            "type": "file"
          },
          {
            "name": "doorstop_config.ini",
            "type": "file"
          },
          {
            "name": "ThaiMod",
            "type": "dir"
          }
        ],
        "tree": [
          {
            "name": "WrestleQuest.exe",
            "type": "file",
            "role": "anchor",
            "badge": "จุดสังเกต"
          },
          {
            "name": "WrestleQuest_Data",
            "type": "dir",
            "role": "anchor"
          },
          {
            "name": "winhttp.dll",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": "doorstop_config.ini",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": "ThaiMod",
            "type": "dir",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          }
        ]
      }
    ]
  },
  "loan-shark": {
    "zipSourceHint": "แตกไฟล์ ZIP แล้วเปิดโฟลเดอร์ Loan Shark/",
    "platforms": [
      {
        "platformLabel": "Steam (PC)",
        "howToOpen": "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        "rootFolderHint": "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Loan Shark.exe",
        "dragSummary": "3 ไฟล์",
        "dragItems": [
          {
            "name": "LoanShark_TH.pck",
            "type": "file"
          },
          {
            "name": "thai_loader.gd",
            "type": "file"
          },
          {
            "name": "override.cfg",
            "type": "file"
          }
        ],
        "tree": [
          {
            "name": "Loan Shark.exe",
            "type": "file",
            "role": "anchor",
            "badge": "จุดสังเกต"
          },
          {
            "name": "LoanShark_TH.pck",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": "thai_loader.gd",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": "override.cfg",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          }
        ]
      }
    ]
  },
  "potato-please": {
    "zipSourceHint": "แตกไฟล์ ZIP แล้วเปิดโฟลเดอร์ Potato Please/",
    "platforms": [
      {
        "platformLabel": "Steam (PC)",
        "howToOpen": "คลิกขวาที่เกมใน Steam → จัดการ → เปิดหาไฟล์ภายในเครื่อง",
        "rootFolderHint": "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ PotatoPlease.exe",
        "dragSummary": "2 โฟลเดอร์ + 3 ไฟล์",
        "dragItems": [
          {
            "name": "BepInEx/",
            "type": "dir"
          },
          {
            "name": "dotnet/",
            "type": "dir"
          },
          {
            "name": "winhttp.dll",
            "type": "file"
          },
          {
            "name": "doorstop_config.ini",
            "type": "file"
          },
          {
            "name": ".doorstop_version",
            "type": "file"
          }
        ],
        "tree": [
          {
            "name": "PotatoPlease.exe",
            "type": "file",
            "role": "anchor",
            "badge": "จุดสังเกต"
          },
          {
            "name": "PotatoPlease_Data/",
            "type": "dir",
            "role": "anchor",
            "note": "โฟลเดอร์ต้นฉบับของเกม"
          },
          {
            "name": "BepInEx/",
            "type": "dir",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": "dotnet/",
            "type": "dir",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": "winhttp.dll",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": "doorstop_config.ini",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          },
          {
            "name": ".doorstop_version",
            "type": "file",
            "role": "mod",
            "badge": "ติดตั้งที่นี่"
          }
        ]
      }
    ]
  },
  "moving-out-2": {
    zipSourceHint: "แตกไฟล์ ZIP แล้วเปิดโฟลเดอร์ MovingOut2_ThaiMod/",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ → เปิดหาไฟล์ภายในเครื่อง",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ MovingOut2.exe",
        dragSummary: "2 โฟลเดอร์ + 3 ไฟล์",
        dragItems: [
          { name: "dotnet/", type: "dir" },
          { name: "BepInEx/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: ".doorstop_version", type: "file" }
        ],
        tree: [
          { name: "MovingOut2.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "dotnet/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "BepInEx/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: ".doorstop_version", type: "file", role: "mod", badge: "ติดตั้งที่นี่" }
        ]
      },
      {
        platformLabel: "Xbox / Game Pass (PC)",
        howToOpen: "เปิดแอป Xbox → จุดสามจุด (...) → จัดการ → ไฟล์ → เรียกดู → เข้าโฟลเดอร์ Content",
        rootFolderHint: "โฟลเดอร์ Content — ตำแหน่งเดียวกับ MovingOut2.exe",
        dragSummary: "2 โฟลเดอร์ + 3 ไฟล์",
        dragItems: [
          { name: "dotnet/", type: "dir" },
          { name: "BepInEx/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: ".doorstop_version", type: "file" }
        ],
        tree: [
          { name: "MovingOut2.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "dotnet/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "BepInEx/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: ".doorstop_version", type: "file", role: "mod", badge: "ติดตั้งที่นี่" }
        ]
      }
    ]
  },
  "sea-of-solitude": {
    zipSourceHint: "แตกไฟล์ ZIP แล้วเปิดโฟลเดอร์ SOS_ThaiMod/",
    platforms: [
      {
        platformLabel: "Steam / EA App (PC)",
        howToOpen:
          "Steam: คลิกขวาเกม → จัดการ → เปิดหาไฟล์ภายในเครื่อง | EA App: จัดการ → ดูคุณสมบัติ → เปิดโฟลเดอร์",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ SeaOfSolitude.exe",
        dragSummary: "1 โฟลเดอร์",
        dragItems: [{ name: "SeaOfSolitude_Data/", type: "dir" }],
        tree: [
          { name: "SeaOfSolitude.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "SeaOfSolitude_Data/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "วางทับโฟลเดอร์เดิมและยืนยันการแทนที่ไฟล์ทั้งหมด",
          },
        ],
      },
    ],
  },

  "fears-to-fathom-home-alone": makeFtfGuide(
    "ThaiMod_EP1",
    "Fears To Fathom.exe",
    "Fears To Fathom_Data/"
  ),
  "fears-to-fathom-norwood-hitchhike": makeFtfGuide(
    "ThaiMod_EP2",
    "Fears To Fathom - Norwood Hitchhike.exe",
    "Fears To Fathom - Norwood Hitchhike_Data/"
  ),
  "fears-to-fathom-carson-house": makeFtfGuide(
    "ThaiMod_EP3",
    "Fears To Fathom - Carson House.exe",
    "Fears To Fathom - Carson House_Data/"
  ),
  "fears-to-fathom-ironbark-lookout": makeFtfGuide(
    "ThaiMod_EP4",
    "Fears to Fathom - Ironbark Lookout.exe",
    "Fears to Fathom - Ironbark Lookout_Data/"
  ),
  "fears-to-fathom-woodbury-getaway": makeFtfGuide(
    "ThaiMod_EP5",
    "Fears to Fathom - Woodbury Getaway.exe",
    "Fears to Fathom - Woodbury Getaway_Data/"
  ),
  "fears-to-fathom-scratch-creek": makeFtfGuide(
    "ThaiMod_ScratchCreek",
    "Fears to Fathom - Scratch Creek.exe",
    "Fears to Fathom - Scratch Creek_Data/"
  ),

  "venus-vacation-prism-dead-or-alive-xtreme": {
    zipSourceHint: "แตกไฟล์ ZIP แล้วเลือกโฟลเดอร์ archive/ และ fdata_package/ (ข้ามไฟล์ README)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ → เปิดหาไฟล์ภายในเครื่อง",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ VVPrism.exe",
        dragSummary: "2 โฟลเดอร์",
        dragItems: [
          { name: "archive/", type: "dir" },
          { name: "fdata_package/", type: "dir" },
        ],
        tree: [
          { name: "VVPrism.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "archive/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "ยืนยันการวางทับไฟล์เดิม",
          },
          {
            name: "fdata_package/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "ยืนยันการวางทับไฟล์เดิม",
          },
        ],
      },
    ],
  },

  outbound: {
    zipSourceHint: "แตกไฟล์ ZIP แล้วเลือก 2 โฟลเดอร์ และ 3 ไฟล์ข้างล่างนี้ (ข้ามไฟล์ README_TH.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ → เปิดหาไฟล์ภายในเครื่อง",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Outbound.exe",
        dragSummary: "2 โฟลเดอร์ + 3 ไฟล์",
        dragItems: [
          { name: "BepInEx/", type: "dir" },
          { name: "dotnet/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: ".doorstop_version", type: "file" },
        ],
        tree: [
          { name: "Outbound.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Outbound_Data/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "BepInEx/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "dotnet/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: ".doorstop_version", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
      {
        platformLabel: "Xbox / Game Pass (PC)",
        howToOpen: "เปิดแอป Xbox → จุดสามจุด (...) → จัดการ → ไฟล์ → เรียกดู → เข้าโฟลเดอร์ Content",
        rootFolderHint: "โฟลเดอร์ Content/ — ตำแหน่งเดียวกับ Outbound.exe",
        dragSummary: "2 โฟลเดอร์ + 3 ไฟล์",
        dragItems: [
          { name: "BepInEx/", type: "dir" },
          { name: "dotnet/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: ".doorstop_version", type: "file" },
        ],
        tree: [
          { name: "gamelaunchhelper.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Outbound.exe", type: "file", role: "anchor" },
          { name: "BepInEx/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "dotnet/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: ".doorstop_version", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  },

  "farm-and-feast": {
    zipSourceHint: "แตกไฟล์ ZIP แล้วเปิดโฟลเดอร์ Mod_Files/ เพื่อคัดลอกไฟล์ทั้งหมดภายใน",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม Farm & Feast ใน Steam → จัดการ → เปิดหาไฟล์ภายในเครื่อง",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Farm & Feast.exe",
        dragSummary: "2 โฟลเดอร์ + 3 ไฟล์",
        dragItems: [
          { name: "BepInEx/", type: "dir" },
          { name: "dotnet/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: ".doorstop_version", type: "file" },
        ],
        tree: [
          { name: "Farm & Feast.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Farm & Feast_Data/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "BepInEx/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "dotnet/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: ".doorstop_version", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  },

  "control-im-not-coming-back": {
    zipSourceHint: "แตกไฟล์ ZIP แล้วเลือก 1 โฟลเดอร์ และ 2 ไฟล์ข้างล่างนี้ (ข้ามไฟล์ README_TH.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ → เปิดหาไฟล์ภายในเครื่อง",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับไฟล์ .exe เปิดเกม",
        dragSummary: "1 โฟลเดอร์ + 2 ไฟล์",
        dragItems: [
          { name: "ThaiMod/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
        ],
        tree: [
          { name: "Control, I'm Not Coming Back.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "ThaiMod/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  },

  routine: makeSingleFolderMergeGuide(
    "Routine",
    "แตกไฟล์ ZIP แล้วเลือกโฟลเดอร์ Routine/ (ข้ามไฟล์ README)",
    "Routine.exe",
    true
  ),
  denshattack: makeSingleFolderMergeGuide(
    "Denshattack_Proto",
    "แตกไฟล์ ZIP แล้วเลือกโฟลเดอร์ Denshattack_Proto/ (ข้ามไฟล์ README)",
    "Denshattack.exe",
    true
  ),
  aphelion: makeSingleFolderMergeGuide(
    "PIO",
    "แตกไฟล์ ZIP แล้วเลือกโฟลเดอร์ PIO/ (ข้ามไฟล์ README)",
    "",
    true
  ),
  "terrible-lizards": makeSingleFolderMergeGuide(
    "terrible_lizards",
    "แตกไฟล์ ZIP → เปิดโฟลเดอร์ TerribleLizards_Thai_P/ → เลือกโฟลเดอร์ terrible_lizards/",
    "",
    true
  ),
  "gori-cuddly-carnage": makeSingleFolderMergeGuide(
    "GoriCuddlyCarnage",
    "แตกไฟล์ ZIP แล้วเลือกโฟลเดอร์ GoriCuddlyCarnage/ (ข้ามไฟล์ README)",
    "Gori_Cuddly_Carnage.exe",
    false
  ),
  "paw-patrol-dino-world": {
    zipSourceHint: "เลือกดาวน์โหลดให้ตรงแพลตฟอร์ม → แตกไฟล์ ZIP แล้วเลือกโฟลเดอร์ PDW/",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ → เปิดหาไฟล์ภายในเครื่อง",
        rootFolderHint: "โฟลเดอร์หลักของเกม — มีโฟลเดอร์ Engine/ และ PDW/ อยู่ภายใน",
        dragSummary: "1 โฟลเดอร์",
        dragItems: [{ name: "PDW/", type: "dir" }],
        tree: [
          { name: "Engine/", type: "dir", role: "anchor", badge: "จุดสังเกต", note: "โฟลเดอร์ต้นฉบับของเกม" },
          {
            name: "PDW/",
            type: "dir",
            role: "mod",
            badge: "ติดตั้งที่นี่",
            note: "วางรวมกับโฟลเดอร์เดิม (Merge)",
          },
        ],
      },
      {
        platformLabel: "Xbox / Game Pass (PC)",
        howToOpen: "เปิดแอป Xbox → จุดสามจุด (...) → จัดการ → ไฟล์ → เรียกดู → เข้าโฟลเดอร์ Content",
        rootFolderHint: "โฟลเดอร์ Content/ — มีโฟลเดอร์ Engine/ และ PDW/ อยู่ภายใน",
        dragSummary: "1 โฟลเดอร์",
        dragItems: [{ name: "PDW/", type: "dir" }],
        tree: [
          { name: "Engine/", type: "dir", role: "anchor", badge: "จุดสังเกต", note: "โฟลเดอร์ต้นฉบับของเกม" },
          {
            name: "PDW/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "ยืนยันวางทับ PDW-WinGDK.pak (แนะนำสำรองไฟล์เดิมก่อน)",
          },
        ],
      },
    ],
  },

  "forza-horizon-6": {
    zipSourceHint: "แบบตัวติดตั้ง: เปิด FH6_ThaiMod_Setup.exe | แบบวางไฟล์เอง: แตกไฟล์แล้วเลือกโฟลเดอร์ media/",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวา Forza Horizon 6 ใน Steam → จัดการ → เปิดหาไฟล์ภายในเครื่อง",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ ForzaHorizon6.exe",
        dragSummary: "1 โฟลเดอร์ • รองรับตัวติดตั้ง",
        dragItems: [{ name: "media/", type: "dir" }],
        tree: [
          { name: "ForzaHorizon6.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "media/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "วางรวมกับโฟลเดอร์เดิมและยืนยันการแทนที่ไฟล์",
          },
        ],
      },
      {
        platformLabel: "Xbox / Game Pass (PC)",
        howToOpen: "เปิดแอป Xbox → จุดสามจุด (...) → จัดการ → ไฟล์ → เรียกดู → เข้าโฟลเดอร์ Content",
        rootFolderHint: "โฟลเดอร์ Content/ — ตำแหน่งเดียวกับ ForzaHorizon6.exe",
        dragSummary: "1 โฟลเดอร์ • รองรับตัวติดตั้ง",
        dragItems: [{ name: "media/", type: "dir" }],
        tree: [
          { name: "ForzaHorizon6.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "media/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "วางรวมกับโฟลเดอร์เดิมและยืนยันการแทนที่ไฟล์",
          },
        ],
      },
    ],
  },

  "hope-in-the-city": {
    zipSourceHint: "แตกไฟล์ ZIP → เปิดโฟลเดอร์ HopeInTheCity_ThaiMod/ → เลือก 2 โฟลเดอร์ และ 2 ไฟล์ (ข้าม README)",
    platforms: [
      {
        platformLabel: "Steam / Xbox Game Pass (PC)",
        howToOpen:
          "Steam: จัดการ → เปิดหาไฟล์ภายในเครื่อง | Xbox: จัดการ → ไฟล์ → เรียกดู → เข้าโฟลเดอร์ Content",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ HITC.exe",
        dragSummary: "2 โฟลเดอร์ + 2 ไฟล์",
        dragItems: [
          { name: "HITC_Data/", type: "dir" },
          { name: "ThaiMod/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
        ],
        tree: [
          { name: "HITC.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "HITC_Data/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "ยืนยันการวางรวมและแทนที่ไฟล์",
          },
          { name: "ThaiMod/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  },

  "super-meat-boy-3d": {
    zipSourceHint: "แตกไฟล์ ZIP → เปิดโฟลเดอร์ SMB3D_ThaiMod/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam / Epic Games (PC)",
        howToOpen:
          "Steam: คลิกขวาเกม → จัดการ → เปิดหาไฟล์ภายในเครื่อง | Epic: จุดสามจุด (...) → จัดการ → เปิดตำแหน่งการติดตั้ง",
        rootFolderHint: "โฟลเดอร์หลักของเกม — มีโฟลเดอร์ Engine/ และ SMB/ อยู่ภายใน",
        dragSummary: "1 โฟลเดอร์",
        dragItems: [{ name: "SMB/", type: "dir" }],
        tree: [
          { name: "Engine/", type: "dir", role: "anchor", badge: "จุดสังเกต", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "SMB/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่", note: "วางรวมกับโฟลเดอร์เดิมของเกม (Merge)" },
        ],
      },
      {
        platformLabel: "Xbox / Game Pass (PC)",
        howToOpen: "เปิดแอป Xbox → จุดสามจุด (...) → จัดการ → ไฟล์ → เรียกดู → เข้าโฟลเดอร์ Content",
        rootFolderHint: "โฟลเดอร์ Content/ — มีโฟลเดอร์ Engine/ และ SMB/ อยู่ภายใน",
        dragSummary: "1 โฟลเดอร์",
        dragItems: [{ name: "SMB/", type: "dir" }],
        tree: [
          { name: "Engine/", type: "dir", role: "anchor", badge: "จุดสังเกต", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "SMB/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่", note: "วางรวมกับโฟลเดอร์เดิมของเกม (Merge)" },
        ],
      },
    ],
  },

  "doom-the-dark-ages-revelations": {
    zipSourceHint: "ไฟล์หลัก (Drag & Drop): แตกไฟล์ ZIP → เลือกโฟลเดอร์ base/ (ข้าม README_TH.txt) | หากใช้ Atlan ให้โหลดไฟล์เสริมแล้ววางทั้ง ZIP ใน mods/",
    platforms: [
      {
        platformLabel: "Steam (PC) — Drag & Drop",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ DOOMTheDarkAges.exe",
        dragSummary: "1 โฟลเดอร์",
        dragItems: [{ name: "base/", type: "dir" }],
        tree: [
          { name: "DOOMTheDarkAges.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "base/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "วางรวมกับโฟลเดอร์เดิมและยืนยันการแทนที่ไฟล์",
          },
        ],
      },
      {
        platformLabel: "Xbox / Game Pass (PC) — Drag & Drop",
        howToOpen: "เปิดแอป Xbox → จุดสามจุด (...) → จัดการ → ไฟล์ → เรียกดู → เข้าโฟลเดอร์ DOOM- The Ages\\Content",
        rootFolderHint: "โฟลเดอร์ Content/ — ตำแหน่งเดียวกับ DOOMTheDarkAges.exe",
        dragSummary: "1 โฟลเดอร์",
        dragItems: [{ name: "base/", type: "dir" }],
        tree: [
          { name: "DOOMTheDarkAges.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "base/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "วางรวมกับโฟลเดอร์เดิมและยืนยันการแทนที่ไฟล์",
          },
        ],
      },
      {
        platformLabel: "Steam (PC) — ตัวเลือกเสริม Atlan Mod Loader",
        howToOpen: "ติดตั้ง Atlan Mod Loader (v10+) ลงในโฟลเดอร์เกม แล้วเปิดโฟลเดอร์ mods/",
        rootFolderHint: "โฟลเดอร์หลักของเกม — วางไฟล์ ZIP เวอร์ชัน Atlan (ห้ามแตกไฟล์) ไว้ใน mods/",
        dragSummary: "1 ไฟล์ ZIP (ห้ามแตกไฟล์)",
        dragItems: [{ name: "DOOM_TheDarkAges_Revelations_ThaiMod_Atlan_v1.0.zip", type: "file" }],
        tree: [
          { name: "DOOMTheDarkAges.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "AtlanModLoader.exe", type: "file", role: "anchor", badge: "ติดตั้งก่อน" },
          {
            name: "mods/DOOM_TheDarkAges_Revelations_ThaiMod_Atlan_v1.0.zip",
            type: "file",
            role: "mod",
            badge: "วางทั้งไฟล์ ZIP ที่นี่",
            note: "ห้ามแตกไฟล์ แล้วเปิด AtlanModLoader.exe เพื่อโหลดม็อด",
          },
        ],
      },
    ],
  },
  "terminus-day-zero": makeFtfGuide("TDZ_ThaiMod", "DayZero.exe", "DayZero_Data/"),
  "hela": makeSingleFolderMergeGuide(
    "Hela",
    "แตกไฟล์ ZIP → เปิดโฟลเดอร์ Hela_ThaiMod/ (ข้าม README_TH.txt และ OFL_FONT_LICENSE.txt)",
    "Hela.exe",
    true
  ),
  "small-spaces": makeSingleFolderMergeGuide(
    "SmallSpaces",
    "แตกไฟล์ ZIP → เปิดโฟลเดอร์ SmallSpaces_ThaiMod/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    "SmallSpaces.exe",
    false
  ),
  "high-on-life-2": makeSingleFolderMergeGuide(
    "HighOnLife2",
    "แตกไฟล์ ZIP → เปิดโฟลเดอร์ HighOnLife2_ThaiMod/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    "HighOnLife2.exe",
    true
  ),
  "dome-keeper": {
    zipSourceHint: "เลือกดาวน์โหลดไฟล์ให้ตรงแพลตฟอร์ม: Steam/GOG/Epic ใช้ไฟล์ ZIP วางตรงใน mods/ (ไม่ต้องแตกไฟล์) | Xbox Game Pass แตกไฟล์แล้วเปิดโฟลเดอร์ DomeKeeper_Xbox_ThaiMod/",
    platforms: [
      {
        platformLabel: "Steam / GOG / Epic (PC)",
        howToOpen: "Steam: คลิกขวาเกม → จัดการ → เปิดหาไฟล์ภายในเครื่อง (GOG / Epic: เปิดโฟลเดอร์ติดตั้งเกม)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — วางไฟล์ ZIP ทั้งไฟล์ลงในโฟลเดอร์ mods/ (ไม่ต้องแตกไฟล์)",
        dragSummary: "1 ไฟล์ ZIP (ไม่ต้องแตกไฟล์)",
        dragItems: [{ name: "DK_PC_Steam_GOG_ThaiMod_v1.0.zip", type: "file" }],
        tree: [
          { name: "DomeKeeper.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "mods/DK_PC_Steam_GOG_ThaiMod_v1.0.zip",
            type: "file",
            role: "mod",
            badge: "วางทั้งไฟล์ ZIP ที่นี่",
            note: "วางไฟล์ ZIP ในโฟลเดอร์ mods/ โดยไม่ต้องแตกไฟล์ แล้วเข้าเกมไปที่ Options → Game → Languages → เลือก ภาษาไทย",
          },
        ],
      },
      {
        platformLabel: "Xbox Game Pass (PC)",
        howToOpen: "แอป Xbox: จัดการ → ไฟล์ → เรียกดู",
        rootFolderHint: "แตกไฟล์ ZIP แล้วเปิดเข้าไปในโฟลเดอร์ DomeKeeper_Xbox_ThaiMod/ เพื่อคัดลอกโฟลเดอร์ Content/ มาวางทับ",
        dragSummary: "1 โฟลเดอร์ (Content/)",
        dragItems: [{ name: "Content/", type: "dir" }],
        tree: [
          {
            name: "Content/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "แนะนำให้สำรอง boot.hvp และ data.hvp เดิมก่อนวางทับ แล้วเข้าเกมไปที่ Options → Game → Languages → เลือก ภาษาไทย",
          },
        ],
      },
    ],
  },
  "tales-beyond-the-tomb-pineville-night-stalker": {
    zipSourceHint: "แตกไฟล์ ZIP แล้วเปิดเข้าไปในโฟลเดอร์ TBTT_Pineville_ThaiMod/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Tales Beyond The Tomb - Pineville Night Stalker.exe",
        dragSummary: "2 โฟลเดอร์ + 3 ไฟล์",
        dragItems: [
          { name: "BepInEx/", type: "dir" },
          { name: "dotnet/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: ".doorstop_version", type: "file" },
        ],
        tree: [
          { name: "Tales Beyond The Tomb - Pineville Night Stalker.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Tales Beyond The Tomb - Pineville Night Stalker_Data/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม (ไม่ถูกแก้ไข)" },
          { name: "BepInEx/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "dotnet/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: ".doorstop_version", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  },
  "scrutinized": {
    zipSourceHint: "แตกไฟล์ ZIP แล้วเปิดเข้าไปในโฟลเดอร์ Scrutinized_ThaiMod/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Scrutinized.exe",
        dragSummary: "1 โฟลเดอร์ + 2 ไฟล์",
        dragItems: [
          { name: "ThaiMod/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
        ],
        tree: [
          { name: "Scrutinized.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Scrutinized_Data/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม (ไม่ถูกแก้ไข)" },
          { name: "ThaiMod/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  },
  "return-to-ash": {
    zipSourceHint: "แตกไฟล์ ZIP แล้วเปิดเข้าไปในโฟลเดอร์ ReturnToAsh_ThaiMod/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ returntoash.exe",
        dragSummary: "1 โฟลเดอร์ (game/)",
        dragItems: [{ name: "game/", type: "dir" }],
        tree: [
          { name: "returntoash.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "renpy/", type: "dir", role: "anchor", note: "โฟลเดอร์ระบบ Ren'Py ของเกม" },
          { name: "game/", type: "dir", role: "mod", badge: "วางทับ / รวมที่นี่", note: "วางรวมกับ game/ เดิม (ไม่ทับ archive.rpa)" },
        ],
      },
      {
        platformLabel: "Epic Games (PC)",
        howToOpen: "คลิกจุดสามจุด (...) ข้างชื่อเกมใน Epic Games → Manage → กดไอคอนโฟลเดอร์ Installation",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ returntoash.exe",
        dragSummary: "1 โฟลเดอร์ (game/)",
        dragItems: [{ name: "game/", type: "dir" }],
        tree: [
          { name: "returntoash.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "renpy/", type: "dir", role: "anchor", note: "โฟลเดอร์ระบบ Ren'Py ของเกม" },
          { name: "game/", type: "dir", role: "mod", badge: "วางทับ / รวมที่นี่", note: "วางรวมกับ game/ เดิม (ไม่ทับ archive.rpa)" },
        ],
      },
    ],
  },
  "doki-doki-literature-club": {
    zipSourceHint: "แตกไฟล์ DDLC_Original_ThaiMod_v1.2.zip (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ DDLC.exe",
        dragSummary: "1 โฟลเดอร์ (game/)",
        dragItems: [{ name: "game/", type: "dir" }],
        tree: [
          { name: "DDLC.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "renpy/", type: "dir", role: "anchor", note: "โฟลเดอร์ระบบ Ren'Py ของเกม" },
          { name: "game/", type: "dir", role: "mod", badge: "วางทับ / รวมที่นี่", note: "วางรวมกับ game/ เดิม (ไม่ทับ scripts.rpa)" },
        ],
      },
    ],
  },
  "doki-doki-literature-club-plus": {
    zipSourceHint: "แตกไฟล์ DDLC_Plus_Epic_ThaiMod_v1.2.zip (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Epic Games (PC)",
        howToOpen: "คลิกจุดสามจุด (...) ข้างชื่อเกมใน Epic Games → Manage → กดไอคอนโฟลเดอร์ Installation",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ DDLC.exe",
        dragSummary: "1 โฟลเดอร์ (game/)",
        dragItems: [{ name: "game/", type: "dir" }],
        tree: [
          { name: "DDLC.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "renpy/", type: "dir", role: "anchor", note: "โฟลเดอร์ระบบ Ren'Py ของเกม" },
          { name: "game/", type: "dir", role: "mod", badge: "วางทับ / รวมที่นี่", note: "วางรวมกับ game/ เดิม (ไม่ทับ archive.rpa)" },
        ],
      },
    ],
  },
  "terrors-to-unveil-intrusion": makeFtfGuide(
    "TTU_Ep1_ThaiMod",
    "Terrors to Unveil - Intrusion.exe",
    "Terrors to Unveil - Intrusion_Data/"
  ),
  "aot3": {
    zipSourceHint: "แตกไฟล์ AOT3_Full_ThaiMod_v1.4.2_Kanit.zip หรือ AOT3_Full_ThaiMod_v1.4.2_Sarabun.zip (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ AOT3.exe",
        dragSummary: "1 โฟลเดอร์ + 1 ไฟล์",
        dragItems: [
          { name: "asset/", type: "dir" },
          { name: "dinput8.dll", type: "file" },
        ],
        tree: [
          { name: "AOT3.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "steaminput_setting/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "asset/", type: "dir", role: "mod", badge: "วางรวม / ทับที่นี่", note: "วางรวมกับ asset/ เดิมของเกม" },
          { name: "dinput8.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่", note: "ปลั๊กอินโหลดภาษาไทย" },
        ],
      },
    ],
  },
  "oboro-no-ichi": makeFtfGuide(
    "OboroNoIchi_ThaiMod",
    "Oboro No Ichi.exe",
    "Oboro No Ichi_Data/"
  ),
  "lego-party": {
    zipSourceHint: "แตกไฟล์ LEGO_Party_ThaiMod_v1.0.zip — ข้าม README.txt และ OFL_FONT_LICENSE.txt",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ LEGO Party.exe",
        dragSummary: "1 โฟลเดอร์ — LEGO Party_Data/",
        dragItems: [{ name: "LEGO Party_Data/", type: "dir" }],
        tree: [
          { name: "LEGO Party.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "LEGO Party_Data/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "วางรวมและกดยืนยันวางทับ 2 ไฟล์ใน StreamingAssets/aa/StandaloneWindows64/",
          },
        ],
      },
    ],
  },
  "nobody-wants-to-die": {
    zipSourceHint: "แตกไฟล์ NWTD_ThaiMod_v1.0.zip — ข้าม README.txt และ OFL_FONT_LICENSE.txt",
    platforms: [
      {
        platformLabel: "Steam / Epic Games (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam (จัดการ → เปิดหาไฟล์ภายในเครื่อง) หรือใน Epic Games (จุดสามจุด ... → จัดการ → โฟลเดอร์ติดตั้ง)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ detnoir.exe",
        dragSummary: "1 โฟลเดอร์ — detnoir/",
        dragItems: [{ name: "detnoir/", type: "dir" }],
        tree: [
          { name: "detnoir.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Engine/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          {
            name: "detnoir/",
            type: "dir",
            role: "mod",
            badge: "วางรวม / ทับที่นี่",
            note: "วางรวมกับ detnoir/ เดิมของเกม (ไฟล์ม็อด 3 ไฟล์จะไปอยู่ใน Content/Paks/~mods/)",
          },
        ],
      },
    ],
  },
  "professor-layton-and-the-new-world-of-steam": {
    zipSourceHint: "แตกไฟล์ PL_NWoS_ThaiMod_v1.0.zip — ข้าม README.txt และ OFL_FONT_LICENSE.txt",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ LaytonGame.exe",
        dragSummary: "1 โฟลเดอร์ — L5LT_UE/",
        dragItems: [{ name: "L5LT_UE/", type: "dir" }],
        tree: [
          { name: "LaytonGame.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Engine/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          {
            name: "L5LT_UE/",
            type: "dir",
            role: "mod",
            badge: "วางรวม / ทับที่นี่",
            note: "วางรวมกับ L5LT_UE/ เดิมของเกม (ไฟล์ม็อด 3 ไฟล์จะไปอยู่ใน Content/Paks/~mods/)",
          },
        ],
      },
    ],
  },
  "waltz-and-jam": {
    zipSourceHint: "แตกไฟล์ WaltzAndJam_ThaiMod_v1.0.zip — ข้าม README.txt และ OFL_FONT_LICENSE.txt",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ WaltzAndJam.exe",
        dragSummary: "1 โฟลเดอร์ — WaltzAndJam_Data/",
        dragItems: [{ name: "WaltzAndJam_Data/", type: "dir" }],
        tree: [
          { name: "WaltzAndJam.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "WaltzAndJam_Data/",
            type: "dir",
            role: "mod",
            badge: "วางทับ / รวมที่นี่",
            note: "วางรวมและกดยืนยันวางทับ 5 ไฟล์ใน StreamingAssets/aa/StandaloneWindows64/",
          },
        ],
      },
    ],
  },
  "we-were-here-tomorrow": {
    zipSourceHint: "แตกไฟล์ WWHT_ThaiMod_v1.0.zip แล้วเปิดเข้าไปในโฟลเดอร์ WWHT_ThaiMod/ (ข้าม README_TH.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ We Were Here Tomorrow.exe",
        dragSummary: "3 โฟลเดอร์ + 3 ไฟล์",
        dragItems: [
          { name: "BepInEx/", type: "dir" },
          { name: "dotnet/", type: "dir" },
          { name: "We Were Here Tomorrow_Data/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: ".doorstop_version", type: "file" },
        ],
        tree: [
          { name: "We Were Here Tomorrow.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "We Were Here Tomorrow_Data/",
            type: "dir",
            role: "mod",
            badge: "วางรวม / ทับที่นี่",
            note: "วางรวมกับโฟลเดอร์เดิมของเกม (ทับไฟล์ภาษาไทยใน StreamingAssets/Language/English/)",
          },
          { name: "BepInEx/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "dotnet/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: ".doorstop_version", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  },
  "stage-tour": {
    zipSourceHint: "แตกไฟล์ STAGE_TOUR_ThaiMod_v1.0.zip แล้วเปิดเข้าไปในโฟลเดอร์ STAGE_TOUR_ThaiMod/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ StageTour.exe",
        dragSummary: "1 โฟลเดอร์ — StageTour_Data/",
        dragItems: [{ name: "StageTour_Data/", type: "dir" }],
        tree: [
          { name: "StageTour.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          {
            name: "StageTour_Data/",
            type: "dir",
            role: "mod",
            badge: "วางรวม / ทับที่นี่",
            note: "วางรวมกับโฟลเดอร์เดิมของเกมและกดยืนยันวางทับ 4 ไฟล์ (.assets และ .bundle ใน StreamingAssets/aa/StandaloneWindows64/)",
          },
        ],
      },
    ],
  },
  "blind-descent": makeSingleFolderMergeGuide(
    "BlindDescent",
    "แตกไฟล์ BD_ThaiMod_v1.0.zip — ข้าม README.txt และ OFL_FONT_LICENSE.txt",
    "BlindDescentSteam.exe",
    false,
    "วางรวมกับโฟลเดอร์ BlindDescent/ เดิมของเกม (ไฟล์ม็อด 3 ไฟล์จะไปอยู่ใน Content/Paks/~mods/)"
  ),
  "gearsmith": {
    zipSourceHint: "แตกไฟล์ GEARSMITH_ThaiMod_v1.0.zip แล้วเปิดเข้าไปในโฟลเดอร์ GEARSMITH/ (แนะนำให้สำรอง GEARSMITH.pck เดิมเก็บไว้ก่อน)",
    platforms: [
      {
        platformLabel: "Steam / PC",
        howToOpen: "คลิกขวาที่เกมใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ GEARSMITH.exe",
        dragSummary: "1 ไฟล์ — GEARSMITH.pck",
        dragItems: [{ name: "GEARSMITH.pck", type: "file" }],
        tree: [
          { name: "GEARSMITH.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Licenses/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          {
            name: "GEARSMITH.pck",
            type: "file",
            role: "mod",
            badge: "วางทับที่นี่",
            note: "วางทับไฟล์ GEARSMITH.pck เดิมในโฟลเดอร์หลักของเกม (สำรองไฟล์เดิมไว้ก่อน)",
          },
        ],
      },
    ],
  },
  "citystate-metropolis": {
    zipSourceHint: "แตกไฟล์ CSM_ThaiFix_v1.0.zip ออกมา จะได้โฟลเดอร์ CitystateMetropolis_TH/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam / PC",
        howToOpen: "กดปุ่ม Win + R แล้ววาง %USERPROFILE%\\AppData\\LocalLow\\Andy Sztark\\Citystate Metropolis\\Mods\\ หรือกด Open Folder จากหน้า Mods ในเกม",
        rootFolderHint: "โฟลเดอร์ Mods ใน AppData ของเกม — แยกจากโฟลเดอร์ติดตั้งเกมบน Steam",
        dragSummary: "1 โฟลเดอร์ — CitystateMetropolis_TH/",
        dragItems: [{ name: "CitystateMetropolis_TH/", type: "dir" }],
        tree: [
          { name: "disabled.txt", type: "file", role: "anchor", badge: "จุดสังเกต", note: "ไฟล์สถานะเปิด-ปิดม็อดในโฟลเดอร์ Mods\\" },
          {
            name: "CitystateMetropolis_TH/",
            type: "dir",
            role: "mod",
            badge: "ติดตั้งที่นี่",
            note: "วางทั้งโฟลเดอร์ CitystateMetropolis_TH/ ลงในโฟลเดอร์ Mods\\ (เข้าเกมแล้วเป็นภาษาไทยทันที)",
          },
        ],
      },
    ],
  },
  "disturbing-fears-workplace": makeFtfGuide(
    "DISTURBING FEARS - Workplace",
    "DISTURBING FEARS - Workplace.exe",
    "DISTURBING FEARS - Workplace_Data"
  ),
  "fate-extra-record-demo": makeSingleFolderMergeGuide(
    "Record",
    "แตกไฟล์ FateEXTRARecord_Demo_TH_v1.0.zip ออกมา จะได้โฟลเดอร์ Record/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    "Record.exe",
    false,
    "วางรวมกับโฟลเดอร์ Record/ เดิมของเกม (มีแค่ไฟล์ FateEXTRARecord_TH_P.pak ใน ~mods — ไม่มี .dll)"
  ),
  "escape-simulator-2": makeFtfGuide(
    "ES2_ThaiMod",
    "Escape Simulator 2.exe",
    "Escape Simulator 2_Data"
  ),
  "enotria-the-last-song": makeSingleFolderMergeGuide(
    "Enotria",
    "แตกไฟล์ EnotriaTheLastSong_ThaiMod_v1.0_MaTaReaL.zip ออกมา จะได้โฟลเดอร์ Enotria/ (ข้าม README_TH.txt และ OFL_Maitree.txt)",
    "Enotria.exe",
    false,
    "วางรวมกับโฟลเดอร์ Enotria/ เดิมของเกม (มีครบ 3 ไฟล์ IoStore: .pak + .utoc + .ucas ใน ~mods — ไม่มี .dll)"
  ),
  "hachishaku": makeSingleFolderMergeGuide(
    "Hachishaku",
    "แตกไฟล์ Hachishaku_TH_v1.0.zip ออกมา จะได้โฟลเดอร์ Hachishaku/ (ข้าม README_TH.txt และ OFL_FONT_LICENSE.txt)",
    "Hachishaku.exe",
    false,
    "วางรวมกับโฟลเดอร์ Hachishaku/ เดิมของเกม (มีครบ 3 ไฟล์ IoStore: .pak + .utoc + .ucas ใน ~mods — ไม่มี .dll)"
  ),
  "hachishakusama": makeSingleFolderMergeGuide(
    "Hassyakusama",
    "แตกไฟล์ Hachishakusama_TH_v1.0.zip ออกมา จะได้โฟลเดอร์ Hassyakusama/ (ข้าม README_TH.txt และ OFL_FONT_LICENSE.txt)",
    "Hassyakusama.exe",
    false,
    "วางรวมกับโฟลเดอร์ Hassyakusama/ เดิมของเกม (มีครบ 3 ไฟล์ IoStore: .pak + .utoc + .ucas ใน ~mods — ไม่มี .dll)"
  ),
  "subliminal": makeSingleFolderMergeGuide(
    "Subliminal",
    "แตกไฟล์ Subliminal_EP1_ThaiMod_v1.0.zip ออกมา จะได้โฟลเดอร์ Subliminal/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    "Subliminal.exe",
    false,
    "วางรวมกับโฟลเดอร์ Subliminal/ เดิมของเกม (มีครบ 3 ไฟล์ IoStore: .pak + .utoc + .ucas ใน ~mods — ไม่มี .dll)"
  ),
  "cato-buttered-cat": makeFtfGuide(
    "CATO_ThaiMod",
    "CATO.exe",
    "CATO_Data"
  ),
  "s4u-citypunk-2011-and-love-punch": makeFtfGuide(
    "S4U_ThaiMod",
    "SpeakForYou.exe",
    "SpeakForYou_Data"
  ),
  "big-walk": {
    zipSourceHint: "แตกไฟล์ BigWalk_ThaiMod_v1.0.zip แล้วเปิดโฟลเดอร์ Big Walk/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม Big Walk ใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Big Walk.exe",
        dragSummary: "2 โฟลเดอร์ + 3 ไฟล์",
        dragItems: [
          { name: "BepInEx/", type: "dir" },
          { name: "dotnet/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: ".doorstop_version", type: "file" },
        ],
        tree: [
          { name: "Big Walk.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Big Walk_Data/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "GameAssembly.dll", type: "file", role: "anchor", note: "ไฟล์ต้นฉบับของเกม" },
          { name: "BepInEx/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "dotnet/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: ".doorstop_version", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  },
  "despelote": {
    zipSourceHint: "แตกไฟล์ Despelote_ThaiMod_v1.0.zip แล้วเปิดโฟลเดอร์ Despelote_ThaiMod/ (ข้าม README_TH.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม despelote ใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ despelote.exe",
        dragSummary: "2 โฟลเดอร์ + 3 ไฟล์",
        dragItems: [
          { name: "BepInEx/", type: "dir" },
          { name: "dotnet/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: ".doorstop_version", type: "file" },
        ],
        tree: [
          { name: "despelote.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "despelote_Data/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "GameAssembly.dll", type: "file", role: "anchor", note: "ไฟล์ต้นฉบับของเกม" },
          { name: "BepInEx/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "dotnet/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: ".doorstop_version", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  },
  "onirism": {
    zipSourceHint: "แตกไฟล์ Onirism_ThaiMod_v1.0.zip แล้วเปิดโฟลเดอร์ Onirism/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม Onirism ใน Steam → จัดการ (Manage) → เปิดดูไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Onirism.exe",
        dragSummary: "1 โฟลเดอร์ + 2 ไฟล์",
        dragItems: [
          { name: "ThaiMod/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
        ],
        tree: [
          { name: "Onirism.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Onirism_Data/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "UnityPlayer.dll", type: "file", role: "anchor", note: "ไฟล์ต้นฉบับของเกม" },
          { name: "ThaiMod/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  },
  "sandcastle": {
    zipSourceHint: "แตกไฟล์ Sandcastle_ThaiMod_v1.0.zip แล้วเปิดโฟลเดอร์ Sandcastle/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม Sandcastle ใน Steam → จัดการ (Manage) → เปิดดูไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Sandcastle.exe",
        dragSummary: "2 โฟลเดอร์ + 3 ไฟล์",
        dragItems: [
          { name: "BepInEx/", type: "dir" },
          { name: "dotnet/", type: "dir" },
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: ".doorstop_version", type: "file" },
        ],
        tree: [
          { name: "Sandcastle.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Sandcastle_Data/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "GameAssembly.dll", type: "file", role: "anchor", note: "ไฟล์ต้นฉบับของเกม" },
          { name: "BepInEx/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "dotnet/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
          { name: ".doorstop_version", type: "file", role: "mod", badge: "ติดตั้งที่นี่" },
        ],
      },
    ],
  },
  "inscryption": {
    zipSourceHint: "แตกไฟล์ Inscryption_ThaiMod_v1.0.zip จะได้โฟลเดอร์ Inscryption_Data/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม Inscryption ใน Steam → จัดการ (Manage) → เปิดดูไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Inscryption.exe",
        dragSummary: "1 โฟลเดอร์",
        dragItems: [{ name: "Inscryption_Data/", type: "dir" }],
        tree: [
          { name: "Inscryption.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "UnityPlayer.dll", type: "file", role: "anchor", note: "ไฟล์ต้นฉบับของเกม" },
          { name: "Inscryption_Data/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่", note: "วางทับและแทนที่ไฟล์ในโฟลเดอร์เดิม (Replace)" },
        ],
      },
      {
        platformLabel: "GOG (PC)",
        howToOpen: "เปิด GOG Galaxy → เลือกเกม Inscryption → ไอคอนตั้งค่า → จัดการการติดตั้ง → แสดงโฟลเดอร์",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Inscryption.exe",
        dragSummary: "1 โฟลเดอร์",
        dragItems: [{ name: "Inscryption_Data/", type: "dir" }],
        tree: [
          { name: "Inscryption.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "UnityPlayer.dll", type: "file", role: "anchor", note: "ไฟล์ต้นฉบับของเกม" },
          { name: "Inscryption_Data/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่", note: "วางทับและแทนที่ไฟล์ในโฟลเดอร์เดิม (Replace)" },
        ],
      },
    ],
  },
  "abiotic-factor": makeSingleFolderMergeGuide(
    "AbioticFactor",
    "แตกไฟล์ ABF_ThaiMod_v1.0.zip จะได้โฟลเดอร์ AbioticFactor/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    "AbioticFactor.exe",
    true,
    "วางรวมกับโฟลเดอร์เดิมของเกม (Merge) — ไฟล์ม็อดจะลงใน Content/Paks/~mods/"
  ),
  "room-247-total-surveillance": {
    zipSourceHint: "แตกไฟล์ ROOM247_ThaiMod_v1.0.zip จะได้โฟลเดอร์ resources/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม ROOM - 24/7 Total Surveillance ใน Steam → จัดการ (Manage) → เปิดดูไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Room.exe",
        dragSummary: "1 โฟลเดอร์ (วางทับไฟล์ที่ชื่อตรงกัน)",
        dragItems: [{ name: "resources/", type: "dir" }],
        tree: [
          { name: "Room.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "locales/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "resources/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่", note: "วางทับและแทนที่ไฟล์ในโฟลเดอร์เดิม (Replace)" },
        ],
      },
    ],
  },
  "slotbound": {
    zipSourceHint: "แตกไฟล์ Slotbound_ThaiMod_v1.0.zip จะได้โฟลเดอร์ Slotbound/ (ข้าม README_TH.txt และ FONT_LICENSE_RD_CHULAJARUEK.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม Slotbound ใน Steam → จัดการ (Manage) → เปิดดูไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Slotbound.exe",
        dragSummary: "1 ไฟล์ (แนะนำสำรองไฟล์ Slotbound.dat เดิมไว้ก่อน)",
        dragItems: [{ name: "Slotbound.dat", type: "file" }],
        tree: [
          { name: "Slotbound.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "love.dll", type: "file", role: "anchor", note: "ไฟล์ต้นฉบับของเกม (ไม่ต้องแก้ไข)" },
          { name: "Slotbound.dat", type: "file", role: "mod", badge: "ติดตั้งที่นี่", note: "วางทับไฟล์ต้นฉบับในโฟลเดอร์หลักของเกม (Replace)" },
        ],
      },
    ],
  },
  "peeping-office-worker": {
    zipSourceHint: "แตกไฟล์ PeepingOfficeWorker_ThaiMod_v1.0.zip จะได้โฟลเดอร์ Peeping Office Worker/ (ข้าม README.txt และ FONT_LICENSE_NOTE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม Peeping Office Worker ใน Steam → จัดการ (Manage) → เปิดดูไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ PeepingHG2.exe",
        dragSummary: "2 ไฟล์ + 1 โฟลเดอร์ (ไม่แก้ไขไฟล์ต้นฉบับของเกม)",
        dragItems: [
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: "ThaiMod/", type: "dir" },
        ],
        tree: [
          { name: "PeepingHG2.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "PeepingHG2_Data/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่", note: "Unity Doorstop 4 ตัวโหลดม็อด" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่", note: "ค่ากำหนดโหลดปลั๊กอินภาษาไทย" },
          { name: "ThaiMod/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่", note: "ปลั๊กอินแปลภาษาไทย + ฟอนต์ + โลโก้ภาษาไทย" },
        ],
      },
    ],
  },
  "lilys-world-xd": {
    zipSourceHint: "แตกไฟล์ LilysWorldXD_ThaiMod_v1.0.zip แล้วเปิดโฟลเดอร์ LilysWorldXD_ThaiMod/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม lily's world XD ใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ lily's world XD.exe",
        dragSummary: "2 ไฟล์ + 2 โฟลเดอร์",
        dragItems: [
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: "ThaiMod/", type: "dir" },
          { name: "lily's world XD_Data/", type: "dir" },
        ],
        tree: [
          { name: "lily's world XD.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "lily's world XD_Data/", type: "dir", role: "mod", badge: "วางรวม (Merge)", note: "วางทับ E-book ฉบับไทยใน StreamingAssets/RadiantPathEbook.pdf" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่", note: "Unity Doorstop ตัวโหลดม็อด" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่", note: "ค่ากำหนดโหลดปลั๊กอินภาษาไทย" },
          { name: "ThaiMod/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่", note: "ปลั๊กอินแปลไทย + ฟอนต์ 9 ตระกูล 10 ไฟล์ + โลโก้ไทย" },
        ],
      },
    ],
  },
  "simulacra": {
    zipSourceHint: "แตกไฟล์ SIMULACRA_ThaiMod_v1.0.zip แล้วเปิดโฟลเดอร์ SIMULACRA/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม SIMULACRA ใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ simulacra.exe",
        dragSummary: "4 ไฟล์",
        dragItems: [
          { name: "core.assets", type: "file" },
          { name: "support.assets", type: "file" },
          { name: "support.binary", type: "file" },
          { name: "thai_ui.tsv", type: "file" },
        ],
        tree: [
          { name: "simulacra.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "core.assets", type: "file", role: "mod", badge: "วางทับ", note: "บทสนทนา แชท อีเมล เว็บ ซับ และปริศนาภาษาไทย 7,080 บรรทัด" },
          { name: "support.assets", type: "file", role: "mod", badge: "วางทับ", note: "ฟอนต์ไทย Composite PUA 19 ไฟล์ + ภาพในเกมภาษาไทย 72 ภาพ" },
          { name: "support.binary", type: "file", role: "mod", badge: "วางทับ", note: "ตัวเชื่อมแสดงผลภาษาไทย UI ระบบมือถือ Iris OS (libGDX Hook)" },
          { name: "thai_ui.tsv", type: "file", role: "mod", badge: "ติดตั้งที่นี่", note: "พจนานุกรมข้อความ UI ระบบมือถือ 638 รายการ" },
        ],
      },
    ],
  },
  "night-in-the-woods": {
    zipSourceHint: "แตกไฟล์ NITW_ThaiMod_v1.0.zip แล้วเปิดโฟลเดอร์ Night in the Woods/ (ข้าม README.txt และ OFL_FONT_LICENSE.txt)",
    platforms: [
      {
        platformLabel: "Steam (PC)",
        howToOpen: "คลิกขวาที่เกม Night in the Woods ใน Steam → จัดการ (Manage) → เปิดหาไฟล์ภายในเครื่อง (Browse local files)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Night in the Woods.exe",
        dragSummary: "2 ไฟล์ + 1 โฟลเดอร์",
        dragItems: [
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: "ThaiMod/", type: "dir" },
        ],
        tree: [
          { name: "Night in the Woods.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Night in the Woods_Data/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม (ไม่ถูกแก้ไข)" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่", note: "Unity Doorstop ตัวโหลดม็อด" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่", note: "ค่ากำหนดโหลดปลั๊กอินภาษาไทย" },
          { name: "ThaiMod/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่", note: "ปลั๊กอินแปลไทย, ฟอนต์ iannnnn-OWL, บทแปล 24,319 ข้อความ และภาพไทย 78 ภาพ" },
        ],
      },
      {
        platformLabel: "Epic Games / GOG (PC)",
        howToOpen: "เปิดโฟลเดอร์ที่ติดตั้งเกม Night in the Woods (Epic: จุดสามจุด → จัดการ → ไอคอนโฟลเดอร์ / GOG Galaxy: Manage installation → Show folder)",
        rootFolderHint: "โฟลเดอร์หลักของเกม — ตำแหน่งเดียวกับ Night in the Woods.exe",
        dragSummary: "2 ไฟล์ + 1 โฟลเดอร์",
        dragItems: [
          { name: "winhttp.dll", type: "file" },
          { name: "doorstop_config.ini", type: "file" },
          { name: "ThaiMod/", type: "dir" },
        ],
        tree: [
          { name: "Night in the Woods.exe", type: "file", role: "anchor", badge: "จุดสังเกต" },
          { name: "Night in the Woods_Data/", type: "dir", role: "anchor", note: "โฟลเดอร์ต้นฉบับของเกม (ไม่ถูกแก้ไข)" },
          { name: "winhttp.dll", type: "file", role: "mod", badge: "ติดตั้งที่นี่", note: "Unity Doorstop ตัวโหลดม็อด" },
          { name: "doorstop_config.ini", type: "file", role: "mod", badge: "ติดตั้งที่นี่", note: "ค่ากำหนดโหลดปลั๊กอินภาษาไทย" },
          { name: "ThaiMod/", type: "dir", role: "mod", badge: "ติดตั้งที่นี่", note: "ปลั๊กอินแปลไทย, ฟอนต์ iannnnn-OWL, บทแปล 24,319 ข้อความ และภาพไทย 78 ภาพ" },
        ],
      },
    ],
  },
};
