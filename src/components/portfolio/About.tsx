import { FiCompass, FiCpu, FiLayers, FiTarget } from "react-icons/fi";
import { Reveal, SectionHeading } from "./Reveal";

const ITEMS = [
  {
    icon: FiCompass,
    title: "Where I am",
    body: "Second-phase Integrated M.Tech Software Engineering student at VIT-AP University, learning the fundamentals properly before chasing frameworks.",
  },
  {
    icon: FiLayers,
    title: "How I build",
    body: "Component-driven frontends, typed APIs, and a design system first. I would rather ship one polished flow than five rough ones.",
  },
  {
    icon: FiCpu,
    title: "What I practice",
    body: "Data structures and algorithms daily, plus small full stack builds that force me to touch auth, state, databases and deployment.",
  },
  {
    icon: FiTarget,
    title: "Where I'm heading",
    body: "A Full Stack Software Engineer role where I own features end to end — from interface details to the queries behind them.",
  },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="About"
        title="A student engineer with a builder's habit."
        description="A short timeline of how I work and what I'm aiming at."
      />

      <ol className="relative mt-14 border-l border-border pl-6 sm:pl-10">
        {ITEMS.map((item, i) => (
          <li key={item.title} className="relative pb-10 last:pb-0">
            <span
              className="absolute -left-[1.65rem] top-6 grid h-3 w-3 place-items-center rounded-full border border-primary/60 bg-background sm:-left-[2.9rem]"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            <Reveal delay={i * 0.08}>
              <article className="panel panel-interactive bracket p-6">
                <item.icon className="text-primary" size={20} aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
