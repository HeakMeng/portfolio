"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Maximize2, X } from "lucide-react";
import { Reveal } from "@/components/Motion";
import SmartImage from "@/components/SmartImage";
import { CERTIFICATES } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** Each print sits at its own slight angle and gets its own colour of tape, like photos pinned in a sketchbook. */
const TILTS = ["-rotate-2", "rotate-[1.5deg]", "-rotate-1", "rotate-2"];
const TAPES = ["bg-pink/35", "bg-accent/30", "bg-sun/60", "bg-pink/30"];

const pdfHref = (path: string) => encodeURI(path);

/**
 * Certificates as taped-in prints. Hovering one straightens and lifts it; clicking opens it large,
 * with a link to the original PDF.
 */
export default function Certificates() {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  // Same pattern as the case studies: native <dialog> for focus trap and Esc, page scroll locked while open.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
    document.documentElement.style.overflow = open !== null ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const c = open !== null ? CERTIFICATES[open] : null;

  return (
    <>
      <ul className="mt-10 grid grid-cols-1 gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATES.map((cert, i) => (
          <Reveal as="li" key={cert.id} delay={i * 0.1} className="flex flex-col">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`View ${cert.title} certificate`}
              className={cn(
                "group relative block w-full rounded-[1.1rem] bg-white p-2.5 shadow-[0_14px_30px_-18px_rgba(36,32,90,0.55)] ring-1 ring-line transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-2 hover:rotate-0 hover:scale-[1.03] focus-visible:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none",
                TILTS[i % TILTS.length],
              )}
            >
              {/* Washi tape holding the print to the page */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3 rounded-[3px] backdrop-blur-[1px] transition-transform duration-500 group-hover:-rotate-1",
                  TAPES[i % TAPES.length],
                )}
              />
              <span className="relative block aspect-[10/7] overflow-hidden rounded-[0.7rem] bg-sunken">
                <SmartImage
                  src={cert.image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 360px, (min-width: 640px) 45vw, 92vw"
                  className="object-cover"
                />
                {/* "Zoom" badge that slides in on hover */}
                <span className="absolute bottom-2 right-2 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full bg-fill text-on-fill opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </button>

            <p className="mt-5 font-hand text-xl leading-none text-pink">{cert.date}</p>
            <h3 className="mt-1.5 text-lg font-semibold leading-snug text-ink">{cert.title}</h3>
            <p className="text-sm text-muted">{cert.issuer}</p>
            {cert.hours && (
              <p className="mt-2 inline-flex w-fit rounded-full bg-tint px-3 py-1 text-xs font-medium text-ink">{cert.hours}</p>
            )}
          </Reveal>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="certificate-title"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
        className="case-study m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-[2rem] bg-paper p-0 text-ink shadow-[0_30px_80px_-30px_rgba(36,32,90,0.55)] backdrop:bg-[var(--color-sky-top)]/80 backdrop:backdrop-blur-sm"
      >
        {c && (
          <div className="flex max-h-[92dvh] flex-col">
            <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <p className="font-hand text-xl leading-none text-pink">{c.date}</p>
                <h3 id="certificate-title" className="mt-1 font-display text-2xl font-extrabold leading-tight tracking-[-0.01em] sm:text-3xl">
                  {c.title}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {c.issuer}
                  {c.hours && <> · {c.hours}</>}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close certificate"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-2 ring-ink/15 transition-colors hover:bg-fill hover:text-on-fill"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            <div className="overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
              <div className="relative aspect-[10/7] w-full overflow-hidden rounded-xl bg-sunken ring-1 ring-line">
                <SmartImage
                  src={c.image}
                  alt={`${c.title} certificate from ${c.issuer}, awarded to Pheng Mengheak`}
                  fill
                  sizes="(min-width: 896px) 840px, 100vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-xl text-sm leading-relaxed text-muted">{c.detail}</p>
                <a
                  href={pdfHref(c.pdf)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-fill px-4 py-2 text-sm font-semibold text-on-fill transition-colors hover:bg-fill-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Open the PDF
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
