"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

/** Syntax colours for the editor; it stays dark in both themes, like a real IDE. */
const K = {
  kw: "text-[#FF8FC0]",
  an: "text-[#F5CF5B]",
  ty: "text-[#7CC6F5]",
  st: "text-[#9BE39B]",
  fn: "text-[#C9B8FF]",
  pl: "text-[#E8EAFF]",
  dim: "text-[#8D93BE]",
} as const;
type Tok = [string, keyof typeof K];

const CODE: Tok[][] = [
  [["@RestController", "an"]],
  [["@RequestMapping", "an"], ["(", "pl"], ['"/api/v1/orders"', "st"], [")", "pl"]],
  [["@RequiredArgsConstructor", "an"]],
  [["public class ", "kw"], ["OrderController", "ty"], [" {", "pl"]],
  [],
  [["  private final ", "kw"], ["OrderService", "ty"], [" orders;", "pl"]],
  [],
  [["  @PostMapping", "an"], ["(", "pl"], ['"/{id}/pay"', "st"], [")", "pl"]],
  [["  @PreAuthorize", "an"], ["(", "pl"], ['"hasRole(\'CASHIER\')"', "st"], [")", "pl"]],
  [["  public ", "kw"], ["Receipt", "ty"], [" pay", "fn"], ["(", "pl"], ["@PathVariable ", "an"], ["Long", "ty"], [" id) {", "pl"]],
  [["    return ", "kw"], ["orders.", "pl"], ["payWithKhqr", "fn"], ["(id);", "pl"]],
  [["  }", "pl"]],
  [["}", "pl"]],
];

/** Terminal lines shown one by one after the code has been typed. */
const TERMINAL: Tok[][] = [
  [["$ ", "dim"], ["./mvnw spring-boot:run", "pl"]],
  [["  Started ", "dim"], ["SnapPosApplication", "ty"], [" in 2.41 seconds", "dim"]],
  [["$ ", "dim"], ["curl -X POST :8080/api/v1/orders/42/pay", "pl"]],
  [["  200 OK ", "st"], ['{"status":"PAID","via":"KHQR"}', "pl"]],
];

const lineText = (line: Tok[]) => line.map(([t]) => t).join("");
const LENGTHS = CODE.map((l) => lineText(l).length);
/** Where each line starts in the typed stream; every line costs one extra step for its newline. */
const STARTS = LENGTHS.reduce<number[]>((acc, _, i) => [...acc, i === 0 ? 0 : acc[i - 1] + LENGTHS[i - 1] + 1], []);
const TOTAL = STARTS[STARTS.length - 1] + LENGTHS[LENGTHS.length - 1];

const Caret = () => <span className="code-caret" aria-hidden="true" />;

/** Index of the line the typed stream is on. */
const lineAt = (n: number) => {
  let line = 0;
  while (line + 1 < STARTS.length && STARTS[line + 1] <= n) line++;
  return line;
};

/** Renders a line with only its first `shown` characters visible; the rest keeps its space so nothing reflows. */
function Line({ toks, shown, caret }: { toks: Tok[]; shown: number; caret: boolean }) {
  const parts: ReactNode[] = [];
  let left = shown;
  let placed = !caret;
  for (let i = 0; i < toks.length; i++) {
    const [text, kind] = toks[i];
    const vis = Math.max(0, Math.min(text.length, left));
    left -= vis;
    // The caret sits right after the last visible character.
    const here = !placed && (vis < text.length || i === toks.length - 1);
    if (here) placed = true;
    parts.push(
      <span key={i} className={K[kind]}>
        {text.slice(0, vis)}
        {here && <Caret />}
        {vis < text.length && <span className="invisible">{text.slice(vis)}</span>}
      </span>,
    );
  }
  if (!placed) parts.push(<Caret key="caret" />);
  return <>{parts}</>;
}

/**
 * A small editor window that types out a Spring Boot controller once it scrolls into view,
 * then "runs" it in a terminal underneath. Decorative: screen readers get a one-line description.
 */
export default function CodeWindow({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -120px 0px" });
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const [out, setOut] = useState(0);
  const [run, setRun] = useState(0);

  const done = reduce || typed >= TOTAL;
  const typedNow = reduce ? TOTAL : typed;
  const outNow = reduce ? TERMINAL.length : out;

  // Type the code: one character per tick, but an indent appears in one go like a real editor.
  useEffect(() => {
    if (!inView || reduce) return;
    let n = 0;
    const id = window.setInterval(() => {
      const line = lineAt(n);
      const col = n - STARTS[line];
      const text = lineText(CODE[line] ?? []);
      if (col === 0) {
        const indent = text.length - text.trimStart().length;
        n += Math.max(1, indent);
      } else {
        n += 1;
      }
      setTyped(n);
      if (n >= TOTAL) window.clearInterval(id);
    }, 24);
    return () => window.clearInterval(id);
  }, [inView, reduce, run]);

  // Then print the terminal lines, one after another.
  useEffect(() => {
    if (reduce || typed < TOTAL) return;
    const delays = [450, 1200, 2000, 2700];
    const timers = delays.map((d, i) => window.setTimeout(() => setOut(i + 1), d));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [typed, reduce]);

  const caretLine = done ? -1 : lineAt(typedNow);

  return (
    <figure ref={ref} className={cn("relative", className)}>
      <figcaption className="sr-only">
        Code editor typing a Spring Boot REST controller that takes a KHQR payment, then running it and calling it with curl.
      </figcaption>
      <div
        aria-hidden="true"
        className="code-float overflow-hidden rounded-[1.4rem] bg-[#1B1A3F] text-left shadow-[0_24px_60px_-28px_rgba(36,32,90,0.75)] ring-2 ring-ink/80 dark:ring-[#2C3561]"
      >
        {/* Title bar */}
        <div className="flex items-center gap-3 border-b border-white/10 bg-[#24225A] px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#E9488A]" />
            <span className="h-3 w-3 rounded-full bg-[#F5CF5B]" />
            <span className="h-3 w-3 rounded-full bg-[#5FB1E6]" />
          </span>
          <span className="rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-[#E8EAFF] sm:text-xs">OrderController.java</span>
        </div>

        {/* Editor */}
        <pre className="overflow-x-auto px-0 py-4 font-mono text-[11px] leading-[1.7] sm:text-[13px]">
          <code className="block">
            {CODE.map((toks, i) => (
              <span key={i} className="flex">
                <span className="w-9 shrink-0 select-none pr-3 text-right text-[#5B6094] sm:w-11">{i + 1}</span>
                <span className="whitespace-pre pr-4">
                  <Line toks={toks} shown={Math.max(0, Math.min(LENGTHS[i], typedNow - STARTS[i]))} caret={i === caretLine} />
                  {toks.length === 0 && " "}
                </span>
              </span>
            ))}
          </code>
        </pre>

        {/* Terminal */}
        <div className="border-t border-white/10 bg-[#141331] px-4 py-3 font-mono text-[11px] leading-[1.7] sm:text-[13px]">
          <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-[#5B6094] sm:text-[11px]">Terminal</p>
          {TERMINAL.map((toks, i) => (
            <p
              key={i}
              className={cn("whitespace-pre-wrap break-all transition-all duration-300", i < outNow ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0")}
            >
              {toks.map(([t, k], j) => (
                <span key={j} className={K[k]}>
                  {t}
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>

      {/* Replay, once the run has finished */}
      {!reduce && (
      <button
        type="button"
        onClick={() => {
          setTyped(0);
          setOut(0);
          setRun((r) => r + 1);
        }}
        disabled={!done || outNow < TERMINAL.length}
        className="absolute right-3 top-2 flex items-center gap-1.5 rounded-full bg-[#5FB1E6] px-3 py-1 text-xs font-semibold text-[#141331] transition-all hover:bg-[#7CC6F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5CF5B] disabled:pointer-events-none disabled:opacity-0"
      >
        <Play className="h-3 w-3 fill-current" aria-hidden="true" />
        Run again
      </button>
      )}
    </figure>
  );
}
