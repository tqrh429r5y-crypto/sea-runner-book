// ============ TESTI IN TEDESCO (searunner.it/de/...) ============
// Stesse chiavi di en.js. Se una chiave manca qui, il sito mostra il testo inglese.
// Mancano apposta: la pagina della barca, Chi siamo e la privacy (in tedesco non esistono: i link portano alla versione inglese)
// e i messaggi WhatsApp già scritti (restano in inglese, perché a bordo non si parla tedesco).
// Tono: "ihr" (informale plurale), come si usa per le vacanze.
// A bordo si parla inglese, italiano e francese: va sempre detto chiaramente a chi legge in tedesco.

const de = {
  // --- WhatsApp ---
  'wa.title': 'Schreibt uns auf WhatsApp',
  'wa.aria': 'Sea Runner auf WhatsApp schreiben',
  'wa.hover': 'Schreibt uns',

  // --- barra in alto ---
  'nav.home': 'Start',
  'nav.boat': 'Das Boot',
  'nav.quote': 'Angebot anfragen',
  'nav.faq': 'Fragen',
  'nav.tagline': 'PRIVATE BOOTSTOUREN',
  'nav.toggle': 'Menü öffnen oder schließen',
  'nav.language': 'Sprache',

  // --- piè di pagina ---
  'footer.tagline': 'PRIVATE BOOTSTOUREN',
  'footer.place': 'PORTO MIRABELLO • LA SPEZIA • ITALIENISCHE RIVIERA',
  'footer.privacy': 'DATENSCHUTZ (ENGLISCH)',
  'footer.cookieSettings': 'COOKIE-EINSTELLUNGEN',
  'footer.reviews': 'GOOGLE-BEWERTUNGEN',
  'footer.faq': 'HÄUFIGE FRAGEN',
  'footer.cruise': 'KREUZFAHRTGÄSTE',
  'about.footer': 'ÜBER UNS',

  // --- elementi comuni dei tour ---
  'tour.altSuffix': ' – private Bootstour ab La Spezia',
  'tour.itinerary': 'ROUTE',
  'tour.toAgree': 'Nach Absprache',

  // --- prenotazione: SEO e dati per Google ---
  'booking.seoTitle': 'Private Bootstouren ab La Spezia – Angebot anfragen',
  'booking.seoDescription': 'Private Bootstour zu den Cinque Terre, nach Portofino oder im Golf der Dichter: kostenloses Angebot, Antwort innerhalb von 24 Stunden, keine Zahlung bei der Anfrage.',
  'booking.seoTitleTour': (tour) => `Private Bootstour ${tour.seoName} ab La Spezia`,
  'booking.seoDescriptionTour': (tour) => `${tour.shortDesc} Kostenloses Angebot, Antwort innerhalb von 24 Stunden.`,
  'booking.h1': 'Private Bootstouren ab La Spezia',
  'schema.tripName': (name) => `${name} – private Bootstour`,
  'schema.touristType': 'Private Bootstour',
  'schema.tours': 'Touren',
  'schema.offerNote': 'Preis für das ganze Boot (nicht pro Person), bis zu 8 Gäste, Skipper und Treibstoff inklusive.',

  // --- prenotazione: passi ---
  'steps.tour': 'TOUR',
  'steps.date': 'DATUM',
  'steps.details': 'KONTAKT',

  // --- passo 1: scelta del tour ---
  'step1.kicker': 'KOSTENLOSES ANGEBOT ANFRAGEN',
  'step1.title': 'Wählt eure Tour',
  'step1.intro': 'Private Bootstouren an der italienischen Riviera. Sagt uns, was ihr euch wünscht, und wir schicken euch ein persönliches Angebot.',
  'card.price': 'PREIS',
  'card.onRequest': 'Auf Anfrage',
  'card.privateFlexible': 'Privat · Flexible Route',
  'card.checkPrice': 'PREIS ANSEHEN →',
  'card.requestQuote': 'ANGEBOT ANFRAGEN →',
  'price.wholeBoat': 'Für das ganze Boot, bis zu 8 Gäste',
  'step1.faqQuestion': 'Fragen vor der Buchung?',
  'step1.faqLink': 'HÄUFIGE FRAGEN LESEN →',

  // --- passo 2: data, orario, ospiti ---
  'step2.changeTour': '← ANDERE TOUR',
  'step2.noticeStrong': 'Dies ist eine Verfügbarkeitsanfrage.',
  'step2.noticeText': ' Ihr müsst nichts bezahlen: Kapitän Marco meldet sich innerhalb von 24 Stunden, bestätigt die Verfügbarkeit und schickt euch ein persönliches Angebot.',
  'step2.flexibleTime': (time) => ` (~${time}, flexibel)`,
  'step2.guestsRange': (max) => `1–${max} Gäste`,
  'step2.itineraryNote': 'Die Route ist ein Vorschlag: Wir passen sie an eure Wünsche und an den Seegang an.',
  'step2.included': 'INKLUSIVE',
  'step2.notIncluded': 'NICHT INKLUSIVE:',
  'step2.chooseItinerary': 'WÄHLT EURE ROUTE',
  'step2.selectDate': 'WÄHLT EIN DATUM',
  'step2.checkingBanner': 'Wir prüfen die Verfügbarkeit: bitte einen Moment warten, bevor ihr das Datum wählt',
  'step2.weekdays': ['M', 'D', 'M', 'D', 'F', 'S', 'S'],
  'step2.checkingTitle': 'Verfügbarkeit wird geprüft …',
  'step2.specialPrice': 'Sonderpreis verfügbar',
  'step2.crossedOut': 'DURCHGESTRICHEN = NICHT VERFÜGBAR',
  'step2.updating': 'VERFÜGBARKEIT WIRD AKTUALISIERT …',
  'step2.upToDate': 'VERFÜGBARKEIT AKTUELL',
  'step2.localOnly': 'VERFÜGBARKEIT WIRD NOCH BESTÄTIGT',
  'step2.timeOfDay': 'TAGESZEIT',
  'step2.schedule': 'UHRZEIT',
  'step2.timeToAgree': 'Uhrzeit nach Absprache mit dem Skipper',
  'step2.guests': 'GÄSTE',
  'step2.max': 'MAX.',
  'step2.meetingPoint': 'TREFFPUNKT',
  'step2.other': 'Anderer',
  'step2.otherPlaceholder': 'Euer Wunschtreffpunkt …',
  'step2.feasibility': 'DER SKIPPER BESTÄTIGT, OB ES MÖGLICH IST',
  'step2.continue': 'WEITER →',
  'step2.changedMind': 'LIEBER EINE ANDERE TOUR?',
  'step2.otherTours': 'Unsere weiteren Touren',
  'step2.viewTour': 'TOUR ANSEHEN →',
  'step2.backToAll': '← ZURÜCK ZU ALLEN TOUREN',
  'step2.prevMonth': 'Vorheriger Monat',
  'step2.nextMonth': 'Nächster Monat',
  'step2.months': 'Monate der Saison',
  'step2.fewerGuests': 'Weniger Gäste',
  'step2.moreGuests': 'Mehr Gäste',
  'step2.cruiseTerminal': 'Kreuzfahrtterminal (La Spezia)',
  'step2.cruiseTerminal1': 'Kreuzfahrtterminal',
  'step2.cruiseTerminal2': '(La Spezia)',
  'step2.cruiseNote': 'Wir treffen uns etwa 5 Gehminuten vom Terminal entfernt und bringen euch mit reichlich Zeitreserve zum Hafen zurück. Im nächsten Schritt gebt ihr uns den Namen und die Zeiten eures Schiffs an.',

  // --- passo 3: dati del cliente ---
  'step3.back': '← ZURÜCK',
  'step3.kicker': 'LETZTER SCHRITT: EURE KONTAKTDATEN',
  'step3.title': 'Wie erreichen wir euch?',
  'step3.intro': 'Hinterlasst uns eure Kontaktdaten: Innerhalb von 24 Stunden bekommt ihr ein persönliches Angebot, auf Englisch, Italienisch oder Französisch. Bezahlen müsst ihr jetzt nichts.',
  'step3.name': 'VOR- UND NACHNAME *',
  'step3.namePlaceholder': 'Anna Müller',
  'step3.email': 'E-MAIL *',
  'step3.emailPlaceholder': 'name@email.com',
  'step3.phone': 'TELEFON *',
  'step3.phonePlaceholder': '+49 151 23456789',
  'step3.phonePrefix': 'Bitte die Ländervorwahl ergänzen, zum Beispiel +49 oder +41.',
  'step3.language': 'WELCHE SPRACHE PASST EUCH? (AN BORD KEIN DEUTSCH)',
  'step3.dietary': 'ERNÄHRUNG',
  'step3.allergiesCheck': 'Mindestens ein Gast hat Lebensmittelallergien oder Unverträglichkeiten',
  'step3.allergiesLabel': 'WELCHE ALLERGIEN ODER UNVERTRÄGLICHKEITEN? *',
  'step3.allergiesPlaceholder': 'z. B. glutenfrei, Nussallergie, vegetarisch, Laktoseintoleranz …',
  'step3.mobility': 'MOBILITÄT',
  'step3.mobilityCheck': 'Mindestens ein Gast ist in seiner Mobilität eingeschränkt',
  'step3.mobilityLabel': 'WAS SOLLTEN WIR WISSEN? *',
  'step3.mobilityPlaceholder': 'z. B. Rollstuhl, Schwierigkeiten beim Gehen, Hilfe beim Einsteigen …',
  'step3.requests': 'BESONDERE WÜNSCHE',
  'step3.requestsPlaceholderCustom': 'Erzählt uns, wie euer Tag aussehen soll …',
  'step3.requestsPlaceholder': 'Besonderer Anlass, Vorlieben oder andere Wünsche …',
  'step3.requestsPlaceholderCruise': 'Name des Schiffs, Ankunftszeit und „Alle an Bord“-Zeit …',
  'step3.sending': 'WIRD GESENDET …',
  'recap.includes': 'Inklusive:',
  'missing.title': 'Fast geschafft, es fehlt nur noch:',
  'missing.itinerary': 'die Route',
  'missing.date': 'das Datum',
  'missing.time': 'eine an diesem Tag freie Tageszeit',
  'missing.meeting': 'der Treffpunkt',
  'missing.name': 'Vor- und Nachname',
  'missing.email': 'eine gültige E-Mail-Adresse',
  'missing.phone': 'eine Telefonnummer mit Ländervorwahl',
  'missing.allergies': 'welche Allergien oder Unverträglichkeiten',
  'missing.mobility': 'die Angaben zur Mobilität',
  'missing.notes': 'ein paar Worte zu eurem Wunschtag (besondere Wünsche)',
  'missing.privacy': 'das Häkchen bei der Datenschutzerklärung',
  'missing.health': 'die Einwilligung für die Gesundheitsdaten',

  // --- riepilogo della richiesta ---
  'recap.title': 'EURE ANFRAGE',
  'recap.tour': 'Tour',
  'recap.itinerary': 'Route',
  'recap.date': 'Datum',
  'recap.time': 'Uhrzeit',
  'recap.guests': 'Gäste',
  'recap.meetingPoint': 'Treffpunkt',
  'recap.tourBase': 'Grundpreis der Tour',
  'recap.datePrice': 'Preis für dieses Datum',
  'recap.indicative': 'Richtpreis',
  'recap.estimateNote': 'Der Preis ist ein Richtwert: Den endgültigen Preis bestätigt der Skipper je nach Datum, Gästezahl und Wünschen.',
  'recap.tailoredNote': 'Bei Touren nach Maß bestätigt der Skipper den endgültigen Preis nach euren Wünschen.',

  // --- errore di invio ---
  'error.title': 'Die Anfrage konnte nicht gesendet werden',
  'error.spam1': 'Unser System konnte die Anfrage nicht bestätigen. Bitte prüft eure Angaben ',
  'error.carefully': 'sorgfältig',
  'error.spam2': ': Achtet darauf, dass ',
  'error.phone': 'Telefonnummer',
  'error.and': ' und ',
  'error.emailAddress': 'E-Mail-Adresse',
  'error.spam3': ' richtig und vollständig sind, und versucht es noch einmal. Wenn es weiterhin nicht klappt, meldet euch direkt bei uns:',
  'error.generic': 'Meldet euch direkt bei uns, wir helfen gern:',
  'error.technical': 'TECHNISCHE DETAILS (für den Support)',

  // --- consensi privacy ---
  'consent.privacy1': 'Ich habe die ',
  'consent.privacyLink': 'Datenschutzerklärung (auf Englisch)',
  'consent.privacy2': ' gelesen und weiß, dass meine Daten zur Bearbeitung meiner Buchungsanfrage verwendet werden. ',
  'consent.health': 'Ich willige ausdrücklich in die Verarbeitung der von mir angegebenen Gesundheitsdaten (Allergien und/oder eingeschränkte Mobilität) ein, ausschließlich für Sicherheit und Komfort an Bord (Art. 9 Abs. 2 lit. a DSGVO). ',

  // --- invio ---
  'step3.submit': 'ANFRAGE SENDEN',
  'step3.disclaimer': 'Ihr bucht und bezahlt noch nichts: Wir melden uns innerhalb von 24 Stunden, bestätigen die Verfügbarkeit und schicken euch das endgültige Angebot.',
  'step3.signature': 'KAPITÄN MARCO & PAOLA · LA SPEZIA',

  // --- pagina di conferma ---
  'thanks.metaTitle': 'Danke – Anfrage erhalten | Sea Runner',
  'thanks.kicker': 'ANGEBOTSANFRAGE ERHALTEN',
  'thanks.title': 'Danke,',
  'thanks.body1': 'eure Anfrage ist angekommen. Innerhalb von 24 Stunden antworten wir an ',
  'thanks.body2': ' mit der Bestätigung der Verfügbarkeit und eurem persönlichen Angebot. ',
  'thanks.noPayment': 'Bezahlen müsst ihr jetzt nichts.',
  'thanks.reachUs': 'MÖCHTET IHR UNS DIREKT ERREICHEN?',
  'thanks.or': 'oder',
  'thanks.yourRequest': 'EURE ANFRAGE',
  'thanks.date': 'Datum: ',
  'thanks.time': 'Uhrzeit: ',
  'thanks.guests': 'Gäste: ',
  'thanks.meeting': 'Treffpunkt: ',
  'thanks.newBooking': 'NEUE ANFRAGE',
  'thanks.moreQuestions': 'Noch Fragen? Schreibt uns, wir helfen gern.',
  'thanks.whatsappButton': 'AUF WHATSAPP SCHREIBEN',

  // --- FAQ ---
  'faq.kicker': 'GUT ZU WISSEN',
  'faq.title': 'Häufige Fragen',
  'faq.items': [
    {
      q: 'Sprecht ihr an Bord Deutsch?',
      a: `Nein. An Bord sprechen wir Englisch, Italienisch und Französisch, und in diesen Sprachen beantworten wir auch eure Anfragen. Einfaches Englisch reicht völlig aus.`
    },
    {
      q: 'Sind Essen und Getränke an Bord inklusive?',
      a: `Ja. Bei jeder Tour sind eine Open Bar und ein kleiner italienischer Aperitif inklusive. Bei den Ganztagestouren (Cinque Terre, Golf der Dichter, Portofino) servieren wir außerdem ein Mittagessen an Bord. Bei Allergien oder besonderen Wünschen sagt uns einfach vorher Bescheid: Wir passen das Menü an.`
    },
    {
      q: 'Was passiert bei schlechtem Wetter?',
      a: `Eure Sicherheit geht vor. Kapitän Marco verfolgt die Vorhersage genau und entscheidet, ob der Seegang eine Ausfahrt erlaubt. Wenn nicht, verlegen wir die Tour auf ein anderes Datum eurer Wahl oder erstatten euch den vollen Betrag, ganz ohne Gebühren.`
    },
    {
      q: 'Können Kinder und ältere Gäste mitfahren?',
      a: `Natürlich. Das Boot ist sicher, bequem und für Familien geeignet: Schwimmwesten für Kinder sind an Bord, über die Badeplattform am Heck kommt man leicht ins Wasser und wieder heraus, und für die heißen Stunden gibt es Schatten.`
    },
    {
      q: 'Ist die Tour wirklich privat? Sind andere Gäste dabei?',
      a: `Ja, zu 100 % privat. An Bord seid nur ihr und die Menschen, die ihr mitbringt: keine Fremden, keine geteilte Tour. Der Tag gehört euch, in eurem Tempo.`
    },
    {
      q: 'Können wir die Route anpassen?',
      a: `Ja. Jede Tour hat eine Beispielroute, die Kapitän Marco an den Seegang und eure Wünsche anpasst. Länger in einer Bucht bleiben, mehr Zeit in einem Dorf, ein Halt weniger: Fragt einfach.`
    },
    {
      q: 'Brauchen wir Bootserfahrung?',
      a: `Nein. Unsere Touren sind für alle gedacht, auch wenn ihr zum ersten Mal auf einem Boot seid. Kapitän Marco hat seit über 30 Jahren den Bootsführerschein. Ihr lehnt euch zurück und genießt den Tag.`
    },
    {
      q: 'Dürft ihr in das Meeresschutzgebiet Cinque Terre fahren? Ist das Boot sicher ausgerüstet?',
      a: `Ja. Wir haben alle offiziellen Genehmigungen, um im Meeresschutzgebiet Cinque Terre zu fahren und zu ankern. An Bord gibt es eine professionelle Sicherheitsausrüstung: AIS (Ortung in Echtzeit), Notsignale, Schwimmwesten für alle Gäste, Erste-Hilfe-Ausrüstung und alles, was vorgeschrieben ist, regelmäßig geprüft.`
    },
    {
      q: 'Dürfen wir eigenes Essen und eigene Getränke mitbringen?',
      a: `Gern. Zusätzlich zu dem, was wir servieren, könnt ihr eine Flasche Wein oder Champagner, eine Geburtstagstorte oder etwas anderes mitbringen, das den Tag besonders macht. Sagt uns vorher Bescheid, dann bereiten wir alles vor.`
    },
    {
      q: 'Könnt ihr den Tag für einen besonderen Anlass gestalten?',
      a: `Sehr gern. Viele Gäste kommen zu uns für einen Heiratsantrag, die Flitterwochen, einen Jahrestag oder einen Geburtstag. Erzählt uns, was ihr euch vorstellt, zum Beispiel einen Fotografen oder Blumen, und Paola findet mit euch die passende Lösung.`
    },
    {
      q: 'Gibt es eine Mindestanzahl an Gästen?',
      a: `Nein. Die Tour ist immer privat, ob ihr zu zweit oder zu acht seid. Für Paare ist es eine der schönsten Arten, die Küste zu entdecken: nur ihr zwei, das Meer und die Riviera.`
    },
    {
      q: 'Dürfen wir unseren Hund mitbringen?',
      a: `Ja, Hunde sind an Bord willkommen. Sagt uns vorher Bescheid, damit auch für sie alles bereit ist.`
    }
  ],

  // --- social ---
  'social.kicker': 'FOLGT UNS',
  'social.title': 'Die Riviera, Tag für Tag',
  'social.text': 'Sonnenuntergänge, versteckte Buchten und Einblicke in unsere Tage auf dem Meer.',

  // --- home ---
  'home.seoTitle': 'Private Bootstouren ab La Spezia: Cinque Terre & Portofino',
  'home.seoDescription': 'Private Bootstour ab La Spezia mit Kapitän Marco und Paola: Cinque Terre, Portovenere, Portofino. Nur eure Gruppe an Bord, bis zu 8 Gäste.',
  'home.schemaDescription': 'Private Bootstouren ab La Spezia an der italienischen Riviera: Cinque Terre, Portofino, Portovenere und der Golf der Dichter an Bord der Cap Camarat 9.0 WA mit Kapitän Marco und Paola. Das Boot ist immer privat, nie geteilt. Abfahrt in Porto Mirabello.',
  'home.heroKicker': 'LA SPEZIA · ITALIENISCHE RIVIERA',
  'home.heroTitle': 'Private Bootstouren an der',
  'home.heroTitleScript': 'italienischen Riviera',
  'home.heroText': 'Cinque Terre, Portofino und der Golf der Dichter auf einem Boot nur für euch, mit Kapitän Marco und Paola.',
  'home.ctaQuote': 'ANGEBOT ANFRAGEN',
  'home.ctaBoat': 'DAS BOOT ENTDECKEN',
  'home.scroll': 'SCROLLEN',
  'home.storyKicker': 'UNSERE GESCHICHTE',
  'home.storyTitle': 'Ligurien vom Meer aus',
  'home.storyText1': 'Wir sind Marco und Paola und begrüßen euch zu einem ganz privaten Tag an Bord. Kein Gedränge, kein fester Zeitplan: nur ihr und eure Lieblingsmenschen, in eurem Tempo. An Bord sprechen wir Englisch, Italienisch und Französisch.',
  'home.storyText2': 'Versteckte Buchten, die größere Boote nicht erreichen. Schnorcheln im Meeresschutzgebiet mit jemandem, der es seit jeher kennt. Ein Mittagessen an Bord mit regionalen Spezialitäten und ligurischen Weinen, vor den berühmten Cinque Terre. Jeder Tag wird für euch geplant.',
  'home.reviewsKicker': 'WAS UNSERE GÄSTE SAGEN',
  'home.reviewsTitle': '5,0 auf Google · über 100 Bewertungen',
  'home.reviewsText': 'Lest, was Gäste aus aller Welt über ihren Tag auf dem Meer mit uns erzählen.',
  'home.readOnGoogle': 'Auf Google lesen',
  'home.readOnTripadvisor': 'Auf TripAdvisor lesen',
  'home.toursKicker': 'EXKLUSIVE ERLEBNISSE',
  'home.toursTitle': 'Wählt eure Tour',
  'home.viewAllTours': 'ALLE TOUREN ANSEHEN →',
  'home.boatImageAlt': 'Das private Boot Sea Runner am Leuchtturm der Insel Tino, Küste der Cinque Terre',
  'home.boatKicker': 'DAS BOOT',
  'home.boatText': 'Ruhe vor Anker dank Solarmodulen, ruhige und stabile Fahrt dank automatischer Trimmklappen. Ausziehbares Sonnendach (Bimini), WC an Bord und aller Komfort für einen ganzen Tag auf dem Meer.',
  'home.boatCta': 'DAS BOOT ENTDECKEN →',
  'home.contactKicker': 'KONTAKT',
  'home.contactTitle': 'Schreibt uns direkt',
  'home.contactText': 'Fragen vor der Buchung? Marco und Paola antworten euch persönlich, auf Englisch, Italienisch oder Französisch.',

  // --- pezzi della barca mostrati anche nella home ---
  'boat.awards': 'Boot des Jahres · mehrfach ausgezeichnet',
  'boat.specGuestsValue': 'bis zu 8',
  'boat.specGuestsLabel': 'GÄSTE',
  'boat.specGuestsNote': '+ Crew',
  'boat.specBathValue': 'WC',
  'boat.specBathLabel': 'AN BORD',
  'boat.specBiminiValue': 'Bimini',
  'boat.specBiminiLabel': 'AUSZIEHBAR',
  'boat.photosComingSoon': 'FOTOS DES BOOTS FOLGEN',
  'boat.photoAlts': [
    'Das private Boot Sea Runner am Leuchtturm der Insel Tino, Cinque Terre',
    'Die Cap Camarat 9.0 WA von Sea Runner in Fahrt an der italienischen Riviera',
    'Das Boot Sea Runner von oben im Golf der Dichter',
    'Das WC an Bord der Cap Camarat 9.0 WA von Sea Runner',
    'Mit Solarstrom betriebener Kühlschrank an Bord von Sea Runner',
    'Aperitif bei Sonnenuntergang am Tisch von Sea Runner während einer privaten Tour',
  ],
  'boat.photoFallbackAlt': (n) => `Foto des Boots Sea Runner ${n}`,
  'boat.prevPhoto': 'Vorheriges Foto',
  'boat.nextPhoto': 'Nächstes Foto',
  'boat.goToPhoto': (n) => `Zu Foto ${n}`,

  // --- pagina per i crocieristi (/de/shore-excursion) ---
  'cruise.seoTitle': 'Landausflug La Spezia: private Bootstour ab Hafen',
  'cruise.seoDescription': 'Mit dem Kreuzfahrtschiff in La Spezia? Cinque Terre oder Portovenere im privaten Boot, nur für eure Gruppe. Treffpunkt nahe am Terminal, rechtzeitig zurück.',
  'cruise.breadcrumb': 'Kreuzfahrtgäste',
  'cruise.kicker': 'FÜR KREUZFAHRTGÄSTE',
  'cruise.title': 'Landausflug in La Spezia: private Bootstour ab dem Kreuzfahrthafen',
  'cruise.intro': 'Euer Schiff liegt einen Tag in La Spezia. Wir treffen euch wenige Schritte vom Kreuzfahrtterminal und fahren mit euch zu den Cinque Terre oder nach Portovenere, auf einem Boot nur für euch. Danach bringen wir euch mit reichlich Zeitreserve zum Hafen zurück. An Bord sprechen wir Englisch, Italienisch und Französisch.',
  'cruise.imageAlt': 'Das private Boot Sea Runner vor der Küste der Cinque Terre – Landausflug ab dem Kreuzfahrthafen La Spezia',
  'cruise.specWalkValue': '5 Min.',
  'cruise.specWalkLabel': 'ZU FUSS',
  'cruise.specWalkNote': 'vom Kreuzfahrtterminal',
  'cruise.specGuestsValue': 'Bis zu 8',
  'cruise.specGuestsLabel': 'GÄSTE',
  'cruise.specGuestsNote': 'nur eure Gruppe',
  'cruise.specBackValue': 'Mit Reserve',
  'cruise.specBackLabel': 'AM HAFEN',
  'cruise.specBackNote': 'vor „Alle an Bord“',
  'cruise.howKicker': 'SO FUNKTIONIERT ES',
  'cruise.howTitle': 'Ein Tag nach dem Fahrplan eures Schiffs',
  'cruise.steps': ['Schickt uns eine Anfrage mit eurem Datum und schreibt bei den besonderen Wünschen die Ankunftszeit und die „Alle an Bord“-Zeit dazu.', 'Marco und Paola antworten innerhalb von 24 Stunden und schlagen euch die passende Tour vor.', 'Am Tag der Tour treffen wir uns am vereinbarten Punkt, etwa 5 Gehminuten vom Kreuzfahrtterminal.', 'Baden, Schnorcheln und Getränke an Bord, dann zurück zum Hafen mit genügend Zeit.'],
  "cruise.calKicker": "SCHIFFE IN LA SPEZIA 2027",
  "cruise.calTitle": "Findet euer Schiff und die passende Zeit",
  "cruise.calIntro": "Zu jedem Anlauf seht ihr die Liegezeit und eine empfohlene Zeit für die Tour, mit mindestens zwei Stunden Puffer vor der Abfahrt. Tippt darauf, um diesen Tag anzufragen.",
  "cruise.calSearch": "Sucht euer Schiff",
  "cruise.calPlaceholder": "z. B. AIDAcosma",
  "cruise.calNotFound": "Dieses Schiff steht nicht in unserer Liste, es kann aber trotzdem kommen: Schreibt uns Datum und Zeiten.",
  "cruise.calMonths": ["März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November"],
  "cruise.calDays": ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
  "cruise.calCalls": "Anläufe",
  "cruise.calInPort": "Im Hafen",
  "cruise.calTimesUnknown": "Zeiten noch offen",
  "cruise.calNextDay": "am nächsten Tag",
  "cruise.calAsk": "Fragt uns",
  "cruise.calFull": "Ganzer Tag, 7 Stunden",
  "cruise.calHalf": "Halber Tag, 4 Stunden",
  "cruise.calTailored": "Tour nach Maß",
  "cruise.calRequest": "Diesen Tag anfragen",
  "cruise.calNoteShip": "Schiff:",
  "cruise.calDisclaimer": "Daten und Zeiten stammen aus öffentlichen Kreuzfahrtkalendern, geprüft am 22. Dezember 2026, und können sich ändern. Es gelten immer die Zeiten eurer Reederei: Die endgültige Uhrzeit der Tour stimmen wir mit euch ab.",
  'cruise.toursKicker': 'WELCHE TOUR PASST ZU EUREM SCHIFF',
  'cruise.toursTitle': 'Je nachdem, wie viel Zeit ihr habt',
  'cruise.tourText': {
    'half-day-choice': 'Die einfachste Wahl für die meisten Landgänge: die Küste der Cinque Terre oder der Golf der Dichter, mit Badestopp und Aperitif an Bord.',
    'cinque-terre': 'Wenn das Schiff erst am Abend ablegt: alle fünf Dörfer vom Meer aus, Badestopps, Mittagessen an Bord und die Möglichkeit, an Land zu gehen.',
    'golfo-poeti': 'Portovenere und die Inseln Palmaria, Tino und Tinetto, nah am Hafen, mit Mittagessen an Bord.',
    'custom': 'Kurze oder ungewöhnliche Liegezeit? Nennt uns eure Zeiten und wir planen die Route danach.',
  },
  'cruise.tourButton': 'TOUR ANSEHEN →',
  'cruise.includedKicker': 'IMMER INKLUSIVE',
  'cruise.included': ['Kapitän Marco und Paola an Bord', 'Treibstoff', 'Getränke an Bord: Wasser, Softdrinks, Bier, regionale Weine und Prosecco', 'Schnorchelausrüstung und Handtücher', 'Mittagessen an Bord bei Ganztagestouren, Aperitif bei Halbtagestouren'],
  'cruise.guidesKicker': 'VOR DER BUCHUNG LESENSWERT',
  'guideLink.which-boat-tour-cinque-terre': 'Welche Bootstour ab La Spezia passt zu euch?',
  'cruise.ctaText': 'Nennt uns euer Schiff und eure Zeiten: Wir antworten innerhalb von 24 Stunden.',
  'cruise.ctaButton': 'ANGEBOT ANFRAGEN →',

  // --- banner cookie ---
  'cookie.short': 'Wir verwenden Analyse-Cookies (Google Analytics) nur mit eurer Einwilligung. ',
  'cookie.long1': 'Wir verwenden technisch notwendige Cookies und, nur mit eurer Einwilligung, Analyse-Cookies (Google Analytics), um zu verstehen, wie die Website genutzt wird, und sie zu verbessern. Alle Details in unserer ',
  'cookie.long2': '.',
  'cookie.privacyLink': 'Datenschutzerklärung (auf Englisch)',
  'cookie.decline': 'ABLEHNEN',
  'cookie.accept': 'AKZEPTIEREN',

  // --- pagina non trovata ---
  'notFound.metaTitle': 'Seite nicht gefunden | Sea Runner',
  'notFound.title': 'Seite nicht gefunden',
  'notFound.text': 'Diese Seite gibt es nicht. Entdeckt stattdessen unsere privaten Bootstouren.',
  'notFound.home': 'START',
  'notFound.tours': 'UNSERE TOUREN',

  // ============ GUIDE (/de/guides/...) — testi dell'interfaccia; l'articolo sta in src/guides/de/*.json ============
  'guides.breadcrumb': 'Reiseführer',
  'guides.minRead': (n) => `${n} Min. Lesezeit`,
  'guides.by': 'Von',
  'guides.authors': 'Kapitän Marco und Paola',
  'guides.updated': 'Aktualisiert am',
  'guides.inThisGuide': 'In diesem Artikel',
  'guides.tocAria': 'Inhalt',
  'guides.faq': 'FAQ',
  'guides.faqTitle': 'Häufige Fragen',
  'guides.tip': 'Marcos Tipp',
  'guides.tableAria': 'Vergleichstabelle',
  'guides.swipe': 'Wischen, um die ganze Tabelle zu sehen',
  'guides.privateTour': 'Private Tour',
  'guides.upTo': (n) => `bis zu ${n} Personen`,
  'guides.seeTour': 'TOUR ANSEHEN',
  'guides.requestQuote': 'ANGEBOT ANFRAGEN',
  'guides.writtenBy': 'Geschrieben von',
  'guides.authorBio': 'Marco und Paola führen Sea Runner, einen Familienbetrieb, der seit 2021 private Bootstouren ab La Spezia anbietet. Kapitän Marco hat seit über 30 Jahren den Bootsführerschein; Paola kümmert sich an Bord um die Gäste, auf Englisch, Italienisch und Französisch. Immer nur eine Gruppe, bis zu 8 Personen.',
  'guides.authorReviews': '5,0 auf Google · über 100 Bewertungen',
  'guides.authorPrivate': 'Privat, bis zu 8 Personen',
  'guides.relatedKicker': 'VOM LESEN AUFS MEER',
  'guides.relatedTitle': 'Private Touren für eure Reise',
  'guides.ctaKicker': 'FRAGT DIE EINHEIMISCHEN',
  'guides.ctaArticleTitle': 'Plant euren Tag auf dem Meer mit uns',
  'guides.ctaArticleText': 'Sagt uns das Datum und wie viele ihr seid. Marco und Paola antworten innerhalb von 24 Stunden mit dem besten Vorschlag für eure Gruppe.',
  'guides.ctaPoints': ['Antwort innerhalb von 24 Stunden', 'Nur eure Gruppe, bis zu 8 Personen', 'Die Anfrage kostet nichts'],
  'guides.ctaQuote': 'KOSTENLOSES ANGEBOT',
  'guides.ctaPhotoCaption': 'Private Bootstouren · La Spezia',
  'guides.checkDates': 'Termine und Angebot anfragen',
  'guides.checkDatesNote': 'Kostenloses Angebot · Antwort innerhalb von 24 Stunden · keine Zahlung bei der Anfrage',
  'guides.bookShort': 'Buchen',
  'guides.bookBarAria': 'Private Bootstour buchen',
  'guides.bookBarTour': (name) => `Private Tour · ${name}`,
  'guides.askWhatsapp': 'Auf WhatsApp fragen',
  'guides.jumpTo': 'Direkt zu',
  'guides.bookCardKicker': 'Diesen Tag auf dem Meer buchen',
  'guides.included': 'Inklusive',

  // ============ TOUR ============
  // Solo i testi. Prezzi, orari, colori e immagini restano quelli di initialTours (src/App.jsx).
  // h1 = titolo per Google della pagina del tour · seoName = come si completa "Private Bootstour … ab La Spezia"
  tours: {
    'cinque-terre': {
      name: 'Cinque Terre',
      subtitle: 'Ganzer Tag',
      duration: '7 Stunden',
      h1: 'Private Bootstour Cinque Terre (ganzer Tag)',
      seoName: 'Cinque Terre',
      shortDesc: 'Alle fünf Dörfer vom Meer aus, mit Badestopps, Schnorcheln und Mittagessen an Bord.',
      longDesc: 'Ein ganzer Tag für die Cinque Terre, UNESCO-Welterbe, vom Meer aus entdeckt: Riomaggiore, Manarola, Corniglia, Vernazza und Monterosso. Badestopps in den schönsten Buchten, Schnorcheln im Meeresschutzgebiet und ein Mittagessen an Bord mit ligurischen Spezialitäten. In Vernazza und Monterosso könnt ihr an Land gehen und durch die Gassen schlendern.',
      itinerary: [
        { place: 'Treffpunkt', note: 'An dem von euch gewählten Ort' },
        { place: 'Portovenere', note: 'Panoramafahrt am Dorf vorbei' },
        { place: 'Monesteroli — Campiglia', note: 'Wilde Küste: erster Badestopp' },
        { place: 'Riomaggiore', note: 'Das erste der fünf Dörfer' },
        { place: 'Manarola', note: 'Schnorcheln in kristallklarem Wasser' },
        { place: 'Corniglia', note: 'Das einzige Dorf hoch oben auf der Klippe' },
        { place: 'Vernazza', note: 'Mittagspause • Landgang möglich' },
        { place: 'Monterosso', note: 'Landgang möglich • Letzter Halt' },
        { place: 'Rückfahrt', note: 'Wir bringen euch zum Ausgangspunkt zurück' }
      ],
      itineraryFootnote: 'Etwa 7 Stunden • Flexible Zeiten',
      includes: ['Mittagessen mit regionalen Spezialitäten', 'Open Bar', 'Hostess (Englisch, Italienisch, Französisch)', 'Treibstoff und Skipper', 'Kostenloser Privatparkplatz', 'Handtücher und Schnorchelausrüstung']
    },
    'golfo-poeti': {
      name: 'Golf der Dichter',
      subtitle: 'Ganzer Tag',
      duration: '7 Stunden',
      h1: 'Private Bootstour Portovenere und Golf der Dichter (ganzer Tag)',
      seoName: 'Portovenere',
      shortDesc: 'Portovenere, die Inseln, Lerici und Tellaro: der Golf, der Byron und Shelley verzauberte.',
      longDesc: 'Der Golfo dei Poeti, der Byron und Shelley verzauberte, an einem Tag nur für euch. Vom mittelalterlichen Portovenere, UNESCO-Welterbe, zu den Inseln Palmaria, Tino und Tinetto, mit Bade- und Schnorchelstopps in klarem Wasser. Dann hinüber nach San Terenzo und Lerici mit seiner Burg und bis zum kleinen Dorf Tellaro. Mittagessen an Bord.',
      itinerary: [
        { place: 'Treffpunkt', note: 'An dem von euch gewählten Ort' },
        { place: 'Portovenere', note: 'UNESCO-Dorf • Landgang möglich' },
        { place: 'Palmaria', note: 'Baden und Schnorcheln, mit der Blauen Grotte' },
        { place: 'Tino', note: 'Die Insel mit Leuchtturm und altem Kloster' },
        { place: 'Tinetto', note: 'Wir umrunden die kleinste der drei Inseln' },
        { place: 'San Terenzo', note: 'Fischerdorf mit eigener Burg' },
        { place: 'Lerici', note: 'Mittagspause • Blick auf die Burg' },
        { place: 'Tellaro', note: 'Das kleine Dorf direkt am Meer' },
        { place: 'Rückfahrt', note: 'Wir bringen euch zum Ausgangspunkt zurück' }
      ],
      itineraryFootnote: 'Etwa 7 Stunden • Flexible Zeiten',
      includes: ['Mittagessen mit regionalen Spezialitäten', 'Open Bar', 'Hostess (Englisch, Italienisch, Französisch)', 'Treibstoff und Skipper', 'Kostenloser Privatparkplatz', 'Handtücher und Schnorchelausrüstung']
    },
    'portofino': {
      name: 'Portofino',
      subtitle: 'San Fruttuoso und Cinque Terre',
      duration: '10 Stunden',
      h1: 'Private Bootstour nach Portofino (ganzer Tag)',
      seoName: 'nach Portofino',
      shortDesc: 'Portofino und die Abtei San Fruttuoso, mit den Cinque Terre auf dem Rückweg.',
      longDesc: 'Ein Tag entlang der Riviera di Levante bis zu einem der berühmtesten Häfen der Welt. Erster Halt ist San Fruttuoso mit seiner Abtei direkt am Meer, dann Portofino mit freier Zeit für einen Spaziergang. Das Mittagessen servieren wir an Bord. Baden und Schnorcheln im Meeresschutzgebiet und auf dem Rückweg die Küste der Cinque Terre vom Meer aus.',
      itinerary: [
        { place: 'Treffpunkt', note: 'An dem von euch gewählten Ort' },
        { place: 'Ligurische Küste', note: 'Wir fahren an der Riviera entlang nach Portofino' },
        { place: 'San Fruttuoso', note: 'Die Abtei in der Bucht: Baden und Besuch' },
        { place: 'Portofino', note: 'Halt • Bummel durch den Ort' },
        { place: 'Meeresschutzgebiet', note: 'Schnorcheln in kristallklarem Wasser' },
        { place: 'Cinque Terre', note: 'Die Cinque Terre vom Meer aus, auf dem Rückweg' },
        { place: 'Rückfahrt', note: 'Wir bringen euch zum Ausgangspunkt zurück' }
      ],
      itineraryFootnote: 'Etwa 10 Stunden • Flexible Zeiten',
      includes: ['Mittagessen an Bord', 'Open Bar', 'Hostess (Englisch, Italienisch, Französisch)', 'Treibstoff und Skipper', 'Kostenloser Privatparkplatz', 'Handtücher und Schnorchelausrüstung']
    },
    'half-day-choice': {
      name: 'Halbtagestour',
      subtitle: 'Cinque Terre oder Golf der Dichter',
      duration: '4 Stunden',
      h1: 'Private Halbtagestour mit dem Boot: Cinque Terre oder Golf der Dichter',
      seoName: 'für einen halben Tag',
      shortDesc: 'Cinque Terre oder Golf der Dichter in vier Stunden, am Vormittag, Nachmittag oder Abend.',
      longDesc: 'Vier Stunden auf dem Meer, ideal, wenn ihr wenig Zeit habt und trotzdem etwas Besonderes erleben möchtet. Ihr wählt die Route, Cinque Terre oder Golf der Dichter, und die Tageszeit: das frische Licht am Morgen, den Nachmittag oder den frühen Abend. Mit Badestopps und einem Aperitif an Bord.',
      itineraryOptions: {
        cinque: {
          name: 'Cinque Terre',
          itinerary: [
            { place: 'Treffpunkt', note: 'An dem von euch gewählten Ort' },
            { place: 'Portovenere', note: 'Panoramafahrt am Dorf vorbei' },
            { place: 'Riomaggiore', note: 'Das erste der fünf Dörfer' },
            { place: 'Manarola', note: 'Schnorcheln in kristallklarem Wasser' },
            { place: 'Vernazza', note: 'Landgang möglich • Letzter Halt' },
            { place: 'Rückfahrt', note: 'Wir bringen euch zum Ausgangspunkt zurück' }
          ]
        },
        golfo: {
          name: 'Golf der Dichter',
          itinerary: [
            { place: 'Treffpunkt', note: 'An dem von euch gewählten Ort' },
            { place: 'Portovenere', note: 'UNESCO-Dorf • Landgang möglich' },
            { place: 'Palmaria', note: 'Baden und Schnorcheln, mit der Blauen Grotte' },
            { place: 'Lerici', note: 'Blick auf die Burg • Landgang möglich' },
            { place: 'Tellaro', note: 'Kleines Dorf am Meer • Letzter Halt' },
            { place: 'Rückfahrt', note: 'Wir bringen euch zum Ausgangspunkt zurück' }
          ]
        }
      },
      itineraryFootnote: 'Etwa 4 Stunden • Flexible Zeiten',
      timeOfDay: {
        morning: { label: 'Vormittag' },
        afternoon: { label: 'Nachmittag' },
        evening: { label: 'Abend' }
      },
      includes: ['Aperitif mit regionalen Spezialitäten', 'Open Bar', 'Hostess (Englisch, Italienisch, Französisch)', 'Treibstoff und Skipper', 'Kostenloser Privatparkplatz', 'Handtücher und Schnorchelausrüstung']
    },
    'sunset': {
      name: 'Sonnenuntergangstour',
      subtitle: 'Aperitif bei Sonnenuntergang',
      duration: '3,5 Stunden',
      h1: 'Private Bootstour bei Sonnenuntergang',
      seoName: 'bei Sonnenuntergang',
      shortDesc: 'Ein Aperitif an Bord, während die Sonne an der Küste untergeht.',
      longDesc: 'Der schönste Abschluss des Tages: dreieinhalb Stunden auf dem Boot mit einem ligurischen Aperitif und einer Auswahl regionaler Weine, während die Sonne im Meer versinkt. Die Route wählt ihr: Cinque Terre oder Golf der Dichter.',
      itineraryOptions: {
        cinque: {
          name: 'Cinque Terre bei Sonnenuntergang',
          itinerary: [
            { place: 'Treffpunkt', note: 'An dem von euch gewählten Ort' },
            { place: 'Portovenere', note: 'Das Dorf im Abendlicht' },
            { place: 'Riomaggiore', note: 'Der Sonnenuntergang vom Meer aus' },
            { place: 'Manarola', note: 'Letzter Halt • Aperitif, wo ihr möchtet' },
            { place: 'Rückfahrt', note: 'Wir bringen euch zum Ausgangspunkt zurück' }
          ]
        },
        golfo: {
          name: 'Golf der Dichter bei Sonnenuntergang',
          itinerary: [
            { place: 'Treffpunkt', note: 'An dem von euch gewählten Ort' },
            { place: 'Portovenere', note: 'Das Dorf im Abendlicht' },
            { place: 'Palmaria', note: 'Die Sonne versinkt nahe der Insel' },
            { place: 'Lerici', note: 'Blick auf die Burg • Aperitif, wo ihr möchtet' },
            { place: 'Rückfahrt', note: 'Wir bringen euch zum Ausgangspunkt zurück' }
          ]
        }
      },
      itineraryFootnote: 'Etwa 3,5 Stunden • Flexible Zeiten',
      includes: ['Aperitif mit regionalen Spezialitäten', 'Open Bar mit regionalen Weinen', 'Hostess (Englisch, Italienisch, Französisch)', 'Treibstoff und Skipper', 'Kostenloser Privatparkplatz', 'Handtücher und Schnorchelausrüstung']
    },
    'custom': {
      name: 'Nach Maß',
      subtitle: 'Euer Tag, so wie ihr ihn wollt',
      duration: 'Flexibel',
      h1: 'Private Bootstour nach Maß',
      seoName: 'nach Maß',
      shortDesc: 'Eine Route nach euren Wünschen, gemeinsam geplant.',
      longDesc: 'Erzählt uns, was ihr euch wünscht: Ziele, Dauer und Aktivitäten legen wir gemeinsam fest, für einen Tag ganz nach Maß.',
      includes: ['Alles nach euren Wünschen']
    }
  },
};

export default de;
