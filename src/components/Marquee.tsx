const words = ["Cinematography", "Editing", "Colour grading", "Motion design", "Commercials", "Brand films", "Social content"];

/** Slow ticker strip between hero and work. Duplicated once so the loop is seamless. */
export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <li key={w} className="flex items-center">
          <span className="display px-6 text-2xl text-paper md:text-4xl">{w}</span>
          <span className="h-1.5 w-1.5 bg-signal" aria-hidden />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden border-y border-line bg-ink-900 py-5" aria-label="Disciplines">
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
