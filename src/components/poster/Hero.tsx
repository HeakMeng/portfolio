import { ArrowDown, Download } from "lucide-react";
import Magnetic from "@/components/fx/Magnetic";
import SmartImage from "@/components/SmartImage";
import { CERTIFICATES, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";

/*
 * Hero as a magazine cover: the nickname is the masthead, Heak stands in front of it, the pitch is the
 * cover story, and the cover lines are real links to the sections below, numbered in page order.
 */

const skillCount = SKILL_GROUPS.reduce((n, g) => n + g.items.length, 0);
// Training hours only: the KSHRD courses, not the 36-hour coding challenge from the same centre.
const kshrdHours = CERTIFICATES.filter((c) => c.id === "kshrd-basic" || c.id === "kshrd-advanced").reduce(
  (n, c) => n + (Number.parseInt((c.hours ?? "0").replace(/,/g, ""), 10) || 0),
  0,
);
const [featured, ...others] = PROJECTS;

/** Cover lines, in the order the sections appear on the page. */
const COVER_LINES = [
  {
    page: "03",
    href: "#projects",
    title: `${featured.title} and ${others.length} more builds`,
    dek: "Lecture notes in, summaries and quizzes out, on a fully local RAG pipeline.",
  },
  {
    page: "04",
    href: "#experience",
    title: "From Linux servers to Spring microservices",
    dek: "An internship at Proseth Solutions, then the KSHRD Advanced Course.",
  },
  {
    page: "05",
    href: "#skills",
    title: `${skillCount} tools across ${SKILL_GROUPS.length} areas`,
    dek: "Java, Kafka, PostgreSQL, Docker, Ollama and the rest of the kit.",
  },
  {
    page: "06",
    href: "#certificates",
    title: "Signed, stamped and framed",
    dek: `${CERTIFICATES.length} certificates, ${kshrdHours.toLocaleString("en-US")} hours of training at KSHRD alone.`,
  },
];

/** A printed-looking barcode, generated from the site address so it is always the same. */
function Barcode({ text }: { text: string }) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    for (let bit = 0; bit < 4; bit++) {
      const w = ((code >> bit) & 1) + 1;
      if ((code + bit) % 2 === 0) bars.push({ x, w });
      x += w + 1;
    }
  }
  return (
    <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" className="h-10 w-40" aria-hidden="true">
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y="0" width={b.w} height="40" fill="currentColor" />
      ))}
    </svg>
  );
}

const MASTHEAD = PROFILE.nickname.toUpperCase().split("");

export default function Hero() {
  const site = PROFILE.site.replace(/^https?:\/\//, "");

  return (
    <header id="top">
      {/* Full-bleed cover: edge to edge, closed off at the bottom by a printed rule rather than a card edge */}
      <div className="cover relative overflow-hidden border-b-[3px] border-cover-ink">
        {/* Top line of the cover: what the issue is, its number, its date */}
        <div className="relative z-20 border-b-2 border-cover-ink/80">
          <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-3 text-xs font-medium text-cover-ink sm:px-10 sm:text-sm xl:px-16">
            <span>The backend issue</span>
            <span className="hidden sm:inline">No. 14, for KSHRD&rsquo;s 14th generation</span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#22A55B] shadow-[0_0_0_3px_rgba(34,165,91,0.2)]" />
              Open to work!
            </span>
          </div>
        </div>

        <div className="relative mx-auto max-w-[1600px] px-5 sm:px-10 xl:px-16">
          {/* Masthead: the nickname, set huge; the photo stands in front of its lower half */}
          <p
            aria-hidden="true"
            className="pointer-events-none relative z-0 -mx-1 select-none font-display text-[clamp(6.5rem,25vw,21rem)] font-black leading-[0.8] tracking-[-0.06em] text-masthead lg:text-center"
          >
            {MASTHEAD.map((letter, i) => (
              <span key={i} className="hero-rise inline-block" style={{ animationDelay: `${0.05 + i * 0.08}s` }}>
                {letter}
              </span>
            ))}
          </p>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
            {/* The cover star. On phones it overlaps the masthead in the flow; on large screens it stands on the
                cover's bottom rule and rises behind the cover lines into the masthead. */}
            <div className="relative z-10 mx-auto -mt-[5vw] w-[80%] max-w-[30rem] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:w-[min(40vw,38rem)] lg:max-w-none lg:-translate-x-1/2">
              <div className="cover-rise relative aspect-[4/5] [mask-image:linear-gradient(to_bottom,#000_78%,transparent)] lg:[mask-image:none]">
                {/* heak-cover.png is heak-cutout.png with the white halo cleaned off and a sticker outline drawn round it */}
                <SmartImage
                  src="/images/heak-cover.png"
                  alt={`${PROFILE.name}, backend developer, on the cover`}
                  fill
                  preload
                  sizes="(min-width: 1024px) 34vw, 82vw"
                  fallback="user"
                  className="object-contain object-bottom"
                />
              </div>
              {/* One sticker on the shoulder, like a price flash */}
              <span className="cover-pop absolute right-[2%] top-[42%] lg:right-[9%] lg:top-[58%] flex h-24 w-24 -rotate-12 items-center justify-center rounded-full bg-pink p-2 text-center font-hand text-xl font-bold leading-[0.95] text-white shadow-[0_10px_24px_-10px_rgba(36,32,90,0.6)] sm:h-28 sm:w-28 sm:text-2xl">
                Backend &amp; local AI
              </span>
            </div>

            {/* Cover story: the pitch and the two things a visitor came for */}
            <div className="relative z-20 lg:col-start-1 lg:row-start-1 lg:self-end lg:pb-12">
              <p className="hero-rise font-hand text-3xl leading-none text-cover-accent" style={{ animationDelay: "0.35s" }}>
                Cover story
              </p>
              <h1
                className="hero-rise mt-3 max-w-[14ch] font-display text-[clamp(2.3rem,3.6vw,3.4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-cover-ink"
                style={{ animationDelay: "0.45s" }}
              >
                I build what happens after you click.
              </h1>
              <p className="hero-rise mt-5 max-w-[30rem] text-base leading-relaxed text-cover-muted" style={{ animationDelay: "0.55s" }}>
                {PROFILE.name} writes the APIs, event streams and databases behind the screen, in Java and Spring Boot,
                plus local LLM pipelines that keep data on your own servers.
              </p>
              <div className="hero-rise mt-7 flex flex-wrap gap-3" style={{ animationDelay: "0.65s" }}>
                <Magnetic>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-fill px-5 py-3 text-sm font-semibold text-on-fill transition-colors hover:bg-fill-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    See my projects
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={PROFILE.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-surface px-5 py-3 text-sm font-semibold text-ink ring-2 ring-ink/20 transition-colors hover:ring-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV
                  </a>
                </Magnetic>
              </div>
              <p className="mt-6 max-w-xs text-xs leading-snug text-cover-muted">
                On the cover: {PROFILE.name}, a.k.a. {PROFILE.nickname}, backend developer, {PROFILE.city}.
              </p>
            </div>

            {/* Cover lines: what's inside, with the page (section) each one opens */}
            <nav aria-label="Inside this portfolio" className="relative z-20 pb-12 lg:col-start-3 lg:row-start-1 lg:self-end">
              <p className="hero-rise font-hand text-3xl leading-none text-cover-accent" style={{ animationDelay: "0.5s" }}>
                Inside
              </p>
              <ol className="mt-3 divide-y-2 divide-cover-ink/15 border-t-2 border-cover-ink/80">
                {COVER_LINES.map((c, i) => (
                  <li key={c.href} className="hero-rise" style={{ animationDelay: `${0.6 + i * 0.08}s` }}>
                    <a
                      href={c.href}
                      className="group flex gap-4 py-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <span className="w-9 shrink-0 font-display text-2xl font-black leading-none tracking-tight text-cover-accent transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                        {c.page}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold leading-snug text-cover-ink decoration-pink decoration-2 underline-offset-4 group-hover:underline">
                          {c.title}
                        </span>
                        <span className="mt-0.5 block text-sm leading-snug text-cover-muted">{c.dek}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-col items-end text-cover-ink">
                <Barcode text={site} />
                <span className="mt-1 font-mono text-[11px] tracking-[0.2em]">{site}</span>
              </div>
            </nav>
          </div>

        </div>
      </div>
    </header>
  );
}
