import Img from "./Img";
import { site } from "@/data/content";

const roles = [
  ["Cinematographer", "Camera, light, composition"],
  ["Video editor", "Story, pace, sound"],
  ["Colourist", "Look development, finishing"],
  ["Graphic designer", "Titles, motion, key art"],
  ["Content creator", "Vertical-first social cuts"],
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative border-t border-line py-24 md:py-36">
      <div className="container grid gap-14 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-5 lg:col-span-4" data-reveal>
          <figure className="frame-marks relative overflow-hidden rounded-lg">
            <Img
              name="portrait"
              alt={`Portrait of ${site.name}`}
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 42vw, 100vw"
              className="aspect-[4/5] w-full object-cover object-top grayscale-[35%]"
            />
            <figcaption className="meta absolute bottom-4 left-4 right-4 flex justify-between text-paper">
              <span>{site.name}</span>
              <span>Addis Ababa</span>
            </figcaption>
          </figure>
        </div>

        <div className="md:col-span-7 md:col-start-6 lg:col-span-7 lg:col-start-6">
          <p className="eyebrow mb-5" data-reveal>About</p>
          <h2 id="about-title" className="display text-display-md" data-reveal="mask">
            I shoot it, cut it <br className="hidden sm:block" />
            and <span className="text-signal">grade it.</span>
          </h2>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed text-paper-dim sm:grid-cols-2" data-reveal>
            <p>
              I'm Nigus, a cinematographer and editor based in Addis Ababa. I turn briefs into films people actually
              finish watching, for brands, businesses and artists.
            </p>
            <p>
              Because the same eye runs the camera and the timeline, every shot is framed with the cut in mind. That
              means fewer surprises, a tighter edit and a consistent look from first frame to last.
            </p>
          </div>

          <dl className="mt-14 border-t border-line" data-reveal>
            {roles.map(([role, detail], i) => (
              <div key={role} className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-4 border-b border-line py-4 sm:grid-cols-[2.5rem_1fr_1fr]">
                <dt className="contents">
                  <span className="meta text-paper-mute" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-2xl transition-colors duration-300 group-hover:text-signal md:text-3xl">{role}</span>
                </dt>
                <dd className="meta col-start-2 sm:col-start-3 sm:text-right">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
