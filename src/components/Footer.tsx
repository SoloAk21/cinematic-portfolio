import { site, socials } from "@/data/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-900 pt-16">
      <div className="container">
        <div className="grid gap-10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="meta mb-3">Say hello</p>
            <a href={`mailto:${site.email}`} className="link-underline break-all text-xl text-paper hover:text-signal md:text-2xl">
              {site.email}
            </a>
            <p className="mt-2 text-paper-dim">{site.location}</p>
          </div>
          <nav aria-label="Social" className="md:col-span-4">
            <p className="meta mb-3">Follow</p>
            <ul className="grid grid-cols-2 gap-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline text-paper-dim hover:text-paper">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3 md:text-right">
            <a href="#home" className="btn-ghost">
              Back to top <span aria-hidden>↑</span>
            </a>
          </div>
        </div>
      </div>
      <p
        aria-hidden
        className="display select-none whitespace-nowrap text-center text-[18.5vw] leading-[0.75] text-transparent [-webkit-text-stroke:1px_rgba(238,235,228,0.14)]"
      >
        Nigus Dawit
      </p>
      <div className="container flex flex-wrap justify-between gap-2 border-t border-line py-6">
        <p className="meta" suppressHydrationWarning>© {year} {site.name}</p>
        <p className="meta">{site.role}</p>
      </div>
    </footer>
  );
}
