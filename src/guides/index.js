// ============ GUIDE (sezioni /guides, /it/guide, /fr/guides) ============
// Gli articoli sono file JSON in src/guides/<lingua>/ (en, it, fr), stesso formato in tutte le lingue.
// Le traduzioni hanno uno slug tradotto e il campo "translationOf" = slug della guida inglese.
// Per aggiungere una guida: copiare il file JSON nella cartella della lingua, aggiungere lo slug in
// src/guides/<lingua>/index.js e lanciare "npm run guides:sync" (sitemap.xml, vercel.json e llms.txt si aggiornano da soli;
// la build avvisa se qualcosa non torna — vedi scripts/prerender.mjs).
//
// Velocità: nel sito "normale" entrano solo i dati brevi di ogni guida (titolo, riassunto, foto...);
// il testo completo di una guida si scarica solo quando la si apre (così la home non diventa più pesante).
// Nel prerender (SSR) invece si leggono subito i testi completi, così l'HTML preparato contiene tutto.
import EN from './en/index.js';
import IT from './it/index.js';
import FR from './fr/index.js';
import DE from './de/index.js';
import { GUIDE_LANGS, GUIDE_NO_HUB, GUIDE_BASE, guidePath, parseGuidePath } from './paths.js';

export { GUIDE_LANGS, GUIDE_BASE, guidePath, parseGuidePath };

const ORDERS = { en: EN, it: IT, fr: FR, de: DE };
const key = (lang, slug) => `./${lang}/${slug}.json`;
// dati brevi (solo alcuni campi del JSON: vedi il plugin "guide-meta" in vite.config.js)
const META = import.meta.glob('./*/*.json', { eager: true, query: '?guide-meta', import: 'default' });
// testo completo: subito nel prerender, su richiesta nel browser
const FULL = import.meta.env.SSR ? import.meta.glob('./*/*.json', { eager: true, import: 'default' }) : {};
const LAZY = import.meta.env.SSR ? {} : import.meta.glob('./*/*.json', { import: 'default' });

// guide pubblicate, per lingua (ognuna con "lang" aggiunto)
export const GUIDES_BY_LANG = Object.fromEntries(GUIDE_LANGS.map(lang => [lang, (ORDERS[lang] || [])
  .filter(slug => {
    const ok = META[key(lang, slug)]?.slug === slug;
    if (!ok) console.warn(`[guides] ${lang}/${slug}: file src/guides/${lang}/${slug}.json mancante o con slug diverso`);
    return ok;
  })
  .map(slug => ({ ...META[key(lang, slug)], lang }))]));

export const GUIDES = GUIDES_BY_LANG.en;
export const getGuides = (lang) => GUIDES_BY_LANG[lang] || [];
// lingue che hanno almeno una guida (solo queste hanno la pagina elenco e il link nel piè di pagina)
export const hasGuides = (lang) => getGuides(lang).length > 0;
// lingue che hanno anche la pagina elenco delle guide
export const hasGuideHub = (lang) => hasGuides(lang) && !GUIDE_NO_HUB.includes(lang);

// dati brevi di una guida (per card, titolo, meta)
export function getGuide(lang, slug) {
  return getGuides(lang).find(g => g.slug === slug) || null;
}
// "chiave" comune a tutte le traduzioni di una guida = slug inglese
export const guideKey = (g) => (g.lang === 'en' ? g.slug : g.translationOf || g.slug);
// la stessa guida in un'altra lingua (o null)
export function guideInLang(g, lang) {
  if (!g) return null;
  if (g.lang === lang) return g;
  return getGuides(lang).find(x => guideKey(x) === guideKey(g)) || null;
}
// tutte le versioni di una guida: [{ lang, guide }] (nell'ordine en, it, fr)
export function guideVersions(g) {
  return GUIDE_LANGS.map(lang => ({ lang, guide: guideInLang(g, lang) })).filter(v => v.guide);
}
// guida indicata con lo slug inglese O con lo slug della lingua (relatedGuides, link nei testi) → versione nella lingua
export function resolveGuide(lang, ref) {
  return getGuide(lang, ref) || getGuides(lang).find(x => guideKey(x) === ref) || null;
}

// guida completa, se già scaricata (sempre, nel prerender)
const loaded = {};
for (const [path, g] of Object.entries(FULL)) loaded[path] = g;
export function getLoadedGuide(lang, slug) {
  return loaded[key(lang, slug)] || null;
}
export function loadGuide(lang, slug) {
  const k = key(lang, slug);
  if (loaded[k]) return Promise.resolve(loaded[k]);
  const fn = getGuide(lang, slug) && LAZY[k];
  if (!fn) return Promise.resolve(null);
  return fn().then(g => (loaded[k] = g));
}
// usato da src/main.jsx: se si apre direttamente una guida, scarica il testo prima di disegnare la pagina
// (così la pagina già pronta dal prerender viene sostituita da una identica, senza "buchi")
export function preloadGuideForPath(pathname) {
  const m = parseGuidePath(pathname);
  return m?.slug ? loadGuide(m.lang, m.slug).catch(() => null) : Promise.resolve();
}

// foto: vedi src/guides/images.js (mappa slug → foto: HERO_BY_SLUG)
import { GUIDE_IMAGES, HERO_BY_SLUG, GALLERY_BY_SLUG, guideImage, heroKeyFor, imageAlt, imageCaption, ogImageFor, TOUR_PHOTOS, tourPhotoKey, planGuidePhotos } from './images.js';
export { GUIDE_IMAGES, HERO_BY_SLUG, GALLERY_BY_SLUG, guideImage, imageAlt, imageCaption, TOUR_PHOTOS, tourPhotoKey, planGuidePhotos };
export const guideHeroKey = (g) => heroKeyFor(guideKey(g), g.heroImage);
export const guideOgImage = (g) => ogImageFor(guideHeroKey(g));

// tour id (come in initialTours) → indirizzo della pagina del tour (senza prefisso di lingua)
export const TOUR_PATHS = {
  'cinque-terre': '/booking/cinque-terre',
  'golfo-poeti': '/booking/golfo-dei-poeti',
  'portofino': '/booking/portofino',
  'half-day-choice': '/booking/half-day',
  'sunset': '/booking/sunset',
  'custom': '/booking/tailored',
};

// "2026-12-09" → "9 December 2026" / "9 dicembre 2026" / "9 décembre 2026" (senza dipendere dal fuso orario)
const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  it: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
};
export function formatGuideDate(iso, lang = 'en') {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  if (!m) return iso || '';
  const day = Number(m[3]);
  const dayTxt = lang === 'fr' && day === 1 ? '1er' : lang === 'de' ? `${day}.` : String(day);
  return `${dayTxt} ${(MONTHS[lang] || MONTHS.en)[Number(m[2]) - 1]} ${m[1]}`;
}

// testo semplice (senza **grassetto** e [link](...)) per i dati strutturati
export function plainText(s = '') {
  return s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
}
