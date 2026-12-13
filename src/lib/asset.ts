/** Public file URL that works at the site root and under a sub-path (GitHub Pages serves /cinematic-portfolio/). */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;
