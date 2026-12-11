import Img from "./Img";
import { bts } from "@/data/content";

export default function BehindTheScenes() {
  return (
    <section id="process" aria-labelledby="bts-title" className="relative border-t border-line py-24 md:py-36">
      <div className="container">
        <header className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
          <div>
            <p className="eyebrow mb-5" data-reveal>Behind the scenes</p>
            <h2 id="bts-title" className="display text-display-md" data-reveal="mask">
              The work <span className="font-serif font-normal normal-case italic text-signal" style={{ fontStretch: "100%" }}>behind</span> the work
            </h2>
          </div>
          <p className="meta" data-reveal>Camera report</p>
        </header>

        <ul className="grid gap-6 md:grid-cols-3">
          {bts.map((b, i) => (
            <li key={b.title} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <figure>
                <div className="frame-marks overflow-hidden rounded-lg bg-ink-800">
                  <Img
                    name={b.image}
                    alt={b.caption}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="aspect-[4/3] w-full object-cover transition-transform md:aspect-[4/5] duration-[1.2s] ease-out hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-5">
                  <div className="flex items-baseline justify-between">
                    <h3 className="display text-3xl">{b.title}</h3>
                    <span className="meta text-signal">Roll {String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-2 text-paper-dim">{b.caption}</p>
                  <dl className="mt-4 grid gap-px overflow-hidden rounded-md border border-line bg-line" style={{ gridTemplateColumns: `repeat(${b.specs.length}, minmax(0, 1fr))` }}>
                    {b.specs.map(([k, v]) => (
                      <div key={k} className="bg-ink px-3 py-2.5">
                        <dt className="meta text-paper-mute">{k}</dt>
                        <dd className="mt-0.5 text-sm">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
