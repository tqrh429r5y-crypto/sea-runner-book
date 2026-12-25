// ============ PRERENDER DELLE PAGINE ============
// Gira dopo "vite build" (vedi package.json → "build").
// Per ogni pagina della sitemap salva un file HTML già pieno: dist/<pagina>/index.html.
// Il visitatore vede subito il contenuto; poi il sito "normale" (src/main.jsx) prende il controllo
// e ridisegna la stessa pagina, identica. Google, Bing e WhatsApp leggono il file già pieno.
//
// Se il prerender di una pagina fallisce, quella pagina resta come prima (index.html vuoto):
// il sito funziona comunque, e la build si ferma con un messaggio chiaro.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ssrDir = resolve(root, 'dist-ssr');

// pagine da preparare: le stesse 30 della sitemap (10 per lingua) + le guide in ogni lingua che ne ha (sotto)
const SLUGS = ['cinque-terre', 'golfo-dei-poeti', 'portofino', 'half-day', 'sunset', 'tailored'];
const BASE = ['/', '/boat', '/about', '/prices', '/shore-excursion', '/booking', ...SLUGS.map(s => `/booking/${s}`)];
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');
const { render, GUIDE_ROUTES, PAGE_LANGS } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);

// + le guide: /guides, /it/guide, /fr/guides e una pagina per guida (dagli elenchi src/guides/<lingua>/index.js).
// Una lingua con elenco vuoto non genera nessuna pagina.
const ROUTES = [...PAGE_LANGS.flatMap(({ prefix: pre, has }) => BASE.filter(has).map(p => (pre ? (p === '/' ? pre : pre + p) : p))), ...GUIDE_ROUTES];

// controllo: sitemap.xml, vercel.json e llms.txt devono essere allineati alle guide (si sistemano con: npm run guides:sync)
{
  const { loadGuideData, sitemapBlock, vercelRewrites } = await import('./guides-data.mjs');
  const data = await loadGuideData();
  const warn = (msg) => console.warn(`⚠️  Guide: ${msg} → lanciare "npm run guides:sync"`);
  if (data.routes.join('|') !== GUIDE_ROUTES.join('|')) warn('elenco delle pagine diverso tra sito e script (file JSON con slug sbagliato?)');
  const vercel = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8')).rewrites || [];
  const sitemap = readFileSync(resolve(root, 'public/sitemap.xml'), 'utf8');
  const llms = readFileSync(resolve(root, 'public/llms.txt'), 'utf8');
  for (const r of vercelRewrites(data.entries, data.langsWithGuides)) {
    if (!vercel.some(v => v.source === r.source && v.destination === r.destination)) warn(`manca in vercel.json la rewrite ${r.source}`);
  }
  if (data.entries.length && !sitemap.includes(sitemapBlock(data.entries))) warn('il blocco GUIDE di public/sitemap.xml non è aggiornato (indirizzi, hreflang, date o foto)');
  for (const m of sitemap.matchAll(/<loc>https:\/\/searunner\.it((?:\/guides|\/it\/guide|\/fr\/guides|\/de\/guides)[^<]*)<\/loc>/g)) {
    if (!GUIDE_ROUTES.includes(m[1])) warn(`${m[1]} è nella sitemap ma la guida non esiste`);
  }
  for (const r of GUIDE_ROUTES) if (!llms.includes(`https://searunner.it${r})`)) warn(`manca in public/llms.txt la riga di ${r}`);
}

// toglie dal modello i meta "di riserva" (quelli con data-rh="true") e il titolo:
// ogni pagina mette i suoi, presi da react-helmet
const baseHead = template
  .replace(/<title>[\s\S]*?<\/title>/, '')
  .replace(/^\s*<meta[^>]*data-rh="true"[^>]*\/>\s*$/gm, '');

let count = 0;
for (const url of ROUTES) {
  const { html, helmet } = render(url);
  if (!html || !helmet) throw new Error(`Prerender vuoto per ${url}`);
  const head = [
    helmet.title.toString(),
    helmet.meta.toString(),
    helmet.link.toString(),
    helmet.script.toString(),
  ].join('\n    ');
  const lang = PAGE_LANGS.find(l => l.prefix && (url === l.prefix || url.startsWith(`${l.prefix}/`)))?.code || 'en';
  const page = baseHead
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  // "Prezzi e informazioni" non va in dist: la serve api/prices.js, che aggiorna i prezzi a ogni lettura
  // (un file in dist/prices avrebbe la precedenza e mostrerebbe i prezzi vecchi)
  if (/^(\/\w\w)?\/prices$/.test(url)) {
    mkdirSync(resolve(root, 'prerendered'), { recursive: true });
    writeFileSync(resolve(root, 'prerendered', `prices-${lang}.html`), page);
    count++;
    continue;
  }
  const out = url === '/' ? resolve(dist, 'index.html') : resolve(dist, `.${url}`, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page);
  count++;
}

// pagine non preparate (privacy, conferma, tour inesistenti) e pagina 404:
// usano il modello "vuoto" di prima, così non mostrano per un attimo il testo della home
writeFileSync(resolve(dist, 'shell.html'), template);
writeFileSync(resolve(dist, '404.html'), template);
rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerender: ${count} pagine pronte.`);
