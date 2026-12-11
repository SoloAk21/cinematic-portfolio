import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Img from "./Img";
import { categories, projects, type Category, type Project } from "@/data/content";

// A video whose YouTube id is still a placeholder ("YT_…") is not uploaded yet: keep it off the page.
const ready = projects.filter((p) => !p.video || !p.video.id.startsWith("YT_"));

type Filter = "All" | Category;
const filters: Filter[] = ["All", ...categories];
const countOf = (f: Filter) => (f === "All" ? ready.length : ready.filter((p) => p.category === f).length);
const pad = (n: number) => String(n).padStart(2, "0");

/** "Cherry Sofa · GM Furniture" belongs to GM Furniture: the company is the last part. */
const company = (p: Project) => p.client.split("·").pop()!.trim().toLowerCase();

/** Can these items still be ordered so no company appears twice in a row, after `prev`? */
function feasible(rest: Project[], prev: string | null) {
  const n = rest.length;
  if (!n) return true;
  const counts = new Map<string, number>();
  rest.forEach((p) => counts.set(company(p), (counts.get(company(p)) ?? 0) + 1));
  const half = Math.ceil(n / 2);
  for (const [k, c] of counts) {
    if (c > half) return false;
    if (c === half && n % 2 === 1 && k === prev) return false;
  }
  return true;
}

/**
 * Keeps the curated order, but never shows the same company twice in a row: each slot takes the
 * first item from a different company that still leaves a valid order for the rest.
 */
function spread(items: Project[], prev: string | null = null): Project[] {
  const rest = [...items];
  const out: Project[] = [];
  while (rest.length) {
    let i = rest.findIndex((p, j) => company(p) !== prev && feasible(rest.filter((_, k) => k !== j), company(p)));
    if (i < 0) i = 0; // impossible to avoid (e.g. one company only): keep the curated order
    const [next] = rest.splice(i, 1);
    out.push(next);
    prev = company(next);
  }
  return out;
}

const aspect = { "16:9": "aspect-video", "9:16": "aspect-[9/16]", "1:1": "aspect-square" } as const;

const embedUrl = (video: NonNullable<Project["video"]>) =>
  video.platform === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    : `https://www.tiktok.com/embed/v2/${video.id}`;

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Viewer ---------- */

function Player({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  const frame =
    project?.format === "9:16"
      ? "aspect-[9/16] max-h-[78svh] max-w-[min(100%,calc(78svh*9/16))]"
      : project?.format === "1:1"
        ? "aspect-square max-h-[78svh] max-w-[min(100%,78svh)]"
        : "aspect-video";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={project ? `${project.title} ${project.video ? "video" : "design"}` : "Viewer"}
      className="viewer m-auto max-h-[100svh] w-full max-w-none bg-transparent p-0 text-paper backdrop:bg-ink-900/90 backdrop:backdrop-blur-md"
    >
      {project && (
        <div className="mx-auto flex max-h-[100svh] w-full max-w-6xl flex-col gap-4 p-4 md:p-8">
          <div className="viewer-bar flex items-center justify-between gap-4">
            <p className="meta truncate">
              <span className="text-signal">{project.video ? "▶ Now playing" : "◆ Now viewing"}</span> — {project.title} · {project.client}
            </p>
            <button type="button" onClick={onClose} className="btn-ghost !px-4 !py-2.5" autoFocus>
              Close <span aria-hidden>✕</span>
            </button>
          </div>
          <div className={`viewer-frame frame-marks relative mx-auto w-full overflow-hidden rounded-xl bg-ink-800 ${frame}`}>
            {project.video?.platform === "file" ? (
              <video src={project.video.id} controls autoPlay playsInline className="absolute inset-0 h-full w-full bg-ink" />
            ) : project.video ? (
              <iframe
                src={embedUrl(project.video)}
                title={project.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <Img name={project.image} alt={`${project.title}, ${project.client}`} sizes="(min-width: 768px) 80vh, 100vw" className="absolute inset-0 h-full w-full object-contain" />
            )}
          </div>
          <p className="viewer-bar mx-auto max-w-xl text-center text-sm text-paper-dim">{project.description}</p>
        </div>
      )}
    </dialog>
  );
}

/* ---------- Custom cursor: a yellow disc that says what a click will do ---------- */

function Cursor({ scope }: { scope: React.RefObject<HTMLElement> }) {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const root = scope.current;
    const el = dot.current;
    if (!root || !el || !finePointer() || reducedMotion()) return;
    root.classList.add("has-cursor");
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const card = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      setLabel(card ? card.dataset.cursor! : null);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => setLabel(null);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("has-cursor");
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [scope]);

  return (
    <div ref={dot} aria-hidden className="work-cursor">
      <span className={`work-cursor-disc ${label ? "is-on" : ""}`}>{label ?? ""}</span>
    </div>
  );
}

/* ---------- Card ---------- */

/** Letters roll up on hover: the title is drawn twice, one copy below the other. */
function RollTitle({ text, className }: { text: string; className: string }) {
  return (
    <h3 className={`roll ${className}`} aria-label={text}>
      <span aria-hidden className="roll-inner">
        <span>{text}</span>
        <span className="text-signal">{text}</span>
      </span>
    </h3>
  );
}

function Card({ project: p, index, featured, onOpen }: { project: Project; index: number; featured?: boolean; onOpen: (p: Project) => void }) {
  const small = p.format !== "16:9";
  const still = !p.video;
  const media = useRef<HTMLButtonElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);

  // Hover previews on desktop; on touch screens the loop plays while the card sits in the middle of the screen.
  useEffect(() => {
    const v = vid.current;
    const m = media.current;
    if (!v || !m || reducedMotion()) return;
    const play = () => {
      if (!v.src) v.src = v.dataset.src!;
      v.play().then(() => setLive(true)).catch(() => {});
    };
    const stop = () => {
      v.pause();
      setLive(false);
    };
    if (finePointer()) {
      m.addEventListener("pointerenter", play);
      m.addEventListener("pointerleave", stop);
      m.addEventListener("focus", play);
      m.addEventListener("blur", stop);
      return () => {
        m.removeEventListener("pointerenter", play);
        m.removeEventListener("pointerleave", stop);
        m.removeEventListener("focus", play);
        m.removeEventListener("blur", stop);
      };
    }
    // Phones: save data on slow or metered connections.
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (net?.saveData || /2g|3g/.test(net?.effectiveType ?? "")) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { rootMargin: "-40% 0px -40% 0px" });
    io.observe(m);
    return () => io.disconnect();
  }, []);

  // Stills tilt towards the pointer, with a soft glare.
  const tilt = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!still || !finePointer() || reducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--rx", `${(-py * 10).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--ry", `${(px * 12).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--gx", `${((px + 0.5) * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--gy", `${((py + 0.5) * 100).toFixed(1)}%`);
  };
  const untilt = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <article className="work-card group/card" style={{ ["--i" as string]: index % 8 }}>
      <div className={still ? "tilt-stage" : ""}>
        <button
          ref={media}
          type="button"
          onClick={() => onOpen(p)}
          onPointerMove={tilt}
          onPointerLeave={untilt}
          data-cursor={still ? "View" : "Play"}
          className={`group work-media frame-marks relative block w-full overflow-hidden rounded-lg bg-ink-800 text-left ${still ? "tilt" : ""} ${live ? "is-live" : ""}`}
          aria-label={p.video ? `Play ${p.title} (${p.duration})` : `View ${p.title} full size`}
        >
          <div className={still ? "aspect-[4/5]" : aspect[p.format]}>
            <Img
              name={p.image}
              alt=""
              sizes={small ? "(min-width: 768px) 25vw, 50vw" : featured ? "(min-width: 768px) 90vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
              className={`work-poster h-full w-full object-cover ${still ? "object-top" : ""}`}
            />
          </div>
          {p.preview && (
            <video
              ref={vid}
              data-src={p.preview}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden
              tabIndex={-1}
              className="work-preview absolute inset-0 h-full w-full object-cover"
            />
          )}
          {still && <span aria-hidden className="tilt-glare" />}
          <span aria-hidden className="work-shade absolute inset-0" />
          <span aria-hidden className={`work-index font-mono text-micro text-paper ${small ? "left-3 top-3" : "left-4 top-4"}`}>
            {pad(index + 1)}
          </span>
          <span
            aria-hidden
            className={`work-chip glass absolute flex items-center gap-2 rounded-full font-mono text-micro uppercase text-paper ${
              small ? "bottom-3 left-3 px-3 py-1.5" : "bottom-4 left-4 px-4 py-2"
            }`}
          >
            {p.video ? (
              <>
                <span className="text-signal">{live ? "●" : "▶"}</span> {live ? "Preview" : small ? p.duration : `Play · ${p.duration}`}
              </>
            ) : (
              <>
                <span className="text-signal">◆</span> View
              </>
            )}
          </span>
        </button>
      </div>
      {small ? (
        <div className="mt-4">
          <p className="meta text-signal">{p.client}</p>
          <RollTitle text={p.title} className="display mt-1.5 text-2xl md:text-[1.65rem]" />
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-5">
          <span className="meta pt-1.5 text-signal">{pad(index + 1)}</span>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <RollTitle text={p.title} className="display text-3xl md:text-4xl" />
              <p className="meta">{p.client} · {p.category}</p>
            </div>
            {p.pdf && (
              <a href={p.pdf.url} target="_blank" rel="noopener" className="mt-2 inline-block py-2.5 font-mono text-micro uppercase text-signal underline-offset-4 hover:underline">
                {p.pdf.label} ↗
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

/** A row that doesn't fill up ends with a "your brand here" tile instead of a hole. */
function Filler({ span, className }: { span: number; className: string }) {
  if (!span) return null;
  return (
    <li className={className} style={{ gridColumn: `span ${span} / span ${span}` }}>
      <a
        href="#contact"
        className="group flex h-full min-h-[10rem] flex-col justify-between rounded-lg border border-dashed border-signal/40 p-4 transition-colors duration-500 hover:border-signal hover:bg-signal hover:text-ink md:p-5"
      >
        <span className="meta text-signal group-hover:text-ink">Next frame</span>
        <span className="display text-2xl leading-none md:text-3xl lg:text-4xl">
          Your brand <span className="text-signal group-hover:text-ink">here</span>
        </span>
        <span className="meta">Book a shoot →</span>
      </a>
    </li>
  );
}

function Group({ label, items, start, cols, onOpen }: { label?: string; items: Project[]; start: number; cols: number; onOpen: (p: Project) => void }) {
  if (!items.length) return null;
  const gap = (cols - (items.length % cols)) % cols;
  const gapMobile = items.length % 2;
  return (
    <div className={start > 0 ? "mt-14 md:mt-24" : ""}>
      {label && (
        <div className="mb-5 flex items-baseline justify-between gap-4 md:mb-8">
          <p className="eyebrow shrink-0">{label}</p>
          <span className="meta text-paper-mute">
            {pad(items.length)}
          </span>
        </div>
      )}
      <ul className={`grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-6 md:gap-y-14 ${cols === 5 ? "md:grid-cols-5" : "md:grid-cols-4"}`}>
        {items.map((p, i) => (
          <li key={p.id} style={{ viewTransitionName: `w-${p.id}` }}>
            <Card project={p} index={start + i} onOpen={onOpen} />
          </li>
        ))}
        <Filler span={gapMobile} className="md:hidden" />
        <Filler span={gap} className="hidden md:block" />
      </ul>
    </div>
  );
}

/* ---------- Section ---------- */

export default function Work() {
  const section = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const [filter, setFilter] = useState<Filter>("All");
  // "All" opens on the strongest pieces (full rows, no designs); the rest is one tap away.
  const [expanded, setExpanded] = useState(false);
  const curated = filter === "All" && !expanded;

  const shown = filter === "All" ? ready : ready.filter((p) => p.category === filter);
  const films = spread(shown.filter((p) => p.video && p.format === "16:9").slice(0, curated ? 3 : undefined));
  const verticals = spread(
    shown.filter((p) => p.video && p.format !== "16:9").slice(0, curated ? 8 : undefined),
    films.length ? company(films[films.length - 1]) : null,
  );
  const stills = curated ? [] : spread(shown.filter((p) => !p.video), verticals.length ? company(verticals[verticals.length - 1]) : null);
  const showing = films.length + verticals.length + stills.length;
  const labelled = [films, verticals, stills].filter((g) => g.length).length > 1;

  // Cards reveal with a staggered shutter wipe as they scroll in; re-run after every filter change.
  useEffect(() => {
    const cards = Array.from(section.current?.querySelectorAll<HTMLElement>(".work-card:not(.is-in)") ?? []);
    if (!("IntersectionObserver" in window) || reducedMotion()) {
      cards.forEach((c) => c.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.querySelector(".work-card")?.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
    );
    // A fully clipped element never reports as visible, so watch each card's list item instead.
    cards.forEach((c) => c.parentElement && io.observe(c.parentElement));
    return () => io.disconnect();
  }, [filter, expanded]);

  const choose = (f: Filter) => {
    if (f === filter) return;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !reducedMotion()) {
      section.current?.classList.add("is-filtering");
      const t = doc.startViewTransition(() => flushSync(() => setFilter(f))) as { finished: Promise<void> };
      t.finished.finally(() => section.current?.classList.remove("is-filtering"));
    } else {
      setFilter(f);
    }
  };

  return (
    <section ref={section} id="work" aria-labelledby="work-title" className="relative pb-16 pt-14 md:py-32">
      <div className="container">
        <header className="mb-8 grid gap-4 md:mb-14 md:gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-5" data-reveal>Selected work</p>
            <h2 id="work-title" className="display text-display-lg" data-reveal="mask">
              Frames that <span className="font-serif font-normal normal-case italic text-signal" style={{ fontStretch: "100%" }}>sell</span> the story
            </h2>
          </div>
          <p className="max-w-sm text-paper-dim md:col-span-4 md:justify-self-end" data-reveal style={{ ["--d" as string]: "120ms" }}>
            <span className="on-hover">Hover to preview. Click to watch.</span>
            <span className="on-touch">Tap any frame to watch.</span>
          </p>
        </header>

        <div className="mb-10 flex flex-col gap-5 md:mb-16 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter work by category" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {filters.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(f)}
                  className={`chip whitespace-nowrap rounded-full border px-2 py-3 text-center font-mono text-micro uppercase tracking-[0.06em] max-[359px]:text-[0.625rem] max-[359px]:tracking-normal sm:px-4 sm:tracking-[0.12em] ${
                    active ? "border-signal bg-signal text-ink" : "border-paper/15 text-paper-dim hover:border-paper/40 hover:text-paper"
                  }`}
                >
                  {f} <span className={active ? "text-ink/60" : "text-paper-mute"}>{countOf(f)}</span>
                </button>
              );
            })}
          </div>
          <p className="meta hidden shrink-0 md:block" aria-live="polite">
            <span className="text-paper-mute">Showing</span>{" "}
            <span key={`${filter}${expanded}`} className="counter-flip inline-block text-signal">{pad(showing)}</span>{" "}
            <span className="text-paper-mute">/ {pad(ready.length)}</span>
          </p>
        </div>

        {films.length > 0 && (
          <ul className="grid gap-y-12 md:grid-cols-2 md:gap-x-6 md:gap-y-20">
            {films.map((p, i) => {
              const featured = i === 0 && films.length % 2 === 1;
              return (
                <li key={p.id} className={featured ? "md:col-span-2" : ""} style={{ viewTransitionName: `w-${p.id}` }}>
                  <Card project={p} index={i} featured={featured} onOpen={setOpen} />
                </li>
              );
            })}
          </ul>
        )}

        <Group
          label={labelled ? "Vertical" : undefined}
          items={verticals}
          start={films.length}
          cols={4}
          onOpen={setOpen}
        />
        <Group
          label={labelled ? "Graphic design" : undefined}
          items={stills}
          start={films.length + verticals.length}
          cols={5}
          onOpen={setOpen}
        />

        {curated && (
          <div className="mt-12 flex justify-center md:mt-16">
            <button type="button" onClick={() => setExpanded(true)} className="btn-ghost">
              See all work <span className="text-signal">{pad(ready.length)}</span>
            </button>
          </div>
        )}
      </div>
      <Cursor scope={section} />
      <Player project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
