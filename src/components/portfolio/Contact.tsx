import { useState, type FormEvent } from "react";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { Reveal, SectionHeading } from "./Reveal";

const SOCIALS = [
  { icon: FiGithub, label: "GitHub", href: "https://github.com/" },
  { icon: FiLinkedin, label: "LinkedIn", href: "https://linkedin.com/" },
  { icon: FiMail, label: "Email", href: "mailto:srijagadeeshraj@example.com" },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
    window.location.href = `mailto:srijagadeeshraj@example.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk about an opportunity."
          description="Open to internships, full-time placements and collaborative side projects."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <div className="panel bracket flex h-full flex-col justify-between p-7">
              <div>
                <h3 className="text-xl font-semibold">Sri Jagadeesh Raj G</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Integrated M.Tech Software Engineering · VIT-AP University
                </p>
                <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                  <FiMapPin className="text-primary" aria-hidden="true" />
                  Vellore, Tamil Nadu, India
                </p>
              </div>

              <ul className="mt-8 grid gap-2">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-border bg-background/40 px-4 py-3 text-sm transition-colors duration-300 hover:border-primary/40 hover:bg-surface-raised"
                    >
                      <span className="flex items-center gap-3">
                        <s.icon className="text-primary" aria-hidden="true" />
                        {s.label}
                      </span>
                      <span className="text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={handleSubmit} className="panel p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <label htmlFor="name" className="text-xs tracking-wide text-muted-foreground uppercase">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="rounded-xl border border-input bg-background/50 px-4 py-3 text-sm transition-colors duration-300 outline-none focus:border-primary/60"
                    placeholder="Your name"
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="email" className="text-xs tracking-wide text-muted-foreground uppercase">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="rounded-xl border border-input bg-background/50 px-4 py-3 text-sm transition-colors duration-300 outline-none focus:border-primary/60"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-2">
                <label htmlFor="message" className="text-xs tracking-wide text-muted-foreground uppercase">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="resize-none rounded-xl border border-input bg-background/50 px-4 py-3 text-sm transition-colors duration-300 outline-none focus:border-primary/60"
                  placeholder="Tell me about the role or project…"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--glow-amber)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <FiSend aria-hidden="true" />
                Send message
              </button>

              <p aria-live="polite" className="mt-3 text-xs text-muted-foreground">
                {sent
                  ? "Your mail client should be opening with the message ready to send."
                  : "This opens your mail client with the message prefilled."}
              </p>
            </form>
          </Reveal>
        </div>

        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Sri Jagadeesh Raj G. Designed and built from scratch.</p>
          <a href="#home" className="link-underline">
            Back to top
          </a>
        </footer>
      </div>
    </section>
  );
}
