import { FiExternalLink, FiGithub } from "react-icons/fi";
import { Reveal, SectionHeading } from "./Reveal";
import expenseImg from "@/assets/project-expense.jpg";
import weatherImg from "@/assets/project-weather.jpg";
import futureImg from "@/assets/project-future.jpg";

const PROJECTS = [
  {
    title: "Expense Tracker",
    status: "Shipped",
    image: expenseImg,
    alt: "Dark expense tracker dashboard with amber spending charts",
    description:
      "A personal finance tracker with category budgets, monthly summaries and a chart view that makes overspending obvious at a glance.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
    github: "https://github.com/",
    demo: "https://github.com/",
  },
  {
    title: "Weather Dashboard",
    status: "Shipped",
    image: weatherImg,
    alt: "Dark weather dashboard with forecast cards and trend graphs",
    description:
      "A responsive forecast dashboard consuming a live weather API, with saved locations, hourly trends and graceful loading and error states.",
    stack: ["React", "Vite", "REST API", "Tailwind CSS"],
    github: "https://github.com/",
    demo: "https://github.com/",
  },
  {
    title: "Next Build",
    status: "In progress",
    image: futureImg,
    alt: "Amber wireframe blueprint grid representing an upcoming project",
    description:
      "A full stack collaboration tool in the planning stage — authentication, role-based access and real-time updates are the learning goals.",
    stack: ["React", "TypeScript", "PostgreSQL", "Auth"],
    github: "https://github.com/",
    demo: null,
  },
];

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built and broken."
          description="Each one taught me something I couldn't learn from a tutorial."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="panel panel-interactive flex h-full flex-col">
                <div className="relative overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.alt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="h-48 w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 rounded-lg border border-border-strong bg-background/75 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.16em] text-primary uppercase backdrop-blur">
                    {p.status}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-border bg-background/40 px-2 py-1 font-mono text-[0.65rem] text-muted-foreground"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex gap-2">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border-strong px-3 py-2 text-xs font-semibold transition-colors duration-300 hover:border-primary/45 hover:bg-surface-raised"
                    >
                      <FiGithub aria-hidden="true" /> GitHub
                    </a>
                    {p.demo ? (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
