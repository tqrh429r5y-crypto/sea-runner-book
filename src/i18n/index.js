// ============ LINGUE DEL SITO ============
// Il sito esiste in più lingue con indirizzi separati:
//   inglese  → searunner.it/...      (lingua principale, nessun prefisso)
//   italiano → searunner.it/it/...
//   francese → searunner.it/fr/...
//   tedesco  → searunner.it/de/...  (solo alcune pagine: vedi "missing" in LANGS)
// Per aggiungere un'altra lingua: nuovo file (es. es.js), una riga in LANGS, rotte in vercel.json, pagine nella sitemap.
//
// I testi stanno in un file per lingua (en.js, it.js, ...) con le STESSE chiavi.
// Se in una lingua manca un testo, si usa quello inglese (così il sito non si rompe mai).
//
// IMPORTANTE: le email delle richieste a Sea Runner restano SEMPRE in inglese,
// qualunque sia la lingua del sito (nel codice si usano i dati originali dei tour, non quelli tradotti).
import { useLocation } from 'react-router-dom';
import en from './en.js';
import it from './it.js';
import fr from './fr.js';
import de from './de.js';
import prices from './prices.js';

export const LANGS = {
  en: { prefix: '', label: 'EN', name: 'English', htmlLang: 'en', locale: 'en-GB', ogLocale: 'en_US', formLang: 'EN' },
  it: { prefix: '/it', label: 'IT', name: 'Italiano', htmlLang: 'it', locale: 'it-IT', ogLocale: 'it_IT', formLang: 'IT' },
  fr: { prefix: '/fr', label: 'FR', name: 'Français', htmlLang: 'fr', locale: 'fr-FR', ogLocale: 'fr_FR', formLang: 'FR' },
  // tedesco: missing = pagine che non esistono in tedesco (i link portano alla versione inglese).
  // formLang EN: a bordo si parla inglese, italiano e francese, quindi il modulo parte dall'inglese.
  de: { prefix: '/de', label: 'DE', name: 'Deutsch', htmlLang: 'de', locale: 'de-DE', ogLocale: 'de_DE', formLang: 'EN', missing: ['/boat', '/about', '/prices', '/privacy'] },
};

// prices: testi della pagina "Prezzi e informazioni" (in tedesco la pagina non c'è: rimanda all'inglese)
const DICTS = { en: { ...en, prices: prices.en }, it: { ...it, prices: prices.it }, fr: { ...fr, prices: prices.fr }, de };

export const DEFAULT_LANG = 'en';
export const LANG_CODES = Object.keys(LANGS);

// lingua dell'indirizzo: /it/... → 'it', tutto il resto → inglese
export function getLangFromPath(pathname = '/') {
  for (const code of LANG_CODES) {
    const pre = LANGS[code].prefix;
    if (pre && (pathname === pre || pathname.startsWith(pre + '/'))) return code;
  }
  return DEFAULT_LANG;
}

// toglie il prefisso della lingua: /it/booking/sunset → /booking/sunset
export function stripLang(pathname = '/') {
  const pre = LANGS[getLangFromPath(pathname)].prefix;
  if (!pre) return pathname;
  return pathname.slice(pre.length) || '/';
}

// la pagina (indirizzo senza prefisso) esiste in questa lingua?
export function langHasPage(code, path = '/') {
  return !(LANGS[code]?.missing || []).includes(path.replace(/[?#].*$/, ''));
}

// aggiunge il prefisso della lingua (se la pagina in quella lingua non esiste, resta quella inglese): ('/booking', 'it') → '/it/booking' · ('/#faq', 'it') → '/it#faq'
export function localizePath(path, code) {
  const pre = LANGS[code]?.prefix || '';
  if (!pre || !langHasPage(code, path)) return path;
  const m = path.match(/^([^?#]*)(.*)$/);
  const base = m[1] || '/';
  return (base === '/' ? pre : pre + base) + m[2];
}

// lo stesso indirizzo in un'altra lingua (per il selettore EN / IT)
export function switchLangPath(pathname, search, hash, code) {
  const base = stripLang(pathname);
  if (!langHasPage(code, base)) return LANGS[code].prefix; // pagina che manca in quella lingua → la sua home
  return localizePath(base + (search || '') + (hash || ''), code);
}

export function translate(code, key, ...args) {
  let v = DICTS[code]?.[key];
  if (v === undefined) v = DICTS[DEFAULT_LANG][key];
  if (v === undefined) return key;
  return typeof v === 'function' ? v(...args) : v;
}

// testi del tour nella lingua scelta (solo per MOSTRARLI: prezzi, slot e logica restano quelli originali)
export function localizeTour(tour, code) {
  if (!tour) return tour;
  const tr = DICTS[code]?.tours?.[tour.id];
  if (!tr) return tour;
  const { itineraryOptions: optTr, timeOfDay: todTr, ...rest } = tr;
  return {
    ...tour,
    ...rest,
    itineraryOptions: tour.itineraryOptions?.map(o => ({ ...o, ...(optTr?.[o.id] || {}) })),
    timeOfDay: tour.timeOfDay?.map(td => ({ ...td, ...(todTr?.[td.id] || {}) })),
  };
}

export function useLang() {
  const { pathname } = useLocation();
  const lang = getLangFromPath(pathname);
  return {
    lang,
    ...LANGS[lang],
    t: (key, ...args) => translate(lang, key, ...args),
    p: (path) => localizePath(path, lang),
    tr: (tour) => localizeTour(tour, lang),
  };
}
