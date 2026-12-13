// Post-build checks: run `npm run build && npm test`.
// Fails if the page lost its pre-rendered content, metadata, or points at files that don't exist,
// or if the JavaScript grows past the performance budget.
import { readFile, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { gzipSync } from "node:zlib";
import path from "node:path";

const DIST = "dist";
const BASE = process.env.BASE_PATH || "/";
const JS_BUDGET_GZIP = 60 * 1024;
const failures = [];
const check = (ok, msg) => (ok ? console.log(`  ok   ${msg}`) : failures.push(msg));

const html = await readFile(path.join(DIST, "index.html"), "utf8");

for (const id of ["home", "work", "about", "services", "contact"]) {
  check(html.includes(`id="${id}"`), `section #${id} is pre-rendered`);
}
check(/<h1[^>]*>/.test(html), "page has one h1");
check((html.match(/<h1/g) ?? []).length === 1, "exactly one h1");
check(html.includes('property="og:url" content="https://soloak21.github.io/cinematic-portfolio/"'), "og:url is the live address");
check(html.includes('og:image" content="https://soloak21.github.io/cinematic-portfolio/og-image.jpg"'), "og:image is absolute");
check(!/yourdomain\.com/.test(html), "no placeholder domains");

// every local file the HTML references must exist in dist
const refs = new Set();
for (const m of html.matchAll(/(?:src|href|srcset|imagesrcset)="([^"]+)"/g)) {
  for (const part of m[1].split(",")) {
    const url = part.trim().split(/\s+/)[0];
    if (url.startsWith("/") && !url.startsWith("//")) refs.add(url.split("#")[0].split("?")[0].replace(BASE, "/"));
  }
}
const missing = [...refs].filter((u) => u !== "/" && !existsSync(path.join(DIST, u)));
check(missing.length === 0, `all ${refs.size} local references exist${missing.length ? `: missing ${missing.join(", ")}` : ""}`);

for (const f of ["404.html", "robots.txt", "sitemap.xml", "site.webmanifest", "favicon-32.png", "apple-touch-icon.png", "og-image.jpg"]) {
  check(existsSync(path.join(DIST, f)), `${f} is shipped`);
}

let jsGzip = 0;
for (const f of await readdir(path.join(DIST, "assets"))) {
  if (f.endsWith(".js")) jsGzip += gzipSync(await readFile(path.join(DIST, "assets", f))).length;
}
check(jsGzip < JS_BUDGET_GZIP, `JavaScript is ${(jsGzip / 1024).toFixed(1)} KB gzip (budget ${JS_BUDGET_GZIP / 1024} KB)`);

let biggest = { f: "", size: 0 };
for (const f of await readdir(path.join(DIST, "img"))) {
  const { size } = await stat(path.join(DIST, "img", f));
  if (size > biggest.size) biggest = { f, size };
}
check(biggest.size < 200 * 1024, `largest image ${biggest.f} is ${(biggest.size / 1024).toFixed(0)} KB (< 200 KB)`);

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed:\n - ${failures.join("\n - ")}`);
  process.exit(1);
}
console.log("\nAll smoke checks passed.");
