import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 22 }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduced ? 0.3 : 0.72, delay: reduced ? 0 : delay, ease: EASE }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}

/** Staggers direct <RevealItem> children as the group scrolls into view. */
export function Stagger({
  children,
  className,
  delay = 0,
  step = 0.07,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  step?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: reduced ? 0 : step,
            delayChildren: reduced ? 0 : delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 20 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: reduced ? 0.3 : 0.7, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Stagger className="max-w-2xl">
      <RevealItem>
        <p className="eyebrow">{eyebrow}</p>
      </RevealItem>
      <RevealItem>
        <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </RevealItem>
      {description ? (
        <RevealItem>
          <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground">
            {description}
          </p>
        </RevealItem>
      ) : null}
      <RevealItem>
        <span
          className="mt-7 block h-px w-24 rounded-full"
          style={{ background: "var(--gradient-hairline)" }}
          aria-hidden="true"
        />
      </RevealItem>
    </Stagger>
  );
}
