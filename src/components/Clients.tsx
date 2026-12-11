import { clients } from "@/data/content";

/** A paper-white board of client logos: 3 × 2 on phones, one row of 6 on desktop. */
export default function Clients() {
  return (
    <section aria-labelledby="clients-title" className="border-t border-line py-14 md:py-20">
      <div className="container">
        <div className="mb-6 flex items-center gap-4 md:mb-8">
          <h2 id="clients-title" className="eyebrow shrink-0">Trusted by</h2>
          <span aria-hidden className="h-px flex-1 bg-line" />
        </div>
        <ul className="grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-ink-900/10 md:grid-cols-6" data-reveal>
          {clients.map((c, i) => (
            <li key={c.file} className="client-tile group relative aspect-[4/3] bg-paper" style={{ ["--i" as string]: i }}>
              <img
                src={`/img/clients/${c.file}.webp`}
                alt={c.name}
                width={c.w}
                height={c.h}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 m-auto h-auto max-h-[58%] w-auto max-w-[68%] object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
