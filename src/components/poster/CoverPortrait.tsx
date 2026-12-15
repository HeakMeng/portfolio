"use client";

import { useCallback, useEffect, useRef } from "react";
import SmartImage from "@/components/SmartImage";
import { cn } from "@/lib/utils";

/*
 * The cover photo, with a second life: point at Heak (not the empty space round him) and his silhouette
 * fills with running code, binary streams and the languages he writes, rising from the shirt hem up.
 * Everything is drawn on one canvas clipped to a body-only mask, so it never spills onto the sticker outline.
 */

const PHOTO = "/images/heak-cover.png";
/** heak-cover.png's alpha, pulled in past the sticker outline and halved in size. Same aspect as the photo. */
const MASK = "/images/heak-cover-mask.png";
const PHOTO_RATIO = 1240 / 1520;

const WORDS = [
  "Java", "C", "C++", "Python", "Kotlin", "SQL", "Spring", "Kafka", "Docker", "TS",
  "{ }", "</>", "=>", "&&", "::", "@Bean", "def", "void", "int", "return", "fn()", "0x1F", "#include", "SELECT",
];
const INK = "36, 32, 90"; // --color-cover-ink
const PINK = "233, 72, 138"; // --color-pink
const SKY = "120, 200, 255";
const FADE_MS = 450;

type Column = { x: number; y: number; speed: number; length: number; chars: string[] };
type Word = { text: string; x: number; y: number; speed: number; life: number; age: number; color: string; size: number };

const bit = () => (Math.random() < 0.5 ? "0" : "1");

function makeWord(w: number, h: number, fresh: boolean): Word {
  const r = Math.random();
  return {
    text: WORDS[Math.floor(Math.random() * WORDS.length)],
    x: w * (0.12 + Math.random() * 0.76),
    y: fresh ? h * (0.25 + Math.random() * 0.75) : h * (0.85 + Math.random() * 0.2),
    speed: 18 + Math.random() * 26,
    life: 2.2 + Math.random() * 2.2,
    age: 0,
    color: r < 0.45 ? PINK : r < 0.75 ? SKY : "255, 255, 255",
    size: 13 + Math.round(Math.random() * 7),
  };
}

export default function CoverPortrait({ alt }: { alt: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hitRef = useRef<ImageData | null>(null);
  const state = useRef({ active: false, level: 0, raf: 0, last: 0, cols: [] as Column[], words: [] as Word[], size: [0, 0] });

  // Read the mask's pixels once, so hovering only counts over the person and not the transparent corners.
  useEffect(() => {
    const img = new window.Image();
    img.src = MASK;
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      hitRef.current = ctx.getImageData(0, 0, c.width, c.height);
    };
  }, []);

  const overPerson = useCallback((clientX: number, clientY: number) => {
    const box = boxRef.current;
    const hit = hitRef.current;
    if (!box || !hit) return false;
    const r = box.getBoundingClientRect();
    // object-contain + object-bottom: the photo is as wide or as tall as the box allows, sitting on its bottom edge
    const drawW = Math.min(r.width, r.height * PHOTO_RATIO);
    const drawH = drawW / PHOTO_RATIO;
    const left = r.left + (r.width - drawW) / 2;
    const top = r.bottom - drawH;
    const u = (clientX - left) / drawW;
    const v = (clientY - top) / drawH;
    if (u < 0 || u >= 1 || v < 0 || v >= 1) return false;
    const px = Math.floor(u * hit.width);
    const py = Math.floor(v * hit.height);
    return hit.data[(py * hit.width + px) * 4 + 3] > 100;
  }, []);

  // The animation loop schedules itself through this stable ref, so the callback never refers to itself.
  const frameRef = useRef<((now: number) => void) | null>(null);
  const tick = useCallback((now: number) => frameRef.current?.(now), []);

  const frame = useCallback((now: number) => {
    const s = state.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const dt = Math.min(0.05, (now - (s.last || now)) / 1000);
    s.last = now;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = s.active ? 1 : 0;
    s.level = reduce ? target : s.level + Math.sign(target - s.level) * Math.min(Math.abs(target - s.level), (dt * 1000) / FADE_MS);

    const [w, h] = s.size;
    ctx.clearRect(0, 0, w, h);
    if (s.level <= 0 && !s.active) {
      s.raf = 0;
      s.last = 0;
      return;
    }

    // The code rises from the hem: a sweep line climbs as the effect switches on and drops as it switches off.
    const eased = 1 - (1 - s.level) ** 3;
    const sweepY = h * (1 - eased);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, sweepY, w, h - sweepY);
    ctx.clip();

    // Tint the body so the code reads, but keep the face just visible underneath.
    const tint = ctx.createLinearGradient(0, 0, 0, h);
    tint.addColorStop(0, `rgba(${INK}, 0.55)`);
    tint.addColorStop(1, `rgba(${INK}, 0.78)`);
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, w, h);

    // Binary streams, rising, each with a bright head and a fading tail.
    ctx.font = "600 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const col of s.cols) {
      if (!reduce) col.y -= col.speed * dt;
      if (col.y + col.length * 15 < 0) {
        col.y = h + Math.random() * h * 0.3;
        col.speed = 40 + Math.random() * 70;
      }
      if (!reduce && Math.random() < 0.08) col.chars[Math.floor(Math.random() * col.chars.length)] = bit();
      for (let i = 0; i < col.length; i++) {
        const y = col.y + i * 15;
        if (y < -10 || y > h + 10) continue;
        const a = i === 0 ? 0.95 : 0.55 * (1 - i / col.length);
        ctx.fillStyle = i === 0 ? `rgba(255, 255, 255, ${a})` : `rgba(${SKY}, ${a})`;
        ctx.fillText(col.chars[i], col.x, y);
      }
    }

    // Language names and syntax, drifting up and fading in and out.
    for (let i = 0; i < s.words.length; i++) {
      const wd = s.words[i];
      if (!reduce) {
        wd.age += dt;
        wd.y -= wd.speed * dt;
      }
      if (wd.age > wd.life) {
        s.words[i] = makeWord(w, h, false);
        continue;
      }
      const t = wd.age / wd.life;
      const a = reduce ? 0.9 : Math.min(1, t * 4, (1 - t) * 4);
      ctx.font = `800 ${wd.size}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.shadowColor = `rgba(${wd.color}, ${0.8 * a})`;
      ctx.shadowBlur = 10;
      ctx.fillStyle = `rgba(${wd.color}, ${a})`;
      ctx.fillText(wd.text, wd.x, wd.y);
      ctx.shadowBlur = 0;
    }
    ctx.restore();

    // The sweep line itself, bright while it travels.
    if (s.level < 1) {
      ctx.fillStyle = `rgba(${PINK}, 0.9)`;
      ctx.shadowColor = `rgba(${PINK}, 1)`;
      ctx.shadowBlur = 14;
      ctx.fillRect(0, sweepY - 1.5, w, 3);
      ctx.shadowBlur = 0;
    }

    canvas.style.opacity = "1";
    s.raf = reduce && s.level === target ? 0 : requestAnimationFrame(tick);
  }, [tick]);

  /** Size the canvas to the box and lay out fresh streams. */
  const setup = useCallback(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box) return;
    const { width, height } = box.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    const s = state.current;
    s.size = [width, height];
    const n = Math.max(8, Math.floor(width / 17));
    s.cols = Array.from({ length: n }, (_, i) => {
      const length = 6 + Math.floor(Math.random() * 14);
      return {
        x: (i + 0.5) * (width / n),
        y: Math.random() * height * 1.2,
        speed: 40 + Math.random() * 70,
        length,
        chars: Array.from({ length }, bit),
      };
    });
    s.words = Array.from({ length: Math.max(6, Math.floor(width / 45)) }, () => makeWord(width, height, true));
  }, []);

  const setActive = useCallback(
    (on: boolean) => {
      const s = state.current;
      if (s.active === on) return;
      s.active = on;
      if (on && s.level === 0) setup();
      if (!s.raf) s.raf = requestAnimationFrame(tick);
    },
    [tick, setup],
  );

  useEffect(() => {
    frameRef.current = frame;
  }, [frame]);

  useEffect(() => {
    const s = state.current;
    return () => cancelAnimationFrame(s.raf);
  }, []);

  return (
    <div
      ref={boxRef}
      className="cover-rise relative aspect-[4/5] [mask-image:linear-gradient(to_bottom,#000_78%,transparent)] lg:[mask-image:none]"
      onPointerMove={(e) => e.pointerType === "mouse" && setActive(overPerson(e.clientX, e.clientY))}
      onPointerLeave={(e) => e.pointerType === "mouse" && setActive(false)}
      // Touch has no hover: a tap on Heak toggles the effect instead.
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse" && overPerson(e.clientX, e.clientY)) setActive(!state.current.active);
      }}
    >
      {/* heak-cover.png is heak-cutout.png with the white halo cleaned off and a sticker outline drawn round it */}
      <SmartImage
        src={PHOTO}
        alt={alt}
        fill
        preload
        sizes="(min-width: 1024px) 34vw, 82vw"
        fallback="user"
        className="object-contain object-bottom"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 h-full w-full opacity-0",
          "[mask-image:url(/images/heak-cover-mask.png)] [mask-position:bottom] [mask-repeat:no-repeat] [mask-size:contain]",
        )}
      />
    </div>
  );
}
