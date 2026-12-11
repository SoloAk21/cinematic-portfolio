import Img from "./Img";
import { bts } from "@/data/content";

// Bento layout that always fills its grid: 2 columns on phones (first and last span both), 3 on desktop (first is 2 × 2).
const spans = [
  "col-span-2 md:row-span-2",
  "",
  "",
  "",
  "",
  "col-span-2 md:col-span-1",
];

export default function BehindTheScenes() {
  return (
    <section id="process" aria-labelledby="bts-title" className="relative py-16 md:py-28">
      <div className="container">
        <header className="mb-10 md:mb-14">
          <p className="eyebrow mb-4" data-reveal>Behind the scenes</p>
          <h2 id="bts-title" className="display text-display-md" data-reveal="mask">
            On set in <span className="text-signal">Addis</span>
          </h2>
        </header>

        <ul className="grid auto-rows-[11rem] grid-cols-2 gap-2 sm:auto-rows-[14rem] md:auto-rows-[15rem] md:grid-cols-3 md:gap-3 lg:auto-rows-[18rem]">
          {bts.map((b, i) => (
            <li key={b.image} className={`bts-tile group relative overflow-hidden rounded-lg bg-ink-800 ${spans[i]}`} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
              <Img
                name={b.image}
                alt={b.title}
                sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : i === spans.length - 1 ? "(min-width: 768px) 33vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                className={`h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06] ${i === spans.length - 1 ? "object-[50%_18%]" : ""}`}
              />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <span className="meta absolute bottom-3 left-3 text-paper md:bottom-4 md:left-4">{b.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
