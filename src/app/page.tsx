import { Download } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiTelegram } from "react-icons/si";
import { ScrollProgress } from "@/components/fx/Misc";
import Dock from "@/components/poster/Dock";
import Hero from "@/components/poster/Hero";
import { About, Background, CertificatesSection, Projects, WorkExperience } from "@/components/poster/Sections";
import { CHANNELS, CORE_SKILLS, EDUCATION, PROFILE } from "@/data/portfolio";

const channel = (id: string) => CHANNELS.find((c) => c.id === id)?.href ?? "#";

const FOOTER_LINKS = [
  { label: "LinkedIn", href: channel("linkedin"), icon: FaLinkedin },
  { label: "GitHub", href: channel("github"), icon: SiGithub },
  { label: "Telegram", href: channel("telegram"), icon: SiTelegram },
  { label: "Download CV", href: PROFILE.resume, icon: Download },
];

/** schema.org Person, so search engines can tie the name to this site and the linked profiles. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: [PROFILE.title, PROFILE.role2],
  url: PROFILE.site,
  image: `${PROFILE.site}${PROFILE.photo}`,
  email: `mailto:${PROFILE.email}`,
  address: { "@type": "PostalAddress", addressLocality: PROFILE.city, addressCountry: "KH" },
  sameAs: CHANNELS.filter((c) => c.href.startsWith("https://")).map((c) => c.href),
  alumniOf: EDUCATION.map((e) => ({ "@type": "EducationalOrganization", name: e.org })),
  knowsAbout: CORE_SKILLS,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so no string in the data can close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <ScrollProgress />
      <Hero />

      {/* The pages after the cover: one full-width paper band, content held to a readable width */}
      <main className="relative z-10 bg-paper">
        <div className="mx-auto max-w-[1600px] px-5 pb-16 pt-10 sm:px-10 sm:pt-14 lg:px-14 xl:px-20">
          {/* Most visitors come for the work, so projects follow straight after the introduction */}
          <About />
          <Projects />
          <WorkExperience />
          <Background />
          <CertificatesSection />
        </div>
      </main>

      <footer className="mx-auto max-w-6xl px-5 pb-32 pt-16 text-center sm:px-10">
        <p className="font-hand text-3xl text-muted">Let&rsquo;s build something</p>
        <a
          href={`mailto:${PROFILE.email}`}
          className="mt-2 inline-block max-w-full font-display text-[clamp(1.2rem,5.4vw,3rem)] [overflow-wrap:anywhere] font-extrabold leading-tight text-ink underline-offset-8 transition-colors hover:text-accent-ink hover:underline"
        >
          {PROFILE.email}
        </a>

        {/* The other ways in, plus the CV, so the page ends on something to do */}
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {FOOTER_LINKS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line transition-[transform,box-shadow,color] duration-200 hover:-translate-y-0.5 hover:text-accent-ink hover:ring-2 hover:ring-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-sm text-muted">
          © 2026 {PROFILE.name}, {PROFILE.location}
        </p>
      </footer>

      <Dock />
    </>
  );
}
