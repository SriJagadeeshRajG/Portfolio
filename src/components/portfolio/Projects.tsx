import { FiExternalLink, FiGithub, FiImage } from "react-icons/fi";
import { RevealItem, SectionHeading, Stagger } from "./Reveal";

const PROJECTS = [
  {
    title: "Expense Tracker",
    status: "Shipped",
    shotLabel: "expense-tracker — dashboard.png",
    description:
      "A personal finance tracker with category budgets, monthly summaries and a chart view that makes overspending obvious at a glance.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
    github: "https://github.com/",
    demo: "https://github.com/",
  },
  {
    title: "Weather Dashboard",
    status: "Shipped",
    shotLabel: "weather-dashboard — forecast.png",
    description:
      "A responsive forecast dashboard consuming a live weather API, with saved locations, hourly trends and graceful loading and error states.",
    stack: ["React", "Vite", "REST API", "Tailwind CSS"],
    github: "https://github.com/",
    demo: "https://github.com/",
  },
  {
    title: "Next Build",
    status: "In progress",
    shotLabel: "next-build — coming soon.png",
    description:
      "A full stack collaboration tool in the planning stage — authentication, role-based access and real-time updates are the learning goals.",
    stack: ["React", "TypeScript", "PostgreSQL", "Auth"],
    github: "https://github.com/",
    demo: null,
  },
];

/** Screenshot-ready frame: drop a real 16:10 capture in place of this block. */
function ShotPlaceholder({ label }: { label: string }) {
  return (
    <div className="shot-frame relative flex h-48 flex-col overflow-hidden border-b border-border">
      <div className="flex items-center gap-2 border-b border-border/70 bg-background/40 py-2 pr-28 pl-3">
        <span className="h-2 w-2 rounded-full bg-foreground/20" />
        <span className="h-2 w-2 rounded-full bg-foreground/20" />
        <span className="h-2 w-2 rounded-full bg-primary/60" />
        <span className="ml-2 truncate font-mono text-[0.6rem] text-muted-foreground">{label}</span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-2 text-muted-foreground">
        <FiImage size={20} className="text-primary/70" aria-hidden="true" />
        <p className="font-mono text-[0.62rem] tracking-[0.18em] uppercase">Screenshot slot</p>
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 100%, color-mix(in oklab, var(--primary) 10%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built and broken."
          description="Each one taught me something I couldn't learn from a tutorial."
        />

        <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3" step={0.08}>
          {PROJECTS.map((p) => (
            <RevealItem key={p.title} className="h-full">
              <article className="panel panel-interactive group flex h-full flex-col">
                <div className="relative">
                  <ShotPlaceholder label={p.shotLabel} />
                  <span className="absolute top-3 right-3 rounded-lg border border-border-strong bg-background/75 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.16em] text-primary uppercase backdrop-blur">
                    {p.status}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold transition-colors duration-300 group-hover:text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-pretty text-muted-foreground">
                    {p.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-border bg-background/40 px-2 py-1 font-mono text-[0.65rem] text-muted-foreground transition-colors duration-300 hover:border-primary/40 hover:text-foreground"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex gap-2">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold"
                    >
                      <FiGithub aria-hidden="true" /> GitHub
                    </a>
                    {p.demo ? (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold"
                      >
                        <FiExternalLink aria-hidden="true" /> Live Demo
                      </a>
                    ) : (
                      <span className="inline-flex flex-1 items-center justify-center rounded-xl border border-dashed border-border px-3 py-2 text-xs font-medium text-muted-foreground">
                        Demo soon
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
