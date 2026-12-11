import { process, services } from "@/data/content";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative border-t border-line py-24 md:py-36">
      <div className="container">
        <header className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-5" data-reveal>Services</p>
            <h2 id="services-title" className="display text-display-lg" data-reveal="mask">
              One crew, <span className="text-signal">start to finish</span>
            </h2>
          </div>
          <p className="max-w-sm text-paper-dim md:col-span-4 md:justify-self-end" data-reveal>
            Hire me for the whole production or just the part you need.
          </p>
        </header>

        <ol className="border-t border-line">
          {services.map((s, i) => (
            <li
              key={s.no}
              className="group grid gap-4 border-b border-line py-8 transition-colors duration-500 hover:bg-white/[0.015] md:grid-cols-12 md:items-baseline md:gap-6 md:py-10"
              data-reveal
              style={{ ["--d" as string]: `${i * 70}ms` }}
            >
              <span className="meta text-signal md:col-span-1">{s.no}</span>
              <h3 className="display text-4xl transition-transform duration-500 ease-out group-hover:translate-x-2 md:col-span-4 md:text-5xl">
                {s.title}
              </h3>
              <p className="max-w-md text-paper-dim md:col-span-4">{s.body}</p>
              <ul className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
                {s.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-micro uppercase text-paper-dim">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        {/* Process drawn as an edit timeline */}
        <div className="mt-24 md:mt-32" data-reveal>
          <div className="mb-6 flex items-baseline justify-between">
            <h3 className="eyebrow">How a project runs</h3>
            <span className="meta hidden sm:block">Seq 01 · 5 clips</span>
          </div>
          <div className="glass relative overflow-hidden rounded-2xl p-4 md:p-6">
            {/* ruler */}
            <div aria-hidden className="meta mb-4 hidden grid-cols-5 text-paper-mute md:grid">
              {process.map((_, i) => (
                <span key={i} className="border-l border-line pl-2 tabular-nums">00:0{i}:00:00</span>
              ))}
            </div>
            <ol className="grid gap-2 md:grid-cols-5">
              {process.map((p, i) => (
                <li
                  key={p.step}
                  className={`relative rounded-md border px-4 py-4 md:min-h-[8.5rem] ${
                    i === 2 ? "border-signal/60 bg-signal/[0.12]" : "border-line bg-white/[0.03]"
                  }`}
                >
                  <span className="meta text-paper-mute">V1 · {String(i + 1).padStart(2, "0")}</span>
                  <p className="display mt-2 text-2xl">{p.step}</p>
                  <p className="mt-1 text-sm text-paper-dim">{p.detail}</p>
                </li>
              ))}
            </ol>
            {/* audio track */}
            <div aria-hidden className="mt-2 hidden h-8 items-center gap-[3px] overflow-hidden rounded-md border border-line bg-white/[0.02] px-3 md:flex">
              {Array.from({ length: 260 }, (_, i) => (
                <span
                  key={i}
                  className="w-[2px] shrink-0 rounded-full bg-paper/25"
                  style={{ height: `${20 + Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.13)) * 70}%` }}
                />
              ))}
            </div>
            {/* playhead */}
            <span aria-hidden className="pointer-events-none absolute bottom-0 top-0 hidden w-px bg-signal md:block" style={{ left: "50%" }}>
              <span className="absolute -left-[5px] top-0 h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent border-t-signal" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
