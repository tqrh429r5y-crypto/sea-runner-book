// ============ INDIRIZZI DELLE GUIDE (per lingua) ============
// File senza dipendenze: lo usano sia il sito (src/guides/index.js) sia gli script di Node
// (scripts/guides-data.mjs → sitemap, vercel.json, llms.txt, prerender).
//   inglese  → /guides            e /guides/<slug-inglese>
//   italiano → /it/guide          e /it/guide/<slug-italiano>
//   francese → /fr/guides         e /fr/guides/<slug-francese>
// Una lingua senza guide (elenco vuoto in src/guides/<lingua>/index.js) non ha pagine né link.
export const GUIDE_LANGS = ['en', 'it', 'fr'];
export const GUIDE_BASE = { en: '/guides', it: '/it/guide', fr: '/fr/guides' };

export function guidePath(lang, slug) {
  return slug ? `${GUIDE_BASE[lang]}/${slug}` : GUIDE_BASE[lang];
}

// '/it/guide/xxx' → { lang: 'it', slug: 'xxx' } · '/guides' → { lang: 'en', slug: null } · altro → null
export function parseGuidePath(pathname = '') {
  const path = pathname.replace(/[?#].*$/, '').replace(/\/+$/, '') || '/';
  for (const lang of GUIDE_LANGS) {
    const base = GUIDE_BASE[lang];
    if (path === base) return { lang, slug: null };
    if (path.startsWith(base + '/')) {
      const slug = path.slice(base.length + 1);
      if (slug && !slug.includes('/')) return { lang, slug };
    }
  }
  return null;
}
