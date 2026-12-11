import Process from "./Process";
import { services } from "@/data/content";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-16 md:py-28">
      <div className="container">
        <header className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-5" data-reveal>Services</p>
            <h2 id="services-title" className="display text-display-lg" data-reveal="mask">
              One crew, <span className="text-signal">start to finish</span>
            </h2>
          </div>
        </header>

        <ol className="grid gap-3 md:grid-cols-2">
          {services.map((s, i) => (
            <li
              key={s.no}
              className="group flex flex-col gap-5 rounded-2xl bg-white/[0.035] p-6 transition-colors duration-500 hover:bg-white/[0.06] md:p-8"
              data-reveal
              style={{ ["--d" as string]: `${i * 70}ms` }}
            >
              <span className="meta text-signal">{s.no}</span>
              <h3 className="display -mt-2 text-4xl transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-5xl">
                {s.title}
              </h3>
              <ul className="mt-auto flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li key={t} className="rounded-full bg-white/[0.06] px-3 py-1.5 font-mono text-micro uppercase text-paper-dim">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <Process />
      </div>
    </section>
  );
}
