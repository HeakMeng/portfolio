"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Volume2, VolumeX } from "lucide-react";
import SmartImage from "@/components/SmartImage";
import { ABOUT_PHOTO } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { isMuted, playClip, playCrowd, playKick, preloadClip, setMuted, shout } from "./goal-sounds";

/** How long the whole shot plays, in seconds. */
const SHOT = 2.6;
const BALL = 56;
/** Where each taped print sits: bottom-left of the trophy photo, then top-right. */
const PRINT_SPOTS = [
  "-bottom-4 -left-4 -rotate-[8deg] lg:-left-32 lg:bottom-2",
  "-right-4 -top-4 rotate-[7deg] lg:-right-28 lg:top-4",
];
const CONFETTI = ["#E9488A", "#F5CF5B", "#2D8DD6", "#22A55B", "#8B5CF6", "#E0702A"];

/**
 * What goes up on screen and gets shouted: the two alternate, one per goal. A cheer with a clip plays that
 * recording (public/sounds); otherwise, or if the clip fails to load, the browser voice says `say`.
 * `crowd` adds the made-up stadium roar underneath; the goal clip is a real crowd already, so it goes without.
 */
const CHEERS: { text: string; say: string; clip?: string; crowd: boolean }[] = [
  { text: "Goal!", say: "Goooooal!", clip: "/sounds/goal.mp3", crowd: false },
  { text: "Siuuu!", say: "Siuuuuuuu!", clip: "/sounds/siuuu.mp3", crowd: true },
];

type Shot = {
  id: number;
  from: { x: number; y: number };
  to: { x: number; y: number };
  goalW: number;
  /** Ball size at take-off, so it matches the ball in the photo it leaves from */
  fromScale: number;
  cheer: (typeof CHEERS)[number];
  sound: boolean;
};

/** A football in the page's ink: white panels, dark pentagons. */
function Ball({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="#fff" stroke="#24205A" strokeWidth="3" />
      <polygon points="32,20 43,28 39,41 25,41 21,28" fill="#24205A" />
      <path
        d="M32 20 V5 M43 28 L57 23 M39 41 L48 54 M25 41 L16 54 M21 28 L7 23"
        stroke="#24205A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M26 4.5 L32 5 L38 4.5 M56 17 L57 23 L60 28 M52 50 L48 54 L42 58 M22 58 L16 54 L12 50 M4 28 L7 23 L8 17" fill="none" stroke="#24205A" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

/** A goal drawn like the page's doodles: posts, crossbar and a net. */
function Goal({ width, shake }: { width: number; shake: boolean }) {
  const h = width * 0.6;
  return (
    <motion.svg
      width={width}
      height={h}
      viewBox="0 0 200 120"
      aria-hidden="true"
      animate={shake ? { scaleX: [1, 1.06, 0.97, 1.02, 1], scaleY: [1, 0.95, 1.03, 1] } : {}}
      transition={{ duration: 0.5 }}
    >
      <rect x="8" y="8" width="184" height="110" fill="#fff" fillOpacity="0.9" />
      <g stroke="#24205A" strokeOpacity="0.35" strokeWidth="1.5">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={12 + i * 17.6} y1="12" x2={12 + i * 17.6} y2="118" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`h${i}`} x1="12" y1={12 + i * 21} x2="188" y2={12 + i * 21} />
        ))}
      </g>
      <path d="M8 118 V8 H192 V118" fill="none" stroke="#fff" strokeWidth="10" strokeLinejoin="round" />
      <path d="M8 118 V8 H192 V118" fill="none" stroke="#24205A" strokeWidth="3" strokeLinejoin="round" />
    </motion.svg>
  );
}

function ShotOverlay({ shot, reduced, onDone }: { shot: Shot; reduced: boolean; onDone: () => void }) {
  const [scored, setScored] = useState(reduced);
  // The cheer is wide; slide it in from the screen edge when the goal sits close to it
  const [textShift] = useState(() => {
    const half = Math.min(260, window.innerWidth * 0.45);
    return Math.max(half - shot.to.x, Math.min(0, window.innerWidth - half - shot.to.x));
  });
  const { from, to, goalW } = shot;
  const goalH = goalW * 0.6;
  // Peak of the arc: above both the photo and the goal
  const peakY = Math.min(from.y, to.y) - Math.max(120, Math.abs(from.x - to.x) * 0.25);

  useEffect(() => {
    const scoreAt = window.setTimeout(() => {
      setScored(true);
      if (shot.sound) {
        if (shot.cheer.crowd) playCrowd();
        if (shot.cheer.clip) playClip(shot.cheer.clip, shot.cheer.say);
        else shout(shot.cheer.say);
      }
    }, reduced ? 0 : 1150);
    const end = window.setTimeout(onDone, (reduced ? 1.4 : SHOT) * 1000);
    return () => {
      window.clearTimeout(scoreAt);
      window.clearTimeout(end);
    };
  }, [onDone, reduced, shot]);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[70]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
    >
      {!reduced && (
        <>
          <motion.div
            className="absolute"
            style={{ left: to.x - goalW / 2, top: to.y - goalH / 2 }}
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <Goal width={goalW} shake={scored} />
          </motion.div>

          <motion.div
            className="absolute left-0 top-0"
            style={{ width: BALL, height: BALL }}
            initial={{ x: from.x - BALL / 2, y: from.y - BALL / 2, scale: shot.fromScale, rotate: 0 }}
            animate={{
              x: [from.x - BALL / 2, (from.x + to.x) / 2 - BALL / 2, to.x - BALL / 2],
              y: [from.y - BALL / 2, peakY - BALL / 2, to.y - BALL / 2 + goalH * 0.12],
              scale: [shot.fromScale, 1.25, 0.8],
              rotate: -720,
            }}
            transition={{ duration: 0.85, delay: 0.3, ease: "easeOut", times: [0, 0.45, 1] }}
          >
            <Ball className="h-full w-full drop-shadow-[0_8px_10px_rgba(36,32,90,0.3)]" />
          </motion.div>
        </>
      )}

      {scored && (
        <div className="absolute" style={{ left: to.x, top: reduced ? to.y : to.y - goalH / 2 - 40 }}>
          {!reduced &&
            CONFETTI.flatMap((color, c) =>
              [0, 1].map((k) => {
                const angle = ((c * 2 + k) / (CONFETTI.length * 2)) * Math.PI * 2;
                const dist = 110 + (k ? 50 : 0);
                return (
                  <motion.span
                    key={`${c}-${k}`}
                    className="absolute h-3 w-3 rounded-[3px]"
                    style={{ background: color, left: -6, top: -6 }}
                    initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                    animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist + 40, opacity: 0, rotate: 200 }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                  />
                );
              }),
            )}
          <motion.p
            style={{ marginLeft: textShift }}
            className="-translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[clamp(3.5rem,10vw,7rem)] font-black uppercase leading-none tracking-[-0.03em] text-pink [-webkit-text-stroke:3px_#24205A] [paint-order:stroke_fill]"
            initial={{ scale: 0.2, rotate: -12, opacity: 0 }}
            animate={{ scale: [0.2, 1.25, 1], rotate: [-12, 4, -4], opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {shot.cheer.text}
          </motion.p>
        </div>
      )}
    </motion.div>
  );
}

/**
 * The About photo. Clicking Heak kicks a ball across the page into a goal, with a "Goal!" or a "Siuuu!"
 * to finish, shouted over a crowd roar (see goal-sounds.ts; the visitor can switch the sound off).
 * The overlay is portalled to <body> so no transformed parent can trap its fixed positioning.
 */
export default function FootballPhoto() {
  const reduced = useReducedMotion() ?? false;
  const photo = useRef<HTMLButtonElement>(null);
  // The photo area of each taped print, to find the ball in it
  const printPhotos = useRef<(HTMLDivElement | null)[]>([]);
  const [shot, setShot] = useState<Shot | null>(null);
  const [goals, setGoals] = useState(0);
  const finish = useCallback(() => setShot(null), []);
  // Read on the client only; the sound toggle isn't rendered until the first goal, so markup never differs.
  const [muted, setMutedState] = useState(() => typeof window !== "undefined" && isMuted());

  function toggleSound() {
    setMuted(!muted);
    setMutedState(!muted);
  }

  /** Kicks take turns between the prints: the ball leaves from the ball in that photo, else from the trophy photo. */
  function kickFrom(photoRect: DOMRect) {
    const prints = ABOUT_PHOTO.prints;
    const i = goals % prints.length;
    const box = printPhotos.current[i]?.getBoundingClientRect();
    if (!box || box.width === 0) {
      return { x: photoRect.left + photoRect.width / 2, y: photoRect.top + photoRect.height * 0.7, scale: 0.6 };
    }
    // In both prints the ball is about 18% of the photo's width across
    return { x: box.left + box.width * prints[i].ball.x, y: box.top + box.height * prints[i].ball.y, scale: (box.width * 0.18) / BALL };
  }

  function kick() {
    if (shot || !photo.current) return;
    const r = photo.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const wide = vw >= 1024;
    const sound = !muted;
    // The ball leaves the photo 0.3s after the click, when the flight animation starts
    const cheer = CHEERS[goals % CHEERS.length];
    if (sound && !reduced) playKick(0.3);
    if (sound && cheer.clip) preloadClip(cheer.clip);
    const goalW = wide ? 260 : Math.min(200, vw * 0.55);
    const goalH = goalW * 0.6;
    const edge = 16;
    // The goal stands off the photo's bottom-right corner, pulled back inside the screen when there's no room.
    const to = {
      x: Math.min(r.right + goalW * (wide ? 0.45 : 0.1), vw - goalW / 2 - edge),
      y: Math.min(r.bottom + goalH * 0.1, vh - goalH / 2 - edge),
    };
    const start = kickFrom(r);
    setShot({
      id: Date.now(),
      from: { x: start.x, y: start.y },
      fromScale: start.scale,
      to,
      goalW,
      cheer,
      sound,
    });
    setGoals((n) => n + 1);
  }

  return (
    <figure className="relative flex flex-col items-center">
      <div className="relative">
      <motion.button
        ref={photo}
        type="button"
        onClick={kick}
        aria-label="Kick the ball: plays a short goal animation"
        className="relative block h-72 w-72 cursor-pointer overflow-hidden rounded-full bg-tint ring-8 ring-tint transition-shadow hover:ring-pink/40 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem]"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.94 }}
      >
        <SmartImage
          src={ABOUT_PHOTO.src}
          alt={ABOUT_PHOTO.alt}
          fill
          sizes="(min-width: 1024px) 352px, (min-width: 640px) 320px, 288px"
          fallback="user"
          className="object-cover object-[50%_38%]"
        />
      </motion.button>

      {/* The ball waits at Heak's feet until it is kicked */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 right-2 h-12 w-12 sm:h-14 sm:w-14"
        animate={shot ? { opacity: 0, scale: 0.4 } : { opacity: 1, scale: 1, y: [0, -6, 0] }}
        transition={shot ? { duration: 0.2 } : { y: { duration: 1.6, repeat: Infinity, ease: "easeInOut" } }}
      >
        <Ball className="h-full w-full" />
      </motion.span>

      {/* Prints of Heak mid-game, taped to either side of the trophy photo */}
      {ABOUT_PHOTO.prints.map((print, i) => (
        <div
          key={print.src}
          className={cn(
            "absolute z-10 w-24 rounded-[6px] bg-white p-1.5 pb-6 shadow-[0_14px_28px_-14px_rgba(36,32,90,0.6)] ring-1 ring-line transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:z-20 hover:rotate-0 hover:scale-110 motion-reduce:transition-none sm:w-28 lg:w-40",
            PRINT_SPOTS[i % PRINT_SPOTS.length],
          )}
        >
          <span
            aria-hidden="true"
            className={cn("absolute -top-2.5 left-1/2 z-10 h-5 w-14 -translate-x-1/2 rotate-3 rounded-[3px] lg:w-16", i % 2 ? "bg-pink/45" : "bg-sun/70")}
          />
          <div
            ref={(el) => {
              printPhotos.current[i] = el;
            }}
            className="relative aspect-[3/4] overflow-hidden rounded-[3px] bg-tint"
          >
            <SmartImage src={print.src} alt={print.alt} fill sizes="(min-width: 1024px) 160px, 112px" className="object-cover" />
          </div>
          <p className="absolute inset-x-0 bottom-1 text-center font-hand text-sm leading-none text-[#24205A] lg:text-base">
            {print.caption}
          </p>
        </div>
      ))}
      </div>

      <figcaption className="mt-4 flex flex-col items-center">
        <span className="-rotate-3 font-hand text-[1.6rem] leading-none text-ink">I can play football too!</span>
        <span className="mt-2 flex items-center gap-2 text-xs font-medium text-muted">
          {goals === 0 ? "Click the photo to take a shot" : `Goals scored: ${goals}`}
          {goals > 0 && (
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={!muted}
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 ring-1 ring-line transition-colors hover:text-ink hover:ring-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
              {muted ? "Sound off" : "Sound on"}
            </button>
          )}
        </span>
      </figcaption>

      <span className="sr-only" aria-live="polite">
        {goals > 0 ? `${CHEERS[(goals - 1) % CHEERS.length].text} ${goals} scored.` : ""}
      </span>

      {/* Mounted only after the first kick, so nothing differs between the server and client render */}
      {goals > 0 &&
        createPortal(
          <AnimatePresence>
            {shot && <ShotOverlay key={shot.id} shot={shot} reduced={reduced} onDone={finish} />}
          </AnimatePresence>,
          document.body,
        )}
    </figure>
  );
}
