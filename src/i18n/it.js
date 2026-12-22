// ============ TESTI IN ITALIANO (searunner.it/it/...) ============
// Stesse chiavi di en.js. Se una chiave manca qui, il sito mostra il testo inglese.
// Tono: "tu" nei pulsanti e nei moduli (azioni di chi visita il sito),
//       "voi" quando si descrive l'esperienza a bordo (di solito è un gruppo).
// Per la versione francese: copiare questo file in fr.js e tradurre i testi a destra.

const it = {
  // --- WhatsApp ---
  'wa.default': 'Ciao! Vorrei avere più informazioni sui vostri tour.',
  'wa.tours': 'Ciao! Vorrei avere più informazioni sui tour di Sea Runner.',
  'wa.tourQuestion': (tour) => `Ciao! Ho una domanda sul tour ${tour}.`,
  'wa.title': 'Scrivici su WhatsApp',
  'wa.aria': 'Scrivi a Sea Runner su WhatsApp',
  'wa.hover': 'Scrivici',

  // --- barra in alto ---
  'nav.home': 'Home',
  'nav.boat': 'La barca',
  'nav.quote': 'Richiedi un preventivo',
  'nav.faq': 'Domande',
  'nav.tagline': 'TOUR PRIVATI IN BARCA',
  'nav.toggle': 'Apri o chiudi il menu',
  'nav.language': 'Lingua',

  // --- piè di pagina ---
  'footer.tagline': 'TOUR PRIVATI IN BARCA',
  'footer.place': 'PORTO MIRABELLO • LA SPEZIA • RIVIERA LIGURE',
  'footer.privacy': 'PRIVACY POLICY',
  'footer.cookieSettings': 'IMPOSTAZIONI COOKIE',
  'footer.reviews': "RECENSIONI GOOGLE",
  'footer.faq': "DOMANDE FREQUENTI",

  // --- elementi comuni dei tour ---
  'tour.altSuffix': ' – tour privato in barca da La Spezia',
  'tour.itinerary': 'ITINERARIO',
  'tour.toAgree': 'Da concordare',

  // --- prenotazione: SEO e dati per Google ---
  'booking.seoTitle': 'Preventivo gratuito — Tour privati in barca da La Spezia',
  'booking.seoDescription': "Chiedi un preventivo gratuito per un tour privato in barca alle Cinque Terre, a Portofino o nel Golfo dei Poeti. Risposta entro 24 ore, nessun anticipo.",
  'booking.seoTitleTour': (tour) => `Giro in barca privato ${tour.seoName} da La Spezia`,
  'booking.seoDescriptionTour': (tour) => `${tour.shortDesc} Preventivo gratuito, risposta entro 24 ore.`,
  'booking.h1': 'Tour privati in barca da La Spezia',
  'schema.tripName': (name) => `${name} — Tour privato in barca`,
  'schema.touristType': 'Tour privato in barca',
  'schema.tours': 'Tour',
  'about.seoTitle': "Chi siamo — Il capitano Marco e Paola",
  'about.seoDescription': "Il capitano Marco e Paola guidano i tour privati in barca di Sea Runner da La Spezia dal 2021, a bordo della loro Jeanneau Cap Camarat 9.0 WA.",
  'about.kicker': "CHI SIAMO",
  'about.h1': "Marco e Paola",
  'about.breadcrumb': "Chi siamo",
  'about.footer': "CHI SIAMO",
  'about.cta': "SCOPRI I NOSTRI TOUR",
  'about.paragraphs': ["Siamo Marco e Paola. Da giugno 2021 accompagniamo piccoli gruppi da La Spezia alla scoperta delle Cinque Terre, di Portovenere, del Golfo dei Poeti e di Portofino dal mare.", "Marco è il capitano: ha la patente nautica da oltre 30 anni e conosce ogni caletta di questa costa. Paola si prende cura di voi a bordo, in italiano, inglese o francese.", "La nostra barca è Sea Runner II, una Jeanneau Cap Camarat 9.0 WA del 2021, con bagno, doccia, bimini per l'ombra e pannelli solari. Portiamo un gruppo alla volta, fino a 8 ospiti: mai tour condivisi.", "Abbiamo le autorizzazioni per navigare e ancorare nell'Area marina protetta delle Cinque Terre e la barca ha tutte le dotazioni di sicurezza richieste, compreso il sistema AIS.", "Partiamo da Porto Mirabello, nel centro di La Spezia, e possiamo incontrarvi vicino al terminal crociere, a Portovenere o a Lerici."],
  'schema.offerNote': 'Prezzo per la barca intera (non a persona), fino a 8 ospiti, skipper e carburante inclusi.',

  // --- prenotazione: passi ---
  'steps.tour': 'TOUR',
  'steps.date': 'DATA',
  'steps.details': 'DATI',

  // --- passo 1: scelta del tour ---
  'step1.kicker': 'RICHIEDI UN PREVENTIVO GRATUITO',
  'step1.title': 'Scegli il tuo tour',
  'step1.intro': "Tour privati in barca lungo la Riviera Ligure. Raccontaci cosa desideri: ti invieremo un preventivo su misura.",
  'card.price': 'PREZZO',
  'card.onRequest': 'Su richiesta',
  'card.privateFlexible': 'Privato · Itinerario flessibile',
  'card.checkPrice': 'VEDI IL PREZZO →',
  'step1.faqQuestion': 'Hai domande prima di prenotare?',
  'step1.faqLink': 'LEGGI LE DOMANDE FREQUENTI →',

  // --- passo 2: data, orario, ospiti ---
  'step2.changeTour': '← CAMBIA TOUR',
  'step2.noticeStrong': 'Questa è una richiesta di disponibilità.',
  'step2.noticeText': " Non è richiesto alcun pagamento: entro 24 ore il capitano Marco ti contatterà per confermare la disponibilità e inviarti un preventivo su misura.",
  'step2.flexibleTime': (time) => ` (~${time}, flessibile)`,
  'step2.guestsRange': (max) => `1-${max} ospiti`,
  'step2.itineraryNote': "Questo è l'itinerario indicativo: può essere adattato alle vostre preferenze e alle condizioni del mare.",
  'step2.included': 'COSA È INCLUSO',
  'step2.notIncluded': 'NON INCLUSO:',
  'step2.chooseItinerary': 'SCEGLI IL TUO ITINERARIO',
  'step2.selectDate': 'SCEGLI LA DATA',
  'step2.checkingBanner': "Stiamo verificando la disponibilità: attendi un istante prima di scegliere la data",
  'step2.weekdays': ['L', 'M', 'M', 'G', 'V', 'S', 'D'],
  'step2.checkingTitle': 'Verifica della disponibilità…',
  'step2.specialPrice': 'Prezzo speciale disponibile',
  'step2.crossedOut': 'BARRATO = NON DISPONIBILE',
  'step2.updating': 'AGGIORNAMENTO DISPONIBILITÀ...',
  'step2.upToDate': 'DISPONIBILITÀ AGGIORNATA',
  'step2.localOnly': 'DISPONIBILITÀ DA CONFERMARE',
  'step2.timeOfDay': 'MOMENTO DELLA GIORNATA',
  'step2.schedule': 'ORARIO',
  'step2.timeToAgree': 'Orario da concordare con lo skipper',
  'step2.guests': 'OSPITI',
  'step2.max': 'MAX',
  'step2.meetingPoint': "PUNTO D'INCONTRO",
  'step2.other': 'Altro',
  'step2.otherPlaceholder': "Indica il punto d'incontro che preferisci...",
  'step2.feasibility': 'LO SKIPPER CONFERMERÀ LA FATTIBILITÀ',
  'step2.continue': 'PROSEGUI →',
  'step2.changedMind': "VUOI VALUTARE ALTRE OPZIONI?",
  'step2.otherTours': 'Scopri gli altri tour',
  'step2.viewTour': 'VEDI IL TOUR →',
  'step2.backToAll': '← TORNA A TUTTI I TOUR',

  // --- passo 3: dati del cliente ---
  'step3.back': '← INDIETRO',
  'step3.kicker': 'ULTIMO PASSO: I TUOI CONTATTI',
  'step3.title': "Come possiamo contattarti?",
  'step3.intro': "Lasciaci i tuoi contatti: entro 24 ore riceverai un preventivo su misura. In questa fase non è richiesto alcun pagamento.",
  'step3.name': 'NOME E COGNOME *',
  'step3.namePlaceholder': 'Mario Rossi',
  'step3.email': 'EMAIL *',
  'step3.emailPlaceholder': 'nome@email.com',
  'step3.phone': 'TELEFONO *',
  'step3.language': 'LINGUA PREFERITA',
  'step3.dietary': 'ESIGENZE ALIMENTARI',
  'step3.allergiesCheck': 'Uno o più ospiti hanno allergie o intolleranze alimentari',
  'step3.allergiesLabel': 'INDICA ALLERGIE O INTOLLERANZE *',
  'step3.allergiesPlaceholder': 'es. senza glutine, allergia alla frutta a guscio, vegetariano, intolleranza al lattosio...',
  'step3.mobility': 'MOBILITÀ',
  'step3.mobilityCheck': 'Uno o più ospiti hanno mobilità ridotta',
  'step3.mobilityLabel': 'DESCRIVI LE ESIGENZE *',
  'step3.mobilityPlaceholder': 'es. in sedia a rotelle, difficoltà a camminare, aiuto per salire a bordo...',
  'step3.requests': 'RICHIESTE SPECIALI',
  'step3.requestsPlaceholderCustom': "Raccontaci la giornata che immagini...",
  'step3.requestsPlaceholder': "Occasioni speciali, preferenze o qualsiasi altra richiesta...",

  // --- avvisi, punto d'incontro crociere, prezzo per barca intera (dic 2026) ---
  'card.requestQuote': "CHIEDI UN PREVENTIVO →",
  'price.wholeBoat': "Per la barca intera, fino a 8 ospiti",
  'step2.prevMonth': "Mese precedente",
  'step2.nextMonth': "Mese successivo",
  'step2.fewerGuests': "Meno ospiti",
  'step2.moreGuests': "Più ospiti",
  'step2.cruiseTerminal': "Terminal crociere (La Spezia)",
  'step2.cruiseTerminal1': "Terminal crociere",
  'step2.cruiseTerminal2': "(La Spezia)",
  'step2.cruiseNote': "Ci incontriamo a circa 5 minuti a piedi dal terminal e vi riportiamo al porto con largo anticipo. Nel prossimo passo scrivici il nome della nave e i suoi orari.",
  'step3.phonePlaceholder': "+39 333 123 4567",
  'step3.requestsPlaceholderCruise': "Nome della nave, orario di arrivo e di rientro a bordo...",
  'step3.sending': "INVIO IN CORSO…",
  'recap.includes': "Incluso:",
  'missing.title': "Ci siamo quasi, manca solo:",
  'missing.itinerary': "l'itinerario",
  'missing.date': "la data",
  'missing.time': "un momento della giornata libero in quella data",
  'missing.meeting': "il punto d'incontro",
  'missing.name': "nome e cognome",
  'missing.email': "un indirizzo email valido",
  'missing.phone': "un numero di telefono completo",
  'missing.allergies': "quali allergie o intolleranze",
  'missing.mobility': "le esigenze di mobilità",
  'missing.notes': "due parole sulla giornata che immagini (richieste speciali)",
  'missing.privacy': "la spunta sulla Privacy Policy",
  'missing.health': "il consenso per i dati sulla salute",

  // --- riepilogo della richiesta ---
  'recap.title': 'LA TUA RICHIESTA',
  'recap.tour': 'Tour',
  'recap.itinerary': 'Itinerario',
  'recap.date': 'Data',
  'recap.time': 'Orario',
  'recap.guests': 'Ospiti',
  'recap.meetingPoint': "Punto d'incontro",
  'recap.tourBase': 'Prezzo base del tour',
  'recap.datePrice': 'Prezzo per questa data',
  'recap.indicative': 'Prezzo indicativo',
  'recap.estimateNote': "Il prezzo è indicativo: quello definitivo ti sarà confermato dallo skipper in base a data, numero di ospiti e richieste.",
  'recap.tailoredNote': 'Per i tour su misura il prezzo finale viene confermato dallo skipper in base alle tue richieste.',

  // --- errore di invio ---
  'error.title': 'Non è stato possibile inviare la richiesta',
  'error.spam1': 'Il nostro sistema non è riuscito a convalidare la richiesta. Controlla ',
  'error.carefully': 'con attenzione',
  'error.spam2': ' i dati inseriti: assicurati che ',
  'error.phone': 'numero di telefono',
  'error.and': ' e ',
  'error.emailAddress': 'indirizzo email',
  'error.spam3': ' siano scritti correttamente e per intero, senza errori o caratteri mancanti, poi riprova. Se il problema continua, contattaci direttamente:',
  'error.generic': "Contattaci direttamente, saremo felici di aiutarti:",
  'error.whatsapp': (tour, date) => `Ciao! Ho provato a inviare una richiesta per il tour ${tour} del ${date} ma qualcosa non ha funzionato. Potete aiutarmi?`,
  'error.technical': "DETTAGLI TECNICI (per l'assistenza)",

  // --- consensi privacy ---
  'consent.privacy1': 'Ho letto la ',
  'consent.privacyLink': 'Privacy Policy',
  'consent.privacy2': ' e so che i miei dati saranno usati per gestire la mia richiesta di prenotazione. ',
  'consent.health': 'Acconsento espressamente al trattamento dei dati relativi alla salute che sto fornendo (allergie e/o mobilità ridotta), da usare esclusivamente per garantire la sicurezza e il comfort a bordo (art. 9.2.a GDPR). ',

  // --- invio ---
  'step3.submit': 'INVIA LA RICHIESTA',
  'step3.disclaimer': "Non stai ancora prenotando né pagando: entro 24 ore ti contatteremo per confermare la disponibilità e inviarti il preventivo definitivo.",
  'step3.signature': 'CAPITANO MARCO & PAOLA · LA SPEZIA',

  // --- pagina di conferma ---
  'thanks.metaTitle': 'Grazie — Richiesta ricevuta | Sea Runner',
  'thanks.kicker': 'RICHIESTA DI PREVENTIVO RICEVUTA',
  'thanks.title': 'Grazie,',
  'thanks.body1': "La tua richiesta è arrivata. Entro 24 ore ti risponderemo all'indirizzo ",
  'thanks.body2': ' con la conferma della disponibilità e il tuo preventivo su misura. ',
  'thanks.noPayment': 'In questa fase non è richiesto alcun pagamento.',
  'thanks.reachUs': 'VUOI CONTATTARCI DIRETTAMENTE?',
  'thanks.or': 'oppure',
  'thanks.yourRequest': 'LA TUA RICHIESTA',
  'thanks.date': 'Data: ',
  'thanks.time': 'Orario: ',
  'thanks.guests': 'Ospiti: ',
  'thanks.meeting': "Punto d'incontro: ",
  'thanks.newBooking': 'NUOVA RICHIESTA',
  'thanks.moreQuestions': "Per qualsiasi altra domanda, scrivici: saremo felici di aiutarti.",
  'thanks.whatsapp': (tour, date) => `Ciao! Ho appena inviato una richiesta per il tour ${tour} del ${date}. Avrei una domanda...`,
  'thanks.whatsappButton': 'SCRIVICI SU WHATSAPP',

  // --- FAQ ---
  'faq.kicker': 'DA SAPERE',
  'faq.title': 'Domande frequenti',
  'faq.items': [
    {
      q: 'Cibo e bevande sono inclusi a bordo?',
      a: `Sì. Ogni tour include open bar e un aperitivo con prodotti tipici. Nei tour di una giornata intera (Cinque Terre, Golfo dei Poeti, Portofino) è previsto anche un pranzo servito a bordo. In caso di allergie o preferenze alimentari, basta avvisarci in anticipo: adatteremo il menu alle vostre esigenze.`
    },
    {
      q: 'Cosa succede se il tempo è brutto?',
      a: `La vostra sicurezza viene prima di tutto. Il capitano Marco segue con attenzione le previsioni e valuta se le condizioni del mare permettono di uscire. Se non è così, spostiamo il tour a un'altra data di vostra scelta oppure vi rimborsiamo per intero, senza alcuna penale.`
    },
    {
      q: 'Bambini e anziani possono salire a bordo?',
      a: `Certamente. La barca è sicura, comoda e adatta alle famiglie: a bordo ci sono giubbotti di salvataggio per bambini, la plancia di poppa permette di entrare e uscire dall'acqua con facilità e non mancano zone d'ombra per le ore più calde.`
    },
    {
      q: 'Il tour è davvero privato? Ci saranno altri ospiti?',
      a: `Sì, al 100%. A bordo ci sarete solo voi e le persone che avete scelto: nessun estraneo, nessun tour condiviso. La giornata è vostra, con i vostri tempi.`
    },
    {
      q: "Possiamo personalizzare l'itinerario?",
      a: `Sì. Ogni tour ha un itinerario di riferimento, che il capitano Marco adatta alle condizioni del mare e ai vostri desideri. Una sosta più lunga in una caletta, più tempo in un borgo, una tappa in meno: basta chiedere.`
    },
    {
      q: 'Serve esperienza di navigazione per partecipare?',
      a: `Nessuna. I nostri tour sono pensati per tutti, da chi sale in barca per la prima volta a chi ha il mare nel sangue. Il capitano Marco ha la patente nautica da oltre 30 anni e gestisce ogni situazione con esperienza: a voi resta solo il piacere di rilassarvi e godervi la giornata.`
    },
    {
      q: "Siete autorizzati a entrare nell'area marina protetta delle Cinque Terre? La barca è dotata di tutte le attrezzature di sicurezza?",
      a: `Sì. Disponiamo di tutte le autorizzazioni ufficiali per navigare e ancorare nell'Area Marina Protetta delle Cinque Terre e la barca è dotata di equipaggiamento di sicurezza professionale: AIS (localizzazione in tempo reale), segnalatori di soccorso, giubbotti di salvataggio per tutti gli ospiti, kit di primo soccorso e tutte le dotazioni obbligatorie, controllate regolarmente.`
    },
    {
      q: 'Possiamo portare a bordo cibo e bevande nostri?',
      a: `Certo. Oltre a quanto serviamo a bordo, potete portare una bottiglia di vino o di champagne, una torta di compleanno o qualsiasi cosa renda speciale la giornata. Avvisateci in anticipo: prepareremo tutto al meglio.`
    },
    {
      q: "Potete organizzare la giornata per un'occasione speciale?",
      a: `Con piacere. Molti ospiti ci scelgono per una proposta di matrimonio, un viaggio di nozze, un anniversario o un compleanno: il mare è la cornice ideale per un momento da ricordare. Raccontateci cosa avete in mente e ci occuperemo noi dei dettagli: fiori, decorazioni, una torta, la musica o un momento tutto vostro al tramonto.`
    },
    {
      q: 'C’è un numero minimo di ospiti?',
      a: `No. Il tour è sempre privato, che siate in 2 o in 8. Per una coppia è uno dei modi più intimi per scoprire la costa: voi due, il mare e la Riviera Ligure.`
    },
    {
      q: 'Possiamo portare il nostro cane?',
      a: `Sì, i cani sono i benvenuti a bordo. Avvisateci in anticipo: ci assicureremo che sia tutto pronto anche per il loro comfort.`
    }
  ],

  // --- social ---
  'social.kicker': 'SEGUICI',
  'social.title': "La Riviera, giorno dopo giorno",
  'social.text': "Tramonti, calette nascoste e il dietro le quinte delle nostre giornate in mare. Seguici per non perderti la prossima uscita.",

  // --- home ---
  'home.seoTitle': 'Tour privati in barca Cinque Terre, Portofino e La Spezia',
  'home.seoDescription': "Tour privati in barca da La Spezia con il capitano Marco e Paola: Cinque Terre, Portofino, Golfo dei Poeti. Solo il vostro gruppo a bordo, fino a 8 ospiti.",
  'home.schemaDescription': 'Tour privati in barca da La Spezia lungo la Riviera Ligure. Cinque Terre, Portofino, Portovenere e il Golfo dei Poeti a bordo della pluripremiata Cap Camarat 9.0 WA con il capitano Marco e Paola: barca completamente privata, mai condivisa. Partenze da Porto Mirabello.',
  'home.heroKicker': 'LA SPEZIA · RIVIERA LIGURE',
  'home.heroTitle': 'Tour privati in barca lungo la',
  'home.heroTitleScript': 'Riviera Ligure',
  'home.heroText': "Cinque Terre, Portofino e il Golfo dei Poeti, a bordo di una barca tutta per voi, con il capitano Marco e Paola.",
  'home.ctaQuote': 'RICHIEDI UN PREVENTIVO',
  'home.ctaBoat': 'SCOPRI LA BARCA',
  'home.scroll': 'SCORRI',
  'home.storyKicker': 'LA NOSTRA STORIA',
  'home.storyTitle': 'La Liguria vista dal mare',
  'home.storyText1': "Siamo Marco e Paola e vi accogliamo a bordo per un'esperienza interamente privata. Nessuna folla, nessun orario imposto: solo voi e le persone a cui tenete, alla scoperta della costa con i vostri tempi.",
  'home.storyText2': "Calette nascoste, irraggiungibili per le barche più grandi. Snorkeling nell'area marina protetta, con chi la conosce da sempre. Un pranzo servito a bordo, con prodotti tipici e vini liguri, davanti alle iconiche Cinque Terre. Ogni giornata è pensata su misura per voi.",
  'home.reviewsKicker': "LE PAROLE DEI NOSTRI OSPITI",
  'home.reviewsTitle': '5,0 su Google · oltre 100 recensioni',
  'home.reviewsText': "Non lo diciamo noi: leggi i racconti degli ospiti che, da tutto il mondo, hanno trascorso con noi una giornata in mare.",
  'home.readOnGoogle': 'Leggi su Google',
  'home.readOnTripadvisor': 'Leggi su TripAdvisor',
  'home.toursKicker': 'ESPERIENZE ESCLUSIVE',
  'home.toursTitle': 'Scegli il tuo tour',
  'home.viewAllTours': 'VEDI TUTTI I TOUR →',
  'home.boatImageAlt': "La barca privata Sea Runner al faro dell'isola del Tino, costa delle Cinque Terre",
  'home.boatKicker': 'LA BARCA',
  'home.boatText': "Silenzio in rada grazie ai pannelli solari, navigazione stabile e morbida grazie ai flap automatici. Bimini estendibile, bagno a bordo e ogni comfort per vivere al meglio una giornata intera in mare.",
  'home.boatCta': 'SCOPRI LA BARCA →',
  'home.contactKicker': 'CONTATTI',
  'home.contactTitle': 'Scrivici direttamente',
  'home.contactText': 'Hai qualche domanda prima di prenotare? Ti rispondiamo noi, Marco e Paola, il prima possibile.',

  // --- pagina della barca ---
  // --- pagina per i crocieristi (/shore-excursion) ---
  "cruise.seoTitle": "Escursione privata in barca per crocieristi a La Spezia",
  "cruise.seoDescription": "Fate scalo a La Spezia? Scoprite le Cinque Terre o Portovenere in barca privata, solo per il vostro gruppo. Vi incontriamo vicino al terminal crociere e vi riportiamo al porto con largo anticipo.",
  "cruise.breadcrumb": "Crocieristi",
  "cruise.kicker": "PER CHI ARRIVA IN CROCIERA",
  "cruise.title": "Escursione privata in barca dal porto crociere di La Spezia",
  "cruise.intro": "La vostra nave fa scalo a La Spezia per un giorno. Vi incontriamo a pochi passi dal terminal crociere e vi portiamo alle Cinque Terre o a Portovenere su una barca tutta per voi. Poi vi riportiamo al porto con largo anticipo sull'orario di rientro a bordo.",
  "cruise.imageAlt": "La barca privata Sea Runner lungo la costa delle Cinque Terre – escursione dal porto crociere di La Spezia",
  "cruise.specWalkValue": "5 min",
  "cruise.specWalkLabel": "A PIEDI",
  "cruise.specWalkNote": "dal terminal crociere",
  "cruise.specGuestsValue": "Fino a 8",
  "cruise.specGuestsLabel": "OSPITI",
  "cruise.specGuestsNote": "un solo gruppo",
  "cruise.specBackValue": "Con anticipo",
  "cruise.specBackLabel": "AL PORTO",
  "cruise.specBackNote": "prima del rientro a bordo",
  "cruise.howKicker": "COME FUNZIONA",
  "cruise.howTitle": "Una giornata costruita sugli orari della nave",
  "cruise.steps": ["Mandateci una richiesta con la data e scrivete nelle richieste speciali l'orario di arrivo e di rientro a bordo della nave.", "Marco e Paola vi rispondono entro 24 ore e vi propongono il tour adatto ai vostri orari.", "Il giorno del tour ci incontriamo nel punto concordato vicino al terminal crociere, a circa 5 minuti a piedi.", "Bagni, snorkeling e bevande a bordo, poi rientro al porto con tutto il tempo che serve."],
  "cruise.toursKicker": "QUALE TOUR SCEGLIERE",
  "cruise.toursTitle": "In base al tempo che avete",
  "cruise.tourText": {"half-day-choice": "La scelta più semplice per quasi tutti gli scali: la costa delle Cinque Terre o il Golfo dei Poeti, con una sosta per il bagno e l'aperitivo a bordo.", "cinque-terre": "Se la nave riparte in serata: i cinque borghi dal mare, soste per il bagno, pranzo a bordo e possibilità di scendere a terra.", "golfo-poeti": "Portovenere e le isole Palmaria, Tino e Tinetto, vicino al porto, con pranzo a bordo.", "custom": "Scalo breve o con orari particolari? Diteci gli orari e costruiamo il giro intorno a quelli."},
  "cruise.tourButton": "VEDI IL TOUR →",
  "cruise.includedKicker": "SEMPRE INCLUSO",
  "cruise.guidesKicker": "DA LEGGERE PRIMA DI PRENOTARE",
  "guideLink.which-boat-tour-cinque-terre": "Quale giro in barca scegliere",
  "guideLink.portovenere-boat-tour": "Portovenere in barca",
  "guideLink.la-spezia-boat-tour": "Cosa fare a La Spezia",
  "guideLink.sunset-boat-tour-la-spezia": "Tramonto in barca",
  "guideLink.cinque-terre-day-trip-from-tuscany": "Cinque Terre dalla Toscana",
  "guideLink.la-spezia-cruise-port-cinque-terre": "Dal porto crociere di La Spezia alle Cinque Terre",
  "guideLink.cinque-terre-boat-or-train": "Cinque Terre in barca o in treno",
  "guideLink.cinque-terre-with-kids": "Cinque Terre con bambini",
  "cruise.included": ["Marco e Paola a bordo", "Carburante", "Bevande a bordo: acqua, bibite, birra, vini locali e Prosecco", "Attrezzatura per lo snorkeling e teli", "Pranzo a bordo nei tour di una giornata, aperitivo nelle mezze giornate"],
  "cruise.ctaText": "Diteci la nave e gli orari: vi rispondiamo entro 24 ore.",
  "cruise.ctaButton": "RICHIEDI UN PREVENTIVO →",
  "cruise.whatsapp": "Ciao! Arrivo a La Spezia in crociera e vorrei un tour privato in barca.",
  "footer.cruise": "CROCIERISTI",

  'boat.seoTitle': "La barca con skipper — Jeanneau Cap Camarat 9.0 WA",
  'boat.seoDescription': "Sea Runner II, la nostra Jeanneau Cap Camarat 9.0 WA: bimini per l'ombra, bagno con doccia, pannelli solari. La barca dei nostri tour privati da La Spezia.",
  'boat.breadcrumb': 'La barca',
  'boat.kicker': 'LA BARCA',
  'boat.awards': "Barca dell'anno · pluripremiata",
  'boat.intro': "Una barca pluripremiata, scelta per un solo motivo: offrirvi il mare nel modo migliore.",
  'boat.specGuestsValue': 'fino a 8',
  'boat.specGuestsLabel': 'OSPITI',
  'boat.specGuestsNote': '+ equipaggio',
  'boat.specBathValue': 'Bagno',
  'boat.specBathLabel': 'A BORDO',
  'boat.specBiminiValue': 'Bimini',
  'boat.specBiminiLabel': 'ESTENDIBILE',
  'boat.silenceKicker': "SILENZIO ALL'ANCORA",
  'boat.silenceTitle': 'Solo il suono del mare',
  'boat.silenceText': "I pannelli solari alimentano i due frigoriferi per tutta la giornata, anche all'ancora: niente generatore, niente rumore, zero emissioni. A motori spenti si sente solo il mare.",
  'boat.cruisingKicker': 'NAVIGAZIONE MORBIDA',
  'boat.cruisingTitle': 'Stabile su ogni onda',
  'boat.cruisingText': "I flap automatici correggono l'assetto in tempo reale e rendono la navigazione stabile e confortevole. I due motori Yamaha da 225 CV offrono tutta la potenza necessaria, ma a bordo si viaggia senza fretta.",
  'boat.shadeKicker': 'OMBRA QUANDO SERVE',
  'boat.shadeTitle': 'Sole o ombra, decidete voi',
  'boat.shadeText': "Il bimini estendibile copre l'intero pozzetto di poppa nelle ore più calde e si ritrae in pochi secondi quando avete voglia di sole e di brezza.",
  'boat.comfortKicker': 'TUTTO QUELLO CHE SERVE',
  'boat.comfortTitle': "Ogni comfort, anche in mare",
  'boat.comfortText': "Bagno privato, doccia con acqua dolce, impianto audio bluetooth Fusion, un'ampia plancia per i bagni e frigoriferi sempre riforniti: tutto ciò che serve per una giornata intera in mare.",
  'boat.layoutKicker': 'PIANTA DELLA BARCA',
  'boat.layoutTitle': "Gli spazi a bordo",
  'boat.layoutComingSoon': 'PIANTA IN ARRIVO',
  'boat.layoutAlt': 'Cap Camarat 9.0 WA Sea Runner — pianta e disposizione degli spazi',
  'boat.layoutCredit': 'Pianta ufficiale Jeanneau',
  'boat.ctaText': 'Vuoi conoscere prezzi e disponibilità?',
  'boat.ctaButton': 'RICHIEDI UN PREVENTIVO →',
  'boat.photosComingSoon': 'FOTO DELLA BARCA IN ARRIVO',
  'boat.photoAlts': [
    "La barca privata Sea Runner al faro dell'isola del Tino, Cinque Terre",
    'La Cap Camarat 9.0 WA di Sea Runner in navigazione lungo la Riviera Ligure',
    'La barca Sea Runner vista dall’alto nel Golfo dei Poeti',
    'Il bagno a bordo della Cap Camarat 9.0 WA di Sea Runner',
    'Frigorifero alimentato a energia solare a bordo di Sea Runner',
    'Aperitivo al tramonto al tavolo di Sea Runner durante un tour privato',
  ],
  'boat.photoFallbackAlt': (n) => `Foto della barca Sea Runner ${n}`,
  'boat.prevPhoto': 'Foto precedente',
  'boat.nextPhoto': 'Foto successiva',
  'boat.goToPhoto': (n) => `Vai alla foto ${n}`,

  // --- banner cookie ---
  'cookie.short': 'Usiamo cookie analitici (Google Analytics) solo con il tuo consenso. ',
  'cookie.long1': 'Usiamo cookie tecnici necessari al funzionamento del sito e, solo con il tuo consenso, cookie analitici (Google Analytics) per capire come viene usato il sito e migliorarlo. Tutti i dettagli nella nostra ',
  'cookie.long2': '.',
  'cookie.privacyLink': 'Privacy Policy',
  'cookie.decline': 'RIFIUTA',
  'cookie.accept': 'ACCETTA',

  // --- pagina non trovata ---
  'notFound.metaTitle': 'Pagina non trovata | Sea Runner',
  'notFound.title': 'Pagina non trovata',
  'notFound.text': 'La pagina che cerchi non esiste. Scopri invece i nostri tour privati in barca.',
  'notFound.home': 'HOME',
  'notFound.tours': 'I NOSTRI TOUR',

  // ============ GUIDE (/it/guide) — testi dell'interfaccia; gli articoli stanno in src/guides/it/*.json ============
  'guides.footer': 'GUIDE',
  'guides.breadcrumb': 'Guide',
  'guides.indexMetaTitle': 'Guide alle Cinque Terre e a La Spezia',
  'guides.indexMetaDescription': 'Guide locali alle Cinque Terre, La Spezia, Portovenere e al Golfo dei Poeti scritte da Capitan Marco e Paola: in barca, quando andare, dove mangiare.',
  'guides.indexKicker': 'LE GUIDE DI SEA RUNNER',
  'guides.indexTitle': 'Cinque Terre, La Spezia e il Golfo dei Poeti, dal mare',
  'guides.indexIntro': 'Consigli pratici e di prima mano da Capitan Marco e Paola: come vedere la costa, quando venire, dove mangiare e come organizzare una giornata in mare adatta al vostro viaggio.',
  'guides.featured': 'In evidenza',
  'guides.readGuide': 'Leggi la guida',
  'guides.minRead': (n) => `${n} min di lettura`,
  'guides.moreGuides': 'Altre guide',
  'guides.filterAria': 'Filtra le guide per tema',
  'guides.all': 'Tutte',
  'guides.by': 'Di',
  'guides.authors': 'Capitan Marco e Paola',
  'guides.updated': 'Aggiornata il',
  'guides.inShort': 'In breve',
  'guides.inThisGuide': 'In questa guida',
  'guides.tocAria': 'Indice',
  'guides.faq': 'FAQ',
  'guides.faqTitle': 'Domande frequenti',
  'guides.tip': 'Il consiglio di Marco',
  'guides.tableAria': 'Tabella di confronto',
  'guides.swipe': 'Scorri per vedere tutta la tabella',
  'guides.privateTour': 'Tour privato',
  'guides.upTo': (n) => `fino a ${n} persone`,
  'guides.seeTour': 'SCOPRI IL TOUR',
  'guides.requestQuote': 'RICHIEDI UN PREVENTIVO',
  'guides.writtenBy': 'Scritta da',
  'guides.authorBio': 'Marco e Paola guidano Sea Runner, un’azienda di famiglia che dal 2021 organizza tour privati in barca da La Spezia. Capitan Marco ha la patente nautica da oltre 30 anni; Paola accoglie gli ospiti a bordo in italiano, inglese e francese. Un solo gruppo alla volta, fino a 8 persone.',
  'guides.authorReviews': '5,0 su Google · oltre 100 recensioni',
  'guides.authorPrivate': 'Privato, fino a 8 persone',
  'guides.relatedKicker': 'DALLA GUIDA AL MARE',
  'guides.relatedTitle': 'Tour privati per questo viaggio',
  'guides.moreKicker': 'CONTINUA A LEGGERE',
  'guides.moreTitle': 'Altre guide locali',
  'guides.allGuides': 'TUTTE LE GUIDE',
  'guides.ctaKicker': 'CHIEDI A CHI VIVE QUI',
  'guides.ctaIndexTitle': 'Preferisci chiedere a qualcuno del posto?',
  'guides.ctaIndexText': 'Raccontaci le tue date e dove alloggi: Capitan Marco e Paola ti suggeriranno la giornata in mare più adatta a te.',
  'guides.ctaArticleTitle': 'Organizza con noi la tua giornata in mare',
  'guides.ctaArticleText': 'Dicci la data e quanti siete. Capitan Marco e Paola ti rispondono entro 24 ore con il programma migliore per il tuo gruppo.',
  'guides.ctaPoints': ['Risposta entro 24 ore', 'Solo il vostro gruppo, fino a 8 persone', 'Nessun pagamento per chiedere'],
  'guides.ctaQuote': 'PREVENTIVO GRATUITO',
  'guides.ctaPhotoCaption': 'Tour privati in barca · La Spezia',
  'guides.waIndex': 'Ciao! Stavo leggendo le vostre guide e vorrei un consiglio su un tour privato in barca.',
  'guides.waArticle': (title) => `Ciao! Ho letto la vostra guida "${title}" e vorrei informazioni su un tour privato in barca.`,
  'guides.checkDates': 'Verifica date e preventivo',
  'guides.checkDatesNote': 'Preventivo gratuito · risposta entro 24 ore · nessun pagamento per chiedere',
  'guides.bookShort': 'Prenota',
  'guides.bookBarAria': 'Prenota un tour privato in barca',
  'guides.bookBarTour': (name) => `Tour privato · ${name}`,
  'guides.askWhatsapp': 'Scrivici su WhatsApp',
  'guides.jumpTo': 'Vai a',
  'guides.bookCardKicker': 'Prenota questa giornata in mare',
  'guides.included': 'Incluso',

  // ============ TOUR ============
  // Solo i testi. Prezzi, orari, colori e immagini restano quelli di initialTours (src/App.jsx).
  // h1 = titolo per Google della pagina del tour · seoName = come si completa "Giro in barca privato …"
  tours: {
    'cinque-terre': {
      name: 'Cinque Terre',
      subtitle: 'Giornata intera',
      duration: '7 ore',
      h1: 'Tour privato in barca alle Cinque Terre (giornata intera)',
      seoName: 'alle Cinque Terre',
      shortDesc: "I cinque borghi visti dal mare, con soste per il bagno, snorkeling e pranzo servito a bordo.",
      longDesc: "Una giornata intera dedicata alle Cinque Terre, patrimonio UNESCO, da scoprire dal mare: Riomaggiore, Manarola, Corniglia, Vernazza e Monterosso. Soste per il bagno nelle calette più suggestive, snorkeling nelle acque dell'area marina protetta e un pranzo servito a bordo, con prodotti tipici liguri. A Vernazza e a Monterosso c'è la possibilità di scendere a terra e passeggiare tra i vicoli.",
      itinerary: [
        { place: "Punto d'incontro", note: "Dal punto da voi scelto" },
        { place: 'Portovenere', note: "Passaggio panoramico davanti al borgo" },
        { place: 'Monesteroli — Campiglia', note: "Costa selvaggia: prima sosta per un bagno" },
        { place: 'Riomaggiore', note: "Il primo dei cinque borghi" },
        { place: 'Manarola', note: "Snorkeling in acque cristalline" },
        { place: 'Corniglia', note: "L'unico borgo in cima alla scogliera" },
        { place: 'Vernazza', note: "Sosta pranzo • Possibilità di scendere a terra" },
        { place: 'Monterosso', note: "Possibilità di scendere a terra • Ultima tappa" },
        { place: 'Rientro', note: "Vi riportiamo al punto di partenza" }
      ],
      itineraryFootnote: 'Circa 7 ore • Orari flessibili',
      includes: ['Pranzo con prodotti tipici', 'Open bar', 'Hostess multilingue', 'Carburante e skipper', 'Parcheggio privato gratuito', 'Teli mare e attrezzatura snorkeling']
    },
    'golfo-poeti': {
      name: 'Golfo dei Poeti',
      subtitle: 'Giornata intera',
      duration: '7 ore',
      h1: 'Tour privato in barca nel Golfo dei Poeti (giornata intera)',
      seoName: 'nel Golfo dei Poeti',
      shortDesc: "Portovenere, le isole, Lerici e Tellaro: il golfo che incantò Byron e Shelley.",
      longDesc: "Il golfo che incantò Byron e Shelley, in una giornata tutta per voi. Dalla Portovenere medievale, patrimonio UNESCO, alle isole Palmaria, Tino e Tinetto, con soste per il bagno e lo snorkeling in acque limpidissime. Poi la traversata verso San Terenzo e Lerici, dominata dal suo castello, fino al piccolo borgo di Tellaro. Pranzo servito a bordo.",
      itinerary: [
        { place: "Punto d'incontro", note: "Dal punto da voi scelto" },
        { place: 'Portovenere', note: "Borgo UNESCO • Possibilità di scendere a terra" },
        { place: 'Palmaria', note: "Bagno e snorkeling, con la Grotta Azzurra" },
        { place: 'Tino', note: "L'isola del faro e dell'antico monastero" },
        { place: 'Tinetto', note: "Facciamo il giro del più piccolo dei tre isolotti" },
        { place: 'San Terenzo', note: "Il borgo dei pescatori con il suo castello" },
        { place: 'Lerici', note: "Sosta pranzo • Vista sul castello" },
        { place: 'Tellaro', note: "Il piccolo borgo sul mare" },
        { place: 'Rientro', note: "Vi riportiamo al punto di partenza" }
      ],
      itineraryFootnote: 'Circa 7 ore • Orari flessibili',
      includes: ['Pranzo con prodotti tipici', 'Open bar', 'Hostess multilingue', 'Carburante e skipper', 'Parcheggio privato gratuito', 'Teli mare e attrezzatura snorkeling']
    },
    'portofino': {
      name: 'Portofino',
      subtitle: 'San Fruttuoso e Cinque Terre',
      duration: '10 ore',
      h1: 'Tour privato in barca a Portofino (giornata intera)',
      seoName: 'a Portofino',
      shortDesc: "Portofino e l'abbazia di San Fruttuoso, con le Cinque Terre sulla rotta del ritorno.",
      longDesc: "Una giornata lungo la Riviera di Levante, fino a uno dei porti più celebri al mondo. Prima tappa a San Fruttuoso, con la sua abbazia affacciata sul mare; poi Portofino, con tempo libero per una passeggiata. Il pranzo è servito a bordo. Bagno e snorkeling nell'area marina protetta e, al rientro, la costa delle Cinque Terre vista dal mare.",
      itinerary: [
        { place: "Punto d'incontro", note: "Dal punto da voi scelto" },
        { place: 'Costa ligure', note: "Navighiamo lungo la riviera verso Portofino" },
        { place: 'San Fruttuoso', note: "L'abbazia nella baia: bagno e visita" },
        { place: 'Portofino', note: "Sosta • Tour del borgo" },
        { place: 'Riserva marina', note: "Snorkeling in acque cristalline" },
        { place: 'Cinque Terre', note: "Le Cinque Terre dal mare, sulla via del ritorno" },
        { place: 'Rientro', note: "Vi riportiamo al punto di partenza" }
      ],
      itineraryFootnote: 'Circa 10 ore • Orari flessibili',
      includes: ['Pranzo a bordo', 'Open bar', 'Hostess multilingue', 'Carburante e skipper', 'Parcheggio privato gratuito', 'Teli mare e attrezzatura snorkeling']
    },
    'half-day-choice': {
      name: 'Mezza giornata',
      subtitle: 'Cinque Terre o Golfo dei Poeti',
      duration: '4 ore',
      h1: 'Tour privato in barca di mezza giornata: Cinque Terre o Golfo dei Poeti',
      seoName: 'di mezza giornata',
      shortDesc: "Cinque Terre o Golfo dei Poeti in quattro ore, al mattino, al pomeriggio o in serata.",
      longDesc: "Quattro ore in mare, ideali per chi ha poco tempo ma desidera comunque un'esperienza speciale. Scegliete la rotta, Cinque Terre o Golfo dei Poeti, e il momento che preferite: la luce fresca del mattino, il pomeriggio o le prime ore della sera. Con soste per il bagno e un aperitivo servito a bordo.",
      itineraryOptions: {
        cinque: {
          name: 'Cinque Terre',
          itinerary: [
            { place: "Punto d'incontro", note: "Dal punto da voi scelto" },
            { place: 'Portovenere', note: "Passaggio panoramico davanti al borgo" },
            { place: 'Riomaggiore', note: "Il primo dei cinque borghi" },
            { place: 'Manarola', note: "Snorkeling in acque cristalline" },
            { place: 'Vernazza', note: "Possibilità di scendere a terra • Ultima tappa" },
            { place: 'Rientro', note: "Vi riportiamo al punto di partenza" }
          ]
        },
        golfo: {
          name: 'Golfo dei Poeti',
          itinerary: [
            { place: "Punto d'incontro", note: "Dal punto da voi scelto" },
            { place: 'Portovenere', note: "Borgo UNESCO • Possibilità di scendere a terra" },
            { place: 'Palmaria', note: "Bagno e snorkeling, con la Grotta Azzurra" },
            { place: 'Lerici', note: "Vista sul castello • Possibilità di scendere a terra" },
            { place: 'Tellaro', note: "Piccolo borgo sul mare • Ultima tappa" },
            { place: 'Rientro', note: "Vi riportiamo al punto di partenza" }
          ]
        }
      },
      itineraryFootnote: 'Circa 4 ore • Orari flessibili',
      timeOfDay: {
        morning: { label: 'Mattina' },
        afternoon: { label: 'Pomeriggio' },
        evening: { label: 'Sera' }
      },
      includes: ['Aperitivo con prodotti tipici', 'Open bar', 'Hostess multilingue', 'Carburante e skipper', 'Parcheggio privato gratuito', 'Teli mare e attrezzatura snorkeling']
    },
    'sunset': {
      name: 'Tour al tramonto',
      subtitle: 'Aperitivo al tramonto',
      duration: '3 ore e mezza',
      h1: 'Tour privato in barca al tramonto',
      seoName: 'al tramonto',
      shortDesc: "Un aperitivo in barca mentre il sole tramonta sulla costa.",
      longDesc: "Il modo più elegante per concludere la giornata: tre ore e mezza in barca, con un aperitivo ligure e una selezione di vini del territorio, mentre il sole scende sul mare. La rotta la scegliete voi: Cinque Terre o Golfo dei Poeti.",
      itineraryOptions: {
        cinque: {
          name: 'Cinque Terre al tramonto',
          itinerary: [
            { place: "Punto d'incontro", note: "Dal punto da voi scelto" },
            { place: 'Portovenere', note: "Il borgo con la luce della sera" },
            { place: 'Riomaggiore', note: "Il tramonto visto dal mare" },
            { place: 'Manarola', note: "Aperitivo • Ultima tappa" },
            { place: 'Rientro', note: "Vi riportiamo al punto di partenza" }
          ]
        },
        golfo: {
          name: 'Golfo dei Poeti al tramonto',
          itinerary: [
            { place: "Punto d'incontro", note: "Dal punto da voi scelto" },
            { place: 'Portovenere', note: "Il borgo con la luce della sera" },
            { place: 'Palmaria', note: "Il sole che cala vicino all'isola" },
            { place: 'Lerici', note: "Aperitivo con vista sul castello" },
            { place: 'Rientro', note: "Vi riportiamo al punto di partenza" }
          ]
        }
      },
      itineraryFootnote: 'Circa 3 ore e mezza • Orari flessibili',
      includes: ['Aperitivo con prodotti tipici', 'Open bar con vini del territorio', 'Hostess multilingue', 'Carburante e skipper', 'Parcheggio privato gratuito', 'Teli mare e attrezzatura snorkeling']
    },
    'custom': {
      name: 'Su misura',
      subtitle: "La vostra giornata, come la volete voi",
      duration: 'Flessibile',
      h1: 'Tour privato in barca su misura',
      seoName: 'su misura',
      shortDesc: "Un itinerario disegnato su misura, insieme a voi.",
      longDesc: "Raccontateci cosa desiderate: destinazioni, durata e attività le definiamo insieme, per una giornata organizzata interamente su misura.",
      includes: ['Tutto su misura per voi']
    }
  },
};

export default it;
