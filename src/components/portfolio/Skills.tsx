import { FiCode, FiDatabase, FiLayout, FiServer, FiTool } from "react-icons/fi";
import { Reveal, SectionHeading } from "./Reveal";

const GROUPS = [
  {
    icon: FiLayout,
    title: "Frontend",
    items: ["React", "Vite", "Tailwind CSS", "HTML5", "CSS3", "Framer Motion"],
  },
  {
    icon: FiServer,
    title: "Backend",
    items: ["Node.js", "Express", "REST APIs", "Authentication", "JSON Web Tokens"],
  },
  {
    icon: FiCode,
    title: "Programming Languages",
    items: ["Java", "Python", "JavaScript", "C", "SQL"],
  },
  {
    icon: FiDatabase,
    title: "Database",
    items: ["MySQL", "MongoDB", "PostgreSQL basics", "Schema design"],
  },
  {
    icon: FiTool,
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Vercel"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="The stack I reach for."
          description="Grouped by role in a project rather than by logo count."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.06}>
              <article className="panel panel-interactive bracket h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface-raised text-primary">
                    <group.icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold">{group.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-border bg-background/40 px-2.5 py-1.5 text-xs text-muted-foreground transition-colors duration-300 hover:border-primary/40 hover:text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
