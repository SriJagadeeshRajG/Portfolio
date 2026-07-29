import { FiBookOpen } from "react-icons/fi";
import { Reveal, RevealItem, SectionHeading, Stagger } from "./Reveal";

const COURSEWORK = [
  "Software Engineering",
  "Data Structures",
  "Algorithms",
  "Operating Systems",
  "Database Systems",
  "Web Technologies",
];

const TIMELINE = [
  {
    period: "2023 — 2028",
    title: "Integrated M.Tech, Software Engineering",
    org: "VIT-AP University",
    detail:
      "Five-year integrated programme. Coursework in software engineering, data structures, algorithms, operating systems, database systems and web technologies, paired with lab work and semester projects.",
    current: true,
  },
  {
    period: "2021 — 2023",
    title: "Higher Secondary — Computer Science",
    org: "Tamil Nadu State Board",
    detail:
      "Mathematics, physics and computer science foundation; first exposure to programming and structured problem solving.",
    current: false,
  },
  {
    period: "Ongoing",
    title: "Self-directed engineering practice",
    org: "Personal projects & DSA",
    detail:
      "Daily algorithm practice alongside coursework, turning concepts into small deployable products rather than notebook exercises.",
    current: false,
  },
];

export function Education() {
  return (
    <section id="education" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic track."
          description="A five-year integrated programme, and the coursework that shows up in what I build."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="panel panel-interactive bracket p-7">
              <p className="eyebrow">Current</p>
              <h3 className="mt-4 text-2xl font-semibold">VIT-AP University</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Integrated M.Tech in Software Engineering · Expected graduation 2028.
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs tracking-wide text-muted-foreground uppercase">Degree</dt>
                  <dd className="mt-1 font-medium">Integrated M.Tech</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-wide text-muted-foreground uppercase">Branch</dt>
                  <dd className="mt-1 font-medium">Software Engineering</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-wide text-muted-foreground uppercase">Batch</dt>
                  <dd className="mt-1 font-medium">2023 — 2028</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-wide text-muted-foreground uppercase">Base</dt>
                  <dd className="mt-1 font-medium">Vellore, Tamil Nadu</dd>
                </div>
              </dl>

              <div className="mt-8 border-t border-border pt-6">
                <p className="flex items-center gap-2 text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  <FiBookOpen className="text-primary" aria-hidden="true" />
                  Relevant coursework
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {COURSEWORK.map((c) => (
                    <li
                      key={c}
                      className="rounded-lg border border-border bg-background/40 px-2.5 py-1.5 text-xs text-muted-foreground transition-colors duration-300 hover:border-primary/40 hover:text-foreground"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Stagger>
            <ol className="relative border-l border-border pl-6 sm:pl-9">
              {TIMELINE.map((item) => (
                <li key={item.title} className="relative pb-8 last:pb-0">
                  <span
                    className={`absolute -left-[1.55rem] top-6 h-3 w-3 rounded-full border sm:-left-[2.6rem] ${
                      item.current
                        ? "border-primary bg-primary shadow-[var(--glow-amber)]"
                        : "border-border-strong bg-surface"
                    }`}
                    aria-hidden="true"
                  />
                  <RevealItem>
                    <article className="panel panel-interactive p-6">
                      <p className="font-mono text-[0.7rem] tracking-[0.18em] text-primary uppercase">
                        {item.period}
                      </p>
                      <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-foreground/80">{item.org}</p>
                      <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground">
                        {item.detail}
                      </p>
                    </article>
                  </RevealItem>
                </li>
              ))}
            </ol>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
