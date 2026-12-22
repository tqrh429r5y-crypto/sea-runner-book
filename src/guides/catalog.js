// ============ ELENCO "LEGGERO" DELLE GUIDE (per il sito normale) ============
// Solo slug e traduzioni di ogni guida: serve al selettore della lingua e al link nel piè di pagina.
// Tutto il resto delle guide (pagine, foto, testi) sta in src/guides/index.js e GuidePages.jsx,
// che il browser scarica solo quando si apre una guida (così home, barca e tour restano leggere).
// Stesse regole di src/guides/index.js: una guida esiste se è nell'elenco della lingua e il suo JSON ha lo stesso slug.
import EN from './en/index.js';
import IT from './it/index.js';
import FR from './fr/index.js';
import DE from './de/index.js';
import { GUIDE_LANGS, GUIDE_NO_HUB, GUIDE_BASE, guidePath, parseGuidePath } from './paths.js';

export { GUIDE_LANGS, GUIDE_BASE, guidePath, parseGuidePath };

const ORDERS = { en: EN, it: IT, fr: FR, de: DE };
const key = (lang, slug) => `./${lang}/${slug}.json`;
// "<file>.json?guide-key" = solo { slug, translationOf } (plugin "guide-meta" in vite.config.js)
const KEYS = import.meta.glob('./*/*.json', { eager: true, query: '?guide-key', import: 'default' });

const BY_LANG = Object.fromEntries(GUIDE_LANGS.map(lang => [lang, (ORDERS[lang] || [])
  .filter(slug => KEYS[key(lang, slug)]?.slug === slug)
  .map(slug => ({ ...KEYS[key(lang, slug)], lang }))]));

const getGuides = (lang) => BY_LANG[lang] || [];
export const hasGuides = (lang) => getGuides(lang).length > 0;
// lingue che hanno anche la pagina elenco delle guide
export const hasGuideHub = (lang) => hasGuides(lang) && !GUIDE_NO_HUB.includes(lang);
export function getGuide(lang, slug) {
  return getGuides(lang).find(g => g.slug === slug) || null;
}
const guideKey = (g) => (g.lang === 'en' ? g.slug : g.translationOf || g.slug);
export function guideInLang(g, lang) {
  if (!g) return null;
  if (g.lang === lang) return g;
  return getGuides(lang).find(x => guideKey(x) === guideKey(g)) || null;
}
