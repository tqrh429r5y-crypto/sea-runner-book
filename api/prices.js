// /api/prices.js — serve la pagina "Prezzi e informazioni" (/prices, /it/prices, /fr/prices)
// La pagina è quella già pronta (prerendered/prices-<lingua>.html, creata da scripts/prerender.mjs): qui si aggiornano solo i prezzi,
// letti dai prezzi base della dashboard (tabella tours di Supabase). Così sono giusti anche per chi
// non usa JavaScript, come Google e le IA. Tutti ricevono la stessa pagina.
// Se il database non risponde si usano i prezzi scritti nel codice al momento della pubblicazione.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const SUPABASE_URL = 'https://pmumkqnozzplstyayoyg.supabase.co';
// anon key: pubblica per design (è la stessa usata in src/App.jsx)
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBtdW1rcW5venpwbHN0eWF5b3lnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3NzMxOTgsImV4cCI6MjA5MjM0OTE5OH0.kXbtEw056YEHQAIQNKyrUMKv32T52wfQ-8Np144pHWg';

const LOCALES = { en: 'en-GB', it: 'it-IT', fr: 'fr-FR' }; // come in src/i18n/index.js

export default async function handler(req, res) {
  const lang = Object.hasOwn(LOCALES, req.query.lang) ? req.query.lang : 'en';
  let html = readFileSync(join(process.cwd(), 'prerendered', `prices-${lang}.html`), 'utf8');
  let fresh = false;
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/tours?select=id,base_price`, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      signal: AbortSignal.timeout(3000),
    });
    const rows = response.ok ? await response.json() : [];
    const price = Object.fromEntries(rows.filter(r => Number(r.base_price) > 0).map(r => [r.id, Number(r.base_price)]));
    fresh = Object.keys(price).length > 0;
    const format = new Intl.NumberFormat(LOCALES[lang], { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' });
    html = html.replace(/(<span data-price="([^"]+)">)[^<]*(<\/span>)/g, (all, open, id, close) => (price[id] ? open + format.format(price[id]) + close : all));
  } catch {
    // database lento o fermo: resta la pagina già pronta
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // copia tenuta da Vercel: 10 minuti se i prezzi sono freschi, 1 minuto se il database non ha risposto
  res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${fresh ? 600 : 60}`);
  res.status(200).send(html);
}
