"use client";

/** Hand-drawn marks in ink and pink, used like a designer's pen notes on the sheet. Decorative only. */

import { motion, useReducedMotion } from "framer-motion";

/** A stroke that draws itself, like a pen, the first time it scrolls into view. `delay` counts from that moment. */
function Pen({ d, strokeWidth = 3.5, delay = 0, duration = 0.7 }: { d: string; strokeWidth?: number; delay?: number; duration?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.path
      d={d}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={reduce ? false : { pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ pathLength: { duration, delay, ease: "easeOut" }, opacity: { duration: 0.01, delay } }}
    />
  );
}

export function CurvedArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 90" className={className} fill="none" aria-hidden="true">
      <Pen d="M6 70 C 40 18, 112 6, 166 40" duration={0.9} delay={0.3} />
      <Pen d="M150 22 L168 41 L144 50" duration={0.3} delay={1.15} />
    </svg>
  );
}

export function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 44" className={className} fill="none" aria-hidden="true">
      <Pen d="M8 34 C 2 20, 18 6, 30 14 C 42 22, 30 38, 20 30 C 12 22, 30 8, 54 12" duration={0.9} delay={0.1} />
    </svg>
  );
}

export function SmallArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" className={className} fill="none" aria-hidden="true">
      <Pen d="M40 6 C 34 22, 22 30, 8 32" duration={0.5} delay={0.2} />
      <Pen d="M16 22 L7 32 L19 37" duration={0.25} delay={0.65} />
    </svg>
  );
}

/** A hand-drawn dashed arrow "- - - ->" whose dashes keep flowing toward the head. */
export function DashedArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 60" className={className} fill="none" aria-hidden="true">
      <path
        className="dash-flow"
        d="M6 38 C 50 18, 110 46, 178 28"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="10 10"
      />
      <path d="M162 15 L182 27 L164 42" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Three quick pen flicks that pop in one after another, then keep twinkling. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" className={className} fill="none" aria-hidden="true">
      <g className="sparkle-twinkle">
        <Pen d="M6 10 L13 4" strokeWidth={3} duration={0.2} delay={0.4} />
        <Pen d="M10 20 L22 12" strokeWidth={3} duration={0.25} delay={0.55} />
        <Pen d="M18 26 L25 21" strokeWidth={3} duration={0.2} delay={0.75} />
      </g>
    </svg>
  );
}
