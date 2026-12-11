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
              <h3 className="display text-4xl transition-transform duration-500 ease-out group-hover:translate-x-2 md:col-span-6 md:text-5xl">
                {s.title}
              </h3>
              <ul className="flex flex-wrap gap-2 md:col-span-5 md:justify-end">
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
          </div>
          <div className="glass relative overflow-hidden rounded-2xl p-4 md:p-6">
            <ol className="grid gap-2 md:grid-cols-5">
              {process.map((p, i) => (
                <li
                  key={p.step}
                  className={`relative rounded-md border px-4 py-4 md:min-h-[8.5rem] ${
                    i === 2 ? "border-signal/60 bg-signal/[0.12]" : "border-line bg-white/[0.03]"
                  }`}
                >
                  <p className="display text-2xl">{p.step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
