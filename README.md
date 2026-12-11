# Nigus Dawit — portfolio

One-page portfolio for Nigus Dawit, cinematographer and video editor. Live at https://www.nigusdawit.com.

## Stack

Vite + TypeScript + Tailwind, with Preact serving the React API (about 19 KB of JavaScript, gzip).
The page is pre-rendered to static HTML at build time, so it paints before any script runs.
The contact form uses EmailJS, loaded only when someone sends a message.

## Commands

```sh
npm install
npm run dev        # local dev server on :8080
npm run build      # type-check, build, pre-render to dist/
npm test           # smoke checks on dist/ (metadata, missing files, JS and image budgets)
npm run lint
npm run images     # regenerate public/img/* from assets-src/ (AVIF + WebP, favicons, og-image)
```

## Editing content

All copy, projects, services and links live in `src/data/content.ts`.
To add a project: put the original image in `assets-src/`, add it to `jobs` in
`scripts/optimize-images.mjs`, run `npm run images`, then add the project entry.

## Design system

- Colours: ink `#0A0A0A`, paper `#EEEBE4`, signal yellow `#FCCB00` (sampled from the logo). Yellow is for accents only.
- Type: Archivo variable (condensed 62% width for display), Instrument Serif italic for accents, JetBrains Mono for metadata. Self-hosted in `public/fonts`.
- Glass (`.glass`) is used only on chrome: the nav, the process timeline and the contact form.
- Motion is editing language (masks, wipes, letterbox) and is switched off under `prefers-reduced-motion`.

## Deploy

Netlify builds and hosts the site using `netlify.toml` (`npm run build && npm test`, publish `dist/`).
Every pull request gets a deploy preview, and merging to `main` deploys to production.
GitHub Actions (`.github/workflows/ci.yml`) runs lint, build and the smoke tests as a separate check.
