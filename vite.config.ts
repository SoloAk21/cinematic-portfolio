import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";

// React APIs are served by Preact (compat layer): same components, ~40 KB less JavaScript.
const preactAliases = [
  { find: /^react-dom\/client$/, replacement: "preact/compat/client" },
  { find: /^react-dom\/server$/, replacement: "preact/compat/server" },
  { find: /^react\/jsx-runtime$/, replacement: "preact/jsx-runtime" },
  { find: /^react\/jsx-dev-runtime$/, replacement: "preact/jsx-dev-runtime" },
  { find: /^react-dom$/, replacement: "preact/compat" },
  { find: /^react$/, replacement: "preact/compat" },
];

const base = process.env.BASE_PATH || "/";

export default defineConfig({
  // GitHub Pages serves the site under /cinematic-portfolio/; Netlify and local builds use the root.
  base,
  server: { host: "::", port: 8080 },
  plugins: [
    react(),
    // Vite does not rewrite the preload's imagesrcset; prefix it with the base path like every other URL.
    { name: "base-imagesrcset", transformIndexHtml: (html) => html.replace(/(imagesrcset="[^"]*")/g, (m) => m.replace(/\/img\//g, `${base}img/`)) },
  ],
  resolve: {
    alias: [{ find: "@", replacement: path.resolve(__dirname, "./src") }, ...preactAliases],
  },
  build: {
    target: "es2020",
    assetsInlineLimit: 2048,
  },
  ssr: { noExternal: true },
});
