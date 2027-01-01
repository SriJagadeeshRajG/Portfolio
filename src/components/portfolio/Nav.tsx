import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 4);

export function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Custom eased scroll — noticeably smoother than the browser default.
  const scrollTo = useCallback(
    (id: string) => (e: React.MouseEvent) => {
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      setOpen(false);
      const offset = 96;
      const target = el.getBoundingClientRect().top + window.scrollY - offset;

      if (reduced) {
        window.scrollTo(0, target);
        setActive(id);
        return;
      }

      const start = window.scrollY;
      const distance = target - start;
      const duration = Math.min(1100, Math.max(500, Math.abs(distance) * 0.5));
      let startTime: number | null = null;

      const step = (now: number) => {
        if (startTime === null) startTime = now;
        const p = Math.min(1, (now - startTime) / duration);
        window.scrollTo(0, start + distance * EASE_OUT(p));
        if (p < 1) requestAnimationFrame(step);
        else setActive(id);
      };
      requestAnimationFrame(step);
    },
    [reduced],
  );

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <motion.nav
        aria-label="Primary"
        animate={{
          scale: scrolled ? 0.975 : 1,
          y: scrolled ? -4 : 0,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className={`w-full max-w-4xl rounded-2xl border backdrop-blur-2xl transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled
            ? "border-border-strong bg-surface/80 shadow-[var(--shadow-lift)]"
            : "border-border bg-surface/60 shadow-[var(--shadow-panel)]"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 px-4 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled ? "py-1.5" : "py-2.5"
          }`}
        >
          <a
            href="#home"
            onClick={scrollTo("home")}
            className="group flex items-center gap-2.5"
            aria-label="Home"
          >
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary text-xs font-bold text-primary-foreground transition-transform duration-300 group-hover:scale-105">
              SJ
            </span>
            <span className="hidden text-sm font-semibold tracking-tight sm:block">
              Sri Jagadeesh Raj
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {SECTIONS.map((s) => (
              <li key={s.id} className="relative">
                <a
                  href={`#${s.id}`}
                  onClick={scrollTo(s.id)}
                  aria-current={active === s.id ? "true" : undefined}
                  className={`relative block rounded-xl px-3 py-1.5 text-[0.8rem] font-medium transition-colors duration-300 ${
                    active === s.id
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-xl border border-primary/25 bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="btn-ghost grid h-9 w-9 place-items-center rounded-xl text-foreground md:hidden"
          >
            {open ? <HiX size={18} /> : <HiOutlineMenuAlt4 size={18} />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-1 overflow-hidden border-t border-border px-3 py-3 md:hidden"
            >
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={scrollTo(s.id)}
                    className={`block rounded-xl px-3 py-2 text-sm transition-colors duration-300 ${
                      active === s.id
                        ? "bg-accent text-foreground"
                        : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                    }`}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
