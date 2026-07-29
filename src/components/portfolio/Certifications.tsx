import { FiAward, FiArrowUpRight } from "react-icons/fi";
import { Reveal, SectionHeading } from "./Reveal";

const CERTS = [
  {
    title: "Full Stack Web Development",
    issuer: "Online coursework",
    year: "2025",
    note: "React, Node.js, Express and MongoDB fundamentals with project work.",
  },
  {
    title: "Data Structures & Algorithms",
    issuer: "Structured practice track",
    year: "2025",
    note: "Arrays, trees, graphs, recursion and complexity analysis in Java.",
  },
  {
    title: "Python Programming",
    issuer: "Certification course",
    year: "2024",
    note: "Core Python, file handling, OOP and scripting for automation.",
  },
  {
    title: "Database Management Systems",
    issuer: "University coursework",
    year: "2024",
    note: "Relational modelling, normalisation and SQL query optimisation.",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified learning."
          description="Coursework and certifications that back up the stack above."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {CERTS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <article className="panel panel-interactive bracket group h-full p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface-raised text-primary">
                    <FiAward size={18} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{c.year}</span>
                </div>
                <h3 className="mt-5 text-base font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm text-primary/90">{c.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.note}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                  Credential available on request
                  <FiArrowUpRight aria-hidden="true" />
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
