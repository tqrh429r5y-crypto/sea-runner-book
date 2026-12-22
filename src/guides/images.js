// ============ FOTO DELLE GUIDE ============
// File senza dipendenze: lo usano il sito (src/guides/index.js) e gli script di Node (sitemap: foto di ogni guida).
// ============ FOTO ============
// Solo foto vere, senza scritte. Le foto dei tour (cinque-terre.webp, golfo-poeti.webp...) sono collage con
// scritte grandi ("Full day Tour..."): sembrano pubblicità, quindi NON si usano nelle guide.
// I singoli pannelli dei collage sono stati ritagliati (senza scritte né bordi) in public/img/guides/*.webp, formato 4:5.
// pos = punto della foto da tenere al centro quando viene tagliata (object-position);
// caption = didascalia sotto la foto (nomi di luoghi: testo unico; altrimenti { en, it, fr }: vedi imageCaption); alt per lingua.
// misure reali dei file ritagliati (per width/height: niente salti di pagina)
const CROP_SIZES = {
  'cinque-terre-aerial': [544, 680], 'cinque-terre-cliffs': [536, 670], 'cinque-terre-harbour': [547, 684],
  'gulf-cliffs': [536, 670], 'hidden-cove': [542, 678], 'manarola': [538, 672], 'portofino-coast': [541, 676],
  'portofino-villa': [539, 674], 'portovenere-sunset': [559, 699], 'riomaggiore': [536, 670], 'san-fruttuoso': [537, 671],
  'seaside-beach': [536, 670], 'sunset-aperitif': [560, 700], 'tellaro': [536, 670], 'tino-lighthouse': [559, 699],
  'vernazza': [544, 680], 'village-cove': [540, 675],
};
import { LUCA_IMAGES, LUCA_HERO, LUCA_GALLERY } from './foto-luca.js';
const crop = (name, alt, extra = {}) => ({ src: `/img/guides/${name}.webp`, w: CROP_SIZES[name][0], h: CROP_SIZES[name][1], ...extra, alt });
const BASE_IMAGES = {
  // pannelli ritagliati dai collage dei tour (536×670 circa)
  'vernazza': crop('vernazza', {
    en: 'Vernazza seen from above: the harbour, the breakwater and the colourful houses of the Cinque Terre',
    it: 'Vernazza vista dall’alto: il porticciolo, il molo e le case colorate delle Cinque Terre',
    fr: 'Vernazza vue d’en haut : le petit port, la digue et les maisons colorées des Cinque Terre',
  }, { caption: 'Vernazza · Cinque Terre', pos: '50% 50%' }),
  'manarola': crop('manarola', {
    en: 'Manarola on its cliff above the sea, with bougainvillea in the foreground',
    it: 'Manarola sulla sua scogliera a picco sul mare, con la buganvillea in primo piano',
    fr: 'Manarola sur sa falaise au-dessus de la mer, avec des bougainvilliers au premier plan',
  }, { caption: 'Manarola · Cinque Terre', pos: '50% 35%' }),
  'riomaggiore': crop('riomaggiore', {
    en: 'Riomaggiore harbour with small fishing boats and colourful tower houses',
    it: 'Il porticciolo di Riomaggiore con le barche dei pescatori e le case-torri colorate',
    fr: 'Le petit port de Riomaggiore avec ses barques de pêcheurs et ses maisons-tours colorées',
  }, { caption: 'Riomaggiore · Cinque Terre', pos: '50% 45%' }),
  'cinque-terre-cliffs': crop('cinque-terre-cliffs', {
    en: 'Colourful houses on the cliffs of the Cinque Terre above clear turquoise water, seen from the sea',
    it: 'Case colorate sulle scogliere delle Cinque Terre sopra un’acqua turchese limpida, viste dal mare',
    fr: 'Maisons colorées sur les falaises des Cinque Terre au-dessus d’une eau turquoise, vues de la mer',
  }, { caption: 'Cinque Terre', pos: '50% 30%' }),
  'cinque-terre-harbour': crop('cinque-terre-harbour', {
    en: 'A Cinque Terre village seen from the water, with tower houses above a rocky inlet',
    it: 'Un borgo delle Cinque Terre visto dall’acqua, con le case-torri sopra un’insenatura rocciosa',
    fr: 'Un village des Cinque Terre vu depuis l’eau, maisons-tours au-dessus d’une crique rocheuse',
  }, { caption: 'Cinque Terre', pos: '50% 40%' }),
  'cinque-terre-aerial': crop('cinque-terre-aerial', {
    en: 'Aerial view of a Cinque Terre village on terraced hills above the sea at sunset',
    it: 'Veduta aerea di un borgo delle Cinque Terre sulle colline terrazzate, al tramonto',
    fr: 'Vue aérienne d’un village des Cinque Terre sur les collines en terrasses, au coucher du soleil',
  }, { caption: 'Cinque Terre', pos: '50% 50%' }),
  'hidden-cove': crop('hidden-cove', {
    en: 'A narrow, quiet cove with clear water between green cliffs on the Ligurian coast',
    it: 'Una caletta stretta e tranquilla con acqua limpida tra scogliere verdi sulla costa ligure',
    fr: 'Une crique étroite et tranquille à l’eau claire entre des falaises vertes, sur la côte ligure',
  }, { caption: { en: 'Ligurian coast', it: 'Costa ligure', fr: 'Côte ligure' }, pos: '50% 55%' }),
  'village-cove': crop('village-cove', {
    en: 'A colourful Ligurian village above a small beach and turquoise bay',
    it: 'Un borgo ligure colorato sopra una piccola spiaggia e una baia turchese',
    fr: 'Un village ligure coloré au-dessus d’une petite plage et d’une baie turquoise',
  }, { caption: { en: 'Ligurian coast', it: 'Costa ligure', fr: 'Côte ligure' }, pos: '50% 45%' }),
  'seaside-beach': crop('seaside-beach', {
    en: 'A busy village beach with colourful umbrellas and clear shallow water on the Ligurian coast',
    it: 'Una spiaggia di paese con ombrelloni colorati e acqua bassa e limpida sulla costa ligure',
    fr: 'Une plage de village avec des parasols colorés et une eau claire, sur la côte ligure',
  }, { caption: { en: 'Swimming in Liguria', it: 'Un bagno in Liguria', fr: 'Baignade en Ligurie' }, pos: '50% 50%' }),
  'tellaro': crop('tellaro', {
    en: 'The pink bell tower of the church of San Giorgio in Tellaro above the sea at dusk',
    it: 'Il campanile rosa della chiesa di San Giorgio a Tellaro sul mare, al tramonto',
    fr: 'Le clocher rose de l’église San Giorgio à Tellaro au-dessus de la mer, au crépuscule',
  }, { caption: 'Tellaro · Golfo dei Poeti', pos: '50% 40%' }),
  'gulf-cliffs': crop('gulf-cliffs', {
    en: 'Sheer limestone cliffs dropping into deep blue water in the Gulf of Poets, seen from a boat',
    it: 'Scogliere di calcare a picco sul mare blu nel Golfo dei Poeti, viste dalla barca',
    fr: 'Falaises calcaires plongeant dans une eau bleu profond, golfe des Poètes, vues du bateau',
  }, { caption: { en: 'Gulf of Poets', it: 'Golfo dei Poeti', fr: 'Golfe des Poètes' }, pos: '60% 50%' }),
  'san-fruttuoso': crop('san-fruttuoso', {
    en: 'San Fruttuoso: the Doria tower, the abbey and the small beach in their cove near Portofino',
    it: 'San Fruttuoso: la torre dei Doria, l’abbazia e la piccola spiaggia nella baia vicino a Portofino',
    fr: 'San Fruttuoso : la tour des Doria, l’abbaye et la petite plage dans leur crique près de Portofino',
  }, { caption: 'San Fruttuoso · Portofino', pos: '40% 45%' }),
  'portofino-coast': crop('portofino-coast', {
    en: 'A boat on turquoise water along the green Portofino promontory',
    it: 'Una barca sull’acqua turchese lungo il promontorio verde di Portofino',
    fr: 'Un bateau sur l’eau turquoise le long du promontoire vert de Portofino',
  }, { caption: 'Portofino', pos: '50% 50%' }),
  'portofino-villa': crop('portofino-villa', {
    en: 'A yellow villa on the rocks above clear water on the Portofino coast',
    it: 'Una villa gialla sugli scogli sopra l’acqua limpida della costa di Portofino',
    fr: 'Une villa jaune sur les rochers au-dessus de l’eau claire, côte de Portofino',
  }, { caption: 'Portofino', pos: '50% 40%' }),
  'portovenere-sunset': crop('portovenere-sunset', {
    en: 'Sunset over Portovenere and the church of San Pietro, seen from the wake of a boat',
    it: 'Il tramonto su Portovenere e la chiesa di San Pietro, visti dalla scia della barca',
    fr: 'Coucher de soleil sur Portovenere et l’église San Pietro, vus depuis le sillage du bateau',
  }, { caption: 'Portovenere', pos: '50% 40%' }),
  'sunset-aperitif': crop('sunset-aperitif', {
    en: 'Aperitif on board at sunset, with two glasses and the coast on the horizon',
    it: 'Aperitivo a bordo al tramonto, con due calici e la costa all’orizzonte',
    fr: 'Apéritif à bord au coucher du soleil, deux verres et la côte à l’horizon',
  }, { caption: { en: 'Aperitif on board', it: 'Aperitivo a bordo', fr: 'Apéritif à bord' }, pos: '50% 40%' }),
  'tino-lighthouse': crop('tino-lighthouse', {
    en: 'The lighthouse of Tino island at dusk, seen from the sea in the Gulf of Poets',
    it: 'Il faro dell’isola del Tino al crepuscolo, visto dal mare nel Golfo dei Poeti',
    fr: 'Le phare de l’île du Tino au crépuscule, vu de la mer dans le golfe des Poètes',
  }, { caption: 'Isola del Tino', pos: '60% 50%' }),
  // foto vere della barca (orizzontali, tranne boat-3)
  'boat-1': { src: '/boat-1.webp', small: '/img/guides/boat-1-1000.webp', smallW: 1000, w: 1737, h: 1158, caption: 'Sea Runner · Golfo dei Poeti', pos: '45% 50%', alt: {
    en: 'Sea Runner, a private Cap Camarat 9.0 WA boat, below the cliffs and lighthouse of the Gulf of Poets',
    it: 'Sea Runner, barca privata Cap Camarat 9.0 WA, sotto le scogliere e il faro del Golfo dei Poeti',
    fr: 'Sea Runner, bateau privé Cap Camarat 9.0 WA, sous les falaises et le phare du golfe des Poètes',
  } },
  'boat-2': { src: '/boat-2.webp', w: 1877, h: 1251, caption: 'Sea Runner', pos: '45% 50%', alt: {
    en: 'Sea Runner private boat cruising at speed on the deep blue sea',
    it: 'La barca privata Sea Runner in navigazione sul mare blu',
    fr: 'Le bateau privé Sea Runner naviguant sur la mer bleue',
  } },
  'boat-3': { src: '/boat-3.webp', small: '/img/guides/boat-3-800.webp', smallW: 800, w: 1319, h: 1668, caption: { en: 'Sea Runner · on board', it: 'Sea Runner · a bordo', fr: 'Sea Runner · à bord' }, pos: '50% 45%', alt: {
    en: 'Sea Runner private boat seen from above, with its sun pad and table, sailing on calm water',
    it: 'La barca privata Sea Runner vista dall’alto, con prendisole e tavolo, in navigazione sul mare calmo',
    fr: 'Le bateau privé Sea Runner vu d’en haut, avec son bain de soleil et sa table, sur une mer calme',
  } },
  'sunset-table': { src: '/sunset-table.webp', small: '/img/guides/sunset-table-1000.webp', smallW: 1000, w: 1920, h: 1280, caption: { en: 'Sunset on board', it: 'Tramonto a bordo', fr: 'Coucher de soleil à bord' }, pos: '40% 50%', alt: {
    en: 'A couple sharing local food and wine at the table on board at sunset',
    it: 'Una coppia a tavola a bordo al tramonto, con cibo e vino locali',
    fr: 'Un couple à table à bord au coucher du soleil, avec des plats et du vin locaux',
  } },
};

// Foto vere di Luca (src/guides/foto-luca.js, generato da scripts/import-foto.mjs) PRIMA di tutte le altre:
// quando una foto va scelta "da tutte" (planGuidePhotos) si pesca prima tra queste; i ritagli dei collage restano solo di riserva.
// Prudenza (10/12): le foto con volti di ospiti riconoscibili (faces: "yes") non si usano nelle guide finché Luca non dà l'ok.
const LUCA_SAFE = Object.fromEntries(Object.entries(LUCA_IMAGES).filter(([, v]) => v.faces !== 'yes'));
export const GUIDE_IMAGES = { ...LUCA_SAFE, ...BASE_IMAGES };

// FOTO DI OGNI GUIDA (per slug inglese: vale anche per le traduzioni, tramite "translationOf").
// Sostituisce il campo "heroImage" del JSON (che puntava ai collage dei tour).
//   la-spezia-cruise-port-cinque-terre → vernazza            (il borgo che i crocieristi vogliono vedere)
//   portovenere-boat-tour              → boat-1              (la barca sotto le scogliere del Golfo dei Poeti)
//   la-spezia-boat-tour                → boat-3              (la barca dall'alto: "una giornata in barca da La Spezia")
//   cinque-terre-day-trip-from-tuscany → riomaggiore
//   cinque-terre-without-crowds        → hidden-cove         (caletta tranquilla)
//   cinque-terre-boat-or-train         → cinque-terre-cliffs (i borghi visti dal livello del mare = dalla barca)
//   food-cinque-terre-la-spezia        → sunset-table        (a tavola a bordo)
//   sunset-boat-tour-la-spezia         → portovenere-sunset
//   portofino-by-boat-from-la-spezia   → san-fruttuoso
//   best-time-to-visit-cinque-terre    → manarola
// Una guida non in elenco usa il suo "heroImage" (se è una foto vera), altrimenti boat-1.
const BASE_HERO = {
  'la-spezia-cruise-port-cinque-terre': 'vernazza',
  'portovenere-boat-tour': 'boat-1',
  'la-spezia-boat-tour': 'boat-3',
  'cinque-terre-day-trip-from-tuscany': 'riomaggiore',
  'cinque-terre-without-crowds': 'hidden-cove',
  'cinque-terre-boat-or-train': 'cinque-terre-cliffs',
  'food-cinque-terre-la-spezia': 'sunset-table',
  'sunset-boat-tour-la-spezia': 'portovenere-sunset',
  'portofino-by-boat-from-la-spezia': 'san-fruttuoso',
  'best-time-to-visit-cinque-terre': 'manarola',
  // guide aggiunte il 10/12
  'lerici-boat-tour': 'tellaro',
  'palmaria-island-guide': 'tino-lighthouse',
  'cinque-terre-beaches-by-boat': 'seaside-beach',
  'cinque-terre-parking': 'cinque-terre-harbour',
  'cinque-terre-with-kids': 'village-cove',
  'private-vs-shared-boat-tour-cinque-terre': 'boat-2',
  'which-boat-tour-cinque-terre': 'boat-1',
  'private-boat-proposal-cinque-terre': 'sunset-aperitif',
  'cinque-terre-in-spring': 'cinque-terre-aerial',
  'cinque-terre-in-october': 'gulf-cliffs',
};
// le foto di Luca (piano in catalogo.json) hanno la precedenza; senza piano resta la foto di prima
export const HERO_BY_SLUG = { ...BASE_HERO, ...LUCA_HERO };

export function guideImage(k) {
  return GUIDE_IMAGES[k] || GUIDE_IMAGES['boat-1'];
}
// chiave della foto di una guida, dato lo slug inglese (anche per le traduzioni) e il campo heroImage del JSON
export function heroKeyFor(enSlug, heroImage) {
  return HERO_BY_SLUG[enSlug] || (GUIDE_IMAGES[heroImage] ? heroImage : 'boat-1');
}
// testi in tedesco delle foto usate nell'unica guida tedesca (foto-luca.js è generato da uno script: per questo stanno qui)
const TEXT_DE = {
  'boat-helm-cockpit': { alt: 'Steuerrad, Displays und gepolsterte Sitze eines überdachten Motorboots vor grünen Klippen', caption: 'Der Steuerstand unseres privaten Boots' },
  'captain-at-helm': { alt: 'Kapitän mit weißer Mütze und weißem Hemd am Steuer, Klippen und Meer hinter der Windschutzscheibe', caption: 'Euer Skipper am Steuer' },
  'aperitivo-fruit-stern': { alt: 'Schalen mit Wassermelone, Heidelbeeren und Snacks und eine Flasche Prosecco auf dem Tisch am Heck', caption: 'Frisches Obst und Prosecco vor Anker' },
  'sunset-guests-hats': { alt: 'Zwei Gäste mit Sonnenhüten von hinten am Bug, vor ihnen der Sonnenuntergang über dem Meer', caption: 'Sonnenuntergangstour an den Cinque Terre' },
};
// testo alternativo della foto in una lingua
export function imageAlt(k, lang = 'en') {
  if (lang === 'de' && TEXT_DE[k]) return TEXT_DE[k].alt;
  const a = guideImage(k).alt || {};
  return a[lang] || a.en || '';
}
// foto per le anteprime social (og:image): deve essere orizzontale → se la foto è verticale, boat-1
export function ogImageFor(k) {
  const img = guideImage(k);
  return img.w > img.h ? img : GUIDE_IMAGES['boat-1'];
}

// didascalia di una foto nella lingua della pagina ('' se non c'è)
export function imageCaption(k, lang = 'en') {
  if (lang === 'de' && TEXT_DE[k]) return TEXT_DE[k].caption;
  const c = guideImage(k).caption;
  if (!c) return '';
  return typeof c === 'string' ? c : (c[lang] || c.en || '');
}
const isPortrait = (k) => guideImage(k).h > guideImage(k).w;

// foto vere per i riquadri dei tour (dentro le guide e "tour collegati"), in ordine di preferenza:
// si usa la prima non ancora usata nella pagina (vedi planGuidePhotos)
export const TOUR_PHOTOS = {
  // prima le foto vere di Luca, poi (di riserva) i ritagli dei collage
  'cinque-terre': ['vernazza-from-sea', 'manarola-from-boat-guests', 'riomaggiore-turquoise-water', 'vernazza-castle-rocks', 'vernazza-from-boat-hardtop', 'riomaggiore-from-boat-guests', 'vernazza', 'manarola', 'cinque-terre-cliffs', 'cinque-terre-aerial', 'riomaggiore', 'cinque-terre-harbour'],
  'golfo-poeti': ['portovenere-arpaia-rocks', 'tellaro-san-giorgio-church', 'lerici-castle-dusk', 'palmaria-cliff-grotto', 'fiascherino-cove-arch', 'tino-island-from-palmaria', 'tellaro', 'gulf-cliffs', 'tino-lighthouse', 'portovenere-sunset', 'hidden-cove', 'village-cove'],
  'portofino': ['portofino-harbour-guest', 'cockpit-view-palmaria-cliffs', 'boat-helm-cockpit', 'san-fruttuoso', 'portofino-villa', 'portofino-coast'],
  'half-day-choice': ['riomaggiore-from-boat-guests', 'vernazza-from-boat-hardtop', 'palmaria-swim-stop', 'coast-cliffs-from-bow', 'riomaggiore', 'cinque-terre-harbour', 'cinque-terre-cliffs', 'boat-3'],
  'sunset': ['sunset-guests-hats', 'portovenere-sunset-wake', 'portovenere-san-pietro-dusk', 'sunset-from-bow-tino', 'sunset-champagne-on-board', 'portovenere-sunset', 'tino-lighthouse', 'sunset-aperitif', 'sunset-table'],
  'custom': ['waterfall-turquoise-cove', 'palmaria-swim-stop', 'aperitivo-fruit-stern', 'fiascherino-rock-stack', 'hidden-cove', 'village-cove', 'seaside-beach', 'boat-3'],
};
export function tourPhotoKey(tourId, avoid) {
  const list = (TOUR_PHOTOS[tourId] || []).filter(c => GUIDE_IMAGES[c]).concat('boat-2');
  return list.find(k => k !== avoid) || list[0];
}

// ============ FOTO DENTRO L'ARTICOLO ============
// Galleria di ogni guida (per slug inglese, vale anche per le traduzioni): foto messe tra un paragrafo e l'altro
// (dopo il 2°, 4°, 6°... paragrafo). Mai la foto della guida; mai la stessa foto due volte nella pagina
// (se una foto è già usata da un riquadro tour, si passa alla successiva; se finiscono, si pesca da tutte le altre).
const BASE_GALLERY = {
  'la-spezia-cruise-port-cinque-terre': ['cinque-terre-cliffs', 'boat-1', 'manarola', 'cinque-terre-harbour', 'tino-lighthouse'],
  'portovenere-boat-tour': ['portovenere-sunset', 'tino-lighthouse', 'gulf-cliffs', 'hidden-cove', 'boat-3'],
  'la-spezia-boat-tour': ['tellaro', 'portovenere-sunset', 'cinque-terre-cliffs', 'sunset-table', 'gulf-cliffs'],
  'cinque-terre-day-trip-from-tuscany': ['boat-1', 'vernazza', 'manarola', 'cinque-terre-aerial', 'portofino-coast'],
  'cinque-terre-without-crowds': ['cinque-terre-cliffs', 'boat-3', 'village-cove', 'cinque-terre-harbour', 'sunset-aperitif'],
  'cinque-terre-boat-or-train': ['boat-1', 'vernazza', 'cinque-terre-harbour', 'manarola', 'boat-3'],
  'food-cinque-terre-la-spezia': ['manarola', 'sunset-aperitif', 'vernazza', 'cinque-terre-aerial', 'portovenere-sunset', 'tellaro'],
  'sunset-boat-tour-la-spezia': ['sunset-aperitif', 'sunset-table', 'tellaro', 'boat-1', 'gulf-cliffs'],
  'portofino-by-boat-from-la-spezia': ['boat-1', 'portofino-coast', 'cinque-terre-cliffs', 'cinque-terre-aerial', 'tellaro'],
  'best-time-to-visit-cinque-terre': ['cinque-terre-aerial', 'seaside-beach', 'boat-1', 'cinque-terre-cliffs', 'portovenere-sunset'],
  'lerici-boat-tour': ['boat-1', 'gulf-cliffs', 'village-cove', 'portovenere-sunset', 'tino-lighthouse'],
  'palmaria-island-guide': ['hidden-cove', 'gulf-cliffs', 'boat-3', 'portovenere-sunset', 'seaside-beach'],
  'cinque-terre-beaches-by-boat': ['hidden-cove', 'boat-3', 'village-cove', 'cinque-terre-cliffs', 'manarola'],
  'cinque-terre-parking': ['boat-1', 'portovenere-sunset', 'vernazza', 'tellaro', 'boat-3'],
  'cinque-terre-with-kids': ['boat-3', 'seaside-beach', 'hidden-cove', 'manarola', 'boat-1'],
  'private-vs-shared-boat-tour-cinque-terre': ['boat-3', 'sunset-table', 'hidden-cove', 'cinque-terre-cliffs', 'boat-1'],
  'which-boat-tour-cinque-terre': ['cinque-terre-aerial', 'portofino-coast', 'portovenere-sunset', 'tellaro', 'boat-3'],
  'private-boat-proposal-cinque-terre': ['sunset-table', 'portovenere-sunset', 'boat-3', 'tino-lighthouse', 'manarola'],
  'cinque-terre-in-spring': ['manarola', 'boat-1', 'vernazza', 'gulf-cliffs', 'cinque-terre-cliffs'],
  'cinque-terre-in-october': ['cinque-terre-aerial', 'portovenere-sunset', 'vernazza', 'boat-3', 'tino-lighthouse'],
};
// galleria di Luca + (di riserva) la galleria di prima, senza doppioni
export const GALLERY_BY_SLUG = Object.fromEntries([...new Set([...Object.keys(BASE_GALLERY), ...Object.keys(LUCA_GALLERY)])]
  .map(slug => [slug, [...new Set([...(LUCA_GALLERY[slug] || []), ...(BASE_GALLERY[slug] || [])])]]));
// impaginazione "da rivista": una foto larga, poi due foto verticali affiancate (computer), poi di nuovo larga...
const SLOT_LAYOUTS = ['single', 'pair', 'single', 'single'];
const MAX_SLOTS = 4;

// Decide TUTTE le foto di una pagina guida, in ordine di importanza, senza ripetizioni:
// foto della guida → foto del riquadro finale → riquadri tour nel testo → galleria → card "tour collegati".
// tourCtaIds = tourId dei riquadri tour nel testo, in ordine; ritorna anche slots = [{ after: indice paragrafo, layout, keys }].
// reserved = foto già fisse più in basso (copertine delle "altre guide"): si evitano se possibile,
// ma una foto adatta all'articolo vale più di una ripetizione con una copertina in fondo alla pagina.
export function planGuidePhotos({ enSlug, heroKey, sectionCount = 0, tourCtaIds = [], relatedTourIds = [], reserved = [] }) {
  const used = new Set([heroKey]);
  const soft = new Set(reserved);
  const all = Object.keys(GUIDE_IMAGES);
  const take = (cands, ok = () => true) => {
    const free = (c) => GUIDE_IMAGES[c] && !used.has(c) && ok(c);
    const k = cands.find(c => free(c) && !soft.has(c)) || cands.find(free)
      || all.find(c => free(c) && !soft.has(c)) || all.find(free);
    if (k) used.add(k);
    return k;
  };
  const finalCta = take(['boat-2', 'boat-1', 'boat-3']);
  const tourCta = tourCtaIds.map(id => take(TOUR_PHOTOS[id] || []));
  const gallery = GALLERY_BY_SLUG[enSlug] || [];
  const slots = [];
  for (let i = 1; i < sectionCount - 1 && slots.length < MAX_SLOTS; i += 2) {
    let layout = SLOT_LAYOUTS[slots.length];
    let keys;
    if (layout === 'pair') {
      const a = take(gallery, isPortrait);
      const b = a && take(gallery, isPortrait);
      keys = [a, b].filter(Boolean);
      if (keys.length < 2) layout = 'single';
    } else keys = [take(gallery)].filter(Boolean);
    if (keys.length) slots.push({ after: i, layout, keys: layout === 'single' ? keys.slice(0, 1) : keys });
  }
  // card dei tour collegati: solo foto adatte al tour, poi foto della barca (se sono già tutte usate, la prima)
  const relatedTours = Object.fromEntries(relatedTourIds.map(id => {
    const list = [...(TOUR_PHOTOS[id] || []).filter(c => GUIDE_IMAGES[c]), 'boat-1', 'boat-3', 'sunset-table', 'boat-2'];
    const k = list.find(c => !used.has(c) && !soft.has(c)) || list.find(c => !used.has(c)) || list[0];
    used.add(k);
    return [id, k];
  }));
  return { finalCta, tourCta, slots, relatedTours };
}
