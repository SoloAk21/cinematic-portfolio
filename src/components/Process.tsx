import { useEffect, useRef, useState } from "react";
import Img from "./Img";
import { process } from "@/data/content";

const pad = (n: number) => String(n).padStart(2, "0");
// A fixed, natural-looking audio waveform (no randomness, so server and client render the same).
const wave = Array.from({ length: 96 }, (_, i) => 18 + Math.abs(Math.sin(i * 0.61) * Math.cos(i * 0.17) + Math.sin(i * 0.23) * 0.35) * 58);

/**
 * "How a project runs", drawn as an edit timeline. The playhead follows the scroll: it travels
 * across the clips on desktop and down the track on phones, and the clip under it lights up.
 */
export default function Process() {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height + vh * 0.1)));
      el.style.setProperty("--p", p.toFixed(4));
      setActive(Math.min(process.length - 1, Math.floor(p * process.length)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="mt-20 md:mt-28">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h3 className="eyebrow">How a project runs</h3>
        <span className="meta text-paper-mute">
          <span className="text-signal">{pad(active + 1)}</span> / {pad(process.length)} · {process[active].step}
        </span>
      </div>

      <div ref={box} className="timeline glass relative overflow-hidden rounded-2xl p-3 md:p-5" style={{ ["--p" as string]: 0 }}>
        {/* ruler */}
        <div aria-hidden className="meta mb-3 hidden grid-cols-5 text-paper-mute md:grid">
          {process.map((_, i) => (
            <span key={i} className="border-l border-line pl-2 tabular-nums">
              00:{pad(i * 12)}:00:00
            </span>
          ))}
        </div>

        <div className="relative md:pl-0">
          {/* phones: vertical track with a progress fill */}
          <span aria-hidden className="absolute bottom-2 left-[1.65rem] top-2 w-px bg-line md:hidden">
            <span className="timeline-fill absolute inset-x-0 top-0 bg-signal" />
          </span>

          <ol className="relative grid gap-2 md:grid-cols-5">
            {process.map((s, i) => {
              const on = i === active;
              const done = i < active;
              return (
                <li
                  key={s.step}
                  className={`clip group relative grid grid-cols-[2.3rem_5.5rem_1fr] items-center gap-3 rounded-lg border p-2 transition-colors duration-500 md:block md:p-2 ${
                    on ? "is-on border-signal/70 bg-signal/[0.1]" : done ? "border-line bg-white/[0.04]" : "border-line bg-white/[0.02]"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`relative z-[1] grid h-6 w-6 place-items-center justify-self-center rounded-full border font-mono text-[10px] md:hidden ${
                      on || done ? "border-signal bg-signal text-ink" : "border-line bg-ink text-paper-mute"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="relative overflow-hidden rounded-md bg-ink-800 md:mb-3">
                    <Img
                      name={s.image}
                      alt=""
                      sizes="(min-width: 768px) 18vw, 6rem"
                      className={`clip-thumb aspect-[4/5] w-full object-cover md:aspect-[4/3] ${on ? "" : "grayscale-[70%] opacity-70"}`}
                    />
                    <span className="meta absolute left-2 top-2 hidden text-paper md:block">V1 · {pad(i + 1)}</span>
                  </div>
                  <div className="md:px-1 md:pb-1">
                    <p className="display text-2xl md:text-[1.6rem]">{s.step}</p>
                    <p className="mt-1 text-sm text-paper-dim">{s.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* audio track */}
        <div aria-hidden className="relative mt-2 hidden h-9 overflow-hidden rounded-md border border-line bg-white/[0.02] md:block">
          <div className="absolute inset-0 flex items-center justify-between px-3">
            {wave.map((h, i) => (
              <span key={i} className="w-[2px] rounded-full bg-paper/20" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="timeline-played absolute inset-0 flex items-center justify-between px-3">
            {wave.map((h, i) => (
              <span key={i} className="w-[2px] rounded-full bg-signal" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        {/* playhead (desktop) */}
        <span aria-hidden className="timeline-head pointer-events-none absolute bottom-3 top-3 hidden w-px bg-signal md:block">
          <span className="absolute -left-[6px] -top-1 h-0 w-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-signal" />
        </span>
      </div>
    </div>
  );
}
