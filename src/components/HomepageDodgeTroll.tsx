"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface TrollCharacter {
  id: string;
  name: string;
  game: string;
  image: string;
  accent: string;
  taunts: string[];
}

/**
 * 13 Real Official Game Character Transparent PNGs (No background box!)
 */
const TROLL_SQUAD: TrollCharacter[] = [
  {
    id: "micah",
    name: "Micah Bell",
    game: "RDR2",
    image: "/trolls/micah.png",
    accent: "#f59e0b",
    taunts: [
      "เฮ้ ไอ้หมูตอน!",
      "หนูมันไวกว่าแกเยอะ!",
      "ยิงไม่โดนหรอก!",
      "ข้าไม่ผิดนะอาเธอร์!",
      "ไล่จับทั้งวันก็ไม่โดน!",
      "ช้าจังเลยนะ!",
    ],
  },
  {
    id: "bigsmoke",
    name: "Big Smoke",
    game: "GTA San Andreas",
    image: "/trolls/bigsmoke.png",
    accent: "#22c55e",
    taunts: [
      "ตามรถไฟให้ทันก่อน CJ!",
      "Number 9 สองที่!",
      "ช้ากว่ารถไฟอีกนะเนี่ย!",
      "Number 45 ใส่ชีสด้วย!",
      "All you had to do was click me!",
      "จับไม่ทันหรอกเพื่อน!",
    ],
  },
  {
    id: "paimon",
    name: "Paimon",
    game: "Genshin Impact",
    image: "/trolls/paimon.png",
    accent: "#fde047",
    taunts: [
      "ไม่ได้เป็นอาหารฉุกเฉินนะ!",
      "ไว้ค่อยไปสำรวจตรงนั้นทีหลัง!",
      "จับไม่ได้หรอก แบร่!",
      "บินหนีก่อนนะ นักเดินทาง~",
      "อย่าจับไปต้มนะ!",
      "ไวกว่านี้หน่อยสิ!",
    ],
  },
  {
    id: "herta",
    name: "Herta",
    game: "Honkai: Star Rail",
    image: "/trolls/herta.png",
    accent: "#c084fc",
    taunts: [
      "คุรุริน~",
      "คุรุคุรุ~ หมุนหนี!",
      "ตามไม่ทันล่ะสิ!",
      "คุรุริน~ ไวกว่าเยอะ!",
      "ไปเล่น Simulated Universe สิ!",
      "หุ่นเชิดก็จับไม่ได้หรอก~",
    ],
  },
  {
    id: "goose",
    name: "ห่านแสบ",
    game: "Untitled Goose",
    image: "/trolls/goose.png",
    accent: "#fb923c",
    taunts: [
      "HONK!",
      "ไม่คืนเมาส์ให้หรอก ก้าบ!",
      "ไล่ไม่ทันหรอก!",
      "HONK HONK!",
      "ขโมยเคอร์เซอร์แป๊บ!",
      "ก้าบๆ จับไม่ได้หรอก!",
    ],
  },
  {
    id: "creeper",
    name: "Creeper",
    game: "Minecraft",
    image: "/trolls/creeper.png",
    accent: "#4ade80",
    taunts: [
      "ซซซซ...",
      "อย่าเข้ามานะ เดี๋ยวตู้ม!",
      "ตามมาทำไม!",
      "บ้านสวยดีนี่...",
      "เกือบระเบิดแล้วนะ!",
      "หนีทันเว้ย ซซซ...",
    ],
  },
  {
    id: "patches",
    name: "Patches",
    game: "Dark Souls / Elden Ring",
    image: "/trolls/patches.png",
    accent: "#94a3b8",
    taunts: [
      "มีสมบัติตรงขอบผานะ~",
      "ฮ่าๆ โดนหลอกอีกแล้ว!",
      "อย่าเพิ่งฟันข้า!",
      "ข้ารู้จักทางลัดนะ!",
      "ลื่นหลบได้เฉย!",
      "จับข้าไม่ได้หรอก!",
    ],
  },
  {
    id: "claptrap",
    name: "Claptrap",
    game: "Borderlands",
    image: "/trolls/claptrap.png",
    accent: "#facc15",
    taunts: [
      "สวัสดี Minion!",
      "ล้อเดียวก็ซิ่งหนีได้!",
      "ขออย่างเดียว อย่ามีบันได!",
      "จับไม่ทันหรอก ฮ่าๆ!",
      "Wub wub wub!",
      "ซิ่งหนีทั่วจอเลย!",
    ],
  },
  {
    id: "tomnook",
    name: "Tom Nook",
    game: "Animal Crossing",
    image: "/trolls/tomnook.png",
    accent: "#38bdf8",
    taunts: [
      "ค่าบ้านยังจ่ายไม่ครบนะ!",
      "เอาเบลล์มาจ่ายก่อน~",
      "ต่อเติมบ้านเพิ่มมั้ยครับ?",
      "หนีหนี้ไม่พ้นหรอก!",
      "ดอกเบี้ย 0% แต่แพงมาก!",
      "จับเจ้าหนี้ไม่ได้หรอก~",
    ],
  },
  {
    id: "teemo",
    name: "Teemo",
    game: "League of Legends",
    image: "/trolls/teemo.png",
    accent: "#34d399",
    taunts: [
      "กัปตันทีโม่พร้อมลุย!",
      "ระวังเหยียบเห็ดนะ~",
      "ฮิฮิ จับไม่ได้หรอก!",
      "หายตัวในพุ่มแป๊บ!",
      "ตาบอดซะ! Q!",
      "ตามไม่ทันหรอก ฮิฮิ!",
    ],
  },
  {
    id: "sans",
    name: "Sans",
    game: "Undertale",
    image: "/trolls/sans.png",
    accent: "#60a5fa",
    taunts: [
      "MISS",
      "คิดว่าจะกดโดนเหรอ?",
      "heya. ช้าไปนะ",
      "MISS อีกแล้ว~",
      "You're gonna have a bad time",
      "หลบชิลๆ เลย",
    ],
  },
  {
    id: "freddy",
    name: "Freddy Fazbear",
    game: "FNaF",
    image: "/trolls/freddy.png",
    accent: "#d97706",
    taunts: [
      "ฮาร์ ฮาร์ ฮาร์ ฮาร์~",
      "ไฟจะหมดแล้วนะ!",
      "จับหมีไม่ได้หรอก!",
      "เช็กกล้องดีๆ นะ...",
      "ฮาร์ ฮาร์! หลบได้!",
      "อยู่ข้างหลังแล้วนะ!",
    ],
  },
  {
    id: "kirby",
    name: "Kirby",
    game: "Kirby",
    image: "/trolls/kirby.png",
    accent: "#f472b6",
    taunts: [
      "โปโยะ!~",
      "จับไม่ทันหรอก โปโยะ!",
      "เดี๋ยวดูดเมาส์เลยนะ!",
      "ลอยหนีชิลๆ~",
      "โปโยะ โปโยะ!",
      "น่ารักเกินห้ามกด!",
    ],
  },
];

function pickRandomCharacter(excludeId?: string): TrollCharacter {
  const pool = excludeId ? TROLL_SQUAD.filter((c) => c.id !== excludeId) : TROLL_SQUAD;
  return pool[Math.floor(Math.random() * pool.length)] || TROLL_SQUAD[0];
}

/**
 * Full-Screen Smoothly Gliding, 100% Uncatchable Real-PNG Character Companion
 * - Uses genuine transparent PNG cutouts (no circle/card background)
 * - Smooth 60fps velocity + corner-escape physics across the ENTIRE viewport
 * - Never catchable (always smoothly curves around your cursor to open space)
 * - Click-through invisible wrapper so it never blocks clicking page links
 */
export function HomepageDodgeTroll() {
  const [mounted, setMounted] = useState(false);
  const [character, setCharacter] = useState<TrollCharacter | null>(null);
  const [taunt, setTaunt] = useState<string>("");

  const nodeRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const charRef = useRef<TrollCharacter | null>(null);
  charRef.current = character;

  const stateRef = useRef({
    x: 240,
    y: 260,
    vx: 0,
    vy: 0,
    cursorX: -9999,
    cursorY: -9999,
    cursorActive: false,
    lastTauntAt: 0,
    dodgeTicks: 0,
    facingLeft: false,
    seedPhase: Math.random() * Math.PI * 2,
  });

  useEffect(() => {
    // Only show the chasing character companion on desktop devices with a fine mouse pointer
    const hasFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      window.innerWidth >= 768;
    if (!hasFinePointer) return;

    setMounted(true);
    const chosen = pickRandomCharacter();
    setCharacter(chosen);
    setTaunt(chosen.taunts[0]);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const padX = Math.min(120, vw * 0.14);
    const padTop = 120;
    const padBottom = 140;

    // Start at a random position anywhere across the screen
    stateRef.current.x = padX + Math.random() * Math.max(40, vw - padX * 2);
    stateRef.current.y = padTop + Math.random() * Math.max(40, vh - padTop - padBottom);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const st = stateRef.current;

    const onPointerMove = (e: PointerEvent) => {
      st.cursorX = e.clientX;
      st.cursorY = e.clientY;
      st.cursorActive = true;
    };

    const onPointerLeave = () => {
      st.cursorActive = false;
      st.cursorX = -9999;
      st.cursorY = -9999;
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const dx = st.x - t.clientX;
      const dy = st.y - t.clientY;
      if (Math.hypot(dx, dy) < 120) {
        // Playfully glide smoothly away across the screen on touch tap
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.8;
        st.vx += Math.cos(angle) * 620;
        st.vy += Math.sin(angle) * 620;
        const c = charRef.current;
        if (c) {
          st.dodgeTicks += 1;
          setTaunt(c.taunts[st.dodgeTicks % c.taunts.length]);
        }
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });

    let rafId = 0;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.04, Math.max(0.004, (now - lastTs) / 1000));
      lastTs = now;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const marginX = vw < 640 ? 54 : 84;
      const marginTop = 98;
      const marginBottom = 112;

      // 1) Cursor repulsion steering (snappy burst dash + silky glide, 100% uncatchable!)
      if (st.cursorActive) {
        const dx = st.x - st.cursorX;
        const dy = st.y - st.cursorY;
        const dist = Math.hypot(dx, dy);
        const senseRadius = vw < 640 ? 165 : 230;

        if (dist < senseRadius) {
          const safeDist = Math.max(10, dist);
          let nx = dx / safeDist;
          let ny = dy / safeDist;

          // Smart corner/edge escape: bend smoothly toward open center so it can NEVER be cornered!
          const nearLeft = st.x < marginX + 100;
          const nearRight = st.x > vw - marginX - 100;
          const nearTop = st.y < marginTop + 100;
          const nearBottom = st.y > vh - marginBottom - 100;

          if (nearLeft || nearRight || nearTop || nearBottom) {
            const toCenterX = vw / 2 - st.x;
            const toCenterY = vh / 2 - st.y;
            const cLen = Math.max(1, Math.hypot(toCenterX, toCenterY));
            nx = nx * 0.5 + (toCenterX / cLen) * 0.9;
            ny = ny * 0.5 + (toCenterY / cLen) * 0.9;
            const nLen = Math.max(1, Math.hypot(nx, ny));
            nx /= nLen;
            ny /= nLen;
          } else {
            const swerve = Math.sin(now * 0.0028 + st.seedPhase) * 0.28;
            const rx = nx * Math.cos(swerve) - ny * Math.sin(swerve);
            const ry = nx * Math.sin(swerve) + ny * Math.cos(swerve);
            nx = rx;
            ny = ry;
          }

          // Snappy dash kick when cursor lunges close + smooth high-speed glide
          const urgency = Math.pow(1 - dist / senseRadius, 1.25);
          const dashKick = dist < 135 ? 2400 : 0;
          const accel = 2200 * urgency + dashKick;
          st.vx += nx * accel * dt;
          st.vy += ny * accel * dt;

          // Slow, easy-to-read taunt cadence (3.8 seconds per taunt so user reads comfortably!)
          if (now - st.lastTauntAt > 3800 && charRef.current) {
            st.lastTauntAt = now;
            st.dodgeTicks += 1;
            const c = charRef.current;
            if (st.dodgeTicks > 0 && st.dodgeTicks % 10 === 0) {
              const nextChar = pickRandomCharacter(c.id);
              setCharacter(nextChar);
              setTaunt(nextChar.taunts[0]);
            } else {
              setTaunt(c.taunts[st.dodgeTicks % c.taunts.length]);
            }
          }
        }
      }

      // 2) Soft edge-cushion steering across the full viewport
      if (st.x < marginX + 44) st.vx += (marginX + 44 - st.x) * 9 * dt;
      if (st.x > vw - marginX - 44) st.vx -= (st.x - (vw - marginX - 44)) * 9 * dt;
      if (st.y < marginTop + 44) st.vy += (marginTop + 44 - st.y) * 9 * dt;
      if (st.y > vh - marginBottom - 44) st.vy -= (st.y - (vh - marginBottom - 44)) * 9 * dt;

      // 3) Punchy dash speed cap + ultra-smooth glide damping
      const maxSpeed = 860;
      const speed = Math.hypot(st.vx, st.vy);
      if (speed > maxSpeed) {
        st.vx = (st.vx / speed) * maxSpeed;
        st.vy = (st.vy / speed) * maxSpeed;
      }

      const damping = Math.exp(-3.1 * dt);
      st.vx *= damping;
      st.vy *= damping;

      st.x += st.vx * dt;
      st.y += st.vy * dt;

      // Keep strictly inside visible screen bounds
      if (st.x < marginX) {
        st.x = marginX;
        st.vx = Math.abs(st.vx) * 0.55;
      } else if (st.x > vw - marginX) {
        st.x = vw - marginX;
        st.vx = -Math.abs(st.vx) * 0.55;
      }
      if (st.y < marginTop) {
        st.y = marginTop;
        st.vy = Math.abs(st.vy) * 0.55;
      } else if (st.y > vh - marginBottom) {
        st.y = vh - marginBottom;
        st.vy = -Math.abs(st.vy) * 0.55;
      }

      // Ultra-smooth velocity motion blur + subtle kinetic stretch while dashing
      const bobY = Math.sin(now * 0.0024 + st.seedPhase) * 4.5;
      const tilt = Math.max(-18, Math.min(18, st.vx * 0.024));
      const speedNorm = Math.min(1, Math.max(0, (speed - 190) / 560));
      const blurPx = speedNorm * 2.4;
      const stretchX = 1 + speedNorm * 0.14;
      const squashY = 1 - speedNorm * 0.07;

      if (Math.abs(st.vx) > 40) {
        st.facingLeft = st.vx < 0;
      }

      if (nodeRef.current) {
        nodeRef.current.style.transform = `translate3d(${(st.x - 48).toFixed(1)}px, ${(st.y - 48 + bobY).toFixed(1)}px, 0)`;
      }
      if (imgWrapRef.current) {
        const flip = st.facingLeft ? -1 : 1;
        imgWrapRef.current.style.transform = `rotate(${tilt.toFixed(1)}deg) scaleX(${(flip * stretchX).toFixed(3)}) scaleY(${squashY.toFixed(3)})`;
        const accent = charRef.current?.accent || "#69beff";
        imgWrapRef.current.style.filter =
          blurPx > 0.12
            ? `blur(${blurPx.toFixed(2)}px) drop-shadow(0 10px 18px rgba(0,0,0,0.75)) drop-shadow(0 0 16px ${accent}66)`
            : `drop-shadow(0 10px 18px rgba(0,0,0,0.75)) drop-shadow(0 0 14px ${accent}55)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("touchstart", onTouchStart);
    };
  }, [mounted]);

  if (!mounted || !character) return null;

  return (
    <div
      ref={nodeRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-30 pointer-events-none select-none will-change-transform flex flex-col items-center w-[96px]"
    >
      {/* Floating Speech Bubble */}
      <AnimatePresence mode="wait">
        {taunt && (
          <motion.div
            key={taunt}
            initial={{ opacity: 0, y: 5, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            style={{
              borderColor: `${character.accent}75`,
              boxShadow: `0 10px 26px -8px ${character.accent}66`,
            }}
            className="mb-1 px-2.5 py-1 rounded-full bg-[#090d1a]/90 backdrop-blur-xl border text-[11px] font-bold text-white whitespace-nowrap shadow-xl"
          >
            {taunt}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pure Transparent PNG Character Cutout (Zero background box!) */}
      <div
        ref={imgWrapRef}
        className="w-[74px] h-[74px] sm:w-[86px] sm:h-[86px] flex items-center justify-center transition-transform duration-150 ease-out"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={character.image}
          alt={character.name}
          draggable={false}
          style={{
            filter: `drop-shadow(0 10px 18px rgba(0,0,0,0.75)) drop-shadow(0 0 14px ${character.accent}55)`,
          }}
          className="max-w-full max-h-full w-auto h-auto object-contain"
        />
      </div>
    </div>
  );
}
