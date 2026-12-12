import { Bot, BriefcaseBusiness, CalendarClock, Check, KanbanSquare, MessagesSquare, ShieldCheck } from "lucide-react";
import SmartImage from "@/components/SmartImage";
import { cn } from "@/lib/utils";
import { CoverBackdrop, INK, ModuleGrid, type Module } from "./showcase-kit";

/* ---------------- Cover ---------------- */

/**
 * The two finished designs: job search with the Kangea AI chat on a laptop, and the mobile home
 * screen on a phone. Sized in container units, like the other project covers.
 */
export function RokKangeaCover({ label, sizes }: { label: string; sizes: string }) {
  return (
    <CoverBackdrop label={label}>
      {/* Laptop with the web design */}
      <div className="absolute left-[4%] top-[10%] w-[68%]" aria-hidden="true">
        <div className="relative aspect-[16/10] overflow-hidden rounded-t-[1.6cqw] border-[0.7cqw] border-b-0 border-[#24205A] bg-white">
          <SmartImage src="/projects/rokkangea-web.webp" alt="" fill sizes={sizes} className="object-cover object-left-top" />
        </div>
        <div className="-mx-[5%] h-[2.2cqw] rounded-b-[1.4cqw] border-[0.35cqw] border-[#24205A] bg-[#C9D6E6]" />
      </div>

      {/* Phone with the mobile home screen */}
      <div
        className="absolute right-[6%] top-[8%] aspect-[9/19.5] w-[21%] overflow-hidden rounded-[2.6cqw] border-[0.7cqw] border-[#24205A] bg-white shadow-[0_1.4cqw_3cqw_-1.4cqw_rgba(36,32,90,0.5)]"
        aria-hidden="true"
      >
        <SmartImage src="/projects/rokkangea-mobile.webp" alt="" fill sizes="(min-width: 1024px) 140px, 22vw" className="object-cover object-top" />
      </div>
    </CoverBackdrop>
  );
}

/* ---------------- Case-study body ---------------- */

const MODULES: Module[] = [
  { icon: BriefcaseBusiness, color: "#2D8DD6", title: "Job search and apply", text: "Filters for location, salary, job type and level, saved jobs, alerts and one-click apply with a saved CV." },
  { icon: Bot, color: INK, title: "Kangea AI", text: "A chat assistant that finds open jobs from a plain request, plus a match score on every job card." },
  { icon: KanbanSquare, color: "#E9488A", title: "Applicant pipeline", text: "A Kanban board per job with custom stages, scorecards, private notes and a talent pool." },
  { icon: CalendarClock, color: "#1E7A3C", title: "Google Meet interviews", text: "Candidates book a free slot from the recruiter's calendar and a Meet link is created for them." },
  { icon: MessagesSquare, color: "#D9861A", title: "Real-time chat", text: "Messages over WebSockets, opened only after a candidate applies, with interview invites in the chat." },
  { icon: ShieldCheck, color: "#7A4FD6", title: "Trust and safety", text: "Company verification, scam reports and an admin panel that can suspend accounts and remove posts." },
];

/** Where the project stands: the planning that is done, then the ten two-week sprints. */
const ROADMAP: { title: string; done?: boolean }[] = [
  { title: "Feature specification", done: true },
  { title: "User stories and backlog", done: true },
  { title: "Web and mobile designs", done: true },
  { title: "Sign up and profiles" },
  { title: "Companies and teams" },
  { title: "Job posts and verification" },
  { title: "Job search and alerts" },
  { title: "Applying and tracking" },
  { title: "Applicant pipeline" },
  { title: "Interview scheduling" },
  { title: "Booking and scorecards" },
  { title: "Chat and offers" },
  { title: "Notifications and reports" },
];

export function RokKangeaDetails() {
  const planned = ROADMAP.filter((r) => !r.done).length;
  return (
    <>
      <ModuleGrid modules={MODULES} />

      <section className="mt-10">
        <h4 className="text-lg font-semibold">Where it stands</h4>
        <p className="mt-1 text-sm text-muted">
          Planning and design are finished. The build runs in {planned} two-week sprints, starting with sign up and profiles.
        </p>

        {/* Two columns that read downwards, so the steps stay in order */}
        <ol className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-flow-col" style={{ gridTemplateRows: `repeat(${Math.ceil(ROADMAP.length / 2)}, auto)` }}>
          {ROADMAP.map((step, i) => {
            const sprint = i - (ROADMAP.length - planned) + 1;
            return (
              <li key={step.title} className="flex items-center gap-3 text-sm">
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                    step.done ? "bg-fill text-on-fill" : "ring-2 ring-line",
                  )}
                  aria-hidden="true"
                >
                  {step.done && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className={step.done ? "font-medium text-ink" : "text-muted"}>
                  {step.done ? step.title : `Sprint ${sprint}: ${step.title}`}
                </span>
                <span className="sr-only">{step.done ? "(done)" : "(planned)"}</span>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
