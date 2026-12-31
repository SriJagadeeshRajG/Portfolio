import { FiArrowUpRight, FiAward } from "react-icons/fi";
import { RevealItem, SectionHeading, Stagger } from "./Reveal";

const CERTS = [
  {
    title: "Full Stack Web Development",
    issuer: "Online coursework",
    completed: "March 2025",
    note: "React, Node.js, Express and MongoDB fundamentals with project work.",
    credential: null as string | null,
  },
  {
    title: "Data Structures & Algorithms",
    issuer: "Structured practice track",
    completed: "January 2025",
    note: "Arrays, trees, graphs, recursion and complexity analysis in Java.",
    credential: null,
  },
  {
    title: "Python Programming",
    issuer: "Certification course",
    completed: "September 2024",
    note: "Core Python, file handling, OOP and scripting for automation.",
    credential: null,
  },
  {
    title: "Database Management Systems",
    issuer: "University coursework",
    completed: "May 2024",
    note: "Relational modelling, normalisation and SQL query optimisation.",
    credential: null,
  },
];

/** Certificate thumbnail slot — swap the inner block for a real capture. */
function CertThumb({ title }: { title: string }) {
  return (
    <div className="shot-frame relative grid h-28 w-full place-items-center overflow-hidden rounded-xl border border-border">
      <div className="flex flex-col items-center gap-1.5 text-muted-foreground">
        <FiAward size={18} className="text-primary/80" aria-hidden="true" />
        <p className="max-w-[80%] truncate font-mono text-[0.6rem] tracking-[0.16em] uppercase">
          {title}
        </p>
      </div>
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60"
        style={{ background: "var(--gradient-hairline)" }}
        aria-hidden="true"
      />
    </div>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified learning."
          description="Coursework and certifications that back up the stack above."
        />

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2" step={0.06}>
          {CERTS.map((c) => (
            <RevealItem key={c.title} className="h-full">
              <article className="panel panel-interactive bracket group h-full p-6">
                <CertThumb title={c.title} />

                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold">{c.title}</h3>
                    <p className="mt-1 text-sm text-primary/90">{c.issuer}</p>
                  </div>
                  <span className="shrink-0 rounded-lg border border-border bg-background/40 px-2 py-1 font-mono text-[0.62rem] text-muted-foreground">
                    {c.completed}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-pretty text-muted-foreground">
                  {c.note}
                </p>

                {c.credential ? (
                  <a
                    href={c.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground"
                  >
                    View credential
                    <FiArrowUpRight
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                    Credential available on request
                    <FiArrowUpRight
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                )}
              </article>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
