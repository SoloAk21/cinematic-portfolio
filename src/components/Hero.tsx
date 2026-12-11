import { useEffect, useRef, useState } from "react";
import Img from "./Img";
import { site } from "@/data/content";

const FPS = 24;
const pad = (n: number) => String(n).padStart(2, "0");

/** Running SMPTE-style timecode, written straight to the DOM (no React re-renders). */
function Timecode() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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

export default function Hero() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setOpen(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className={`letterbox grain relative flex min-h-[100svh] flex-col overflow-hidden bg-ink-900 ${open ? "is-open" : ""}`}
    >
      {/* Plate */}
      <div className="absolute inset-0">
        <Img
          name="hero"
          alt=""
          sizes="100vw"
          priority
          className="h-full w-full scale-[1.04] object-cover object-[60%_50%] opacity-80"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,6,0.55)_0%,rgba(6,6,6,0.1)_35%,rgba(6,6,6,0.65)_75%,#0a0a0a_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,transparent_30%,rgba(6,6,6,0.75)_100%)]" />
      </div>

      {/* Viewfinder overlay */}
      <div aria-hidden className="pointer-events-none absolute inset-x-4 bottom-[7vh] top-[calc(5vh+4.5rem)] z-[3] md:inset-x-10 xl:inset-x-16">
        <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-paper/40" />
        <span className="absolute right-0 top-0 h-6 w-6 border-r border-t border-paper/40" />
        <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-paper/40" />
        <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-paper/40" />
        <div className="meta absolute left-4 top-4 flex items-center gap-2 text-paper md:left-6 md:top-5">
          <span className="rec-dot h-2 w-2 rounded-full bg-[#ff3b30]" />
          REC <Timecode />
        </div>
        <div className="meta absolute right-4 top-4 hidden text-right md:right-6 md:top-5 sm:block">
          4K · 24P · 1/48
        </div>
      </div>

      {/* Title card */}
      <div className="container relative z-[4] mt-auto pb-[12vh] pt-40">
        <p className="eyebrow mb-6 md:mb-8">{site.role} — {site.location}</p>
        <h1 className="display text-display-xl">
          <span className="block">Nigus</span>
          <span className="flex items-end gap-4 md:gap-8">
            <span className="text-signal">Dawit</span>
            <span className="mb-[0.6em] hidden max-w-[17rem] font-serif text-[clamp(1.25rem,2vw,1.75rem)] normal-case italic leading-tight tracking-normal text-paper lg:block" style={{ fontStretch: "100%", fontWeight: 400 }}>
              Stories shot, cut and graded to the frame.
            </span>
          </span>
        </h1>
        <p className="mt-6 max-w-md font-serif text-2xl italic leading-snug text-paper lg:hidden">
          Stories shot, cut and graded to the frame.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#work" className="btn-signal">
            <svg aria-hidden width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><path d="M0 0l10 6-10 6z" /></svg>
            Watch the work
          </a>
          <a href="#contact" className="btn-ghost">
            Book a shoot
          </a>
        </div>
      </div>
    </section>
  );
}
