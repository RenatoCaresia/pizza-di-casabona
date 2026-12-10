import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build, transform } from "esbuild";
import postcss from "postcss";
import tailwind from "tailwindcss";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
const root = fileURLToPath(new URL("../", import.meta.url));
process.chdir(root);
const read = async (name) =>
  JSON.parse(await fs.readFile("src/data/" + name + ".json", "utf8"));
const [a, h, m] = await Promise.all(["contacts", "hours", "media"].map(read));
const configuredOrigin =
  process.env.SITE_URL ||
  "https://pizza-di-casabona.renatocaresia.chatgpt.site";
const origin = new URL(configuredOrigin).origin;
const dist = path.join(root, "dist");
await fs.mkdir(path.join(dist, "cardapio"), { recursive: true });
await fs.cp("public", dist, { recursive: true });
await fs.mkdir(".build-cache", { recursive: true });
await build({
  entryPoints: ["src/App.jsx"],
  outfile: ".build-cache/render.mjs",
  bundle: true,
  platform: "node",
  format: "esm",
  packages: "external",
  jsx: "automatic",
});
const { default: App } = await import(
  pathToFileURL(path.resolve(".build-cache/render.mjs"))
);
await build({
  entryPoints: ["src/client.js"],
  outfile: path.join(dist, "site.js"),
  bundle: true,
  format: "iife",
  platform: "browser",
  target: "es2020",
  minify: true,
});
const style = await fs.readFile("src/style.css", "utf8");
const css = await postcss([
  tailwind({ content: ["./src/**/*.jsx"], corePlugins: { preflight: false } }),
]).process(style, { from: "src/style.css", to: "dist/site.css" });
const compactCss = await transform(css.css, {
  loader: "css",
  minify: true,
  target: "es2020",
});
await fs.writeFile(path.join(dist, "site.css"), compactCss.code);
const schemaDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const groups = new Map();
h.days.forEach((d, i) => {
  if (!d.opens) return;
  const key = d.opens + "-" + d.closes;
  if (!groups.has(key))
    groups.set(key, {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [],
      opens: d.opens,
      closes: d.closes,
    });
  groups.get(key).dayOfWeek.push("https://schema.org/" + schemaDays[i]);
});
const schema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": origin + "/#restaurante",
  name: a.name,
  url: origin + "/",
  image:
    origin + "/" + (m.hero.files.at(-1)?.path || "assets/logo-original.png"),
  logo: origin + "/assets/logo-original.png",
  telephone: a.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: a.street + ", " + a.neighborhood,
    addressLocality: a.city,
    addressRegion: a.state,
    postalCode: a.cep,
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: a.latitude,
    longitude: a.longitude,
  },
  openingHoursSpecification: [...groups.values()],
  servesCuisine: ["Pizza napoletana", "Italiana"],
  hasMenu: origin + "/cardapio/",
  priceRange: "$$",
  award: [
    "45ª · 50 Top Pizza Latin America 2024",
    "37ª · 50 Top Pizza Latin America 2025",
    "36ª · 50 Top Pizza Latin America 2026",
  ],
  sameAs: [a.instagram, a.facebook],
};
for (const full of [false, true]) {
  const base = full ? "../" : "./",
    canonical = origin + (full ? "/cardapio/" : "/");
  const title = full
    ? "Cardápio | Pizza di Casabona em Santos"
    : "Pizza di Casabona | Pizzaria Napoletana em Santos – 50 Top Pizza";
  const desc = full
    ? "Consulte pizzas, calzoni, doces, bebidas e empório da Pizza di Casabona. Peça para entrega em Santos ou retirada no Boqueirão."
    : "Pizza napoletana em Santos, no Boqueirão. Massa de longa fermentação e três anos no 50 Top Pizza Latin America. Conheça o cardápio, peça online ou visite o salão.";
  const body = renderToStaticMarkup(React.createElement(App, { full }));
  const html =
    '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#F5EFE4"><title>' +
    title +
    '</title><meta name="description" content="' +
    desc +
    '"><link rel="canonical" href="' +
    canonical +
    '"><meta property="og:locale" content="pt_BR"><meta property="og:type" content="website"><meta property="og:site_name" content="Pizza di Casabona"><meta property="og:title" content="' +
    title +
    '"><meta property="og:description" content="' +
    desc +
    '"><meta property="og:url" content="' +
    canonical +
    '"><meta property="og:image" content="' +
    origin +
    '/assets/compartilhar.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Pizza di Casabona, pizzaria napoletana em Santos"><meta name="twitter:card" content="summary_large_image"><link rel="icon" type="image/png" href="' +
    base +
    'assets/favicon.png"><link rel="preload" href="' +
    base +
    'fonts/bodoni-moda-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="' +
    base +
    'fonts/jost-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="' +
    base +
    'site.css"><script type="application/ld+json">' +
    JSON.stringify(schema).replace(/</g, "\\u003c") +
    '</script><script src="' +
    base +
    'site.js" defer></script></head><body>' +
    body +
    "</body></html>";
  await fs.writeFile(
    path.join(dist, full ? "cardapio/index.html" : "index.html"),
    html,
  );
}
await fs.writeFile(
  path.join(dist, "robots.txt"),
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
await fs.writeFile(
  path.join(dist, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
    origin +
    "/</loc></url><url><loc>" +
    origin +
    "/cardapio/</loc></url></urlset>",
);
console.log("Site estático gerado em dist/.");
