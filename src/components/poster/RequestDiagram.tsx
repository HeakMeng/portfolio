"use client";

import { useEffect, useId, useRef, useState, type ComponentType } from "react";
import { useReducedMotion } from "framer-motion";
import { MousePointerClick, QrCode, Send } from "lucide-react";
import { SiApachekafka, SiPostgresql, SiSpring, SiSpringboot } from "react-icons/si";
import { SmallArrow } from "./Doodles";

const ink = "var(--color-ink)";

type IconProps = { x?: number; y?: number; size?: number; color?: string };

/** A hand-drawn box: an offset ink shadow behind, paper in front, an icon and a handwritten label. */
function Box({
  x,
  y,
  w,
  h,
  label,
  icon: Icon,
  iconColor,
  delay,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  icon: ComponentType<IconProps>;
  iconColor: string;
  delay: number;
}) {
  return (
    <g className="node-in" style={{ animationDelay: `${delay}s` }}>
      <rect x={x + 4} y={y + 4} width={w} height={h} rx="12" fill={ink} opacity="0.14" />
      <rect x={x} y={y} width={w} height={h} rx="12" fill="var(--color-surface)" stroke={ink} strokeWidth="2.2" />
      <Icon x={x + 12} y={y + h / 2 - 11} size={22} color={iconColor} />
      <text x={x + 42} y={y + h / 2 + 7} className="font-hand" fontSize="23" fill={ink}>
        {label}
      </text>
    </g>
  );
}

/** Dashed pen line between two boxes. */
function Wire({ d, delay }: { d: string; delay: number }) {
  return (
    <path
      className="node-in"
      style={{ animationDelay: `${delay}s` }}
      d={d}
      fill="none"
      stroke={ink}
      strokeWidth="2"
      strokeDasharray="6 7"
      strokeLinecap="round"
    />
  );
}

// The route a request takes: your click, the gateway, the orders service, then the database.
const P_REQ = "M72 190 L165 190 L300 190 C330 190 320 80 350 80 L500 80 L602 80";
// The event the orders service publishes: through Kafka to payments, then out to the KHQR bank API.
const P_EVT = "M425 80 L425 300 L602 300";

/**
 * Hero diagram, drawn like a page of an engineering notebook: one request through a small Spring system.
 * The request plays once on load; "Send another request" makes a real request to this site, replays
 * the trip, and reports how long the round trip actually took.
 */
export default function RequestDiagram() {
  const reduce = useReducedMotion();
  // SMIL timing references ("req.end") need plain ids, so strip React's punctuation.
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `${name}${uid}`;
  const req = useRef<SVGAnimateMotionElement>(null);
  const [timing, setTiming] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // How long this page itself took to arrive, from the browser's own navigation timing.
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const ms = nav ? Math.round(nav.responseEnd - nav.requestStart) : NaN;
    const t = window.setTimeout(() => {
      if (Number.isFinite(ms) && ms > 0) setTiming(`This page reached you in ${ms} ms.`);
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  // Play the trip once, after the boxes have been drawn in.
  useEffect(() => {
    if (reduce) return;
    const t = window.setTimeout(() => req.current?.beginElement(), 1500);
    return () => window.clearTimeout(t);
  }, [reduce]);

  async function sendRequest() {
    setBusy(true);
    if (!reduce) req.current?.beginElement();
    const t0 = performance.now();
    try {
      await fetch(`/robots.txt?ping=${Date.now()}`, { cache: "no-store" });
      setTiming(`That request took ${Math.round(performance.now() - t0)} ms there and back.`);
    } catch {
      setTiming("That request did not get through. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative">
      <div className="mb-2 flex items-end gap-1 pl-2">
        <p className="-rotate-2 font-hand text-2xl leading-none text-pink">one click, start to finish</p>
        <SmallArrow className="h-7 w-9 translate-y-3 text-pink" />
      </div>

      <svg
        viewBox="0 0 680 380"
        className="h-auto w-full"
        role="img"
        aria-labelledby={id("title")}
      >
        <title id={id("title")}>
          Diagram: a click goes through an API gateway to an orders service, which saves to PostgreSQL and
          publishes an event through Kafka to a payments service that calls Bakong KHQR. The answer comes back as 201 Created.
        </title>
        <defs>
          <path id={id("preq")} d={P_REQ} />
          <path id={id("pevt")} d={P_EVT} />
        </defs>

        {/* Wires first, so the boxes sit on top of them */}
        <Wire d="M125 190 L165 190" delay={0.35} />
        <Wire d="M300 190 C330 190 320 80 350 80" delay={0.5} />
        <Wire d="M500 80 L545 80" delay={0.65} />
        <Wire d="M425 110 L425 165" delay={0.7} />
        <Wire d="M425 215 L425 270" delay={0.8} />
        <Wire d="M500 300 L545 300" delay={0.9} />

        <Box x={20} y={160} w={105} h={60} label="you" icon={MousePointerClick} iconColor="var(--color-pink)" delay={0.1} />
        <Box x={165} y={160} w={135} h={60} label="gateway" icon={SiSpring} iconColor="#6DB33F" delay={0.3} />
        <Box x={350} y={50} w={150} h={60} label="orders" icon={SiSpringboot} iconColor="#6DB33F" delay={0.45} />
        <Box x={350} y={270} w={150} h={60} label="payments" icon={SiSpringboot} iconColor="#6DB33F" delay={0.75} />
        <Box x={545} y={270} w={115} h={60} label="KHQR" icon={QrCode} iconColor="#E1232E" delay={0.85} />

        {/* Kafka drawn as a log: a label, then a few appended records */}
        <g className="node-in" style={{ animationDelay: "0.6s" }}>
          <rect x={359} y={169} width={150} height={50} rx="10" fill={ink} opacity="0.14" />
          <rect x={355} y={165} width={150} height={50} rx="10" fill="var(--color-surface)" stroke={ink} strokeWidth="2.2" />
          <SiApachekafka x={366} y={179} size={22} color="var(--color-ink)" />
          <text x={394} y={197} className="font-hand" fontSize="23" fill={ink}>
            kafka
          </text>
          {[448, 465, 482].map((cx) => (
            <rect key={cx} x={cx} y={176} width={12} height={28} rx="3" fill="var(--color-tint)" stroke={ink} strokeWidth="1.6" />
          ))}
        </g>

        {/* PostgreSQL as a cylinder */}
        <g className="node-in" style={{ animationDelay: "0.7s" }}>
          <path d="M549 56 L549 116 a57.5 12 0 0 0 115 0 L664 56 Z" fill={ink} opacity="0.14" />
          <path d="M545 52 L545 112 a57.5 12 0 0 0 115 0 L660 52" fill="var(--color-surface)" stroke={ink} strokeWidth="2.2" />
          <ellipse cx="602.5" cy="52" rx="57.5" ry="12" fill="var(--color-tint)" stroke={ink} strokeWidth="2.2" />
          <SiPostgresql x={556} y={74} size={22} color="#4169E1" />
          <text x={583} y={93} className="font-hand" fontSize="21" fill={ink}>
            postgres
          </text>
        </g>

        {/* Pen notes */}
        <g className="node-in font-hand" style={{ animationDelay: "1s" }} fill="var(--color-pink)" fontSize="21">
          <text x="24" y="146">your click</text>
          <text x="436" y="250">an event</text>
          <text x="580" y="152">saved</text>
        </g>

        {/* The answer, written in once the response is back */}
        <g opacity={reduce ? 1 : 0}>
          {!reduce && (
            <>
              <set attributeName="opacity" to="0" begin={`${id("req")}.begin`} />
              <animate attributeName="opacity" from="0" to="1" dur="0.3s" begin={`${id("resp")}.end`} fill="freeze" />
            </>
          )}
          <path d="M28 262 q 50 -10 112 -2" stroke="var(--color-pink)" strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="26" y="252" className="font-hand" fontSize="27" fontWeight="700" fill={ink}>
            201 Created
          </text>
        </g>

        {/* Moving parts: the request, the reply, and the event, chained with SMIL timing */}
        {!reduce && (
          <>
            <circle r="8" fill="var(--color-pink)" stroke={ink} strokeWidth="2" opacity="0">
              <animateMotion
                ref={req}
                id={id("req")}
                begin="indefinite"
                dur="1.7s"
                calcMode="spline"
                keyPoints="0;1"
                keyTimes="0;1"
                keySplines="0.45 0 0.25 1"
                fill="freeze"
              >
                <mpath href={`#${id("preq")}`} />
              </animateMotion>
              <set attributeName="opacity" to="1" begin={`${id("req")}.begin`} />
              <set attributeName="opacity" to="0" begin={`${id("req")}.end`} />
            </circle>

            <circle r="8" fill="var(--color-accent)" stroke={ink} strokeWidth="2" opacity="0">
              <animateMotion
                id={id("evt")}
                begin={`${id("req")}.end+0.25s`}
                dur="1.6s"
                calcMode="spline"
                keyPoints="0;1"
                keyTimes="0;1"
                keySplines="0.45 0 0.25 1"
                fill="freeze"
              >
                <mpath href={`#${id("pevt")}`} />
              </animateMotion>
              <set attributeName="opacity" to="1" begin={`${id("evt")}.begin`} />
              <set attributeName="opacity" to="0" begin={`${id("evt")}.end`} />
            </circle>

            <circle r="8" fill="#6DB33F" stroke={ink} strokeWidth="2" opacity="0">
              <animateMotion
                id={id("resp")}
                begin={`${id("req")}.end+0.1s`}
                dur="1.5s"
                calcMode="spline"
                keyPoints="1;0"
                keyTimes="0;1"
                keySplines="0.45 0 0.25 1"
                fill="freeze"
              >
                <mpath href={`#${id("preq")}`} />
              </animateMotion>
              <set attributeName="opacity" to="1" begin={`${id("resp")}.begin`} />
              <set attributeName="opacity" to="0" begin={`${id("resp")}.end`} />
            </circle>
          </>
        )}
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 pl-2">
        <button
          type="button"
          onClick={sendRequest}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-full bg-fill px-4 py-2 text-sm font-semibold text-on-fill transition-colors hover:bg-fill-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Send another request
        </button>
        <p aria-live="polite" className="min-h-[1.25rem] text-sm text-muted">
          {timing}
        </p>
      </div>
    </div>
  );
}
