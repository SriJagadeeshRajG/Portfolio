import { useState, type FormEvent } from "react";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { Reveal, SectionHeading } from "./Reveal";

const EMAIL = "srijagadeeshraj@example.com";

const SOCIALS = [
  { icon: FiGithub, label: "GitHub", hint: "Code and commits", href: "https://github.com/" },
  { icon: FiLinkedin, label: "LinkedIn", hint: "Let's connect", href: "https://linkedin.com/" },
  { icon: FiMail, label: "Email", hint: EMAIL, href: `mailto:${EMAIL}` },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nReply to: ${email}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="I read every message."
          description="Whether it's an internship, a placement conversation, or a project you want a second pair of hands on — say hello and I'll reply within a day."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <div className="panel panel-interactive bracket flex h-full flex-col justify-between p-7">
              <div>
                <h3 className="text-xl font-semibold">Sri Jagadeesh Raj G</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Integrated M.Tech Software Engineering · VIT-AP University
                </p>
                <p className="mt-5 text-sm leading-relaxed text-pretty text-muted-foreground">
                  Currently interviewing for internships and full-time placements. Happy to walk
                  through any project on this page line by line.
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
                      rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                      className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-background/40 px-4 py-3 text-sm transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary/45 hover:bg-surface-raised hover:shadow-[0_14px_34px_-24px_color-mix(in_oklab,var(--primary)_70%,transparent)]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-surface text-primary transition-colors duration-300 group-hover:border-primary/40">
                          <s.icon aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-medium">{s.label}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {s.hint}
                          </span>
                        </span>
                      </span>
                      <span className="text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary">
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
                  <label
                    htmlFor="name"
                    className="text-xs tracking-wide text-muted-foreground uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    className="field px-4 py-3 text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div className="grid gap-2">
                  <label
                    htmlFor="email"
                    className="text-xs tracking-wide text-muted-foreground uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="field px-4 py-3 text-sm"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-2">
                <label
                  htmlFor="message"
                  className="text-xs tracking-wide text-muted-foreground uppercase"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="field resize-none px-4 py-3 text-sm"
                  placeholder="Tell me about the role or project…"
                />
              </div>

              <button
                type="submit"
                className="btn-primary group mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <FiSend
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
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
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Sri Jagadeesh Raj G.
            Designed and built from scratch.
          </p>
          <a href="#home" className="link-underline">
            Back to top
          </a>
        </footer>
      </div>
    </section>
  );
}
