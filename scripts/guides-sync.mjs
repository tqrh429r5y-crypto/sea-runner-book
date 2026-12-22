// ============ AGGIORNA SITEMAP, VERCEL E LLMS PER LE GUIDE ============
// Uso: npm run guides:sync   (dopo aver aggiunto o tolto una guida, in qualsiasi lingua)
// Riscrive SOLO le parti delle guide:
//   public/sitemap.xml → il blocco "<!-- GUIDE" fino a </urlset> (le guide stanno in fondo)
//   vercel.json        → le rewrite di /guides, /it/guide, /fr/guides (stessa posizione di prima)
//   public/llms.txt    → le sezioni "## Guides (English)" / "## Guide (italiano)" / "## Guides (français)"
// Opzione --dry: mostra cosa cambierebbe senza scrivere niente.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT, loadGuideData, sitemapBlock, vercelRewrites, isGuideRewrite, llmsSections } from './guides-data.mjs';

const dry = process.argv.includes('--dry');
const dirArg = process.argv.find(a => a.startsWith('--dir='));
const data = await loadGuideData(dirArg ? resolve(dirArg.slice(6)) : undefined);
const write = (file, text, before) => {
  if (text === before) return console.log(`= ${file} già aggiornato`);
  if (dry) return console.log(`~ ${file} cambierebbe`);
  writeFileSync(resolve(ROOT, file), text);
  console.log(`✓ ${file} aggiornato`);
};

// sitemap
{
  const file = 'public/sitemap.xml';
  const s = readFileSync(resolve(ROOT, file), 'utf8');
  const start = s.indexOf('  <!-- GUIDE');
  const end = s.lastIndexOf('</urlset>');
  const head = start >= 0 ? s.slice(0, start) : s.slice(0, end);
  const block = data.entries.length ? sitemapBlock(data.entries) + '\n' : '';
  write(file, head + block + s.slice(end), s);
}

// vercel.json
{
  const file = 'vercel.json';
  const s = readFileSync(resolve(ROOT, file), 'utf8');
  const cfg = JSON.parse(s);
  const rw = cfg.rewrites || [];
  let at = rw.findIndex(isGuideRewrite);
  const rest = rw.filter(r => !isGuideRewrite(r));
  if (at < 0) at = rest.findIndex(r => r.destination === '/shell.html');
  if (at < 0) at = rest.length;
  // le rewrite verso shell.html vanno dopo quelle delle pagine (altrimenti catturerebbero le guide)
  const pages = vercelRewrites(data.entries, data.langsWithGuides);
  const exact = pages.filter(r => r.destination !== '/shell.html');
  const catchAll = pages.filter(r => r.destination === '/shell.html');
  const merged = [...rest.slice(0, at), ...exact, ...rest.slice(at)];
  merged.push(...catchAll);
  cfg.rewrites = merged;
  write(file, JSON.stringify(cfg, null, 2) + '\n', s);
}

// llms.txt
{
  const file = 'public/llms.txt';
  const s = readFileSync(resolve(ROOT, file), 'utf8');
  const sections = llmsSections(data.byLang, data.langsWithGuides, s);
  // il file è diviso in sezioni "## ...": si tolgono quelle delle guide e si rimettono quelle nuove nello stesso punto
  const isGuideSection = (t) => /^## (Guides \(English\)|Guide \(italiano\)|Guides \(français\)|Reiseführer \(Deutsch\))/.test(t);
  const parts = s.split(/\n(?=## )/);
  const at = parts.findIndex(isGuideSection);
  const kept = parts.filter(t => !isGuideSection(t)).map(t => t.replace(/\n+$/, ''));
  if (sections) kept.splice(at >= 0 ? at : kept.length, 0, sections);
  const out = kept.join('\n\n') + '\n';
  write(file, out, s);
}
