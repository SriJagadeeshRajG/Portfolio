import type { MouseEvent } from "react";
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { FiArrowDownRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import heroWorkspace from "@/assets/hero-workspace.jpg";

const STATS = [
  {
    value: "2028",
    label: "Expected Graduation",
  },
  {
    value: "React + Node",
    label: "Tech Stack",
  },
  {
    value: "3+",
    label: "Projects Built",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduced = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 90, damping: 20, mass: 0.6 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [6, -6]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-5, 5]);
  const shiftX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const shiftY = useTransform(sy, [-0.5, 0.5], [-8, 8]);

  const itemVariants = {
    hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0.3 : 0.75, ease: EASE },
    },
  };

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function handleLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      <div
        className="bg-console light-sweep pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-[0.14] blur-3xl"
        style={{ background: "var(--gradient-amber)" }}
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <m.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: reduced ? 0 : 0.08, delayChildren: 0.05 } },
          }}
        >
          <m.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              Open to Software Engineering Internships & Full-Time Opportunities
            </div>
          </m.div>

          <m.div variants={itemVariants}>
            <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-semibold sm:text-6xl lg:text-[4.2rem]">
              Sri Jagadeesh
              <br />
              Raj G<span className="text-primary">.</span>
            </h1>
          </m.div>

          <m.div variants={itemVariants}>
            <p className="mt-3 font-mono text-sm tracking-[0.16em] text-primary uppercase">
              Software Engineering Student
            </p>
          </m.div>

          <m.div variants={itemVariants}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              I'm Sri Jagadeesh Raj G, an Integrated M.Tech Software Engineering student at VIT-AP
              University with a strong interest in full-stack web development. I enjoy building
              responsive, user-friendly applications using React, Node.js, Express, and MongoDB
              while continuously improving my problem-solving and software engineering skills.
            </p>
          </m.div>

          <m.div variants={itemVariants}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="/resume.pdf"
                download
                className="btn-primary group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                Download Resume
                <FiArrowDownRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
              </a>
              <a
                href="#projects"
                className="btn-ghost group inline-flex items-center gap-2 rounded-xl bg-surface/60 px-5 py-3 text-sm font-semibold"
              >
                View Projects
                <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>
          </m.div>

          <m.div variants={itemVariants}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="text-lg font-semibold">{s.value}</p>
                  <p className="text-xs tracking-wide text-muted-foreground uppercase">{s.label}</p>
                </div>
              ))}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <FiMapPin className="text-primary" aria-hidden="true" />
                Vellore, Tamil Nadu, India
              </div>
            </div>
          </m.div>
        </m.div>

        <m.div
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: EASE }}
          className="relative [perspective:1200px]"
        >
          <m.div style={reduced ? undefined : { rotateX, rotateY, x: shiftX, y: shiftY }}>
            <m.div
              animate={reduced ? undefined : { y: [0, -12, 0], rotate: [0, 0.5, 0, -0.5, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="panel bracket p-3"
            >
              <img
                src={heroWorkspace}
                alt="Dark developer workspace visual with floating code editor, activity heatmap and analytics panels in amber"
                width={1200}
                height={1200}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="w-full rounded-xl object-cover"
              />
            </m.div>
          </m.div>

          <m.div
            animate={reduced ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="panel absolute -bottom-6 -left-4 hidden w-56 p-4 sm:block"
          >
            <p className="font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
              Currently
            </p>
            <p className="mt-2 text-sm font-medium">
              Building full stack projects with React &amp; Node
            </p>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-2/3 rounded-full bg-primary" />
            </div>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
