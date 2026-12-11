// Regenerates every image the site ships from the originals in assets-src/.
// Run: npm run images   (needs the `sharp` dev dependency)
// Output: public/img/*.{avif,webp}, favicons and the social preview image.
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SRC = "assets-src";
const OUT = "public/img";
const BLACK = { r: 10, g: 10, b: 10, alpha: 1 };

/** name -> [source file, widths, optional resize options] */
const jobs = {
  hero: ["hero.jpeg", [768, 1280, 1920, 2560]],
  portrait: ["portrait.jpeg", [480, 800, 1200]],
  "work-company-profile": ["work-company-profile.jpg", [640, 960, 1280]],
  "work-generations": ["work-generations.jpeg", [640, 960, 1280, 1920]],
  "work-giveaway": ["work-giveaway.jpeg", [640, 960, 1280, 1920]],
  "work-showroom": ["work-showroom.png", [480, 655]],
  "work-enku-ask-chatgpt": ["work-enku-ask-chatgpt.jpg", [360, 540]],
  "work-enku-cupping-experience": ["work-enku-cupping-experience.jpg", [360, 540]],
  "work-enku-lab-services": ["work-enku-lab-services.jpg", [360, 540]],
  "work-gm-workshop": ["work-gm-workshop.jpg", [360, 540]],
  "work-print-memories": ["work-print-memories.jpg", [360, 540]],
  "work-taptap-send": ["work-taptap-send.jpg", [360, 540]],
  "work-nardi-sales-first": ["work-nardi-sales-first.jpg", [360, 540]],
  "work-nigus-logo-reveal": ["work-nigus-logo-reveal.jpg", [360, 540]],
  "work-street-setup": ["work-street-setup.jpg", [360, 464]],
  "work-addis-after-dark": ["work-addis-after-dark.jpg", [640, 960, 1280]],
  "work-melkam-addis-amet": ["work-melkam-addis-amet.jpg", [640, 960, 1024]],
  "work-cherry-giveaway": ["work-cherry-giveaway.jpg", [360, 540]],
  "work-eid-mubarak": ["work-eid-mubarak.jpg", [360, 540]],
  "work-studio-day": ["work-studio-day.jpg", [360, 540]],
  "design-hadid-who": ["design-hadid-who.png", [360, 540, 941]],
  "design-hadid-bts": ["design-hadid-bts.png", [360, 540, 941]],
  "design-gm-roma": ["design-gm-roma.png", [360, 540, 1080]],
  "design-rama-eid": ["design-rama-eid.jpg", [480, 900, 1400]],
  "design-rama-kazanchis": ["design-rama-kazanchis.jpg", [480, 900, 1200]],
  "step-discovery": ["step-discovery.jpg", [360, 576]],
  "step-prep": ["step-prep.jpg", [360, 576]],
  "step-shoot": ["step-shoot.jpg", [360, 576]],
  "step-post": ["step-post.jpg", [360, 576]],
  "bts-studio": ["bts-studio.jpg", [480, 800, 1152]],
  "bts-monitor": ["bts-monitor.jpg", [480, 800, 1152]],
  "bts-crew": ["bts-crew.jpg", [480, 800, 1152]],
  "bts-rig": ["bts-rig.jpg", [480, 800, 1152]],
  "bts-playback": ["bts-playback.jpg", [480, 800, 1152]],
  "bts-street": ["bts-street.jpg", [480, 800, 1152]],
};

await mkdir(OUT, { recursive: true });
const manifest = {};

for (const [name, [file, widths]] of Object.entries(jobs)) {
  const input = path.join(SRC, file);
  const meta = await sharp(input).metadata();
  const ratio = meta.height / meta.width;
  manifest[name] = { w: meta.width, h: meta.height, widths: [] };
  for (const w of widths) {
    const width = Math.min(w, meta.width);
    const base = sharp(input).rotate().resize({ width, withoutEnlargement: true });
    await base.clone().avif({ quality: 50, effort: 6 }).toFile(`${OUT}/${name}-${width}.avif`);
    await base.clone().webp({ quality: 72, effort: 6 }).toFile(`${OUT}/${name}-${width}.webp`);
    manifest[name].widths.push(width);
  }
  // tiny blurred placeholder, inlined as a data URI
  const lqip = await sharp(input).resize(16).blur(1).webp({ quality: 40 }).toBuffer();
  manifest[name].placeholder = `data:image/webp;base64,${lqip.toString("base64")}`;
  manifest[name].ratio = Number(ratio.toFixed(4));
}

// Client logos: trim transparent edges, fit a 320x160 box
await mkdir(`${OUT}/clients`, { recursive: true });
for (const f of ["bird_logo.png", "blue_icon.png", "gm_furniture.png", "gt_motors.png", "rama_property_marketing.png", "yt.webp"]) {
  const buf = await sharp(path.join(SRC, "clients", f)).trim().toBuffer();
  const out = sharp(buf).resize(320, 160, { fit: "inside", withoutEnlargement: true });
  await out.clone().webp({ quality: 88, alphaQuality: 90 }).toFile(`${OUT}/clients/${path.parse(f).name}.webp`);
}

// Logo: trim transparent edges, export for nav and favicons
const logo = sharp(path.join(SRC, "logo.png")).trim();
const logoBuf = await logo.png().toBuffer();
await sharp(logoBuf).resize({ height: 96 }).webp({ quality: 90 }).toFile(`${OUT}/logo-96.webp`);
await sharp(logoBuf).resize({ height: 96 }).png({ compressionLevel: 9, palette: true }).toFile(`${OUT}/logo-96.png`);

const icon = async (size, file) => {
  const inner = Math.round(size * 0.78);
  const mark = await sharp(logoBuf).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: BLACK } })
    .composite([{ input: mark, gravity: "center" }])
    .png({ compressionLevel: 9, palette: true })
    .toFile(file);
};
await icon(32, "public/favicon-32.png");
await icon(180, "public/apple-touch-icon.png");
await icon(192, "public/icon-192.png");
await icon(512, "public/icon-512.png");

// Social preview 1200x630: graded hero + logo
const heroBg = await sharp(path.join(SRC, "hero.jpeg"))
  .resize(1200, 630, { fit: "cover" })
  .modulate({ brightness: 0.45, saturation: 0.8 })
  .toBuffer();
const ogLogo = await sharp(logoBuf).resize({ height: 300 }).toBuffer();
await sharp(heroBg)
  .composite([{ input: ogLogo, gravity: "center" }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile("public/og-image.jpg");

await writeFile("src/data/images.json", JSON.stringify(manifest, null, 2) + "\n");
console.log("images done");
