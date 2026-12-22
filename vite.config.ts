import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import { recover } from "./recover";

// Content Security Policy, added to the built page only (the dev server needs inline scripts).
const csp: Plugin = {
  name: "csp",
  apply: "build",
  transformIndexHtml: () => [{
    tag: "meta",
    injectTo: "head-prepend",
    attrs: {
      "http-equiv": "Content-Security-Policy",
      content: "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'",
    },
  }],
};

// Preload the page's hero photo so it does not wait for the script to run (it is drawn by React, so the browser
// cannot find it in the HTML). Each page's photo matches the `image` given to its <Head> in src/App.tsx.
const heroes: Record<string, string> = { home: "hero", products: "s2", about: "s1", gallery: "s6", contact: "s2" };
const preload: Plugin = {
  name: "preload",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler(html) {
      const pageName = /data-page="(\w+)"/.exec(html)?.[1] ?? "home";
      const hero = heroes[pageName];
      if (!hero) return [];
      return [{ tag: "link", injectTo: "head" as const, attrs: { rel: "preload", as: "image", type: "image/webp", href: `/Chhapai/photos/${hero}.webp`, fetchpriority: "high" } }];
    },
  },
};

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site under /Chhapai/.
  base: command === "build" ? "/Chhapai/" : "/",
  plugins: [recover(), react(), tailwindcss(), csp, preload],
  // One HTML file per page. All of them load the same script, which picks the page from data-page.
  build: {
    rollupOptions: {
      input: {
      home: fileURLToPath(new URL("./index.html", import.meta.url)),
      products: fileURLToPath(new URL("./products/index.html", import.meta.url)),
      about: fileURLToPath(new URL("./about/index.html", import.meta.url)),
      gallery: fileURLToPath(new URL("./gallery/index.html", import.meta.url)),
      contact: fileURLToPath(new URL("./contact/index.html", import.meta.url)),
      },
    },
  },
  server: { port: 5189 },
}));
