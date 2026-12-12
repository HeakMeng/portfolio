import { Reveal } from "@/components/Motion";
import SmartImage from "@/components/SmartImage";
import { BIO, EDUCATION, EXPERIENCE, LANGUAGES, PROFILE, SKILL_GROUPS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import Certificates from "./Certificates";
import CodeWindow from "./CodeWindow";
import ContactList from "./ContactList";
import FootballPhoto from "./FootballPhoto";
import { CurvedArrow, SmallArrow, Squiggle } from "./Doodles";
import ProjectGrid from "./ProjectGrid";
import SkillBoard from "./SkillBoard";

const heading = "font-display text-[2rem] font-semibold leading-tight text-ink sm:text-[2.4rem]";

/* ---------------- About ---------------- */

export function About() {
  const [lede, ...rest] = BIO;
  return (
    <section id="about" aria-labelledby="about-h" className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
      <div>
        <p className="font-hand text-3xl text-muted sm:text-4xl">About me!</p>
        <h2 id="about-h" className="mt-6 font-display text-[clamp(2.9rem,8vw,5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-ink">
          Pheng
          <br />
          Mengheak
        </h2>
        <p className="mt-3 text-sm text-muted">
          a.k.a. <span className="font-semibold text-ink">{PROFILE.nickname}</span>
        </p>

        <p className="mt-6 max-w-[36rem] text-[15px] leading-relaxed text-ink sm:text-base">
          <span className="mr-2 font-hand text-[2.6rem] font-bold leading-none">Hi!</span>
          {lede}
        </p>
        {rest.map((p) => (
          <p key={p.slice(0, 24)} className="mt-4 max-w-[36rem] text-[15px] leading-relaxed text-muted sm:text-base">
            {p}
          </p>
        ))}
      </div>

      <div className="relative flex flex-col items-center lg:items-start">
        {/* Pen arrow from the introduction to the photo */}
        <CurvedArrow className="absolute -left-28 top-6 hidden h-20 w-40 text-ink lg:block" />

        {/* The cover already has the portrait, so About shows Heak off the clock */}
        <FootballPhoto />

        <div id="contact" className="mt-8 w-full max-w-sm scroll-mt-24">
          <ContactList />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Skills, education and languages ---------------- */

export function Background() {
  return (
    <section id="skills" aria-label="Skills, education and languages" className="mt-24 grid scroll-mt-24 gap-14 lg:grid-cols-2 lg:gap-16">
      {/* Skills: the full width of the sheet, one card per area of the CV */}
      <div className="lg:col-span-2">
        <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
          <div className="flex items-end gap-1">
            <h2 className={heading}>Skills</h2>
            <SmallArrow className="mb-3 h-8 w-10 text-pink" />
          </div>
          <p className="mb-2 -rotate-2 font-hand text-2xl leading-none text-muted">
            {SKILL_GROUPS.length} areas, {SKILL_GROUPS.reduce((n, g) => n + g.items.length, 0)} things I work with
          </p>
        </div>
        <SkillBoard />
      </div>

      <Reveal>
        <div className="flex items-center gap-2">
          <Squiggle className="h-9 w-12 text-pink" />
          <h2 className={heading}>Education</h2>
        </div>
        <ol className="mt-6 space-y-5">
          {EDUCATION.map((e) => (
            <li key={e.short} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 ring-1 ring-line">
                <SmartImage src={e.logo} alt="" width={40} height={40} fallback="school" className="h-full w-full object-contain" />
              </span>
              <div className="min-w-0">
                <h3 className="font-semibold leading-snug text-ink">{e.org}</h3>
                <p className="text-sm text-muted">{e.role}</p>
                <p className="mt-0.5 font-hand text-xl leading-tight text-accent-ink">{e.period}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="flex flex-col gap-10">
        {/* Spoken languages as little speech bubbles */}
        <Reveal delay={0.1}>
          <h2 className={heading}>Languages</h2>
          <ul className="mt-6 flex flex-wrap gap-4">
            {LANGUAGES.map((l, i) => (
              <li
                key={l.name}
                className={cn(
                  "relative rounded-[1.4rem] rounded-bl-md bg-tint px-5 py-3 ring-1 ring-line transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 motion-reduce:transition-none",
                  ["-rotate-2", "rotate-1", "-rotate-1"][i % 3],
                )}
              >
                <span className="block font-semibold text-ink">{l.name}</span>
                <span className="block font-hand text-xl leading-none text-accent-ink">{l.level}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Work ---------------- */

export function WorkExperience() {
  return (
    <section id="experience" aria-labelledby="experience-h" className="mt-24 scroll-mt-24">
      <div className="flex items-center gap-2">
        <Squiggle className="h-9 w-12 text-pink" />
        <h2 id="experience-h" className={heading}>
          Where I&rsquo;ve worked
        </h2>
      </div>

      <div className="mt-8 grid gap-14 xl:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] xl:gap-12">
      {/* A real timeline, oldest first: one line joins the entries */}
      <ol className="relative space-y-10 border-l-2 border-dashed border-line pl-8 sm:ml-3">
        {EXPERIENCE.map((x, i) => (
          <Reveal as="li" key={x.org} delay={i * 0.1} className="relative">
            <span className="absolute -left-[2.6rem] top-1 h-4 w-4" aria-hidden="true">
              {x.period.includes("Present") && <span className="now-ping absolute inset-0 rounded-full bg-accent/60" />}
              <span className="absolute inset-0 rounded-full border-[3px] border-paper bg-accent ring-2 ring-accent" />
            </span>
            <p className="font-hand text-2xl leading-none text-accent-ink">{x.period}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
              <h3 className="text-xl font-semibold text-ink">{x.org}</h3>
              <span className="flex h-9 items-center rounded-xl bg-white px-2 py-1 ring-1 ring-line">
                <SmartImage
                  src={x.logo}
                  alt={`${x.org} logo`}
                  width={Math.round((28 * x.logoSize.width) / x.logoSize.height)}
                  height={28}
                  fallback="building"
                  className="h-full w-auto max-w-[7rem] object-contain"
                />
              </span>
            </div>
            <p className="text-[15px] text-muted">
              {x.role}, {x.location}
            </p>
            <ul className="mt-4 max-w-3xl space-y-2 text-[15px] leading-relaxed text-ink">
              {x.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-pink" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>

      {/* What a day of that work looks like: an editor that types itself out */}
      <div className="w-full max-w-xl xl:sticky xl:top-24 xl:self-start">
        <div className="mb-3 flex items-end gap-1 pl-2">
          <p className="-rotate-2 font-hand text-2xl leading-none text-muted">what I write all day</p>
          <SmallArrow className="h-7 w-9 translate-y-3 text-pink" />
        </div>
        <CodeWindow />
      </div>
      </div>
    </section>
  );
}

/* ---------------- Certificates ---------------- */

export function CertificatesSection() {
  return (
    <section id="certificates" aria-labelledby="certificates-h" className="mt-24 scroll-mt-24">
      <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
        <div className="flex items-center gap-2">
          <Squiggle className="h-9 w-12 text-pink" />
          <h2 id="certificates-h" className={heading}>
            Certificates
          </h2>
        </div>
        <p className="mb-1.5 -rotate-2 font-hand text-2xl leading-none text-muted">signed, stamped &amp; framed</p>
      </div>
      <Certificates />
    </section>
  );
}

/* ---------------- Projects ---------------- */

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-h" className="mt-24 scroll-mt-24">
      <div className="flex items-end gap-1">
        <h2 id="projects-h" className={heading}>
          Things I&rsquo;ve built
        </h2>
        <SmallArrow className="mb-3 h-8 w-10 text-pink" />
      </div>
      <ProjectGrid />
      <p className="mt-10 text-sm text-muted">
        Want the details on any of these?{" "}
        <a href={`mailto:${PROFILE.email}`} className="font-semibold text-accent-ink underline underline-offset-4 hover:no-underline">
          Email me
        </a>
      </p>
    </section>
  );
}
