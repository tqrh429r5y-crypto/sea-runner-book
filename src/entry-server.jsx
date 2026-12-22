// ============ PRERENDER (solo in fase di build) ============
// Usato da scripts/prerender.mjs: disegna una pagina del sito in HTML "già pieno",
// così Google, Bing e le anteprime di WhatsApp leggono testo, titolo e foto senza aspettare il JavaScript.
// Nel browser non viene mai usato: lì il sito parte da src/main.jsx come sempre.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes, registerGuidePages } from './App.jsx';
import { LANGS, LANG_CODES, langHasPage } from './i18n/index.js';
import * as GuidePages from './guides/GuidePages.jsx';
// nel prerender le pagine delle guide servono subito (nel browser invece si scaricano solo quando si apre una guida)
registerGuidePages(GuidePages);

export function render(url) {
  const helmetContext = {};
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes helmetContext={helmetContext} />
    </StaticRouter>
  );
  return { html, helmet: helmetContext.helmet };
}

// indirizzi delle guide in tutte le lingue che ne hanno (/guides, /it/guide, /fr/guides + una pagina per guida):
// il prerender li prepara tutti in automatico (presi dagli elenchi src/guides/<lingua>/index.js)
import { GUIDE_LANGS, getGuides, guidePath, hasGuideHub } from './guides/index.js';
export const GUIDE_ROUTES = GUIDE_LANGS.flatMap(lang => {
  const list = getGuides(lang);
  return list.length ? [...(hasGuideHub(lang) ? [guidePath(lang)] : []), ...list.map(g => guidePath(lang, g.slug))] : [];
});

// per lo script del prerender: prefissi delle lingue e pagine che esistono in ognuna
export const PAGE_LANGS = LANG_CODES.map(code => ({ code, prefix: LANGS[code].prefix, has: (path) => langHasPage(code, path) }));
