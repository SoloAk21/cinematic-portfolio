// Renders the page to static HTML after `vite build`, so the first paint needs no JavaScript.
import { build } from "vite";
import { readFile, writeFile, rm, copyFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

await build({
  logLevel: "warn",
  build: { ssr: "src/entry-server.tsx", outDir: "dist-ssr", emptyOutDir: true },
});

const { render } = await import(pathToFileURL(path.resolve("dist-ssr/entry-server.js")).href);
const template = await readFile("dist/index.html", "utf8");
if (!template.includes("<!--app-->")) throw new Error("dist/index.html has no <!--app--> placeholder");
let html = template.replace("<!--app-->", render());

// Inline the stylesheet (about 7 KB gzip) so the first paint does not wait for a CSS request.
const cssLink = html.match(/<link rel="stylesheet"[^>]*href="[^"]*?\/(assets\/[^"]+\.css)"[^>]*>/);
if (cssLink) {
  const css = await readFile(path.join("dist", cssLink[1]), "utf8");
  html = html.replace(cssLink[0], () => `<style>${css}</style>`);
}
await writeFile("dist/index.html", html);
// GitHub Pages serves 404.html for unknown paths: show the same page instead of a dead end.
await copyFile("dist/index.html", "dist/404.html");
await rm("dist-ssr", { recursive: true, force: true });
console.log(`prerendered dist/index.html (${(html.length / 1024).toFixed(1)} KB)`);
