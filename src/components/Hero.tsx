import { useEffect, useRef, useState } from "react";
import Img from "./Img";
import { site } from "@/data/content";

const FPS = 24;
const pad = (n: number) => String(n).padStart(2, "0");
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Running SMPTE-style timecode, written straight to the DOM (no React re-renders). */
function Timecode() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const start = performance.now();
    let raf = 0;
    let last = -1;
    const tick = (now: number) => {
      const frames = Math.floor(((now - start) / 1000) * FPS);
      if (frames !== last && ref.current) {
        last = frames;
        const f = frames % FPS;
        const s = Math.floor(frames / FPS);
        ref.current.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <span ref={ref} className="tabular-nums">
      00:00:00:00
    </span>
  );
}

/** One line of the name: letters rise in on load and widen as the pointer passes over them. */
function NameLine({ text, className, delay }: { text: string; className?: string; delay: number }) {
  return (
    <span aria-hidden className={`hero-line block overflow-hidden ${className ?? ""}`}>
      {[...text].map((ch, i) => (
        <span key={i} className="hero-letter inline-block" style={{ ["--d" as string]: `${delay + i * 60}ms` }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/** Rotating circular label: "Shot · Cut · Graded" around a play button. */
function Badge() {
  return (
    <a href="#work" aria-label="Watch the work" className="hero-badge group absolute z-[6] grid place-items-center rounded-full bg-signal text-ink">
      <svg viewBox="0 0 120 120" className="hero-badge-ring absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-current font-mono text-[10.5px] uppercase tracking-[0.32em]">
          <textPath href="#badge-circle">Shot · Cut · Graded · Shot · Cut · Graded ·</textPath>
        </text>
      </svg>
      <svg aria-hidden width="16" height="18" viewBox="0 0 10 12" fill="currentColor" className="relative translate-x-[2px] transition-transform duration-500 group-hover:scale-125">
        <path d="M0 0l10 6-10 6z" />
      </svg>
    </a>
  );
}

/**
 * Portrait lit like a set: the photo sits in shadow and a key light follows the pointer, with an
 * autofocus box locking on. On touch screens the light drifts by itself.
 */
function Portrait({ open }: { open: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--sy", `${Math.min(window.scrollY, 900) * 0.12}px`);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!fine() || reduced()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.classList.add("is-hover");
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
  };
  const leave = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.classList.remove("is-hover");
    el.style.removeProperty("--mx");
    el.style.removeProperty("--my");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="hero-stage relative ml-auto mr-1 w-[72%] max-w-[20rem] md:mx-auto md:w-full md:max-w-none">
      <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`hero-portrait relative aspect-[4/5] ${open ? "is-open" : ""}`}>
        <div className="hero-portrait-card absolute inset-0 overflow-hidden rounded-[1.25rem] bg-ink-800">
          <div className="hero-portrait-shot absolute inset-0">
            <Img name="portrait" alt="" sizes="(min-width: 768px) 40vw, 90vw" priority className="hero-portrait-base h-full w-full object-cover object-[50%_22%]" />
            <div className="hero-portrait-lit absolute inset-0">
              <Img name="portrait" alt="Nigus Dawit, director and cinematographer" sizes="(min-width: 768px) 40vw, 90vw" priority className="h-full w-full object-cover object-[50%_22%]" />
            </div>
          </div>
          <span aria-hidden className="hero-portrait-shade absolute inset-0" />
          <span aria-hidden className="hero-scan absolute inset-x-0 top-0 h-px bg-signal/70" />
          <div aria-hidden className="meta absolute left-4 top-4 flex items-center gap-2 text-paper">
            <span className="rec-dot h-1.5 w-1.5 rounded-full bg-[#ff3b30]" /> Cam A · 85mm
          </div>
          <div aria-hidden className="meta absolute bottom-4 right-4 hidden text-right text-paper/80 md:block">
            f/1.8 · ISO 400
            <br />
            <span className="text-signal">{site.location}</span>
          </div>
        </div>
        <span aria-hidden className="hero-reticle">
          <span className="hero-reticle-label meta">AF · Locked</span>
        </span>
        <span aria-hidden className="hero-corners pointer-events-none absolute -inset-3" />
      </div>
      <Badge />
    </div>
  );
}

export default function Hero() {
  const [open, setOpen] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setOpen(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Letters near the pointer stretch wide (Archivo's width axis), like a lens breathing.
  useEffect(() => {
    const h = title.current;
    if (!h || !fine() || reduced()) return;
    const letters = Array.from(h.querySelectorAll<HTMLElement>(".hero-letter"));
    let x = -1e4, y = -1e4, raf = 0;
    const paint = () => {
      raf = 0;
      for (const l of letters) {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(x - (r.left + r.width / 2), (y - (r.top + r.height / 2)) * 1.4);
        const f = Math.max(0, 1 - d / 320);
        l.style.fontStretch = `${(62 + f * 40).toFixed(1)}%`;
        l.style.fontWeight = String(Math.round(800 + f * 100));
      }
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      x = y = -1e4;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const section = h.closest("section")!;
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className={`hero letterbox grain relative flex min-h-[100svh] flex-col overflow-hidden bg-ink-900 ${open ? "is-open" : ""}`}
    >
      {/* Atmosphere: a warm key from the right, falling off to black */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_72%_45%,rgba(252,203,0,0.13),transparent_70%)]" />
        <div className="hero-grid absolute inset-0 opacity-[0.07]" />
      </div>

      {/* Viewfinder overlay */}
      <div aria-hidden className="pointer-events-none absolute inset-x-4 bottom-[5vh] top-[calc(5vh+4.5rem)] z-[3] md:inset-x-10 xl:inset-x-16">
        <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-paper/30" />
        <span className="absolute right-0 top-0 h-6 w-6 border-r border-t border-paper/30" />
        <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-paper/30" />
        <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-paper/30" />
        <div className="meta absolute left-4 top-4 flex items-center gap-2 text-paper md:left-6 md:top-5">
          <span className="rec-dot h-2 w-2 rounded-full bg-[#ff3b30]" />
          REC <Timecode />
        </div>
        <div className="meta absolute right-4 top-4 hidden text-right sm:block md:right-6 md:top-5">4K · 24P · 1/48</div>
      </div>

      <div className="container relative z-[4] my-auto grid items-center gap-0 pb-[9vh] pt-28 md:grid-cols-12 md:gap-8 md:pt-36">
        {/* Name */}
        <div className="relative z-[5] order-2 -mt-28 md:order-1 md:col-span-7 md:mt-0">
          <p className="eyebrow mb-5 hidden md:mb-8 md:block">{site.role} — {site.location}</p>
          <h1 ref={title} className="display hero-name">
            <span className="sr-only">Nigus Dawit</span>
            <NameLine text="Nigus" delay={250} />
            <NameLine text="Dawit" delay={450} className="text-signal" />
          </h1>
          <p className="eyebrow mt-5 md:hidden">{site.role} — {site.location}</p>
          <p className="hero-fade mt-6 max-w-md font-serif text-2xl italic leading-snug text-paper md:mt-8 md:text-[1.85rem]" style={{ ["--d" as string]: "900ms" }}>
            Stories shot, cut and graded to the frame.
          </p>
          <div className="hero-fade mt-9 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "1050ms" }}>
            <a href="#work" className="btn-signal">
              <svg aria-hidden width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><path d="M0 0l10 6-10 6z" /></svg>
              Watch the work
            </a>
            <a href="#contact" className="btn-ghost">
              Book a shoot
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="order-1 md:order-2 md:col-span-5">
          <Portrait open={open} />
        </div>
      </div>

      <a href="#work" aria-label="Scroll to the work" className="hero-fade meta absolute bottom-[calc(5vh+1rem)] left-1/2 z-[4] hidden -translate-x-1/2 flex-col items-center gap-3 text-paper-mute md:flex" style={{ ["--d" as string]: "1300ms" }}>
        Scroll
        <span className="hero-scroll-line block h-10 w-px overflow-hidden bg-paper/15" />
      </a>
    </section>
  );
}
