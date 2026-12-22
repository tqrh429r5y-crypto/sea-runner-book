// ============ DATI DELLE GUIDE PER GLI SCRIPT (Node) ============
// Legge gli elenchi src/guides/<lingua>/index.js e i file JSON, e prepara tutto quello che serve a
// sitemap.xml, vercel.json e llms.txt (scripts/guides-sync.mjs li scrive, scripts/prerender.mjs li controlla).
// Stesse regole del sito: indirizzi da src/guides/paths.js, foto da src/guides/images.js.
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { GUIDE_LANGS, GUIDE_BASE, GUIDE_NO_HUB, guidePath } from '../src/guides/paths.js';
import { heroKeyFor, guideImage, imageAlt } from '../src/guides/images.js';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const SITE = 'https://searunner.it';
const HREFLANG = { en: 'en', it: 'it', fr: 'fr', de: 'de' };
const LLMS_TITLE = { en: 'Guides (English)', it: 'Guide (italiano)', fr: 'Guides (français)', de: 'Reiseführer (Deutsch)' };

// dir: cartella delle guide (default src/guides). Restituisce { byLang, routes, entries }
export async function loadGuideData(dir = resolve(ROOT, 'src/guides')) {
  const byLang = {};
  for (const lang of GUIDE_LANGS) {
    const idx = resolve(dir, lang, 'index.js');
    const order = existsSync(idx) ? (await import(pathToFileURL(idx).href + `?t=${Date.now()}`)).default : [];
    byLang[lang] = order.map(slug => {
      const file = resolve(dir, lang, `${slug}.json`);
      if (!existsSync(file)) return null;
      const g = JSON.parse(readFileSync(file, 'utf8'));
      if (g.slug !== slug) return null;
      const key = lang === 'en' ? g.slug : (g.translationOf || g.slug);
      return { ...g, lang, key, path: guidePath(lang, g.slug) };
    }).filter(Boolean);
  }
  const langsWithGuides = GUIDE_LANGS.filter(l => byLang[l].length);
  // una voce per ogni pagina: { path, lang, alternates: [{ hreflang, href }], lastmod, image, title, description, guide }
  const entries = [];
  const altList = (versions) => {
    const list = versions.map(v => ({ hreflang: HREFLANG[v.lang], href: SITE + v.path }));
    const en = versions.find(v => v.lang === 'en') || versions[0];
    return [...list, { hreflang: 'x-default', href: SITE + en.path }];
  };
  const hubVersions = langsWithGuides.filter(l => !GUIDE_NO_HUB.includes(l)).map(l => ({ lang: l, path: guidePath(l) }));
  for (const lang of langsWithGuides) {
    const list = byLang[lang];
    const lastmod = list.map(g => g.updated).filter(Boolean).sort().pop();
    if (!GUIDE_NO_HUB.includes(lang)) entries.push({ path: guidePath(lang), lang, hub: true, alternates: altList(hubVersions), lastmod });
    for (const g of list) {
      const versions = langsWithGuides.map(l => byLang[l].find(x => x.key === g.key)).filter(Boolean);
      const hk = heroKeyFor(g.key, g.heroImage);
      const img = guideImage(hk);
      entries.push({
        path: g.path, lang, alternates: altList(versions), lastmod: g.updated,
        image: { loc: SITE + img.src, title: imageAlt(hk, lang) }, title: g.title, description: g.metaDescription, guide: g,
      });
    }
  }
  return { byLang, langsWithGuides, entries, routes: entries.map(e => e.path) };
}

const esc = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// blocco della sitemap (stesso stile delle altre pagine: xhtml:link per ogni lingua + x-default)
export function sitemapBlock(entries) {
  const out = ['  <!-- GUIDE (generato da: npm run guides:sync — non modificare a mano) -->'];
  for (const e of entries) {
    out.push('  <url>');
    out.push(`    <loc>${SITE}${e.path}</loc>`);
    for (const a of e.alternates) out.push(`    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`);
    if (e.lastmod) out.push(`    <lastmod>${e.lastmod}</lastmod>`);
    out.push(`    <changefreq>${e.hub ? 'weekly' : 'monthly'}</changefreq>`);
    out.push('    <priority>0.6</priority>');
    if (e.image) {
      out.push('    <image:image>');
      out.push(`      <image:loc>${e.image.loc}</image:loc>`);
      out.push(`      <image:title>${esc(e.image.title)}</image:title>`);
      out.push('    </image:image>');
    }
    out.push('  </url>');
    out.push('');
  }
  return out.join('\n');
}

// rewrite di vercel.json: una per pagina + "tutto il resto" della sezione → shell.html (come le altre sezioni)
export function vercelRewrites(entries, langsWithGuides) {
  return [
    ...entries.map(e => ({ source: e.path, destination: `${e.path}/index.html` })),
    ...langsWithGuides.map(l => ({ source: `${GUIDE_BASE[l]}/:path*`, destination: '/shell.html' })),
  ];
}
export const isGuideRewrite = (r) => GUIDE_LANGS.some(l => r.source === GUIDE_BASE[l] || r.source.startsWith(GUIDE_BASE[l] + '/'));

// righe di llms.txt: una sezione per lingua. Se una riga per quell'indirizzo esiste già, si tiene il testo scritto a mano.
export function llmsSections(byLang, langsWithGuides, oldText = '') {
  const old = {};
  for (const line of oldText.split('\n')) {
    const m = /\]\((https:\/\/searunner\.it[^)]+)\)/.exec(line);
    if (m && line.startsWith('- ')) old[m[1]] = line;
  }
  const intro = {
    en: 'Practical local guides by Captain Marco and Paola',
    it: 'Guide locali pratiche di Capitan Marco e Paola',
    fr: 'Guides locaux pratiques du capitaine Marco et de Paola',
    de: 'Lokale Tipps von Kapitän Marco und Paola',
  };
  const all = { en: 'all guides', it: 'tutte le guide', fr: 'tous les guides' };
  return langsWithGuides.map(lang => [
    `## ${LLMS_TITLE[lang]}`,
    GUIDE_NO_HUB.includes(lang) ? intro[lang] : `${intro[lang]}: [${all[lang]}](${SITE}${guidePath(lang)})`,
    ...byLang[lang].map(g => old[SITE + g.path] || `- [${g.title}](${SITE}${g.path}): ${g.metaDescription}`),
  ].join('\n')).join('\n\n');
}
