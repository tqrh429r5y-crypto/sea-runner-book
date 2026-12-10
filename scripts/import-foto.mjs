// Importa le foto vere di Luca nelle guide.
// Uso: node scripts/import-foto.mjs [cartella-foto]   (predefinita: ../work/guide/foto)
// La cartella contiene i file WebP ottimizzati (grande + "-800") e catalogo.json:
//   { photos: [{ key, file, small, w, h, place, caption{en,it,fr}, alt{en,it,fr}, faces, ... }],
//     plan: { <slug inglese>: { hero, gallery[] } } }
// Copia i file in public/img/guides/luca/ e scrive src/guides/foto-luca.js
// (LUCA_IMAGES, LUCA_HERO, LUCA_GALLERY), che src/guides/images.js unisce alle foto esistenti.
// Regola: una foto con volti riconoscibili (faces: "yes") non fa da foto principale se c'è un'alternativa
// tra le foto della stessa guida (senza ripetere la foto principale di un'altra guida); la foto con i volti
// passa in testa alla galleria. Se non c'è alternativa resta la foto principale di prima (src/guides/images.js).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.resolve(process.argv[2] || path.join(root, '..', 'work', 'guide', 'foto'));
const destDir = path.join(root, 'public', 'img', 'guides', 'luca');
const outFile = path.join(root, 'src', 'guides', 'foto-luca.js');

const cat = JSON.parse(fs.readFileSync(path.join(src, 'catalogo.json'), 'utf8'));

// misure di un file WebP leggendo l'intestazione (VP8, VP8L, VP8X)
function webpSize(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') throw new Error(`non è un WebP: ${file}`);
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (chunk === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
  }
  if (chunk === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  throw new Error(`WebP sconosciuto: ${file}`);
}

fs.mkdirSync(destDir, { recursive: true });
const images = {};
for (const ph of cat.photos) {
  for (const f of [ph.file, ph.small].filter(Boolean)) fs.copyFileSync(path.join(src, f), path.join(destDir, f));
  const [w, h] = webpSize(path.join(src, ph.file));
  const entry = { src: `/img/guides/luca/${ph.file}`, w, h };
  if (ph.small) {
    const [sw] = webpSize(path.join(src, ph.small));
    entry.small = `/img/guides/luca/${ph.small}`;
    entry.smallW = sw;
  }
  entry.caption = ph.caption;
  entry.alt = ph.alt;
  if (ph.faces && ph.faces !== 'no') entry.faces = ph.faces;
  images[ph.key] = entry;
}

const hero = {};
const gallery = {};
const swaps = [];
const planned = new Set(Object.values(cat.plan || {}).map(pl => pl.hero));
for (const [slug, plan] of Object.entries(cat.plan || {})) {
  let h = plan.hero;
  let g = [...(plan.gallery || [])].filter(k => images[k]);
  // le altre foto adatte a questa guida secondo il catalogo (best_for)
  const extra = cat.photos.filter(ph => (ph.best_for || []).includes(slug) && ph.key !== h && !g.includes(ph.key)).map(ph => ph.key);
  if (images[h]?.faces === 'yes') {
    // alternativa: una foto della guida senza volti (prima "no", poi "partial") che non sia già la foto principale di un'altra guida
    const cands = [...g, ...extra].filter(k => !planned.has(k));
    const alt = cands.find(k => !images[k].faces) || cands.find(k => images[k].faces !== 'yes');
    g = [h, ...g.filter(k => k !== alt)];
    if (alt) { swaps.push(`${slug}: ${h} → ${alt}`); h = alt; planned.add(alt); }
    else { swaps.push(`${slug}: ${h} → nessuna foto di Luca adatta, resta la foto principale di prima`); h = null; }
  }
  if (h && images[h]) hero[slug] = h;
  // in coda le altre foto adatte, se servono più foto
  gallery[slug] = [...g, ...extra.filter(k => k !== h && !g.includes(k))];
}

const header = `// FILE GENERATO da scripts/import-foto.mjs (non modificare a mano: rilanciare lo script).
// Foto vere di Luca (Sea Runner): ${Object.keys(images).length} foto in public/img/guides/luca/.
// LUCA_IMAGES: stesse voci di GUIDE_IMAGES (src, small, w, h, alt e caption per lingua; faces = volti visibili).
// LUCA_HERO / LUCA_GALLERY: foto principale e galleria di ogni guida (per slug inglese).
`;
const body = `${header}
export const LUCA_IMAGES = ${JSON.stringify(images, null, 2)};

export const LUCA_HERO = ${JSON.stringify(hero, null, 2)};

export const LUCA_GALLERY = ${JSON.stringify(gallery, null, 2)};
`;
fs.writeFileSync(outFile, body);
console.log(`${Object.keys(images).length} foto copiate in ${path.relative(root, destDir)}/`);
console.log(`${path.relative(root, outFile)}: ${Object.keys(hero).length} foto principali, ${Object.keys(gallery).length} gallerie`);
if (swaps.length) console.log(`foto principali con volti sostituite:\n  ${swaps.join('\n  ')}`);
