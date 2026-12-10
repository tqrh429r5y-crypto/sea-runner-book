// ============ ELENCO DELLE GUIDE IN FRANCESE (searunner.it/fr/guides) ============
// Ogni guida tradotta è un file JSON in questa cartella, con lo stesso formato di quelle inglesi più:
//   "slug": lo slug francese (es. "balade-en-bateau-portovenere") → indirizzo /fr/guides/<slug>
//   "translationOf": lo slug della guida inglese di cui è la traduzione (serve per hreflang e per il selettore lingua)
// Per pubblicarla: aggiungere qui UNA riga con lo slug francese, poi npm run guides:sync.
// Finché l'elenco è vuoto non esiste nessuna pagina /fr/guides (e nessun link GUIDES nel piè di pagina francese).
export default [
  'port-croisiere-la-spezia-cinque-terre',
  'excursion-bateau-portovenere',
  'que-faire-la-spezia-excursion-bateau',
  'excursion-cinque-terre-depuis-florence-toscane',
  'cinque-terre-sans-la-foule',
  'cinque-terre-bateau-ou-train',
  'que-manger-cinque-terre-la-spezia',
  'coucher-de-soleil-cinque-terre-bateau',
  'portofino-en-bateau-depuis-la-spezia',
  'meilleure-periode-visiter-cinque-terre',
  'quelle-excursion-bateau-cinque-terre',
  'excursion-bateau-lerici',
  'ile-palmaria-guide',
  'plages-cinque-terre-bateau',
  'demande-en-mariage-bateau-cinque-terre',
  'cinque-terre-avec-enfants',
  'parking-cinque-terre',
  'bateau-prive-ou-partage-cinque-terre',
  'cinque-terre-printemps-avril-mai',
  'cinque-terre-en-octobre',
];
