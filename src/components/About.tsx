
const roles = [
  ["Cinematographer", "Camera, light, composition"],
  ["Video editor", "Story, pace, sound"],
  ["Colourist", "Look development, finishing"],
  ["Graphic designer", "Titles, motion, key art"],
  ["Content creator", "Vertical-first social cuts"],
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-16 md:py-28">
      <div className="container grid gap-10 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-5">
          <p className="eyebrow mb-4" data-reveal>About</p>
          <h2 id="about-title" className="display text-display-md" data-reveal="mask">
            I shoot it, cut it <br className="hidden sm:block" />
            and <span className="text-signal">grade it.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-paper-dim md:mt-8" data-reveal>
            Cinematographer and editor in Addis Ababa, making films for brands people actually finish watching.
          </p>
        </div>
        <div className="md:col-span-7 md:pt-2">
          <dl className="grid gap-2" data-reveal>
            {roles.map(([role, detail], i) => (
              <div key={role} className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 rounded-xl bg-white/[0.035] px-4 py-4 transition-colors duration-300 hover:bg-white/[0.06] sm:grid-cols-[2.5rem_1fr_1fr] md:px-5">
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
