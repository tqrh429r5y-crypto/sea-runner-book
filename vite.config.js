import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// dopo la build copia index.html in 404.html.
// Vercel usa 404.html per gli indirizzi che non esistono (codice 404 vero):
// così si carica comunque il sito e React mostra la pagina "Page not found".
const copy404 = () => ({
  name: 'copy-404',
  closeBundle() {
    const out = resolve(__dirname, 'dist')
    copyFileSync(resolve(out, 'index.html'), resolve(out, '404.html'))
  },
})

// guide (src/guides): "<file>.json?guide-meta" = solo i dati brevi della guida (titolo, riassunto, foto...).
// Così il sito carica subito le card di tutte le guide, ma il testo completo di una guida solo quando la si apre.
const GUIDE_META_FIELDS = ['slug', 'translationOf', 'category', 'title', 'seoTitle', 'metaDescription', 'excerpt', 'readMinutes', 'updated', 'published', 'heroImage', 'heroAlt']
const guideMeta = () => ({
  name: 'guide-meta',
  enforce: 'pre',
  load(id) {
    // "?guide-key" = solo slug e traduzione (elenco leggero del sito normale, src/guides/catalog.js)
    const q = id.endsWith('.json?guide-meta') ? '?guide-meta' : id.endsWith('.json?guide-key') ? '?guide-key' : null
    if (!q) return null
    const file = id.slice(0, -q.length)
    this.addWatchFile(file)
    const data = JSON.parse(readFileSync(file, 'utf8'))
    const fields = q === '?guide-key' ? ['slug', 'translationOf'] : GUIDE_META_FIELDS
    return JSON.stringify(Object.fromEntries(fields.map(k => [k, data[k]])))
  },
})

export default defineConfig({
  plugins: [guideMeta(), react(), copy404()],
  // solo per il prerender (vite build --ssr): include queste librerie nel pacchetto,
  // altrimenti Node non le legge (sono in un formato vecchio). Non cambia nulla per il browser.
  ssr: { noExternal: ['react-helmet-async', 'lucide-react'] },
})
