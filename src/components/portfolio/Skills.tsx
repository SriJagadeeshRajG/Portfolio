import { FiCode, FiDatabase, FiLayout, FiServer, FiTool } from "react-icons/fi";
import { RevealItem, SectionHeading, Stagger } from "./Reveal";

type Level = 1 | 2 | 3;

const LEVEL_LABEL: Record<Level, string> = {
  1: "Learning",
  2: "Working knowledge",
  3: "Confident",
};

const GROUPS: {
  icon: typeof FiLayout;
  title: string;
  items: { name: string; level: Level }[];
}[] = [
  {
    icon: FiLayout,
    title: "Frontend",
    items: [
      { name: "React", level: 3 },
      { name: "Vite", level: 3 },
      { name: "Tailwind CSS", level: 3 },
      { name: "HTML5", level: 3 },
      { name: "CSS3", level: 3 },
      { name: "Framer Motion", level: 2 },
    ],
  },
  {
    icon: FiServer,
    title: "Backend",
    items: [
      { name: "Node.js", level: 2 },
      { name: "Express", level: 2 },
      { name: "REST APIs", level: 3 },
      { name: "Authentication", level: 2 },
      { name: "JSON Web Tokens", level: 2 },
    ],
  },
  {
    icon: FiCode,
    title: "Programming Languages",
    items: [
      { name: "Java", level: 3 },
      { name: "Python", level: 3 },
      { name: "JavaScript", level: 3 },
      { name: "C", level: 2 },
      { name: "SQL", level: 2 },
    ],
  },
  {
    icon: FiDatabase,
    title: "Database",
    items: [
      { name: "MySQL", level: 2 },
      { name: "MongoDB", level: 2 },
      { name: "PostgreSQL", level: 1 },
      { name: "Schema design", level: 2 },
    ],
  },
  {
    icon: FiTool,
    title: "Tools",
    items: [
      { name: "Git", level: 3 },
      { name: "GitHub", level: 3 },
      { name: "VS Code", level: 3 },
      { name: "Postman", level: 2 },
      { name: "Figma", level: 2 },
      { name: "Vercel", level: 2 },
    ],
  },
];

function Notches({ level, decorative = false }: { level: Level; decorative?: boolean }) {
  return (
    <span
      className="flex items-center gap-1"
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": LEVEL_LABEL[level], title: LEVEL_LABEL[level] })}
    >
      {[1, 2, 3].map((n) => (
        <span key={n} className={`notch ${n <= level ? "notch-on" : ""}`} />
      ))}
    </span>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="The stack I reach for."
          description="Grouped by role in a project rather than by logo count — with an honest read on how far along I am."
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" step={0.06}>
          {GROUPS.map((group) => (
            <RevealItem key={group.title} className="h-full">
              <article className="panel panel-interactive bracket group h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface-raised text-primary transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-primary/40 group-hover:shadow-[var(--glow-amber)]">
                    <group.icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold">{group.title}</h3>
                </div>

                <ul className="mt-5 grid gap-1">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-4 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors duration-300 hover:bg-background/40 hover:text-foreground"
                    >
                      <span>{item.name}</span>
                      <Notches level={item.level} />
                    </li>
                  ))}
                </ul>
              </article>
            </RevealItem>
          ))}
        </Stagger>

        <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
          {([1, 2, 3] as Level[]).map((l) => (
            <span key={l} className="inline-flex items-center gap-2">
              <Notches level={l} decorative />
              {LEVEL_LABEL[l]}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
