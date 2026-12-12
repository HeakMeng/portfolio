import type { ComponentType, CSSProperties } from "react";
import { BrainCircuit, Container, MonitorSmartphone, Network, Server, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/Motion";
import { cn } from "@/lib/utils";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";
import { skillBrand } from "./skill-icons";

/** Per area of the CV: an accent colour, a small icon for the title, and its illustration (in /public/skills/areas). */
const AREAS: Record<SkillGroup["id"], { icon: ComponentType<{ className?: string }>; accent: string; art: string }> = {
  backend: { icon: Server, accent: "#4E9A2F", art: "/skills/areas/backend-card.webp" },
  microservices: { icon: Network, accent: "#E0702A", art: "/skills/areas/microservices-card.webp" },
  data: { icon: ShieldCheck, accent: "#2F6FD6", art: "/skills/areas/data-card.webp" },
  devops: { icon: Container, accent: "#1F8FC9", art: "/skills/areas/devops-card.webp" },
  ai: { icon: BrainCircuit, accent: "#8B5CF6", art: "/skills/areas/ai-card.webp" },
  frontend: { icon: MonitorSmartphone, accent: "#E9488A", art: "/skills/areas/frontend-card.webp" },
};

function Skill({ name }: { name: string }) {
  const { icon: Icon, color, logo, tile } = skillBrand(name);
  return (
    <li style={{ "--brand": color } as CSSProperties} className="group/skill flex min-w-0 items-center gap-2.5">
      {/* White badge so every brand colour, dark ones included, reads in both themes */}
      <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-line transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/skill:-rotate-8 group-hover/skill:scale-110 motion-reduce:transition-none">
        {logo ? (
          <Image
            src={logo}
            alt=""
            width={64}
            height={64}
            unoptimized={logo.endsWith(".svg")}
            className={cn("object-contain", tile ? "h-full w-full" : "h-[22px] w-[22px]")}
          />
        ) : (
          <Icon className="h-[18px] w-[18px]" style={{ color }} aria-hidden="true" />
        )}
      </span>
      <span className="min-w-0 text-sm font-medium leading-tight text-ink decoration-[var(--brand)] decoration-2 underline-offset-4 group-hover/skill:underline">
        {name}
      </span>
    </li>
  );
}

/**
 * Skills as six cards, one per area of the CV: the area's illustration on top, then its name, a line
 * about it, and its tools as logos and names in two even columns.
 */
export default function SkillBoard() {
  return (
    <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {SKILL_GROUPS.map((g, i) => {
        const { icon: AreaIcon, accent, art } = AREAS[g.id];
        return (
          <Reveal as="li" key={g.id} delay={0.05 * (i % 3)} className="flex">
            <article
              style={{ "--accent": accent } as CSSProperties}
              className="group/area flex w-full flex-col overflow-hidden rounded-2xl bg-paper ring-1 ring-line"
            >
              {/* The illustration always sits on white: the artwork is drawn for a white page */}
              <div className="relative aspect-[16/10] overflow-hidden border-b-4 border-[var(--accent)] bg-white">
                <Image
                  src={art}
                  alt={`Illustration for ${g.area}`}
                  fill
                  sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 92vw"
                  className="object-contain p-4 transition-transform duration-500 ease-out group-hover/area:scale-105 motion-reduce:transition-none"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{ color: accent, background: `color-mix(in oklab, ${accent} 14%, transparent)` }}
                  >
                    <AreaIcon className="h-[18px] w-[18px]" />
                  </span>
                  <h3 className="font-display text-xl font-bold leading-tight tracking-[-0.01em] text-ink">{g.area}</h3>
                </div>
                <p className="mt-2 text-sm leading-snug text-muted">{g.blurb}</p>

                <ul
                  className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-5"
                  aria-label={`${g.area} skills`}
                >
                  {g.items.map((name) => (
                    <Skill key={name} name={name} />
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
