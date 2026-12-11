import { useEffect } from "react";

/**
 * Adds `.is-in` to every [data-reveal] element once it scrolls into view. One observer for the page.
 * Masked reveals start fully clipped, which hides them from IntersectionObserver, so those are
 * triggered by their parent instead.
 */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const targets = new Map<Element, HTMLElement[]>();
    for (const el of els) {
      const clipped = el.dataset.reveal === "mask" || el.dataset.reveal === "wipe";
      const t = clipped && el.parentElement ? el.parentElement : el;
      targets.set(t, [...(targets.get(t) ?? []), el]);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          targets.get(e.target)?.forEach((el) => el.classList.add("is-in"));
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );
    targets.forEach((_, t) => io.observe(t));
    return () => io.disconnect();
  }, []);
}
