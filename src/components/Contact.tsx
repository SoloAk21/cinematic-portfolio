import { useState, type FormEvent } from "react";
import { projectTypes, site, socials } from "@/data/content";

// EmailJS public identifiers (safe to ship to the browser by design).
const EMAILJS = { service: "service_ocbssjj", template: "template_wckxzcr", publicKey: "ec_2OePgPn79mQ66f" };

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

const field =
  "peer w-full rounded-xl border border-line bg-ink/60 px-4 pb-3 pt-7 text-paper placeholder-transparent outline-none transition-colors duration-300 hover:border-paper/25 focus:border-signal";
const label =
  "pointer-events-none absolute left-4 top-2.5 font-mono text-micro uppercase text-paper-mute transition-colors peer-focus:text-signal";

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.company) return; // honeypot: bots fill hidden fields
    // One message every 30 s per visitor, so the form can't be used to flood the inbox.
    const last = Number(sessionStorage.getItem("contact-sent") || 0);
    if (Date.now() - last < 30_000) {
      setStatus({ kind: "error", message: "Message already sent. Give it a moment before sending another." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      // Loaded on demand so the form costs nothing until someone sends a message.
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        EMAILJS.service,
        EMAILJS.template,
        {
          name: data.name.trim().slice(0, 100),
          email: data.email.trim().slice(0, 200),
          projectType: data.projectType,
          message: data.message.trim().slice(0, 4000),
        },
        { publicKey: EMAILJS.publicKey },
      );
      sessionStorage.setItem("contact-sent", String(Date.now()));
      form.reset();
      setStatus({ kind: "sent", message: "Thanks. Your message is in. I reply within 24 hours." });
    } catch (err) {
      console.error("EmailJS error", err);
      setStatus({
        kind: "error",
        message: `That didn't go through. Please try again, or email ${site.email} directly.`,
      });
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-16 md:py-28">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 h-[36rem] w-[36rem] rounded-full bg-signal/[0.07] blur-[120px]" />
      <div className="container relative grid gap-16 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-5" data-reveal>Contact</p>
          <h2 id="contact-title" className="display text-display-lg" data-reveal="mask">
            Let's make <br />
            something <span className="text-signal">worth rewatching</span>
          </h2>
          <p className="mt-8 max-w-md text-lg text-paper-dim" data-reveal>
            Project, date, budget. Reply within 24 hours.
          </p>

          <div className="mt-12 space-y-6" data-reveal>
            <div>
              <p className="meta mb-1">Email</p>
              <a href={`mailto:${site.email}`} className="link-underline inline-block break-all py-1.5 text-2xl text-paper hover:text-signal md:text-3xl">
                {site.email}
              </a>
            </div>
            <div>
              <p className="meta mb-1">Phone / WhatsApp</p>
              <a href={site.phoneHref} className="link-underline inline-block py-1.5 text-2xl text-paper hover:text-signal md:text-3xl">
                {site.phone}
              </a>
            </div>
            <ul className="flex flex-wrap gap-2 pt-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost !px-4 !py-3"
                    aria-label={`${s.label}: ${s.handle} (opens in a new tab)`}
                  >
                    {s.label} <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8" data-reveal style={{ ["--d" as string]: "120ms" }}>
          <form onSubmit={onSubmit} className="glass rounded-3xl p-5 md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <p className="meta text-paper">New project</p>
              <p className="meta">Reply within 24h</p>
            </div>
            <div className="grid gap-3">
              <div className="relative">
                <input id="name" name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={field} />
                <label htmlFor="name" className={label}>Name</label>
              </div>
              <div className="relative">
                <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@company.com" className={field} />
                <label htmlFor="email" className={label}>Email</label>
              </div>
              <div className="relative">
                <select id="projectType" name="projectType" required defaultValue="" className={`${field} appearance-none`}>
                  <option value="" disabled>Choose one</option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t} className="bg-ink">{t}</option>
                  ))}
                </select>
                <label htmlFor="projectType" className={label}>Project type</label>
                <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-paper-dim">↓</span>
              </div>
              <div className="relative">
                <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={5} placeholder="Tell me about it" className={`${field} resize-none`} />
                <label htmlFor="message" className={label}>Message</label>
              </div>
              <div aria-hidden className="absolute -left-[9999px]">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" tabIndex={-1} autoComplete="off" />
              </div>
            </div>
            <button type="submit" disabled={status.kind === "sending"} className="btn-signal mt-5 w-full !py-4 disabled:opacity-60">
              {status.kind === "sending" ? "Sending…" : "Send message"}
              <span aria-hidden>→</span>
            </button>
            <p
              role="status"
              aria-live="polite"
              className={`mt-4 min-h-[1.5rem] text-sm ${status.kind === "error" ? "text-[#ff8a80]" : "text-paper-dim"}`}
            >
              {status.message}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
