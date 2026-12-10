// ============ FOTO DELLE GUIDE ============
// File senza dipendenze: lo usano il sito (src/guides/index.js) e gli script di Node (sitemap: foto di ogni guida).
// ============ FOTO ============
// Solo foto vere, senza scritte. Le foto dei tour (cinque-terre.webp, golfo-poeti.webp...) sono collage con
// scritte grandi ("Full day Tour..."): sembrano pubblicità, quindi NON si usano nelle guide.
// I singoli pannelli dei collage sono stati ritagliati (senza scritte né bordi) in public/img/guides/*.webp, formato 4:5.
// pos = punto della foto da tenere al centro quando viene tagliata (object-position);
// caption = didascalia sotto la foto grande (nomi di luoghi: uguali in tutte le lingue); alt per lingua.
// misure reali dei file ritagliati (per width/height: niente salti di pagina)
const CROP_SIZES = {
  'cinque-terre-aerial': [544, 680], 'cinque-terre-cliffs': [536, 670], 'cinque-terre-harbour': [547, 684],
  'gulf-cliffs': [536, 670], 'hidden-cove': [542, 678], 'manarola': [538, 672], 'portofino-coast': [541, 676],
  'portofino-villa': [539, 674], 'portovenere-sunset': [559, 699], 'riomaggiore': [536, 670], 'san-fruttuoso': [537, 671],
  'seaside-beach': [536, 670], 'sunset-aperitif': [560, 700], 'tellaro': [536, 670], 'tino-lighthouse': [559, 699],
  'vernazza': [544, 680], 'village-cove': [540, 675],
};
const crop = (name, alt, extra = {}) => ({ src: `/img/guides/${name}.webp`, w: CROP_SIZES[name][0], h: CROP_SIZES[name][1], ...extra, alt });
export const GUIDE_IMAGES = {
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
  }, { pos: '50% 55%' }),
  'village-cove': crop('village-cove', {
    en: 'A colourful Ligurian village above a small beach and turquoise bay',
    it: 'Un borgo ligure colorato sopra una piccola spiaggia e una baia turchese',
    fr: 'Un village ligure coloré au-dessus d’une petite plage et d’une baie turquoise',
  }, { pos: '50% 45%' }),
  'seaside-beach': crop('seaside-beach', {
    en: 'A busy village beach with colourful umbrellas and clear shallow water on the Ligurian coast',
    it: 'Una spiaggia di paese con ombrelloni colorati e acqua bassa e limpida sulla costa ligure',
    fr: 'Une plage de village avec des parasols colorés et une eau claire, sur la côte ligure',
  }, { pos: '50% 50%' }),
  'tellaro': crop('tellaro', {
    en: 'The pink bell tower of the church of San Giorgio in Tellaro above the sea at dusk',
    it: 'Il campanile rosa della chiesa di San Giorgio a Tellaro sul mare, al tramonto',
    fr: 'Le clocher rose de l’église San Giorgio à Tellaro au-dessus de la mer, au crépuscule',
  }, { caption: 'Tellaro · Golfo dei Poeti', pos: '50% 40%' }),
  'gulf-cliffs': crop('gulf-cliffs', {
    en: 'Sheer limestone cliffs dropping into deep blue water in the Gulf of Poets, seen from a boat',
    it: 'Scogliere di calcare a picco sul mare blu nel Golfo dei Poeti, viste dalla barca',
    fr: 'Falaises calcaires plongeant dans une eau bleu profond, golfe des Poètes, vues du bateau',
  }, { pos: '60% 50%' }),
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
  }, { pos: '50% 40%' }),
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
  'boat-2': { src: '/boat-2.webp', w: 1877, h: 1251, pos: '45% 50%', alt: {
    en: 'Sea Runner private boat cruising at speed on the deep blue sea',
    it: 'La barca privata Sea Runner in navigazione sul mare blu',
    fr: 'Le bateau privé Sea Runner naviguant sur la mer bleue',
  } },
  'boat-3': { src: '/boat-3.webp', small: '/img/guides/boat-3-800.webp', smallW: 800, w: 1319, h: 1668, pos: '50% 45%', alt: {
    en: 'Sea Runner private boat seen from above, with its sun pad and table, sailing on calm water',
    it: 'La barca privata Sea Runner vista dall’alto, con prendisole e tavolo, in navigazione sul mare calmo',
    fr: 'Le bateau privé Sea Runner vu d’en haut, avec son bain de soleil et sa table, sur une mer calme',
  } },
  'sunset-table': { src: '/sunset-table.webp', small: '/img/guides/sunset-table-1000.webp', smallW: 1000, w: 1920, h: 1280, pos: '40% 50%', alt: {
    en: 'A couple sharing local food and wine at the table on board at sunset',
    it: 'Una coppia a tavola a bordo al tramonto, con cibo e vino locali',
    fr: 'Un couple à table à bord au coucher du soleil, avec des plats et du vin locaux',
  } },
};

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
export const HERO_BY_SLUG = {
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

export function guideImage(k) {
  return GUIDE_IMAGES[k] || GUIDE_IMAGES['boat-1'];
}
// chiave della foto di una guida, dato lo slug inglese (anche per le traduzioni) e il campo heroImage del JSON
export function heroKeyFor(enSlug, heroImage) {
  return HERO_BY_SLUG[enSlug] || (GUIDE_IMAGES[heroImage] ? heroImage : 'boat-1');
}
// testo alternativo della foto in una lingua
export function imageAlt(k, lang = 'en') {
  const a = guideImage(k).alt || {};
  return a[lang] || a.en || '';
}
// foto per le anteprime social (og:image): deve essere orizzontale → se la foto è verticale, boat-1
export function ogImageFor(k) {
  const img = guideImage(k);
  return img.w > img.h ? img : GUIDE_IMAGES['boat-1'];
}

// foto vere per i riquadri dei tour dentro le guide (al posto dei collage): la seconda si usa se la prima è già la foto della guida
export const TOUR_PHOTOS = {
  'cinque-terre': ['vernazza', 'manarola'],
  'golfo-poeti': ['tellaro', 'gulf-cliffs'],
  'portofino': ['san-fruttuoso', 'portofino-villa'],
  'half-day-choice': ['riomaggiore', 'cinque-terre-harbour'],
  'sunset': ['portovenere-sunset', 'tino-lighthouse'],
  'custom': ['hidden-cove', 'village-cove'],
};
export function tourPhotoKey(tourId, avoid) {
  const list = TOUR_PHOTOS[tourId] || ['boat-2'];
  return list.find(k => k !== avoid) || list[0];
}

