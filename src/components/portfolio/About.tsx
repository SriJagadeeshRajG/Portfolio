import { FiCompass, FiCpu, FiLayers, FiTarget } from "react-icons/fi";
import { RevealItem, SectionHeading, Stagger } from "./Reveal";

const ITEMS = [
  {
    icon: FiCompass,
    title: "How it started",
    body: "A broken Python script in my first semester kept me up until 2am. When it finally ran, I realised I liked the debugging more than the result — that stubbornness is basically my whole approach to engineering now.",
  },
  {
    icon: FiLayers,
    title: "How I build",
    body: "I start with the data and the edge cases, then the interface. Loading states, empty states and error states get written the same day as the happy path, because those are the parts people actually notice.",
  },
  {
    icon: FiCpu,
    title: "What I practise",
    body: "A couple of DSA problems most mornings in Java, and a small feature shipped most weekends. Repetition on fundamentals, plus projects that force me into auth, databases and deployment before I feel ready.",
  },
  {
    icon: FiTarget,
    title: "Where I'm heading",
    body: "Placement season with a portfolio I can defend line by line, then a Full Stack Software Engineer role where I own features end to end — from the interface details to the queries behind them.",
  },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="About"
        title="Curious first, then careful."
        description="Not a list of buzzwords — just how I actually work, and what I'm working towards."
      />

      <Stagger>
        <ol className="relative mt-14 border-l border-border pl-6 sm:pl-10">
          {ITEMS.map((item) => (
            <li key={item.title} className="relative pb-10 last:pb-0">
              <span
                className="absolute -left-[1.65rem] top-6 grid h-3 w-3 place-items-center rounded-full border border-primary/60 bg-background sm:-left-[2.9rem]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              <RevealItem>
                <article className="panel panel-interactive bracket group p-6">
                  <item.icon
                    className="text-primary transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-110"
                    size={20}
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              </RevealItem>
            </li>
          ))}
        </ol>
      </Stagger>
    </section>
  );
}
