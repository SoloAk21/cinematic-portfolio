import { useEffect, useRef, useState } from "react";
import Img from "./Img";
import { projects, type Project } from "@/data/content";

const layout = [
  "md:col-span-8",
  "md:col-span-4",
  "md:col-span-6",
  "md:col-span-6",
];

const embedUrl = (p: Project) =>
  p.video.platform === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${p.video.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    : `https://www.tiktok.com/embed/v2/${p.video.id}`;

function Player({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  const vertical = project?.format === "9:16";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={project ? `${project.title} video` : "Video player"}
      className="m-auto max-h-[100svh] w-full max-w-none bg-transparent p-0 text-paper backdrop:bg-ink-900/90 backdrop:backdrop-blur-md"
    >
      {project && (
        <div className="mx-auto flex max-h-[100svh] w-full max-w-6xl flex-col gap-4 p-4 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="meta truncate">
              <span className="text-signal">▶ Now playing</span> — {project.title} · {project.client}
            </p>
            <button type="button" onClick={onClose} className="btn-ghost !px-4 !py-2.5" autoFocus>
              Close <span aria-hidden>✕</span>
            </button>
          </div>
          <div
            className={`relative mx-auto w-full overflow-hidden rounded-xl bg-ink-800 ${
              vertical ? "aspect-[9/16] max-h-[80svh] max-w-[min(100%,calc(80svh*9/16))]" : "aspect-video"
            }`}
          >
            <iframe
              src={embedUrl(project)}
              title={project.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Work() {
  const [playing, setPlaying] = useState<Project | null>(null);

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-24 md:py-36">
      <div className="container">
        <header className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-5" data-reveal>Selected work</p>
            <h2 id="work-title" className="display text-display-lg" data-reveal="mask">
              Frames that <span className="font-serif font-normal normal-case italic text-signal" style={{ fontStretch: "100%" }}>sell</span> the story
            </h2>
          </div>
          <p className="max-w-sm text-paper-dim md:col-span-4 md:justify-self-end" data-reveal style={{ ["--d" as string]: "120ms" }}>
            Commercials, brand documentaries and social cuts. Each one shot, edited and graded in-house.
          </p>
        </header>

        <ul className="grid gap-x-6 gap-y-14 md:grid-cols-12 md:gap-y-20">
          {projects.map((p, i) => (
            <li key={p.id} className={layout[i] ?? "md:col-span-6"} data-reveal style={{ ["--d" as string]: `${(i % 2) * 90}ms` }}>
              <article>
                <button
                  type="button"
                  onClick={() => setPlaying(p)}
                  className="group frame-marks relative block w-full overflow-hidden rounded-lg bg-ink-800 text-left"
                  aria-label={`Play ${p.title} (${p.duration})`}
                >
                  <div className={p.format === "9:16" ? "aspect-[3/4]" : "aspect-video"}>
                    <Img
                      name={p.image}
                      alt=""
                      sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <span aria-hidden className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/30" />
                  <span
                    aria-hidden
                    className="glass absolute bottom-4 left-4 flex items-center gap-2 rounded-full px-4 py-2 font-mono text-micro uppercase text-paper transition-all duration-500 ease-out md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100"
                  >
                    <span className="text-signal">▶</span> Play · {p.duration}
                  </span>
                </button>
                <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-5">
                  <span className="meta pt-1.5 text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="display text-3xl md:text-4xl">{p.title}</h3>
                      <p className="meta">{p.client} · {p.category}</p>
                    </div>
                    <p className="mt-3 max-w-xl text-paper-dim">{p.description}</p>
                    <p className="meta mt-4 text-paper-mute">{p.role}</p>
                    {p.pdf && (
                      <a href={p.pdf.url} target="_blank" rel="noopener" className="link-underline mt-4 inline-block font-mono text-micro uppercase text-signal">
                        {p.pdf.label} ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
      <Player project={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}
