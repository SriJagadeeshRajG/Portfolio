import { motion } from "framer-motion";
import { FiArrowDownRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import heroObject from "@/assets/hero-object.jpg";

const STATS = [
  { value: "2028", label: "Graduation" },
  { value: "M.Tech", label: "Integrated" },
  { value: "Full Stack", label: "Focus" },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="bg-console pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-[0.14] blur-3xl"
        style={{ background: "var(--gradient-amber)" }}
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Open to internships &amp; placements
          </div>

          <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-semibold sm:text-6xl lg:text-[4.2rem]">
            Sri Jagadeesh
            <br />
            Raj G<span className="text-primary">.</span>
          </h1>

          <p className="mt-3 font-mono text-sm tracking-[0.16em] text-primary uppercase">
            Software Engineering Student
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I&apos;m an Integrated M.Tech Software Engineering student at VIT-AP University,
            building clean, dependable web products end to end. I care about interfaces that feel
            considered and systems that stay simple as they grow.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--glow-amber)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Download Resume
              <FiArrowDownRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface/60 px-5 py-3 text-sm font-semibold transition-colors duration-300 hover:border-primary/45 hover:bg-surface"
            >
              View Projects
              <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-lg font-semibold">{s.value}</p>
                <p className="text-xs tracking-wide text-muted-foreground uppercase">{s.label}</p>
              </div>
            ))}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <FiMapPin className="text-primary" />
              Vellore, Tamil Nadu, India
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="panel bracket p-3">
            <img
              src={heroObject}
              alt="Abstract amber-edged geometric sculpture representing crafted software architecture"
              width={1200}
              height={1200}
              className="w-full rounded-xl object-cover"
            />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="panel absolute -bottom-6 -left-4 hidden w-56 p-4 sm:block"
          >
            <p className="font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
              Currently
            </p>
            <p className="mt-2 text-sm font-medium">Building full stack projects with React &amp; Node</p>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-2/3 rounded-full bg-primary" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
