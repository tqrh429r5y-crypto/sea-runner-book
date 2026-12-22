// ============ TESTI IN FRANCESE (searunner.it/fr/...) ============
// Stesse chiavi di en.js. Se una chiave manca qui, il sito mostra il testo inglese.
// Tono: "vous" ovunque (forma di cortesia, standard per un servizio premium in francese).

const fr = {
  // --- WhatsApp ---
  'wa.default': "Bonjour ! J'aimerais en savoir plus sur vos excursions.",
  'wa.tours': "Bonjour ! J'aimerais en savoir plus sur les excursions Sea Runner.",
  'wa.tourQuestion': (tour) => `Bonjour ! J'ai une question sur l'excursion ${tour}.`,
  'wa.title': 'Écrivez-nous sur WhatsApp',
  'wa.aria': 'Écrire à Sea Runner sur WhatsApp',
  'wa.hover': 'Écrivez-nous',

  // --- barra in alto ---
  'nav.home': 'Accueil',
  'nav.boat': 'Le bateau',
  'nav.quote': 'Demander un devis',
  'nav.faq': 'FAQ',
  'nav.tagline': 'EXCURSIONS EN BATEAU',
  'nav.toggle': 'Ouvrir ou fermer le menu',
  'nav.language': 'Langue',

  // --- piè di pagina ---
  'footer.tagline': 'EXCURSIONS PRIVÉES EN BATEAU',
  'footer.place': 'PORTO MIRABELLO • LA SPEZIA • RIVIERA ITALIENNE',
  'footer.privacy': 'POLITIQUE DE CONFIDENTIALITÉ',
  'footer.cookieSettings': 'PARAMÈTRES DES COOKIES',
  'footer.reviews': "AVIS GOOGLE",
  'footer.faq': "QUESTIONS FRÉQUENTES",

  // --- elementi comuni dei tour ---
  'tour.altSuffix': ' – excursion privée en bateau au départ de La Spezia',
  'tour.itinerary': 'ITINÉRAIRE',
  'tour.toAgree': 'À convenir',

  // --- prenotazione: SEO e dati per Google ---
  'booking.seoTitle': "Devis gratuit — Excursions privées en bateau, La Spezia",
  'booking.seoDescription': "Demandez un devis gratuit pour une excursion privée en bateau aux Cinque Terre, à Portofino ou dans le Golfe des Poètes. Réponse sous 24 heures.",
  'booking.seoTitleTour': (tour) => `Excursion privée en bateau ${tour.seoName}`,
  'booking.seoDescriptionTour': (tour) => `${tour.shortDesc} Devis gratuit, réponse sous 24 heures.`,
  'booking.h1': 'Excursions privées en bateau au départ de La Spezia',
  'schema.tripName': (name) => `${name} — Excursion privée en bateau`,
  'schema.touristType': 'Excursion privée en bateau',
  'schema.tours': 'Excursions',
  'about.seoTitle': "Qui sommes-nous — Capitaine Marco et Paola",
  'about.seoDescription': "Le capitaine Marco et Paola proposent des excursions privées en bateau au départ de La Spezia depuis 2021, à bord de leur Jeanneau Cap Camarat 9.0 WA.",
  'about.kicker': "QUI SOMMES-NOUS",
  'about.h1': "Marco et Paola",
  'about.breadcrumb': "Qui sommes-nous",
  'about.footer': "QUI SOMMES-NOUS",
  'about.cta': "VOIR NOS EXCURSIONS",
  'about.paragraphs': ["Nous sommes Marco et Paola. Depuis juin 2021, nous emmenons de petits groupes depuis La Spezia à la découverte des Cinque Terre, de Portovenere, du Golfe des Poètes et de Portofino par la mer.", "Marco est le capitaine : il a son permis bateau depuis plus de 30 ans et connaît chaque crique de cette côte. Paola s’occupe de vous à bord, en français, en italien ou en anglais.", "Notre bateau s’appelle Sea Runner II, un Jeanneau Cap Camarat 9.0 WA de 2021, avec toilettes, douche, bimini pour l’ombre et panneaux solaires. Un seul groupe à la fois, jusqu’à 8 personnes : jamais d’excursion partagée.", "Nous avons les autorisations pour naviguer et mouiller dans l’Aire marine protégée des Cinque Terre, et le bateau dispose de tout l’équipement de sécurité obligatoire, dont le système AIS.", "Nous partons de Porto Mirabello, au centre de La Spezia, et pouvons vous retrouver près du terminal de croisière, à Portovenere ou à Lerici."],
  'schema.offerNote': 'Prix pour le bateau entier (pas par personne), jusqu\u2019à 8 personnes, skipper et carburant inclus.',

  // --- prenotazione: passi ---
  'steps.tour': 'EXCURSION',
  'steps.date': 'DATE',
  'steps.details': 'COORDONNÉES',

  // --- passo 1: scelta del tour ---
  'step1.kicker': 'DEMANDEZ UN DEVIS GRATUIT',
  'step1.title': 'Choisissez votre excursion',
  'step1.intro': "Excursions privées en bateau le long de la Riviera italienne. Dites-nous ce qui vous ferait plaisir : nous vous enverrons un devis sur mesure.",
  'card.price': 'PRIX',
  'card.onRequest': 'Sur demande',
  'card.privateFlexible': 'Privé · Itinéraire flexible',
  'card.checkPrice': 'VOIR LE PRIX →',
  'step1.faqQuestion': 'Des questions avant de réserver ?',
  'step1.faqLink': 'LIRE LA FAQ →',

  // --- passo 2: data, orario, ospiti ---
  'step2.changeTour': "← CHANGER D'EXCURSION",
  'step2.noticeStrong': 'Il s’agit d’une demande de disponibilité.',
  'step2.noticeText': " Aucun paiement n’est demandé : sous 24 heures, le capitaine Marco vous contactera pour confirmer la disponibilité et vous envoyer un devis sur mesure.",
  'step2.flexibleTime': (time) => ` (~${time}, flexible)`,
  'step2.guestsRange': (max) => `1 à ${max} personnes`,
  'step2.itineraryNote': "Voici l'itinéraire indicatif : il peut être adapté à vos envies et à l'état de la mer.",
  'step2.included': 'CE QUI EST INCLUS',
  'step2.notIncluded': 'NON INCLUS :',
  'step2.chooseItinerary': 'CHOISISSEZ VOTRE ITINÉRAIRE',
  'step2.selectDate': 'CHOISISSEZ LA DATE',
  'step2.checkingBanner': "Nous vérifions les disponibilités : merci de patienter un instant avant de choisir une date",
  'step2.weekdays': ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  'step2.checkingTitle': 'Vérification des disponibilités…',
  'step2.specialPrice': 'Prix spécial disponible',
  'step2.crossedOut': 'BARRÉ = INDISPONIBLE',
  'step2.updating': 'MISE À JOUR DES DISPONIBILITÉS...',
  'step2.upToDate': 'DISPONIBILITÉS À JOUR',
  'step2.localOnly': 'DISPONIBILITÉ À CONFIRMER',
  'step2.timeOfDay': 'MOMENT DE LA JOURNÉE',
  'step2.schedule': 'HORAIRE',
  'step2.timeToAgree': 'Horaire à convenir avec le skipper',
  'step2.guests': 'PASSAGERS',
  'step2.max': 'MAX',
  'step2.meetingPoint': 'POINT DE RENDEZ-VOUS',
  'step2.other': 'Autre',
  'step2.otherPlaceholder': 'Indiquez le point de rendez-vous souhaité...',
  'step2.feasibility': 'LE SKIPPER CONFIRMERA LA FAISABILITÉ',
  'step2.continue': 'CONTINUER →',
  'step2.changedMind': "ENVIE DE COMPARER ?",
  'step2.otherTours': 'Découvrez nos autres excursions',
  'step2.viewTour': "VOIR L'EXCURSION →",
  'step2.backToAll': '← TOUTES LES EXCURSIONS',

  // --- passo 3: dati del cliente ---
  'step3.back': '← RETOUR',
  'step3.kicker': 'DERNIÈRE ÉTAPE : VOS COORDONNÉES',
  'step3.title': "Comment pouvons-nous vous contacter ?",
  'step3.intro': "Laissez-nous vos coordonnées : vous recevrez un devis sur mesure sous 24 heures. Aucun paiement n’est demandé à ce stade.",
  'step3.name': 'NOM ET PRÉNOM *',
  'step3.namePlaceholder': 'Marie Dupont',
  'step3.email': 'E-MAIL *',
  'step3.emailPlaceholder': 'vous@email.com',
  'step3.phone': 'TÉLÉPHONE *',
  'step3.language': 'LANGUE PRÉFÉRÉE',
  'step3.dietary': 'RÉGIME ALIMENTAIRE',
  'step3.allergiesCheck': 'Un ou plusieurs passagers ont des allergies ou intolérances alimentaires',
  'step3.allergiesLabel': 'PRÉCISEZ LES ALLERGIES OU INTOLÉRANCES *',
  'step3.allergiesPlaceholder': 'ex. sans gluten, allergie aux fruits à coque, végétarien, intolérance au lactose...',
  'step3.mobility': 'MOBILITÉ',
  'step3.mobilityCheck': 'Un ou plusieurs passagers sont à mobilité réduite',
  'step3.mobilityLabel': 'MERCI DE PRÉCISER *',
  'step3.mobilityPlaceholder': "ex. fauteuil roulant, difficultés à marcher, besoin d'aide pour monter à bord...",
  'step3.requests': 'DEMANDES PARTICULIÈRES',
  'step3.requestsPlaceholderCustom': "Racontez-nous la journée dont vous rêvez...",
  'step3.requestsPlaceholder': "Occasion spéciale, préférences ou toute autre demande...",

  // --- avvisi, punto d'incontro crociere, prezzo per barca intera (dic 2026) ---
  'card.requestQuote': "DEMANDER UN DEVIS →",
  'price.wholeBoat': "Pour le bateau entier, jusqu’à 8 personnes",
  'step2.prevMonth': "Mois précédent",
  'step2.nextMonth': "Mois suivant",
  'step2.fewerGuests': "Moins de passagers",
  'step2.moreGuests': "Plus de passagers",
  'step2.cruiseTerminal': "Terminal de croisière (La Spezia)",
  'step2.cruiseTerminal1': "Terminal de croisière",
  'step2.cruiseTerminal2': "(La Spezia)",
  'step2.cruiseNote': "Nous vous retrouvons à environ 5 minutes à pied du terminal et vous ramenons au port bien avant l’heure de retour à bord. À l’étape suivante, indiquez-nous votre navire et ses horaires.",
  'step3.phonePlaceholder': "+33 6 12 34 56 78",
  'step3.requestsPlaceholderCruise': "Nom du navire, heure d'arrivée et de retour à bord...",
  'step3.sending': "ENVOI EN COURS…",
  'recap.includes': "Inclus :",
  'missing.title': "Vous y êtes presque, il manque :",
  'missing.itinerary': "l'itinéraire",
  'missing.date': "la date",
  'missing.time': "un moment de la journée disponible à cette date",
  'missing.meeting': "le point de rendez-vous",
  'missing.name': "vos nom et prénom",
  'missing.email': "une adresse e-mail valide",
  'missing.phone': "un numéro de téléphone avec indicatif",
  'missing.allergies': "les allergies ou intolérances",
  'missing.mobility': "les besoins de mobilité",
  'missing.notes': "quelques mots sur la journée que vous imaginez (demandes particulières)",
  'missing.privacy': "la case de la Politique de confidentialité",
  'missing.health': "votre accord pour les données de santé",

  // --- riepilogo della richiesta ---
  'recap.title': 'VOTRE DEMANDE',
  'recap.tour': 'Excursion',
  'recap.itinerary': 'Itinéraire',
  'recap.date': 'Date',
  'recap.time': 'Horaire',
  'recap.guests': 'Passagers',
  'recap.meetingPoint': 'Point de rendez-vous',
  'recap.tourBase': "Prix de base de l'excursion",
  'recap.datePrice': 'Prix pour cette date',
  'recap.indicative': 'Prix indicatif',
  'recap.estimateNote': "Ce prix est indicatif : le prix définitif vous sera confirmé par le skipper selon la date, le nombre de passagers et vos demandes.",
  'recap.tailoredNote': 'Pour les excursions sur mesure, le prix final est confirmé par le skipper selon vos demandes.',

  // --- errore di invio ---
  'error.title': "Votre demande n'a pas pu être envoyée",
  'error.spam1': "Notre système n'a pas pu valider votre demande. Vérifiez ",
  'error.carefully': 'attentivement',
  'error.spam2': ' les informations saisies : assurez-vous que votre ',
  'error.phone': 'numéro de téléphone',
  'error.and': ' et votre ',
  'error.emailAddress': 'adresse e-mail',
  'error.spam3': ' sont écrits correctement et en entier, sans faute ni caractère manquant, puis réessayez. Si le problème persiste, contactez-nous directement :',
  'error.generic': "Contactez-nous directement, nous serons ravis de vous aider :",
  'error.whatsapp': (tour, date) => `Bonjour ! J'ai essayé d'envoyer une demande pour l'excursion ${tour} du ${date} mais quelque chose n'a pas fonctionné. Pouvez-vous m'aider ?`,
  'error.technical': "DÉTAILS TECHNIQUES (pour l'assistance)",

  // --- consensi privacy ---
  'consent.privacy1': "J'ai lu la ",
  'consent.privacyLink': 'Politique de confidentialité',
  'consent.privacy2': ' et je comprends que mes données seront utilisées pour traiter ma demande de réservation. ',
  'consent.health': "Je consens expressément au traitement des données de santé que je fournis (allergies et/ou mobilité réduite), utilisées exclusivement pour garantir ma sécurité et mon confort à bord (art. 9.2.a RGPD). ",

  // --- invio ---
  'step3.submit': 'ENVOYER MA DEMANDE',
  'step3.disclaimer': 'Vous ne réservez et ne payez rien pour le moment : nous vous contacterons sous 24 heures pour confirmer la disponibilité et vous envoyer le devis définitif.',
  'step3.signature': 'CAPITAINE MARCO & PAOLA · LA SPEZIA',

  // --- pagina di conferma ---
  'thanks.metaTitle': 'Merci — Demande reçue | Sea Runner',
  'thanks.kicker': 'DEMANDE DE DEVIS REÇUE',
  'thanks.title': 'Merci,',
  'thanks.body1': "Votre demande nous est bien parvenue. Sous 24 heures, nous vous répondrons à l’adresse ",
  'thanks.body2': ' avec la confirmation de disponibilité et votre devis sur mesure. ',
  'thanks.noPayment': 'Aucun paiement n’est demandé à ce stade.',
  'thanks.reachUs': 'BESOIN DE NOUS JOINDRE DIRECTEMENT ?',
  'thanks.or': 'ou',
  'thanks.yourRequest': 'VOTRE DEMANDE',
  'thanks.date': 'Date : ',
  'thanks.time': 'Horaire : ',
  'thanks.guests': 'Passagers : ',
  'thanks.meeting': 'Rendez-vous : ',
  'thanks.newBooking': 'NOUVELLE DEMANDE',
  'thanks.moreQuestions': "Pour toute autre question, écrivez-nous : nous serons ravis de vous aider.",
  'thanks.whatsapp': (tour, date) => `Bonjour ! Je viens d'envoyer une demande pour l'excursion ${tour} du ${date}. J'ai une question...`,
  'thanks.whatsappButton': 'ÉCRIVEZ-NOUS SUR WHATSAPP',

  // --- FAQ ---
  'faq.kicker': 'BON À SAVOIR',
  'faq.title': 'Questions fréquentes',
  'faq.items': [
    {
      q: 'Les repas et les boissons sont-ils inclus à bord ?',
      a: `Oui. Chaque excursion comprend un open bar et un apéritif avec des produits typiques. Pour les excursions à la journée (Cinque Terre, Golfe des Poètes, Portofino), un déjeuner est également servi à bord. En cas d'allergies ou de préférences alimentaires, il suffit de nous prévenir à l'avance : nous adapterons le menu à vos besoins.`
    },
    {
      q: 'Que se passe-t-il en cas de mauvais temps ?',
      a: `Votre sécurité passe avant tout. Le capitaine Marco suit attentivement les prévisions et évalue si l'état de la mer permet de sortir. Si ce n'est pas le cas, nous reportons l'excursion à une autre date de votre choix ou nous vous remboursons intégralement, sans aucune pénalité.`
    },
    {
      q: 'Les enfants et les personnes âgées peuvent-ils monter à bord ?',
      a: `Bien sûr. Le bateau est sûr, confortable et adapté aux familles : gilets de sauvetage pour enfants à bord, plateforme de bain pour entrer et sortir de l'eau facilement et zones d'ombre pour les heures les plus chaudes.`
    },
    {
      q: "L'excursion est-elle vraiment privée ? D'autres passagers peuvent-ils se joindre à nous ?",
      a: `Oui, à 100 %. À bord, il n'y aura que vous et les personnes que vous aurez choisies : aucun inconnu, aucune excursion partagée. La journée vous appartient, à votre rythme.`
    },
    {
      q: "Peut-on personnaliser l'itinéraire ?",
      a: `Oui. Chaque excursion suit un itinéraire de référence, que le capitaine Marco adapte à l'état de la mer et à vos envies. Un arrêt plus long dans une crique, plus de temps dans un village, une étape en moins : il suffit de demander.`
    },
    {
      q: "Faut-il avoir de l'expérience en navigation ?",
      a: `Aucune. Nos excursions s'adressent à tous, de ceux qui montent sur un bateau pour la première fois aux passionnés de mer. Le capitaine Marco a son permis bateau depuis plus de 30 ans et gère chaque situation avec expérience : il ne vous reste qu'à vous détendre et profiter de la journée.`
    },
    {
      q: 'Êtes-vous autorisés à naviguer dans le parc marin des Cinque Terre ? Le bateau est-il entièrement équipé pour la sécurité ?',
      a: `Oui. Nous disposons de toutes les autorisations officielles pour naviguer et mouiller dans l'Aire marine protégée des Cinque Terre, et le bateau est doté d'un équipement de sécurité professionnel : AIS (localisation en temps réel), signaux de détresse, gilets de sauvetage pour tous les passagers, trousse de premiers secours et tout l'équipement obligatoire, contrôlé régulièrement.`
    },
    {
      q: 'Peut-on apporter nos propres boissons et aliments à bord ?',
      a: `Bien sûr. En plus de ce que nous servons à bord, vous pouvez apporter une bouteille de vin ou de champagne, un gâteau d'anniversaire ou tout ce qui rendra la journée unique. Prévenez-nous à l'avance : nous préparerons tout au mieux.`
    },
    {
      q: 'Pouvez-vous organiser la journée pour une occasion spéciale ?',
      a: `Avec plaisir. De nombreux passagers nous choisissent pour une demande en mariage, un voyage de noces, un anniversaire de mariage ou un anniversaire : la mer est le cadre idéal pour un moment inoubliable. Dites-nous ce que vous imaginez et nous nous occupons des détails : fleurs, décoration, gâteau, musique ou un moment rien qu'à vous au coucher du soleil.`
    },
    {
      q: 'Y a-t-il un nombre minimum de passagers ?',
      a: `Non. L'excursion est toujours privée, que vous soyez 2 ou 8. Pour un couple, c'est l'une des façons les plus intimes de découvrir la côte : vous deux, la mer et la Riviera italienne.`
    },
    {
      q: 'Peut-on venir avec notre chien ?',
      a: `Oui, les chiens sont les bienvenus à bord. Prévenez-nous à l'avance : nous veillerons à ce que tout soit prêt pour leur confort aussi.`
    }
  ],

  // --- social ---
  'social.kicker': 'SUIVEZ LE VOYAGE',
  'social.title': "La Riviera, jour après jour",
  'social.text': "Couchers de soleil, criques cachées et coulisses de nos journées en mer. Suivez-nous pour ne pas manquer la prochaine sortie.",

  // --- home ---
  'home.seoTitle': "Excursions privées en bateau, Cinque Terre et Portofino",
  'home.seoDescription': "Excursions privées en bateau depuis La Spezia avec le capitaine Marco et Paola : Cinque Terre, Portofino, Golfe des Poètes. Jusqu’à 8 personnes.",
  'home.schemaDescription': 'Excursions privées en bateau au départ de La Spezia le long de la Riviera italienne. Cinque Terre, Portofino, Portovenere et le Golfe des Poètes à bord de notre Cap Camarat 9.0 WA primé, avec le capitaine Marco et Paola : bateau entièrement privatisé, jamais partagé. Départs de Porto Mirabello.',
  'home.heroKicker': 'LA SPEZIA · RIVIERA ITALIENNE',
  'home.heroTitle': 'Excursions privées en bateau sur la',
  'home.heroTitleScript': 'Riviera italienne',
  'home.heroText': "Les Cinque Terre, Portofino et le Golfe des Poètes, à bord d'un bateau rien que pour vous, avec le capitaine Marco et Paola.",
  'home.ctaQuote': 'DEMANDER UN DEVIS',
  'home.ctaBoat': 'DÉCOUVRIR LE BATEAU',
  'home.scroll': 'DÉFILEZ',
  'home.storyKicker': 'NOTRE HISTOIRE',
  'home.storyTitle': 'La Ligurie vue de la mer',
  'home.storyText1': "Nous sommes Marco et Paola, et nous vous accueillons à bord pour une expérience entièrement privée. Pas de foule, pas d'horaires imposés : juste vous et vos proches, à la découverte de la côte à votre rythme.",
  'home.storyText2': "Des criques cachées, inaccessibles aux grands bateaux. Du snorkeling dans l'aire marine protégée, avec ceux qui la connaissent depuis toujours. Un déjeuner servi à bord, avec des produits typiques et des vins de Ligurie, face aux emblématiques Cinque Terre. Chaque journée est pensée sur mesure pour vous.",
  'home.reviewsKicker': 'NOS PASSAGERS EN PARLENT',
  'home.reviewsTitle': '5,0 sur Google · plus de 100 avis',
  'home.reviewsText': 'Ne nous croyez pas sur parole : lisez ce que des passagers du monde entier racontent de leur journée en mer avec nous.',
  'home.readOnGoogle': 'Lire sur Google',
  'home.readOnTripadvisor': 'Lire sur TripAdvisor',
  'home.toursKicker': 'EXPÉRIENCES EXCLUSIVES',
  'home.toursTitle': 'Choisissez votre excursion',
  'home.viewAllTours': 'VOIR TOUTES LES EXCURSIONS →',
  'home.boatImageAlt': "Le bateau privé Sea Runner devant le phare de l'île du Tino, côte des Cinque Terre",
  'home.boatKicker': 'LE BATEAU',
  'home.boatText': "Le silence au mouillage grâce aux panneaux solaires, une navigation stable et douce grâce aux flaps automatiques. Bimini extensible, toilettes à bord et tout le confort pour profiter pleinement d'une journée en mer.",
  'home.boatCta': 'DÉCOUVRIR LE BATEAU →',
  'home.contactKicker': 'CONTACT',
  'home.contactTitle': 'Écrivez-nous directement',
  'home.contactText': 'Une question avant de réserver ? Nous vous répondons nous-mêmes, Marco et Paola, au plus vite.',

  // --- pagina della barca ---
  // --- pagina per i crocieristi (/shore-excursion) ---
  "cruise.seoTitle": "Escale à La Spezia : excursion privée en bateau",
  "cruise.seoDescription": "Escale à La Spezia ? Découvrez les Cinque Terre ou Portovenere en bateau privé, rien que pour votre groupe. Rendez-vous près du terminal de croisière, retour au port bien avant l'heure d'embarquement.",
  "cruise.breadcrumb": "Croisiéristes",
  "cruise.kicker": "POUR LES CROISIÉRISTES",
  "cruise.title": "Excursion privée en bateau depuis le port de croisière de La Spezia",
  "cruise.intro": "Votre navire fait escale à La Spezia pour la journée. Nous vous retrouvons à quelques pas du terminal de croisière et vous emmenons aux Cinque Terre ou à Portovenere sur un bateau rien que pour vous. Puis nous vous ramenons au port bien avant l'heure de retour à bord.",
  "cruise.imageAlt": "Le bateau privé Sea Runner le long des Cinque Terre – excursion depuis le port de croisière de La Spezia",
  "cruise.specWalkValue": "5 min",
  "cruise.specWalkLabel": "À PIED",
  "cruise.specWalkNote": "du terminal de croisière",
  "cruise.specGuestsValue": "Jusqu'à 8",
  "cruise.specGuestsLabel": "PASSAGERS",
  "cruise.specGuestsNote": "un seul groupe",
  "cruise.specBackValue": "En avance",
  "cruise.specBackLabel": "AU PORT",
  "cruise.specBackNote": "avant le retour à bord",
  "cruise.howKicker": "COMMENT ÇA SE PASSE",
  "cruise.howTitle": "Une journée organisée selon les horaires du navire",
  "cruise.steps": ["Envoyez-nous une demande avec la date et indiquez dans les demandes particulières l'heure d'arrivée et l'heure de retour à bord du navire.", "Marco et Paola vous répondent sous 24 heures et vous proposent l'excursion adaptée à vos horaires.", "Le jour J, nous nous retrouvons au point convenu près du terminal de croisière, à environ 5 minutes à pied.", "Baignade, snorkeling et boissons à bord, puis retour au port avec tout le temps nécessaire."],
  "cruise.toursKicker": "QUELLE EXCURSION CHOISIR",
  "cruise.toursTitle": "Selon le temps dont vous disposez",
  "cruise.tourText": {"half-day-choice": "Le choix le plus simple pour la plupart des escales : la côte des Cinque Terre ou le golfe des Poètes, avec une pause baignade et l'apéritif à bord.", "cinque-terre": "Si votre navire repart le soir : les cinq villages depuis la mer, pauses baignade, déjeuner à bord et possibilité de descendre à terre.", "golfo-poeti": "Portovenere et les îles de Palmaria, Tino et Tinetto, tout près du port, avec déjeuner à bord.", "custom": "Escale courte ou horaires particuliers ? Donnez-nous vos horaires et nous construisons l'itinéraire autour."},
  "cruise.tourButton": "VOIR L'EXCURSION →",
  "cruise.includedKicker": "TOUJOURS INCLUS",
  "cruise.guidesKicker": "À LIRE AVANT DE RÉSERVER",
  "guideLink.which-boat-tour-cinque-terre": "Quelle excursion en bateau choisir",
  "guideLink.portovenere-boat-tour": "Portovenere en bateau",
  "guideLink.la-spezia-boat-tour": "Que faire à La Spezia",
  "guideLink.sunset-boat-tour-la-spezia": "Coucher de soleil en bateau",
  "guideLink.cinque-terre-day-trip-from-tuscany": "Cinque Terre depuis la Toscane",
  "guideLink.la-spezia-cruise-port-cinque-terre": "Escale à La Spezia : les Cinque Terre en un jour",
  "guideLink.cinque-terre-boat-or-train": "Cinque Terre en bateau ou en train",
  "guideLink.cinque-terre-with-kids": "Cinque Terre avec des enfants",
  "cruise.included": ["Marco et Paola à bord", "Le carburant", "Boissons à bord : eau, sodas, bière, vins locaux et Prosecco", "Équipement de snorkeling et serviettes", "Déjeuner à bord pour les excursions à la journée, apéritif pour les demi-journées"],
  "cruise.ctaText": "Indiquez-nous votre navire et vos horaires : nous répondons sous 24 heures.",
  "cruise.ctaButton": "DEMANDER UN DEVIS →",
  "cruise.whatsapp": "Bonjour ! J'arrive à La Spezia en croisière et je voudrais une excursion privée en bateau.",
  "footer.cruise": "CROISIÉRISTES",

  'boat.seoTitle': "Notre bateau avec skipper : Jeanneau Cap Camarat 9.0 WA",
  'boat.seoDescription': "Sea Runner II, notre Jeanneau Cap Camarat 9.0 WA : bimini, toilettes avec douche, panneaux solaires. Le bateau de nos excursions privées depuis La Spezia.",
  'boat.breadcrumb': 'Le bateau',
  'boat.kicker': 'LE BATEAU',
  'boat.awards': "Bateau de l'année · plusieurs fois primé",
  'boat.intro': "Un bateau primé, choisi pour une seule raison : vous offrir la mer sous son plus beau jour.",
  'boat.specGuestsValue': "jusqu'à 8",
  'boat.specGuestsLabel': 'PASSAGERS',
  'boat.specGuestsNote': '+ équipage',
  'boat.specBathValue': 'Toilettes',
  'boat.specBathLabel': 'À BORD',
  'boat.specBiminiValue': 'Bimini',
  'boat.specBiminiLabel': 'EXTENSIBLE',
  'boat.silenceKicker': 'SILENCE AU MOUILLAGE',
  'boat.silenceTitle': 'Rien que le bruit de la mer',
  'boat.silenceText': "Les panneaux solaires alimentent les deux réfrigérateurs toute la journée, même au mouillage : pas de générateur, pas de bruit, zéro émission. Moteurs coupés, on n'entend plus que la mer.",
  'boat.cruisingKicker': 'NAVIGATION EN DOUCEUR',
  'boat.cruisingTitle': 'Stable, vague après vague',
  'boat.cruisingText': "Les flaps automatiques corrigent l'assiette en temps réel pour une navigation stable et confortable. Les deux moteurs Yamaha de 225 ch offrent toute la puissance nécessaire, mais à bord, on prend son temps.",
  'boat.shadeKicker': "DE L'OMBRE QUAND VOUS VOULEZ",
  'boat.shadeTitle': 'Soleil ou ombre, à vous de choisir',
  'boat.shadeText': "Le bimini extensible couvre tout le pont arrière aux heures les plus chaudes et se replie en quelques secondes quand vous avez envie de soleil et de brise.",
  'boat.comfortKicker': 'TOUT LE NÉCESSAIRE',
  'boat.comfortTitle': "Tout le confort, même en mer",
  'boat.comfortText': "Toilettes privées, douche d'eau douce, système audio bluetooth Fusion, grande plateforme de bain et réfrigérateurs toujours bien remplis : tout ce qu'il faut pour une journée entière en mer.",
  'boat.layoutKicker': 'PLAN DU BATEAU',
  'boat.layoutTitle': "Les espaces à bord",
  'boat.layoutComingSoon': 'PLAN BIENTÔT DISPONIBLE',
  'boat.layoutAlt': 'Cap Camarat 9.0 WA Sea Runner — plan et aménagement du bateau',
  'boat.layoutCredit': 'Plan officiel Jeanneau',
  'boat.ctaText': 'Envie de connaître les prix et les disponibilités ?',
  'boat.ctaButton': 'DEMANDER UN DEVIS →',
  'boat.photosComingSoon': 'PHOTOS DU BATEAU BIENTÔT DISPONIBLES',
  'boat.photoAlts': [
    "Le bateau privé Sea Runner devant le phare de l'île du Tino, Cinque Terre",
    'Le Cap Camarat 9.0 WA de Sea Runner naviguant le long de la Riviera italienne',
    'Le bateau Sea Runner vu du ciel dans le Golfe des Poètes',
    'Les toilettes à bord du Cap Camarat 9.0 WA de Sea Runner',
    "Réfrigérateur alimenté à l'énergie solaire à bord de Sea Runner",
    'Apéritif au coucher du soleil à la table de Sea Runner pendant une excursion privée',
  ],
  'boat.photoFallbackAlt': (n) => `Photo du bateau Sea Runner ${n}`,
  'boat.prevPhoto': 'Photo précédente',
  'boat.nextPhoto': 'Photo suivante',
  'boat.goToPhoto': (n) => `Aller à la photo ${n}`,

  // --- banner cookie ---
  'cookie.short': "Nous utilisons des cookies analytiques (Google Analytics) uniquement avec votre accord. ",
  'cookie.long1': "Nous utilisons des cookies techniques nécessaires au fonctionnement du site et, uniquement avec votre accord, des cookies analytiques (Google Analytics) pour comprendre comment le site est utilisé et l'améliorer. Tous les détails dans notre ",
  'cookie.long2': '.',
  'cookie.privacyLink': 'Politique de confidentialité',
  'cookie.decline': 'REFUSER',
  'cookie.accept': 'ACCEPTER',

  // --- pagina non trovata ---
  'notFound.metaTitle': 'Page introuvable | Sea Runner',
  'notFound.title': 'Page introuvable',
  'notFound.text': "La page que vous cherchez n'existe pas. Découvrez plutôt nos excursions privées en bateau.",
  'notFound.home': 'ACCUEIL',
  'notFound.tours': 'NOS EXCURSIONS',

  // ============ GUIDES (/fr/guides) — textes de l'interface ; les articles sont dans src/guides/fr/*.json ============
  'guides.footer': 'GUIDES',
  'guides.breadcrumb': 'Guides',
  'guides.indexMetaTitle': 'Guides des Cinque Terre et de La Spezia',
  'guides.indexMetaDescription': 'Guides locaux des Cinque Terre, de La Spezia, de Portovenere et du golfe des Poètes par le capitaine Marco et Paola : en bateau, quand partir, où manger.',
  'guides.indexKicker': 'LES GUIDES SEA RUNNER',
  'guides.indexTitle': 'Cinque Terre, La Spezia et le golfe des Poètes, depuis la mer',
  'guides.indexIntro': 'Des conseils pratiques et de première main du capitaine Marco et de Paola : comment découvrir la côte, quand venir, où manger et comment organiser une journée en mer adaptée à votre voyage.',
  'guides.featured': 'À la une',
  'guides.readGuide': 'Lire le guide',
  'guides.minRead': (n) => `${n} min de lecture`,
  'guides.moreGuides': 'Autres guides',
  'guides.filterAria': 'Filtrer les guides par thème',
  'guides.all': 'Tous',
  'guides.by': 'Par',
  'guides.authors': 'Capitaine Marco et Paola',
  'guides.updated': 'Mis à jour le',
  'guides.inShort': 'En bref',
  'guides.inThisGuide': 'Dans ce guide',
  'guides.tocAria': 'Sommaire',
  'guides.faq': 'FAQ',
  'guides.faqTitle': 'Questions fréquentes',
  'guides.tip': 'Le conseil de Marco',
  'guides.tableAria': 'Tableau comparatif',
  'guides.swipe': 'Faites glisser pour voir tout le tableau',
  'guides.privateTour': 'Excursion privée',
  'guides.upTo': (n) => `jusqu’à ${n} personnes`,
  'guides.seeTour': 'VOIR L’EXCURSION',
  'guides.requestQuote': 'DEMANDER UN DEVIS',
  'guides.writtenBy': 'Écrit par',
  'guides.authorBio': 'Marco et Paola dirigent Sea Runner, une entreprise familiale qui propose des excursions privées en bateau depuis La Spezia depuis 2021. Le capitaine Marco a son permis bateau depuis plus de 30 ans ; Paola accueille les passagers à bord en français, en anglais et en italien. Un seul groupe à la fois, jusqu’à 8 personnes.',
  'guides.authorReviews': '5,0 sur Google · plus de 100 avis',
  'guides.authorPrivate': 'Privé, jusqu’à 8 personnes',
  'guides.relatedKicker': 'DU GUIDE À LA MER',
  'guides.relatedTitle': 'Excursions privées pour ce voyage',
  'guides.moreKicker': 'À LIRE AUSSI',
  'guides.moreTitle': 'Autres guides locaux',
  'guides.allGuides': 'TOUS LES GUIDES',
  'guides.ctaKicker': 'DEMANDEZ À UN LOCAL',
  'guides.ctaIndexTitle': 'Vous préférez demander à quelqu’un du coin ?',
  'guides.ctaIndexText': 'Indiquez-nous vos dates et votre lieu de séjour : le capitaine Marco et Paola vous proposeront la journée en mer qui vous convient le mieux.',
  'guides.ctaArticleTitle': 'Préparez votre journée en mer avec nous',
  'guides.ctaArticleText': 'Indiquez-nous la date et le nombre de personnes. Le capitaine Marco et Paola vous répondent sous 24 heures avec le meilleur programme pour votre groupe.',
  'guides.ctaPoints': ['Réponse sous 24 heures', 'Votre groupe seul, jusqu’à 8 personnes', 'Aucun paiement pour demander'],
  'guides.ctaQuote': 'DEVIS GRATUIT',
  'guides.ctaPhotoCaption': 'Excursions privées en bateau · La Spezia',
  'guides.waIndex': 'Bonjour ! Je lisais vos guides et j’aimerais un conseil pour une excursion privée en bateau.',
  'guides.waArticle': (title) => `Bonjour ! J’ai lu votre guide « ${title} » et j’aimerais des informations sur une excursion privée en bateau.`,
  'guides.checkDates': 'Voir dates et devis',
  'guides.checkDatesNote': 'Devis gratuit · réponse sous 24 h · aucun paiement pour demander',
  'guides.bookShort': 'Réserver',
  'guides.bookBarAria': 'Réserver une excursion privée en bateau',
  'guides.bookBarTour': (name) => `Excursion privée · ${name}`,
  'guides.askWhatsapp': 'Écrire sur WhatsApp',
  'guides.jumpTo': 'Aller à',
  'guides.bookCardKicker': 'Réservez cette journée en mer',
  'guides.included': 'Inclus',

  // ============ TOUR ============
  tours: {
    'cinque-terre': {
      name: 'Cinque Terre',
      subtitle: 'Excursion à la journée',
      duration: '7 heures',
      h1: 'Excursion privée en bateau aux Cinque Terre (journée complète)',
      seoName: 'aux Cinque Terre',
      shortDesc: "Les cinq villages vus de la mer, avec arrêts baignade, snorkeling et déjeuner servi à bord.",
      longDesc: "Une journée entière consacrée aux Cinque Terre, classées à l'UNESCO, à découvrir depuis la mer : Riomaggiore, Manarola, Corniglia, Vernazza et Monterosso. Baignade dans les plus belles criques, snorkeling dans les eaux de l'aire marine protégée et déjeuner servi à bord, avec des produits typiques de Ligurie. À Vernazza et à Monterosso, vous pourrez descendre à terre et flâner dans les ruelles.",
      itinerary: [
        { place: 'Point de rendez-vous', note: "Depuis le point de rendez-vous de votre choix" },
        { place: 'Portovenere', note: "Passage panoramique devant le village" },
        { place: 'Monesteroli — Campiglia', note: "Une côte sauvage : premier arrêt baignade" },
        { place: 'Riomaggiore', note: "Le premier des cinq villages" },
        { place: 'Manarola', note: "Snorkeling dans une eau cristalline" },
        { place: 'Corniglia', note: "Le seul village perché en haut de la falaise" },
        { place: 'Vernazza', note: "Pause déjeuner • Possibilité de descendre à terre" },
        { place: 'Monterosso', note: "Possibilité de descendre à terre • Dernière étape" },
        { place: 'Retour', note: "Nous vous ramenons au point de départ" }
      ],
      itineraryFootnote: 'Environ 7 heures • Horaires flexibles',
      includes: ['Déjeuner italien', 'Open bar', 'Hôtesse multilingue', 'Carburant et skipper', 'Parking privé gratuit', 'Serviettes et équipement de snorkeling']
    },
    'golfo-poeti': {
      name: 'Golfe des Poètes',
      subtitle: 'Excursion à la journée',
      duration: '7 heures',
      h1: 'Excursion privée en bateau dans le Golfe des Poètes (journée complète)',
      seoName: 'dans le Golfe des Poètes',
      shortDesc: "Portovenere, les îles, Lerici et Tellaro : le golfe qui a charmé Byron et Shelley.",
      longDesc: "Le golfe qui a charmé Byron et Shelley, le temps d'une journée rien qu'à vous. De Portovenere la médiévale, classée à l'UNESCO, aux îles Palmaria, Tino et Tinetto, avec arrêts baignade et snorkeling dans une eau limpide. Puis la traversée vers San Terenzo et Lerici, dominée par son château, jusqu'au petit village de Tellaro. Déjeuner servi à bord.",
      itinerary: [
        { place: 'Point de rendez-vous', note: "Depuis le point de rendez-vous de votre choix" },
        { place: 'Portovenere', note: "Village classé à l'UNESCO • Possibilité de descendre à terre" },
        { place: 'Palmaria', note: "Baignade et snorkeling, avec la Grotte Bleue" },
        { place: 'Tino', note: "L'île du phare et de l'ancien monastère" },
        { place: 'Tinetto', note: "Nous faisons le tour du plus petit des trois îlots" },
        { place: 'San Terenzo', note: "Le village de pêcheurs et son château" },
        { place: 'Lerici', note: "Pause déjeuner • Vue sur le château" },
        { place: 'Tellaro', note: "Le petit village au bord de la mer" },
        { place: 'Retour', note: "Nous vous ramenons au point de départ" }
      ],
      itineraryFootnote: 'Environ 7 heures • Horaires flexibles',
      includes: ['Déjeuner italien', 'Open bar', 'Hôtesse multilingue', 'Carburant et skipper', 'Parking privé gratuit', 'Serviettes et équipement de snorkeling']
    },
    'portofino': {
      name: 'Portofino',
      subtitle: 'San Fruttuoso et Cinque Terre',
      duration: '10 heures',
      h1: 'Excursion privée en bateau à Portofino (journée complète)',
      seoName: 'à Portofino',
      shortDesc: "Portofino et l'abbaye de San Fruttuoso, avec les Cinque Terre sur la route du retour.",
      longDesc: "Une journée le long de la Riviera du Levant, jusqu'à l'un des ports les plus célèbres au monde. Première escale à San Fruttuoso et son abbaye au bord de l'eau, puis Portofino, avec du temps libre pour une promenade. Le déjeuner est servi à bord. Baignade et snorkeling dans l'aire marine protégée et, au retour, la côte des Cinque Terre vue de la mer.",
      itinerary: [
        { place: 'Point de rendez-vous', note: "Depuis le point de rendez-vous de votre choix" },
        { place: 'Côte ligure', note: "Nous longeons la Riviera jusqu'à Portofino" },
        { place: 'San Fruttuoso', note: "L'abbaye au fond de la baie : baignade et visite" },
        { place: 'Portofino', note: "Escale • Visite du village" },
        { place: 'Réserve marine', note: "Snorkeling dans une eau cristalline" },
        { place: 'Cinque Terre', note: "Les Cinque Terre vues de la mer, sur le chemin du retour" },
        { place: 'Retour', note: "Nous vous ramenons au point de départ" }
      ],
      itineraryFootnote: 'Environ 10 heures • Horaires flexibles',
      includes: ['Déjeuner à bord', 'Open bar', 'Hôtesse multilingue', 'Carburant et skipper', 'Parking privé gratuit', 'Serviettes et équipement de snorkeling']
    },
    'half-day-choice': {
      name: 'Demi-journée',
      subtitle: 'Cinque Terre ou Golfe des Poètes',
      duration: '4 heures',
      h1: 'Excursion privée en bateau à la demi-journée : Cinque Terre ou Golfe des Poètes',
      seoName: 'à la demi-journée',
      shortDesc: "Les Cinque Terre ou le Golfe des Poètes en quatre heures, le matin, l'après-midi ou en soirée.",
      longDesc: "Quatre heures en mer, idéales si vous avez peu de temps mais souhaitez vivre un moment d'exception. Choisissez votre cap, Cinque Terre ou Golfe des Poètes, et le moment qui vous convient : la fraîcheur du matin, l'après-midi ou le début de soirée. Avec arrêts baignade et apéritif servi à bord.",
      itineraryOptions: {
        cinque: {
          name: 'Cinque Terre',
          itinerary: [
            { place: 'Point de rendez-vous', note: "Depuis le point de rendez-vous de votre choix" },
            { place: 'Portovenere', note: "Passage panoramique devant le village" },
            { place: 'Riomaggiore', note: "Le premier des cinq villages" },
            { place: 'Manarola', note: "Snorkeling dans une eau cristalline" },
            { place: 'Vernazza', note: "Possibilité de descendre à terre • Dernière étape" },
            { place: 'Retour', note: "Nous vous ramenons au point de départ" }
          ]
        },
        golfo: {
          name: 'Golfe des Poètes',
          itinerary: [
            { place: 'Point de rendez-vous', note: "Depuis le point de rendez-vous de votre choix" },
            { place: 'Portovenere', note: "Village classé à l'UNESCO • Possibilité de descendre à terre" },
            { place: 'Palmaria', note: "Baignade et snorkeling, avec la Grotte Bleue" },
            { place: 'Lerici', note: "Vue sur le château • Possibilité de descendre à terre" },
            { place: 'Tellaro', note: "Petit village au bord de la mer • Dernière étape" },
            { place: 'Retour', note: "Nous vous ramenons au point de départ" }
          ]
        }
      },
      itineraryFootnote: 'Environ 4 heures • Horaires flexibles',
      timeOfDay: {
        morning: { label: 'Matin' },
        afternoon: { label: 'Après-midi' },
        evening: { label: 'Soir' }
      },
      includes: ['Apéritif italien', 'Open bar', 'Hôtesse multilingue', 'Carburant et skipper', 'Parking privé gratuit', 'Serviettes et équipement de snorkeling']
    },
    'sunset': {
      name: 'Coucher de soleil',
      subtitle: "Apéritif au coucher du soleil",
      duration: '3 h 30',
      h1: 'Excursion privée en bateau au coucher du soleil',
      seoName: 'au coucher du soleil',
      shortDesc: "Un apéritif en bateau pendant que le soleil se couche sur la côte.",
      longDesc: "La façon la plus élégante de terminer la journée : trois heures et demie en bateau, avec un apéritif ligure et une sélection de vins locaux, pendant que le soleil descend sur la mer. Le cap, c'est vous qui le choisissez : Cinque Terre ou Golfe des Poètes.",
      itineraryOptions: {
        cinque: {
          name: 'Cinque Terre au coucher du soleil',
          itinerary: [
            { place: 'Point de rendez-vous', note: "Depuis le point de rendez-vous de votre choix" },
            { place: 'Portovenere', note: "Le village dans la lumière du soir" },
            { place: 'Riomaggiore', note: "Le coucher de soleil vu de la mer" },
            { place: 'Manarola', note: "Apéritif • Dernière étape" },
            { place: 'Retour', note: "Nous vous ramenons au point de départ" }
          ]
        },
        golfo: {
          name: 'Golfe des Poètes au coucher du soleil',
          itinerary: [
            { place: 'Point de rendez-vous', note: "Depuis le point de rendez-vous de votre choix" },
            { place: 'Portovenere', note: "Le village dans la lumière du soir" },
            { place: 'Palmaria', note: "Le soleil qui descend près de l'île" },
            { place: 'Lerici', note: "Apéritif avec vue sur le château" },
            { place: 'Retour', note: "Nous vous ramenons au point de départ" }
          ]
        }
      },
      itineraryFootnote: 'Environ 3 h 30 • Horaires flexibles',
      includes: ['Apéritif italien', 'Open bar avec vins locaux', 'Hôtesse multilingue', 'Carburant et skipper', 'Parking privé gratuit', 'Serviettes et équipement de snorkeling']
    },
    'custom': {
      name: 'Sur mesure',
      subtitle: "Votre journée, comme vous la voulez",
      duration: 'Flexible',
      h1: 'Excursion privée en bateau sur mesure',
      seoName: 'sur mesure',
      shortDesc: "Un itinéraire dessiné sur mesure, avec vous.",
      longDesc: "Dites-nous ce qui vous ferait plaisir : destinations, durée et activités se décident ensemble, pour une journée entièrement sur mesure.",
      includes: ['Tout sur mesure pour vous']
    }
  },
};

export default fr;
