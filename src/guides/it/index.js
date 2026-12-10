// ============ ELENCO DELLE GUIDE IN ITALIANO (searunner.it/it/guide) ============
// Ogni guida tradotta è un file JSON in questa cartella, con lo stesso formato di quelle inglesi più:
//   "slug": lo slug italiano (es. "giro-in-barca-portovenere") → indirizzo /it/guide/<slug>
//   "translationOf": lo slug della guida inglese di cui è la traduzione (serve per hreflang e per il selettore lingua)
// Per pubblicarla: aggiungere qui UNA riga con lo slug italiano, poi npm run guides:sync.
// Finché l'elenco è vuoto non esiste nessuna pagina /it/guide (e nessun link GUIDE nel piè di pagina italiano).
export default [
  'porto-crociere-la-spezia-cinque-terre',
  'giro-in-barca-portovenere',
  'cosa-fare-a-la-spezia',
  'gita-cinque-terre-da-firenze',
  'cinque-terre-senza-folla',
  'cinque-terre-barca-o-treno',
  'cosa-mangiare-cinque-terre-la-spezia',
  'tramonto-in-barca-cinque-terre',
  'portofino-in-barca-da-la-spezia',
  'periodo-migliore-cinque-terre',
  'quale-giro-in-barca-cinque-terre-scegliere',
  'giro-in-barca-lerici',
  'isola-palmaria',
  'spiagge-cinque-terre-in-barca',
  'proposta-di-matrimonio-in-barca-cinque-terre',
  'cinque-terre-con-bambini',
  'parcheggio-cinque-terre',
  'giro-in-barca-privato-o-condiviso-cinque-terre',
  'cinque-terre-in-primavera',
  'cinque-terre-a-ottobre',
];
