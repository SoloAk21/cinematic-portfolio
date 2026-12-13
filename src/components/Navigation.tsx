import { asset } from "@/lib/asset";
import { useEffect, useState } from "react";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Track every section in the middle band, so a section that never left it (e.g. after the work
    // filter changes the page height) becomes active again when its neighbour leaves.
    const inBand = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(e.target.id);
          else inBand.delete(e.target.id);
        }
        const last = entries.filter((e) => e.isIntersecting).pop()?.target.id ?? [...inBand].pop();
        if (last) setActive(last);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["home", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-14 max-w-[1440px] items-center justify-between rounded-full pl-4 pr-1.5 transition-[background-color,border-color,box-shadow] duration-500 md:pl-6 ${
          scrolled || open ? "glass" : "border border-transparent"
        }`}
      >
        <a href="#home" className="flex items-center gap-3" aria-label="Nigus Dawit, back to top">
          <picture>
            <source srcSet={asset("img/logo-96.webp")} type="image/webp" />
            <img src={asset("img/logo-96.png")} alt="" width={112} height={96} className="h-8 w-auto" />
          </picture>
          <span className="hidden font-mono text-micro uppercase text-paper sm:inline">Nigus Dawit</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "location" : undefined}
                className={`relative rounded-full px-4 py-2 font-mono text-micro uppercase transition-colors duration-300 hover:text-paper ${
                  active === l.id ? "text-paper" : "text-paper-dim"
                }`}
              >
                {active === l.id && (
                  <span aria-hidden className="absolute left-1.5 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-signal" />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn-signal hidden !py-3 sm:inline-flex">
            Book a shoot
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-line md:hidden"
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <span
                className={`absolute left-0 h-px w-5 bg-paper transition-transform duration-300 ease-cut ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-paper transition-transform duration-300 ease-cut ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="glass fixed inset-x-3 top-[4.75rem] rounded-3xl p-6 md:hidden"
      >
        <ul className="space-y-2">
          {links.map((l, i) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between rounded-xl bg-white/[0.04] px-4 py-4"
              >
                <span className="display text-4xl">{l.label}</span>
                <span className="meta">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" onClick={() => setOpen(false)} className="btn-signal mt-6 w-full">
          Book a shoot
        </a>
      </div>
    </header>
  );
}
