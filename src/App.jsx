import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation, useParams } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { createClient } from '@supabase/supabase-js';
import { GUIDE_BASE, guidePath, parseGuidePath, getGuide, guideInLang, hasGuideHub } from './guides/catalog.js';
import { CRUISE_MONTHS, CRUISE_CALLS_YEAR, clock } from './cruise-calls-2027.js';
import './guides/guides.css'; // stile delle guide: piccolo, sta con il resto dello stile del sito

// ============ PAGINE DELLE GUIDE: SCARICATE SOLO QUANDO SERVONO ============
// Le pagine delle guide (src/guides/GuidePages.jsx, con foto e testi) sono un file a parte:
// il browser lo scarica solo quando si apre una guida, così home, barca e tour restano leggere.
// Nel prerender (src/entry-server.jsx) vengono registrate subito con registerGuidePages.
// Se si arriva direttamente su una guida, src/main.jsx le scarica prima di disegnare la pagina.
let guidePagesModule = null;
export function registerGuidePages(mod) { guidePagesModule = mod; }
export function loadGuidePages() {
  if (guidePagesModule) return Promise.resolve(guidePagesModule);
  return import('./guides/GuidePages.jsx').then(mod => (guidePagesModule = mod));
}
// inizio stagione per il calendario dei clienti (dic 2026, Luca): prima di questa data niente mesi né giorni prenotabili
const CUSTOMER_SEASON_START = new Date(2027, 2, 1);

function LazyGuidePage({ which }) {
  const [mod, setMod] = useState(guidePagesModule);
  useEffect(() => {
    if (!mod) loadGuidePages().then(setMod).catch(() => {});
  }, [mod]);
  if (!mod) return <div className="min-h-screen bg-slate-950" aria-busy="true" />;
  const Page = mod[which];
  return <Page />;
}
const GuidesIndexPage = () => <LazyGuidePage which="GuidesIndexPage" />;
const GuidePage = () => <LazyGuidePage which="GuidePage" />;
import { useLang, LANGS, LANG_CODES, stripLang, localizePath, switchLangPath, translate, langHasPage } from './i18n/index.js';
import { Calendar, Clock, Users, MapPin, Check, Wine, Utensils, Lock, LogOut, X, CheckCircle, XCircle, Globe, Sparkles, Info, Edit2, Save, Euro, Sunset, Sun, AlertCircle, Accessibility, RefreshCw, Menu, Anchor, Phone, Mail, Star, Droplets, Umbrella, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';

// ============ SUPABASE CLIENT ============
// connessione al nostro backend: autenticazione skipper + persistenza dati.
// le chiavi qui sono pubbliche (anon key) e protette da Row Level Security lato supabase:
// i visitatori possono solo leggere i dati pubblici e inserire prenotazioni;
// solo utenti autenticati (skipper loggato) possono modificare prezzi e date.
const SUPABASE_URL = 'https://pmumkqnozzplstyayoyg.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBtdW1rcW5venpwbHN0eWF5b3lnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3NzMxOTgsImV4cCI6MjA5MjM0OTE5OH0.kXbtEw056YEHQAIQNKyrUMKv32T52wfQ-8Np144pHWg';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============ SEO METADATA ============
// componente helper che gestisce title + meta tag per ogni pagina.
// react-helmet-async inietta questi tag nell'<head> dell'HTML quando il componente viene montato.
// invisibile al cliente, fondamentale per google e per i preview di whatsapp/instagram/linkedin.
//
// dominio canonical: aggiornato al dominio finale acquistato.
const SITE_URL = 'https://searunner.it';
// immagine principale usata come anteprima social (Open Graph). deve essere assoluta (URL completa).
const SITE_OG_IMAGE = `${SITE_URL}/boat-2.webp`;
const SITE_NAME = 'Sea Runner';
// identificativi fissi dei dati per Google (@id): collegano tra loro attività, sito e tour di tutte le pagine,
// così Google e gli assistenti AI capiscono che sono la stessa entità (dic 2026). NON cambiarli.
const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;
// riferimento breve all'attività, usato come "fornitore" nei dati dei tour
const BUSINESS_REF = { "@type": "TravelAgency", "@id": BUSINESS_ID, "name": "Sea Runner 5 Terre Boat Tours", "url": SITE_URL, "telephone": "+39 348 828 9438" };
// slug dei tour nell'ordine del sito (per l'elenco dei tour nei dati per Google)
const SCHEMA_TOUR_SLUGS = ['cinque-terre', 'portofino', 'golfo-dei-poeti', 'half-day', 'sunset', 'tailored'];

// indirizzo completo di una pagina nella lingua indicata (es. '/boat', 'it' → https://searunner.it/it/boat)
function absUrl(path, lang) {
  return `${SITE_URL}${localizePath(path, lang)}`;
}

// path = indirizzo SENZA prefisso di lingua ('/boat'): il prefisso (/it) lo aggiunge da solo.
// hreflang: dice a Google quale versione mostrare in base alla lingua di chi cerca (x-default = inglese).
// langs: lingue in cui la pagina esiste (default: tutte).
// alternates: per le pagine con indirizzi diversi in ogni lingua (le guide hanno slug tradotti):
//   elenco già pronto [{ hrefLang, href }] (con x-default) + canonical = indirizzo completo della pagina.
function SEOMetadata({ title, description, image, imageWidth = 1877, imageHeight = 1251, path = '/', type = 'website', langs = LANG_CODES, alternates, canonical }) {
  const { lang, htmlLang, ogLocale } = useLang();
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const fullUrl = canonical || absUrl(path, lang);
  const altLinks = alternates || [
    ...langs.filter(code => langHasPage(code, path)).map(code => ({ hrefLang: LANGS[code].htmlLang, href: absUrl(path, code) })),
    { hrefLang: 'x-default', href: absUrl(path, 'en') },
  ];
  const ogImage = image || SITE_OG_IMAGE;
  return (
    <Helmet>
      {/* meta base */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullUrl} />
      <html lang={htmlLang} />

      {/* mobile UX: imposta colore della status bar del browser mobile (matches sito) */}
      <meta name="theme-color" content="#0a2540" />

      {/* open graph (whatsapp, facebook, linkedin, instagram preview) */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={ogImage} />
      {/* dimensioni reali dell'immagine (default = boat-2.webp 1877×1251) */}
      <meta property="og:image:width" content={String(imageWidth)} />
      <meta property="og:image:height" content={String(imageHeight)} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={ogLocale} />

      {/* versioni nelle altre lingue */}
      {altLinks.map(a => (
        <link key={a.hrefLang} rel="alternate" hrefLang={a.hrefLang} href={a.href} />
      ))}

      {/* twitter card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}

// ============ GOOGLE CALENDAR SYNC ============
// l'app legge il google calendar "Prenotazioni" di sea runner tramite proxy CORS.
// il calendario è pubblico in modalità "solo disponibilità": gli orari sono preservati,
// i titoli sono tutti "Busy" — usiamo gli orari per classificare il tipo di slot occupato.
const GOOGLE_CALENDAR_ICS_URL = 'https://calendar.google.com/calendar/ical/searunnerprenotazioni%40gmail.com/public/basic.ics';
// proxy cors pubblici — proviamo in ordine: se il primo fallisce passiamo al secondo.
// quando un proxy va giù (capita coi servizi gratis) l'altro solitamente funziona.
const CORS_PROXIES = [
  // proxy proprio su vercel (/api/calendar) — affidabile, non dipende da servizi terzi.
  // ignora l'url passato: la funzione serverless sa gia' quale calendario scaricare.
  () => `/api/calendar`,
  // fallback ai proxy pubblici, nel caso improbabile che il proxy vercel non risponda
  (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  (url) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`
];

// tempo massimo di attesa per leggere il calendario da ogni indirizzo: senza limite,
// una risposta che non arriva lasciava il calendario fermo su "stiamo verificando"
const CALENDAR_TIMEOUT_MS = 10000;

// giorno in Italia (anno, mese, giorno) di un istante
function romeDay(date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Rome', year: 'numeric', month: 'numeric', day: 'numeric'
  }).formatToParts(date);
  const get = (type) => +parts.find(x => x.type === type).value;
  return [get('year'), get('month'), get('day')];
}

// istante corrispondente a un orario scritto in ora italiana (tiene conto dell'ora legale)
function romeTimeToDate(y, m, d, hh, mm, ss) {
  const asUtc = Date.UTC(y, m - 1, d, hh, mm, ss);
  const shown = new Date(new Date(asUtc).toLocaleString('en-US', { timeZone: 'Europe/Rome' }) + ' UTC');
  return new Date(asUtc - (shown.getTime() - asUtc));
}

// legge DTSTART / DTEND di un evento. Formati possibili:
//   DTSTART:20260616T070000Z                       → orario UTC
//   DTSTART;TZID=Europe/Rome:20260616T090000       → orario italiano
//   DTSTART;VALUE=DATE:20260616                    → evento "tutto il giorno"
function parseIcsDate(block, field) {
  const m = block.match(new RegExp(`^${field}[^:\\r\\n]*:(\\d{4})(\\d{2})(\\d{2})(?:T(\\d{2})(\\d{2})(\\d{2})(Z?))?`, 'm'));
  if (!m) return null;
  const [y, mo, d, hh, mm, ss] = m.slice(1, 7).map(Number);
  if (m[4] === undefined) return { allDay: true, date: romeTimeToDate(y, mo, d, 0, 0, 0) };
  if (m[7] === 'Z') return { allDay: false, date: new Date(Date.UTC(y, mo - 1, d, hh, mm, ss)) };
  return { allDay: false, date: romeTimeToDate(y, mo, d, hh, mm, ss) };
}

// dato un evento (DTSTART, DTEND in UTC), determina il tipo di slot in ora italiana.
// regole concordate:
//   durata >= 9h                       → full-day-extended (Portofino 10h)
//   durata 6-9h                        → full-day (Cinque Terre / Golfo 7h)
//   durata 3-5h, inizio prima delle 12 → half-day-morning
//   durata 3-5h, inizio 12-16          → half-day-afternoon
//   durata 3-5h, inizio dopo le 16     → sunset / evening
//   altri casi                         → full-day (fallback prudente: blocca mattina+pom)
function classifyCalendarEvent(startUtc, endUtc) {
  const durationHours = (endUtc - startUtc) / (1000 * 60 * 60);
  // converto l'inizio in ora Europa/Roma per leggere l'ora locale
  const startLocal = new Date(startUtc.toLocaleString('en-US', { timeZone: 'Europe/Rome' }));
  const startHour = startLocal.getHours();

  if (durationHours >= 9) return 'full-day-extended';
  if (durationHours >= 6) return 'full-day';
  if (durationHours >= 3) {
    if (startHour < 12) return 'half-day-morning';
    if (startHour < 16) return 'half-day-afternoon';
    return 'sunset';
  }
  // evento breve anomalo — lo trattiamo come full-day per prudenza
  return 'full-day';
}

// fa il fetch del .ics e restituisce un array di eventi normalizzati.
// prova in cascata i proxy CORS configurati: se uno fallisce passa al successivo.
async function fetchGoogleCalendarEvents() {
  let icsText = null;
  let lastError = null;

  for (const proxyFn of CORS_PROXIES) {
    let timer;
    try {
      const proxyUrl = proxyFn(GOOGLE_CALENDAR_ICS_URL);
      // AbortController e non AbortSignal.timeout: quest'ultimo manca sugli iPhone meno recenti
      const controller = new AbortController();
      timer = setTimeout(() => controller.abort(), CALENDAR_TIMEOUT_MS);
      const response = await fetch(proxyUrl, { signal: controller.signal });
      if (!response.ok) {
        lastError = `proxy returned ${response.status}`;
        continue;
      }
      const text = await response.text();
      // verifichiamo che sia davvero un .ics valido (non una pagina di errore HTML)
      if (!text.includes('BEGIN:VCALENDAR')) {
        lastError = 'proxy returned invalid content (not an ICS file)';
        continue;
      }
      icsText = text;
      console.log('[sea-runner] calendar synced via', proxyUrl.split('?')[0]);
      break;
    } catch (err) {
      lastError = err.message || String(err);
      continue;
    } finally {
      clearTimeout(timer);
    }
  }

  if (!icsText) {
    console.warn('[sea-runner] all CORS proxies failed, using internal bookings only. last error:', lastError);
    return null;
  }

  try {
    const events = [];
    const blocks = icsText.split('BEGIN:VEVENT').slice(1);
    for (const block of blocks) {
      // eventi annullati o segnati come "disponibile" non occupano la barca
      if (/^STATUS:CANCELLED/m.test(block) || /^TRANSP:TRANSPARENT/m.test(block)) continue;
      const start = parseIcsDate(block, 'DTSTART');
      const end = parseIcsDate(block, 'DTEND');
      if (!start || !end) continue;
      const startUtc = start.date;
      const endUtc = end.date;

      // ignoriamo gli eventi molto brevi (< 2 ore): sono "check"/promemoria interni,
      // non prenotazioni reali. il tour piu' corto (sunset) dura 3,5 ore.
      const eventDurationHours = (endUtc - startUtc) / (1000 * 60 * 60);
      if (eventDurationHours < 2) continue;

      const slotType = classifyCalendarEvent(startUtc, endUtc);
      let part = null;
      if (slotType === 'half-day-morning') part = 'morning';
      else if (slotType === 'half-day-afternoon') part = 'afternoon';
      else if (slotType === 'sunset') part = 'evening';

      let normalizedSlot = slotType;
      if (slotType === 'half-day-morning' || slotType === 'half-day-afternoon') {
        normalizedSlot = 'half-day-choice';
      }

      // il giorno occupato è quello ITALIANO, qualunque sia il fuso di chi guarda il sito
      // (prima, da California o Hawaii, una partenza del mattino finiva sul giorno prima).
      const [y, m, d] = romeDay(startUtc);
      // eventi "tutto il giorno" o di più giorni: occupano ogni giorno, dal primo all'ultimo
      const [ly, lm, ld] = romeDay(new Date(endUtc.getTime() - 1));
      const lastDay = start.allDay || eventDurationHours >= 24 ? new Date(ly, lm - 1, ld) : new Date(y, m - 1, d);
      for (let day = new Date(y, m - 1, d); day <= lastDay; day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1)) {
        events.push({ date: day, slotType: normalizedSlot, part, source: 'gcal' });
      }
    }
    return events;
  } catch (error) {
    console.warn('[sea-runner] ICS parsing failed:', error);
    return null;
  }
}

// ============ LOGO ============
function SeaRunnerLogoCompact({ size = 'sm' }) {
  // altezza del logo in px per le due taglie usate nel sito
  const heights = { sm: 36, md: 56 };
  const h = heights[size] || 36;
  return (
    <img
      src="/logo.webp"
      alt="Sea Runner"
      style={{ height: h, width: 'auto', display: 'block' }}
      width="400" height="140"
    />
  );
}

// icona whatsapp (lucide-react non la include, la inlineo)
function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

// numero whatsapp sea runner (formato internazionale senza + e senza spazi)
const WHATSAPP_NUMBER = '393488289438';

// costruisce un link whatsapp con messaggio precompilato
function whatsappLink(prefilledMessage = '') {
  const encoded = encodeURIComponent(prefilledMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}${encoded ? `?text=${encoded}` : ''}`;
}

// bottone floating whatsapp visibile in tutte le pagine cliente
// compact: su telefono più piccolo e più vicino all'angolo (pagine di lettura: le guide), così copre meno testo
function WhatsAppFloatingButton({ message, compact = false }) {
  const { t } = useLang();
  return (
    <a href={whatsappLink(message || t('wa.default'))} target="_blank" rel="noopener noreferrer"
      className={`sr-wa fixed ${compact ? 'bottom-4 right-4 p-3 sm:bottom-6 sm:right-6 sm:p-4' : 'bottom-6 right-6 p-4'} z-[60] bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center group`}
      style={{ boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)' }}
      title={t('wa.title')}
      aria-label={t('wa.aria')}>
      <WhatsAppIcon className="w-6 h-6" />
      <span className="absolute right-full mr-3 px-3 py-2 bg-slate-900 text-white text-xs tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        {t('wa.hover')}
      </span>
    </a>
  );
}

// ============ ITINERARY TIMELINE ============
// replica lo stile della brochure ufficiale: timeline verticale tratteggiata
// con pallini colorati, nome tappa in serif, sottotitolo piccolo in grigio
// su telefono più compatta (spazi e testo ridotti), da computer invariata
function ItineraryTimeline({ itinerary, accentColor = '#d4a355', footnote = '' }) {
  const { t } = useLang();
  if (!itinerary || itinerary.length === 0) return null;
  return (
    <div className="py-2">
      <div className="border-t mb-6" style={{ borderColor: accentColor, opacity: 0.5 }}></div>
      <p className="text-center tracking-[0.4em] text-xs mb-5 sm:mb-8" style={{ color: accentColor }}>{t('tour.itinerary')}</p>
      <div className="relative pl-14 pr-4 max-w-md mx-auto">
        {itinerary.map((stop, i) => {
          const isLast = i === itinerary.length - 1;
          return (
            <div key={i} className="relative pb-4 sm:pb-6 last:pb-0">
              {!isLast && (
                <div className="absolute top-5 bottom-0 border-l-2 border-dashed" style={{ left: '-30px', borderColor: accentColor, opacity: 0.5 }}></div>
              )}
              <div className="absolute w-4 h-4 rounded-full" style={{ left: '-38px', top: '4px', backgroundColor: accentColor }}></div>
              <div>
                <h2 className="text-white text-sm sm:text-base leading-tight" style={{ fontFamily: 'Georgia, serif', fontWeight: 600 }}>{stop.place}</h2>
                {stop.note && <p className="text-slate-400 text-[11px] sm:text-xs mt-0.5 sm:mt-1">{stop.note}</p>}
              </div>
            </div>
          );
        })}
      </div>
      {footnote && (
        <p className="text-center text-xs italic mt-6 px-4" style={{ color: accentColor, opacity: 0.7 }}>{footnote}</p>
      )}
    </div>
  );
}

// ============ TOUR CARD IMAGE ============
// testo alternativo (alt) delle foto dei tour: uguale al testo scritto nell'immagine + breve contesto (SEO)
// dic 2026: in italiano e francese l'alt usa il titolo tradotto del tour (h1), così Google Immagini lo trova nella lingua giusta
const tourImageAlt = (tour, lang = 'en') => {
  if (lang !== 'en' && tour.h1) return `${tour.h1} – La Spezia`;
  return tour.imageTitle ? `${tour.imageTitle}${translate(lang, 'tour.altSuffix')}` : tour.name;
};

function TourCardImage({ tour, large = false }) {
  const { lang } = useLang();
  // se il tour ha un'immagine reale, la mostriamo in formato 3:2
  // srcSet: il browser sceglie da solo la versione piccola (1000px) o grande (2000px) in base allo schermo
  const srcSet = tour.cardImageSmall ? `${tour.cardImageSmall} 1000w, ${tour.cardImage} 2000w` : undefined;
  const sizes = large ? '(min-width: 1024px) 1000px, 100vw' : '(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw';
  if (tour.cardImage) {
    return (
      <div className="relative overflow-hidden w-full" style={{ 
        backgroundColor: tour.brandColor, 
        aspectRatio: '3/2'
      }}>
        <img 
          src={tour.cardImage} 
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={tourImageAlt(tour, lang)}
          className="w-full h-full"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          loading={large ? 'eager' : 'lazy'}
          fetchpriority={large ? 'high' : undefined}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>
    );
  }
  
  // fallback SVG per tour senza immagine (es. Tailored)
  return (
    <div className="relative overflow-hidden flex flex-col items-center justify-center w-full" style={{ 
      backgroundColor: tour.brandColor, 
      aspectRatio: '3/2'
    }}>
      <div className="text-center px-4">
        <p className="text-white/80 text-xs italic mb-1" style={{ fontFamily: 'Georgia, serif' }}>{tour.subtitle}</p>
        <h3 className="text-white text-4xl leading-tight mb-3" style={{ 
          fontFamily: '"Brush Script MT", "Lucida Handwriting", cursive',
          fontWeight: 'normal',
          letterSpacing: '0.02em'
        }}>{tour.name}</h3>
        <svg width="80" height="80" viewBox="0 0 60 60" className="mx-auto">
          <circle cx="30" cy="30" r="22" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>
          <circle cx="30" cy="30" r="3" fill="#fbbf24"/>
          <polygon points="30,12 33,30 30,34 27,30" fill="#fbbf24"/>
          <polygon points="30,48 33,30 30,26 27,30" fill="#fbbf24" opacity="0.5"/>
        </svg>
      </div>
    </div>
  );
}

// ============ DATA ============
const initialTours = [
  {
    id: 'cinque-terre', slug: 'cinque-terre', name: 'Cinque Terre', subtitle: 'Full day Tour',
    duration: '7 hours', fixedTime: '10:00 – 17:00', slotType: 'full-day',
    basePrice: 1650, maxPeople: 8, brandColor: '#0b3d7e', accent: '#fbbf24',
    cardImage: '/cinque-terre.webp',
    // versione piccola per le card + testo scritto dentro l'immagine (usato per alt e H1 invisibile, SEO)
    cardImageSmall: '/cinque-terre-1000.webp', imageTitle: 'Full Day Tour Cinque Terre',
    // h1 = titolo invisibile della pagina inglese, per Google e lettori di schermo (IT/FR/DE hanno il loro in src/i18n)
    h1: 'Private boat tour of the Cinque Terre from La Spezia (full day)',
    itineraryAccent: '#d4a355',
    shortDesc: 'All five villages by sea. Swim, snorkel, Italian lunch on board.',
    longDesc: 'Cruise the entire UNESCO coastline past Riomaggiore, Manarola, Corniglia, Vernazza and Monterosso. Swim in hidden coves, snorkel the marine reserve, and enjoy an Italian lunch on board in front of the iconic Cinque Terre.',
    itinerary: [
      { place: 'Pickup point', note: "From the meeting point of your choice" },
      { place: 'Portovenere', note: "Scenic cruise past the village" },
      { place: 'Monesteroli — Campiglia', note: "Wild coastline: first stop for a swim" },
      { place: 'Riomaggiore', note: "The first of the five villages" },
      { place: 'Manarola', note: "Snorkeling in crystal waters" },
      { place: 'Corniglia', note: "The only village perched on top of the cliff" },
      { place: 'Vernazza', note: "Lunch stop • Option to go ashore" },
      { place: 'Monterosso', note: "Option to go ashore • Final stop" },
      { place: 'Drop-off point', note: "We bring you back to where we started" }
    ],
    itineraryFootnote: 'Approx. 7 hours • Flexible schedule',
    includes: ['Italian lunch', 'Open bar', 'Multilingual hostess', 'Fuel & skipper', 'Free private parking', 'Towels & snorkeling gear']
  },
  {
    id: 'golfo-poeti', slug: 'golfo-dei-poeti', name: 'Golfo dei poeti', subtitle: 'Full day Tour',
    duration: '7 hours', fixedTime: '10:00 – 17:00', slotType: 'full-day',
    basePrice: 1650, maxPeople: 8, brandColor: '#0e5d63', accent: '#fbbf24',
    cardImage: '/golfo-poeti-v2.webp',
    // versione piccola per le card + testo scritto dentro l'immagine (usato per alt e H1 invisibile, SEO)
    cardImageSmall: '/golfo-poeti-v2-1000.webp', imageTitle: 'Full Day Tour Golfo dei Poeti',
    // h1 = titolo invisibile della pagina inglese, per Google e lettori di schermo (IT/FR/DE hanno il loro in src/i18n)
    h1: 'Private boat tour of Portovenere and the Gulf of Poets (full day)',
    itineraryAccent: '#d4a355',
    shortDesc: "Byron's gulf. Portovenere, Palmaria island, Lerici and hidden Tellaro.",
    longDesc: 'Explore the gulf that enchanted Byron and Shelley. Medieval Portovenere, the wild islands of Palmaria and Tino, elegant Lerici and the hidden gem of Tellaro, with swim stops and lunch on board.',
    itinerary: [
      { place: 'Pickup point', note: "From the meeting point of your choice" },
      { place: 'Portovenere', note: "UNESCO village • Option to go ashore" },
      { place: 'Palmaria', note: "Swimming and snorkeling, with the Blue Grotto" },
      { place: 'Tino', note: "The island of the lighthouse and the old monastery" },
      { place: 'Tinetto', note: "We sail around the smallest of the three islands" },
      { place: 'San Terenzo', note: "The fishermen's village with its castle" },
      { place: 'Lerici', note: "Lunch stop • Castle views" },
      { place: 'Tellaro', note: "The little village by the sea" },
      { place: 'Drop-off point', note: "We bring you back to where we started" }
    ],
    itineraryFootnote: 'Approx. 7 hours • Flexible schedule',
    includes: ['Italian lunch', 'Open bar', 'Multilingual hostess', 'Fuel & skipper', 'Free private parking', 'Towels & snorkeling gear']
  },
  {
    id: 'portofino', slug: 'portofino', name: 'Portofino', subtitle: 'San Fruttuoso & Cinque Terre',
    duration: '10 hours', fixedTime: '9:00 – 19:00', slotType: 'full-day-extended',
    basePrice: 2500, maxPeople: 8, brandColor: '#065f46', accent: '#fbbf24',
    cardImage: '/portofino-v2.webp',
    // versione piccola per le card + testo scritto dentro l'immagine (usato per alt e H1 invisibile, SEO)
    cardImageSmall: '/portofino-v2-1000.webp', imageTitle: 'Full Day Tour Portofino',
    // h1 = titolo invisibile della pagina inglese, per Google e lettori di schermo (IT/FR/DE hanno il loro in src/i18n)
    h1: 'Private boat tour to Portofino from La Spezia (full day)',
    itineraryAccent: '#2dd4bf',
    shortDesc: 'The full Riviera. Portofino, San Fruttuoso abbey, Cinque Terre on the way back.',
    longDesc: "A long day along the Riviera di Levante to Italy's most iconic harbour. Stop at the medieval abbey of San Fruttuoso, dock in Portofino for free time ashore, snorkel the Marine Protected Area, then cruise past the Cinque Terre on the way back.",
    itinerary: [
      { place: 'Pickup point', note: "From the meeting point of your choice" },
      { place: 'Ligurian Coast', note: "We cruise along the Riviera towards Portofino" },
      { place: 'San Fruttuoso', note: "The abbey in the bay: a swim and a visit" },
      { place: 'Portofino', note: "Stop • Tour of the village" },
      { place: 'Marine Reserve', note: "Snorkeling in crystal waters" },
      { place: 'Cinque Terre', note: "The Cinque Terre from the sea, on the way back" },
      { place: 'Drop-off point', note: "We bring you back to where we started" }
    ],
    itineraryFootnote: 'Approx. 10 hours • Flexible schedule',
    includes: ['Lunch on board', 'Open bar', 'Multilingual hostess', 'Fuel & skipper', 'Free private parking', 'Towels & snorkeling gear']
  },
  {
    id: 'half-day-choice', slug: 'half-day', name: 'Half day', subtitle: 'Cinque Terre or Golfo dei Poeti',
    duration: '4 hours', slotType: 'half-day-choice',
    basePrice: 1250, maxPeople: 8, brandColor: '#1e40af', accent: '#fbbf24',
    cardImage: '/half-day-v2.webp',
    // versione piccola per le card + testo scritto dentro l'immagine (usato per alt e H1 invisibile, SEO)
    cardImageSmall: '/half-day-v2-1000.webp', imageTitle: 'Half Day Tour Cinque Terre / Golfo dei Poeti',
    // h1 = titolo invisibile della pagina inglese, per Google e lettori di schermo (IT/FR/DE hanno il loro in src/i18n)
    h1: 'Half-day private boat tour: Cinque Terre or Gulf of Poets',
    itineraryAccent: '#d4a355',
    shortDesc: 'Pick your coastline, pick your moment. Morning, afternoon or evening.',
    longDesc: 'A shorter escape with the same magic. Choose between the Cinque Terre route or the Golfo dei Poeti, then pick the light you prefer: fresh morning, sunny afternoon, or evening golden hour.',
    itineraryOptions: [
      { id: 'cinque', name: 'Cinque Terre', desc: 'Portovenere → Riomaggiore → Manarola → Vernazza',
        itinerary: [
          { place: 'Pickup point', note: "From the meeting point of your choice" },
          { place: 'Portovenere', note: "Scenic cruise past the village" },
          { place: 'Riomaggiore', note: "The first of the five villages" },
          { place: 'Manarola', note: "Snorkeling in crystal waters" },
          { place: 'Vernazza', note: "Option to go ashore • Final stop" },
          { place: 'Drop-off point', note: "We bring you back to where we started" }
        ]
      },
      { id: 'golfo', name: 'Golfo dei Poeti', desc: 'Portovenere → Palmaria → Lerici → Tellaro',
        itinerary: [
          { place: 'Pickup point', note: "From the meeting point of your choice" },
          { place: 'Portovenere', note: "UNESCO village • Option to go ashore" },
          { place: 'Palmaria', note: "Swimming and snorkeling, with the Blue Grotto" },
          { place: 'Lerici', note: "Castle views • Option to go ashore" },
          { place: 'Tellaro', note: "Little village by the sea • Final stop" },
          { place: 'Drop-off point', note: "We bring you back to where we started" }
        ]
      }
    ],
    itineraryFootnote: 'Approx. 4 hours • Flexible schedule',
    timeOfDay: [
      { id: 'morning', label: 'Morning', time: '9:30 – 13:30', icon: 'sun' },
      { id: 'afternoon', label: 'Afternoon', time: '14:00 – 18:00', icon: 'sun' },
      { id: 'evening', label: 'Evening', time: '17:00 – 21:00', icon: 'sunset' }
    ],
    includes: ['Italian aperitivo', 'Open bar', 'Multilingual hostess', 'Fuel & skipper', 'Free private parking', 'Towels & snorkeling gear']
  },
  {
    id: 'sunset', slug: 'sunset', name: 'Sunset Tour', subtitle: 'Golden hour aperitivo',
    duration: '3.5 hours', fixedTime: '17:30 – 21:00', slotType: 'sunset',
    basePrice: 1050, maxPeople: 8, brandColor: '#e8893b', accent: '#fdba74',
    cardImage: '/sunset.webp',
    // versione piccola per le card + testo scritto dentro l'immagine (usato per alt e H1 invisibile, SEO)
    cardImageSmall: '/sunset-1000.webp', imageTitle: 'Sunset Tour',
    // h1 = titolo invisibile della pagina inglese, per Google e lettori di schermo (IT/FR/DE hanno il loro in src/i18n)
    h1: 'Private sunset boat tour from La Spezia',
    itineraryAccent: '#fdba74',
    shortDesc: 'Aperitivo at sea while the coast turns amber and rose.',
    longDesc: 'The most romantic way to end the day. Choose the Cinque Terre or the Golfo dei Poeti, sip a Ligurian aperitivo with local wines as the sun goes down over the sea, and let the colors do the rest.',
    // sunset ora ha 2 varianti come l'half-day
    itineraryOptions: [
      { id: 'cinque', name: 'Cinque Terre at sunset', desc: 'Portovenere → Riomaggiore → Manarola',
        itinerary: [
          { place: 'Pickup point', note: "From the meeting point of your choice" },
          { place: 'Portovenere', note: "The village in the evening light" },
          { place: 'Riomaggiore', note: "The sunset seen from the sea" },
          { place: 'Manarola', note: "Final stop • Aperitivo where you prefer" },
          { place: 'Drop-off point', note: "We bring you back to where we started" }
        ]
      },
      { id: 'golfo', name: 'Golfo dei Poeti at sunset', desc: 'Portovenere → Palmaria → Lerici',
        itinerary: [
          { place: 'Pickup point', note: "From the meeting point of your choice" },
          { place: 'Portovenere', note: "The village in the evening light" },
          { place: 'Palmaria', note: "The sun going down by the island" },
          { place: 'Lerici', note: "Castle views • Aperitivo where you prefer" },
          { place: 'Drop-off point', note: "We bring you back to where we started" }
        ]
      }
    ],
    itineraryFootnote: 'Approx. 3.5 hours • Flexible schedule',
    includes: ['Italian aperitivo', 'Open bar with local wines', 'Multilingual hostess', 'Fuel & skipper', 'Free private parking', 'Towels & snorkeling gear']
  },
  {
    id: 'custom', slug: 'tailored', name: 'Tailored', subtitle: 'Your day, your way',
    duration: 'Flexible', slotType: 'custom',
    basePrice: 0, maxPeople: 8, brandColor: '#1e293b', accent: '#fbbf24',
    cardImage: '/tailored-tour.webp',
    // versione piccola per le card + testo scritto dentro l'immagine (usato per alt e H1 invisibile, SEO)
    cardImageSmall: '/tailored-tour-1000.webp', imageTitle: 'Full Day Tour Tailored Tour',
    // h1 = titolo invisibile della pagina inglese, per Google e lettori di schermo (IT/FR/DE hanno il loro in src/i18n)
    h1: 'Tailored private boat tour from La Spezia',
    shortDesc: 'Your own itinerary. Marco and Paola craft the perfect day at sea.',
    longDesc: 'Choose destinations, duration and activities. Captain Marco and Paola will craft the perfect day based on your preferences.',
    includes: ['Everything tailored to you'], isCustom: true
  }
];

const addOns = [
  { id: 'restaurant', name: 'Seaside Restaurant', desc: 'Waterfront restaurants in Portofino, Vernazza, Monterosso or Portovenere', icon: Utensils },
  { id: 'wine', name: 'Wine Tasting Experience', desc: 'Exclusive Cinque Terre DOC tasting with local winemaker', icon: Wine },
  { id: 'cooking', name: 'Ligurian Cooking Class', desc: 'Traditional Italian cuisine with local chef', icon: Sparkles }
];

// valori in inglese: sono quelli che finiscono nell'email e nel database (a schermo si traduce il terminal crociere)
const CRUISE_PICKUP = 'La Spezia cruise terminal';
const defaultPickupPoints = ['Porto Mirabello (La Spezia)', CRUISE_PICKUP, 'Portovenere', 'Lerici'];

// prezzo scritto come si usa nella lingua della pagina: €1,650 · 1.650 € · 1 650 €
const formatPrice = (n, locale) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' }).format(n);

// ============ AVVISI DEL MODULO ============
// riga rossa sotto un campo da completare
function FieldError({ id, text }) {
  if (!text) return null;
  return <p id={id} className="mt-2 text-xs text-red-300 first-letter:uppercase">{text}</p>;
}
// riquadro sopra il pulsante: elenca tutto quello che manca, ogni voce porta al suo punto
function MissingList({ title, items }) {
  return (
    <div className="sr-note mb-4 p-4 bg-red-950/30 border border-red-400/50" role="alert">
      <p className="text-sm text-red-200 font-semibold mb-1">{title}</p>
      <ul className="text-sm text-slate-200 leading-relaxed list-disc pl-5">
        {items.map(x => <li key={x.id}>{x.text}</li>)}
      </ul>
    </div>
  );
}

// ============ BOOKING APP (route /booking) ============
// l'intero flusso a 3 step + dashboard skipper + schermata conferma
function BookingApp() {
  const bookingLocation = useLocation();
  const navigate = useNavigate();
  const { slug } = useParams(); // slug del tour dall'URL /booking/:slug (undefined su /booking)
  // lingua della pagina (/it/booking → italiano). t = testi, p = indirizzi con prefisso lingua, tr = testi del tour
  const { lang, t, p, tr, locale, formLang, htmlLang } = useLang();
  // percorso senza prefisso lingua (/it/booking/sunset → /booking/sunset)
  const bookingPath = stripLang(bookingLocation.pathname);
  // pagina di conferma con URL dedicato (/booking/thank-you), usata per il tracking conversioni Google Ads
  const isThankYou = bookingPath === '/booking/thank-you';
  const [tours, setTours] = useState(initialTours);
  // flag di caricamento iniziale dei dati da supabase:
  // true = stiamo recuperando dati freschi, false = siamo pronti.
  // mentre toursLoading è true la UI mostra gli stessi initialTours come fallback
  // così il sito non appare vuoto se supabase è lento.
  const [toursLoading, setToursLoading] = useState(true);
  const [mode, setMode] = useState('customer');
  // tour dell'indirizzo (/booking/sunset) già dal primo disegno della pagina:
  // serve al prerender (titolo e testi del tour giusti nel file HTML); nel browser il risultato è lo stesso di prima.
  const slugTour = slug ? initialTours.find(t => t.slug === slug) || null : null;
  const [currentStep, setCurrentStep] = useState(slugTour ? 2 : 1);
  const [selectedTour, setSelectedTour] = useState(slugTour);
  const [selectedDate, setSelectedDate] = useState(null);
  const [halfDayChoiceItinerary, setHalfDayChoiceItinerary] = useState(null);
  const [halfDayChoiceTime, setHalfDayChoiceTime] = useState(null);
  const [numPeople, setNumPeople] = useState(2);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [meetingPoint, setMeetingPoint] = useState('Porto Mirabello (La Spezia)');
  const [customMeetingPoint, setCustomMeetingPoint] = useState('');
  const [customerData, setCustomerData] = useState({ 
    // lingua preferita già impostata sulla lingua del sito (Paola sa subito in che lingua rispondere)
    name: '', email: '', phone: '', notes: '', language: formLang,
    hasAllergies: false, allergiesDetails: '',
    reducedMobility: false, mobilityDetails: ''
  });
  // consenso privacy obbligatorio (GDPR art. 13)
  const [privacyConsent, setPrivacyConsent] = useState(false);
  // consenso esplicito per dati sanitari (GDPR art. 9.2.a) — richiesto solo se ci sono allergie/mobility
  const [healthConsent, setHealthConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  // diagnostica invio email — visibile on-page se qualcosa va storto
  const [submitError, setSubmitError] = useState(null);
  // invio in corso: blocca il doppio clic (nel 2026 una richiesta su sette arrivava doppia)
  const [sending, setSending] = useState(false);
  const sendingRef = useRef(false);
  // dopo un clic su "Continua" o "Invia" con qualcosa che manca, si mostra cosa manca
  const [showMissing2, setShowMissing2] = useState(false);
  const [showMissing3, setShowMissing3] = useState(false);
  const [showSkipperLogin, setShowSkipperLogin] = useState(false);
  // skipperUser: null = non loggato; oggetto utente = loggato.
  // al mount controlliamo se c'è una sessione salvata e la ripristiniamo.
  const [skipperUser, setSkipperUser] = useState(null);
  const [skipperAuthLoading, setSkipperAuthLoading] = useState(true); // true all'avvio finché non abbiamo verificato la sessione
  const [loginEmail, setLoginEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginSubmitting, setLoginSubmitting] = useState(false); // disabilita il form durante la chiamata auth
  const [bookings, setBookings] = useState([]); // vuoto per i clienti; le richieste vere le carica reloadBookings solo per lo staff
  const [skipperTab, setSkipperTab] = useState('calendar');
  const [editingPriceId, setEditingPriceId] = useState(null);
  const [tempPrice, setTempPrice] = useState('');
  const [editingTourPrice, setEditingTourPrice] = useState(null);
  const [tempTourPrice, setTempTourPrice] = useState('');

  // google calendar sync state
  const [gcalEvents, setGcalEvents] = useState([]);
  const [gcalStatus, setGcalStatus] = useState('idle'); // 'idle' | 'syncing' | 'synced' | 'error'
  const [gcalLastSync, setGcalLastSync] = useState(null);

  // mese visualizzato nel calendario cliente (step 2)
  // dic 2026 (Luca): il calendario dei clienti parte da marzo 2027 (inizio stagione) e non si torna a dic/gen/feb.
  // Dopo marzo 2027 il primo mese mostrato torna a essere il mese corrente.
  const customerFirstMonth = () => {
    const d = new Date();
    d.setDate(1); d.setHours(0, 0, 0, 0);
    return d < CUSTOMER_SEASON_START ? new Date(CUSTOMER_SEASON_START) : d;
  };
  const [customerCalendarMonth, setCustomerCalendarMonth] = useState(customerFirstMonth);

  // calendario skipper — date bloccate e moltiplicatori prezzo
  const [skipperCalendarMonth, setSkipperCalendarMonth] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });
  const [selectedSkipperDate, setSelectedSkipperDate] = useState(null);
  const [dateOverrides, setDateOverrides] = useState({}); // { 'YYYY-MM-DD': { closed, tourPrices: {tourId: price}, note } }
  const [tempTourPrices, setTempTourPrices] = useState({}); // { tourId: price }
  const [tempDateNote, setTempDateNote] = useState('');

  const changeCustomerMonth = (delta) => {
    const d = new Date(customerCalendarMonth);
    d.setMonth(d.getMonth() + delta);
    if (d < customerFirstMonth()) return; // niente mesi prima dell'inizio stagione
    setCustomerCalendarMonth(d);
  };
  const canGoPrevCustomerMonth = customerCalendarMonth > customerFirstMonth();

  // helpers calendario skipper
  // giorno come lo vede chi clicca (NON toISOString: in Italia la mezzanotte locale è ancora il giorno prima in UTC,
  // quindi date chiuse, prezzi speciali e richieste finivano sul giorno sbagliato)
  const dateToKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

  // prezzo effettivo per un tour su una data:
  // se per quella data c'è un prezzo custom impostato dallo skipper, usa quello;
  // altrimenti usa il prezzo base del tour.
  const getEffectivePrice = (tour, date) => {
    if (!tour || !date) return tour?.basePrice ?? 0;
    const key = dateToKey(date);
    const override = dateOverrides[key];
    if (override?.tourPrices && override.tourPrices[tour.id] != null) {
      return override.tourPrices[tour.id];
    }
    return tour.basePrice;
  };

  const getDateInfo = (date) => {
    const key = dateToKey(date);
    const override = dateOverrides[key] || {};
    const internalBookings = bookings.filter(b => b.date.toDateString() === date.toDateString());
    const gcalOnDate = gcalEvents.filter(e => e.date.toDateString() === date.toDateString());
    return {
      closed: override.closed || false,
      tourPrices: override.tourPrices || {}, // { tourId: customPrice }
      note: override.note || '',
      pendingBookings: internalBookings.filter(b => b.status === 'pending'),
      confirmedBookings: internalBookings.filter(b => b.status === 'confirmed'),
      declinedBookings: internalBookings.filter(b => b.status === 'declined'),
      gcalEvents: gcalOnDate,
      hasAny: internalBookings.length > 0 || gcalOnDate.length > 0,
      hasCustomPrices: override.tourPrices && Object.keys(override.tourPrices).length > 0
    };
  };

  const generateSkipperMonthGrid = (baseDate) => {
    const year = baseDate.getFullYear();
    const month = baseDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startWeekDay = (firstDay.getDay() + 6) % 7;
    const grid = [];
    for (let i = 0; i < startWeekDay; i++) grid.push(null);
    for (let d = 1; d <= lastDay.getDate(); d++) {
      grid.push(new Date(year, month, d));
    }
    return grid;
  };

  // === date overrides ===
  // ogni modifica segue il pattern "update ottimistico + sync su supabase":
  // la UI risponde immediatamente, poi salviamo. se il salvataggio fallisce
  // ricarichiamo dal db per tornare allo stato vero.
  const reloadDateOverrides = async () => {
    try {
      const { data, error } = await supabase.from('date_overrides').select('*');
      if (error) { console.error('[sea-runner] overrides load error:', error); return; }
      const map = {};
      (data || []).forEach(row => {
        map[row.date_key] = {
          closed: !!row.closed,
          tourPrices: row.tour_prices || {},
          note: row.note || ''
        };
      });
      setDateOverrides(map);
    } catch (e) {
      console.error('[sea-runner] overrides load exception:', e);
    }
  };

  const toggleDateClosed = async (date) => {
    const key = dateToKey(date);
    const current = dateOverrides[key] || { closed: false, tourPrices: {}, note: '' };
    const newClosed = !current.closed;
    // update ottimistico
    setDateOverrides({ ...dateOverrides, [key]: { ...current, closed: newClosed } });
    // upsert su db
    const { error } = await supabase.from('date_overrides').upsert({
      date_key: key,
      closed: newClosed,
      tour_prices: current.tourPrices || {},
      note: current.note || '',
      updated_at: new Date().toISOString()
    }, { onConflict: 'date_key' });
    if (error) {
      console.error('[sea-runner] toggleDateClosed error:', error);
      alert('Could not save date status. Please try again.');
      reloadDateOverrides();
    }
  };

  const setDateTourPrices = async (date, tourPrices, note = '') => {
    const key = dateToKey(date);
    const current = dateOverrides[key] || { closed: false };
    setDateOverrides({ ...dateOverrides, [key]: { ...current, tourPrices, note } });
    const { error } = await supabase.from('date_overrides').upsert({
      date_key: key,
      closed: current.closed || false,
      tour_prices: tourPrices,
      note: note,
      updated_at: new Date().toISOString()
    }, { onConflict: 'date_key' });
    if (error) {
      console.error('[sea-runner] setDateTourPrices error:', error);
      alert('Could not save custom prices. Please try again.');
      reloadDateOverrides();
    }
  };

  const clearDateOverride = async (date) => {
    const key = dateToKey(date);
    // update ottimistico: rimuovo la chiave
    const newOverrides = { ...dateOverrides };
    delete newOverrides[key];
    setDateOverrides(newOverrides);
    const { error } = await supabase.from('date_overrides').delete().eq('date_key', key);
    if (error) {
      console.error('[sea-runner] clearDateOverride error:', error);
      alert('Could not reset date. Please try again.');
      reloadDateOverrides();
    }
  };

  const changeSkipperMonth = (delta) => {
    const d = new Date(skipperCalendarMonth);
    d.setMonth(d.getMonth() + delta);
    setSkipperCalendarMonth(d);
  };

  // scarica gli eventi di google calendar al mount e ogni volta che si arriva allo step 2 (scelta data)
  const syncGoogleCalendar = async () => {
    setGcalStatus('syncing');
    const events = await fetchGoogleCalendarEvents();
    if (events === null) {
      setGcalStatus('error');
    } else {
      setGcalEvents(events);
      setGcalStatus('synced');
      setGcalLastSync(new Date());
    }
  };

  // === caricamento prezzi tour dal database ===
  // mergiamo i prezzi freschi da supabase con i metadati ricchi hardcoded
  // (immagini, itinerari, includes, ecc). il database contiene solo quello che cambia: prezzo base.
  const reloadTours = async () => {
    try {
      const { data, error } = await supabase.from('tours').select('id, base_price');
      if (error) {
        console.error('[sea-runner] tours load error:', error);
        return;
      }
      if (data && data.length > 0) {
        const priceById = Object.fromEntries(data.map(r => [r.id, r.base_price]));
        // rispettiamo l'ordine di initialTours per non stravolgere la UI
        setTours(initialTours.map(t => priceById[t.id] != null ? { ...t, basePrice: priceById[t.id] } : t));
      }
    } catch (e) {
      console.error('[sea-runner] tours load exception:', e);
    } finally {
      setToursLoading(false);
    }
  };

  useEffect(() => { reloadTours(); }, []);
  useEffect(() => { reloadDateOverrides(); }, []);
  // sulla pagina di un tour ci pensa già la riga sotto (prima il calendario si scaricava due volte)
  useEffect(() => { if (currentStep !== 2) syncGoogleCalendar(); }, []);
  useEffect(() => { if (currentStep === 2) syncGoogleCalendar(); }, [currentStep]);
  // il tour aperto prende il prezzo aggiornato del database appena arriva: chi entrava direttamente
  // dalla pagina di un tour continuava a vedere il prezzo scritto nel codice
  useEffect(() => {
    setSelectedTour(cur => {
      const fresh = cur && tours.find(x => x.id === cur.id);
      return fresh && fresh.basePrice !== cur.basePrice ? fresh : cur;
    });
  }, [tours]);
  // scroll in cima ogni volta che cambia lo step (l'animazione smooth parte dopo il render)
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [currentStep]);

  // routing del tour:
  //  - /booking/:slug  → pre-seleziona il tour corrispondente e va allo step 2
  //  - /booking?tour=ID (vecchio formato) → reindirizza automaticamente al nuovo URL pulito
  //  - /booking        → schermata di scelta tour (step 1)
  useEffect(() => {
    // pagina di conferma con URL dedicato: non è né un tour né la scelta tour.
    // se ci si arriva direttamente o si ricarica senza aver inviato, si torna al booking.
    if (bookingPath === '/booking/thank-you') {
      if (!submitted) navigate(p('/booking'), { replace: true });
      return;
    }

    // retrocompatibilità: i vecchi link ?tour=ID vengono rediretti al nuovo URL /booking/slug
    const params = new URLSearchParams(bookingLocation.search);
    const legacyId = params.get('tour');
    if (legacyId && !slug) {
      const legacyMatch = initialTours.find(t => t.id === legacyId);
      if (legacyMatch) { navigate(p(`/booking/${legacyMatch.slug}`), { replace: true }); return; }
    }

    if (slug) {
      // se il tour già selezionato corrisponde allo slug non rifaccio nulla
      // (evita di resettare lo step quando i prezzi si aggiornano da supabase)
      if (selectedTour && selectedTour.slug === slug) return;
      const match = tours.find(t => t.slug === slug) || initialTours.find(t => t.slug === slug);
      if (match) {
        setSelectedTour(match);
        setHalfDayChoiceItinerary(null);
        setHalfDayChoiceTime(null);
        setCurrentStep(2);
      } else {
        // slug inesistente → torno alla scelta tour
        navigate(p('/booking'), { replace: true });
      }
    } else if (!legacyId) {
      // /booking puro: schermata scelta tour
      if (selectedTour) setSelectedTour(null);
      setCurrentStep(1);
    }
  }, [slug, bookingLocation.pathname, bookingLocation.search, tours, submitted]);

  // passo 3 (dettagli) legato a #details nell'indirizzo, cosi' i tasti avanti/indietro del browser e del telefono funzionano:
  //  - indietro dal passo 3 → torna al passo 2 dello stesso tour
  //  - #details senza una data scelta (es. pagina ricaricata) → si resta al passo 2
  const detailsPushed = useRef(false);
  useEffect(() => {
    if (bookingPath === '/booking/thank-you') return;
    if (bookingLocation.hash === '#details') {
      if (currentStep === 2 && selectedDate) setCurrentStep(3);
      else if (currentStep !== 3) navigate(bookingLocation.pathname, { replace: true });
    } else if (currentStep === 3) {
      setCurrentStep(2);
      detailsPushed.current = false;
    }
  }, [bookingLocation.hash, bookingLocation.pathname]);

  // === autenticazione skipper via supabase ===
  // al mount controlliamo se c'è già una sessione salvata (marco torna dopo giorni → resta loggato).
  // inoltre ascoltiamo cambi di stato: logout, scadenza, refresh token, ecc.
  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (data.session?.user) {
        setSkipperUser(data.session.user);
        setMode('skipper');
        reloadBookings();
      }
      setSkipperAuthLoading(false);
    });
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSkipperUser(session?.user ?? null);
      if (!session?.user) setMode('customer');
    });
    return () => {
      mounted = false;
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  const handleSkipperLogin = async () => {
    if (loginSubmitting) return;
    setLoginError('');
    setLoginSubmitting(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail.trim(),
        password: password
      });
      if (error) {
        const msg = (error.message || '').toLowerCase();
        if (msg.includes('invalid login')) setLoginError('Wrong email or password');
        else if (msg.includes('email not confirmed')) setLoginError('Please confirm your email first');
        else setLoginError(error.message || 'Login failed. Try again.');
      } else {
        setSkipperUser(data.user);
        setShowSkipperLogin(false);
        setMode('skipper');
        setPassword('');
        setLoginEmail('');
        // appena loggato carichiamo le prenotazioni vere dal db
        reloadBookings();
      }
    } catch (e) {
      setLoginError('Connection error. Check your internet and try again.');
    } finally {
      setLoginSubmitting(false);
    }
  };

  // carica le prenotazioni dal database (solo per skipper autenticato, policy RLS lo richiede)
  const reloadBookings = async () => {
    try {
      const { data, error } = await supabase.from('bookings')
        .select('*').order('created_at', { ascending: false }).limit(500);
      if (error) { console.error('[sea-runner] bookings load error:', error); return; }
      if (data && data.length > 0) {
        // mappa campi db → campi usati in UI (UI si aspetta camelCase e Date object)
        const mapped = data.map(r => ({
          id: r.id,
          tourId: r.tour_id,
          tourName: r.tour_name,
          customerName: r.customer_name,
          email: r.email,
          phone: r.phone,
          language: r.language || 'EN',
          date: r.date ? new Date(r.date + 'T00:00:00') : null,
          timeSlot: r.time_slot,
          slotType: r.slot_type,
          people: r.people,
          meetingPoint: r.meeting_point,
          notes: r.notes || '',
          allergies: r.allergies || 'None',
          mobility: r.mobility || 'None',
          addOns: [],
          basePrice: r.base_price,
          finalPrice: r.final_price,
          status: r.status || 'pending'
        }));
        setBookings(mapped);
      }
    } catch (e) {
      console.error('[sea-runner] bookings load exception:', e);
    }
  };

  const handleSkipperLogout = async () => {
    await supabase.auth.signOut();
    setSkipperUser(null);
    setMode('customer');
    setCurrentStep(1);
  };
  // cambia lo status di una booking (confirmed / declined / pending).
  // update ottimistico + sync supabase. se il db fallisce, ricarica lo stato vero.
  const handleBookingAction = async (id, action, finalPrice = null) => {
    const prev = bookings;
    setBookings(bookings.map(b => b.id === id ? { ...b, status: action, finalPrice: finalPrice ?? b.finalPrice } : b));
    setEditingPriceId(null);
    try {
      const payload = { status: action };
      if (finalPrice != null) payload.final_price = finalPrice;
      const { error } = await supabase.from('bookings').update(payload).eq('id', id);
      if (error) {
        console.error('[sea-runner] booking status update error:', error);
        alert('Could not update booking status. Please try again.\n\n' + (error.message || ''));
        setBookings(prev); // rollback
      }
    } catch (e) {
      console.error('[sea-runner] booking status update exception:', e);
      setBookings(prev);
    }
  };
  const handleSavePrice = (id) => {
    const price = parseFloat(tempPrice);
    if (!isNaN(price)) setBookings(bookings.map(b => b.id === id ? { ...b, finalPrice: price } : b));
    setEditingPriceId(null); setTempPrice('');
  };
  const handleSaveTourPrice = async (tourId) => {
    const price = parseFloat(tempTourPrice);
    if (isNaN(price) || price <= 0) {
      setEditingTourPrice(null); setTempTourPrice('');
      return;
    }
    // update ottimistico: aggiorno la UI subito, così marco non aspetta
    setTours(tours.map(t => t.id === tourId ? { ...t, basePrice: price } : t));
    setEditingTourPrice(null); setTempTourPrice('');
    // poi salvo su supabase; se fallisce, ricarichiamo per tornare allo stato consistente
    const { error } = await supabase.from('tours')
      .update({ base_price: price, updated_at: new Date().toISOString() })
      .eq('id', tourId);
    if (error) {
      console.error('[sea-runner] save tour price error:', error);
      alert('Price could not be saved. Please try again.\n\n' + (error.message || ''));
      reloadTours();
    }
  };

  const toggleAddOn = (id) => setSelectedAddOns(selectedAddOns.includes(id) ? selectedAddOns.filter(a => a !== id) : [...selectedAddOns, id]);

  // ============ LOGICA SLOT ============
  // unisce due sorgenti: bookings interni (dal form sea runner) + eventi google calendar (dal .ics).
  // entrambi hanno la stessa struttura { slotType, part }, così la logica a valle non cambia.
  const getBookedSlotsOnDate = (date) => {
    const internalSlots = bookings
      .filter(b => b.date.toDateString() === date.toDateString() && (b.status === 'confirmed' || b.status === 'pending'))
      .map(b => ({
        slotType: b.slotType,
        part: b.timeSlot && b.timeSlot.toLowerCase().includes('morning') ? 'morning' : 
              b.timeSlot && b.timeSlot.toLowerCase().includes('afternoon') ? 'afternoon' :
              b.timeSlot && b.timeSlot.toLowerCase().includes('evening') ? 'evening' : null,
        // pending = non conferma ancora, la data rimane prenotabile come "needs confirmation"
        isPending: b.status === 'pending'
      }));

    const gcalSlots = gcalEvents
      .filter(e => e.date.toDateString() === date.toDateString())
      .map(e => ({ slotType: e.slotType, part: e.part, isPending: false }));

    return [...internalSlots, ...gcalSlots];
  };

  const isTourAvailableOnDate = (tour, date) => {
    // prima cosa: controllo se lo skipper ha chiuso questa data dalla dashboard
    const key = dateToKey(date);
    if (dateOverrides[key]?.closed) return { available: false };

    const booked = getBookedSlotsOnDate(date);
    if (booked.length === 0) return { available: true };

    // analizziamo gli slot occupati distinguendo pending (prenotabili con needs-confirmation)
    // da confirmed/gcal (che bloccano veramente la data)
    const confirmedOnly = booked.filter(b => !b.isPending);
    const anyExtended = booked.some(b => b.slotType === 'full-day-extended');
    const anyFullDay = booked.some(b => b.slotType === 'full-day');
    const anySunset = booked.some(b => b.slotType === 'sunset');
    const anyHalfMorning = booked.some(b => (b.slotType === 'half-day' || b.slotType === 'half-day-choice') && b.part === 'morning');
    const anyHalfAfternoon = booked.some(b => (b.slotType === 'half-day' || b.slotType === 'half-day-choice') && b.part === 'afternoon');
    const anyHalfEvening = booked.some(b => b.slotType === 'half-day-choice' && b.part === 'evening');
    const hasConfirmedExtended = confirmedOnly.some(b => b.slotType === 'full-day-extended');
    const hasConfirmedFullDay = confirmedOnly.some(b => b.slotType === 'full-day');
    const hasConfirmedSunset = confirmedOnly.some(b => b.slotType === 'sunset');
    const hasConfirmedHalfMorning = confirmedOnly.some(b => (b.slotType === 'half-day' || b.slotType === 'half-day-choice') && b.part === 'morning');
    const hasConfirmedHalfAfternoon = confirmedOnly.some(b => (b.slotType === 'half-day' || b.slotType === 'half-day-choice') && b.part === 'afternoon');
    const hasConfirmedHalfEvening = confirmedOnly.some(b => b.slotType === 'half-day-choice' && b.part === 'evening');

    // helper: se ci sono conflitti SOLO da pending → available con needsConfirmation
    const pendingConflictReason = 'Another request is pending for this date — skipper will confirm';

    if (tour.slotType === 'full-day-extended') {
      if (hasConfirmedExtended || hasConfirmedFullDay || hasConfirmedHalfMorning || hasConfirmedHalfAfternoon) return { available: false };
      if (anyExtended || anyFullDay || anyHalfMorning || anyHalfAfternoon) return { available: true, needsConfirmation: true, reason: pendingConflictReason };
      if (hasConfirmedSunset || anySunset) return { available: true, needsConfirmation: true, reason: 'Sunset already booked — skipper will confirm' };
      return { available: true };
    }
    if (tour.slotType === 'full-day') {
      if (hasConfirmedExtended || hasConfirmedFullDay || hasConfirmedHalfMorning || hasConfirmedHalfAfternoon) return { available: false };
      if (anyExtended || anyFullDay || anyHalfMorning || anyHalfAfternoon) return { available: true, needsConfirmation: true, reason: pendingConflictReason };
      return { available: true };
    }
    if (tour.slotType === 'sunset') {
      if (hasConfirmedSunset || hasConfirmedHalfEvening) return { available: false };
      if (anySunset || anyHalfEvening) return { available: true, needsConfirmation: true, reason: pendingConflictReason };
      if (hasConfirmedExtended || anyExtended) return { available: true, needsConfirmation: true, reason: 'Portofino tour booked — skipper will confirm' };
      if (hasConfirmedHalfAfternoon || anyHalfAfternoon) return { available: true, needsConfirmation: true, reason: 'Afternoon half day booked — skipper will confirm' };
      return { available: true };
    }
    if (tour.slotType === 'half-day-choice') {
      if (hasConfirmedExtended || hasConfirmedFullDay) return { available: false };
      // mattina, pomeriggio e sera già occupati: non resta nessun orario da scegliere
      if (hasConfirmedHalfMorning && hasConfirmedHalfAfternoon && (hasConfirmedHalfEvening || hasConfirmedSunset)) return { available: false };
      if (anyExtended || anyFullDay) return { available: true, needsConfirmation: true, reason: pendingConflictReason };
      return { available: true, bookedParts: {
        morning: hasConfirmedHalfMorning,
        afternoon: hasConfirmedHalfAfternoon,
        evening: hasConfirmedHalfEvening || hasConfirmedSunset
      }, pendingParts: {
        morning: anyHalfMorning && !hasConfirmedHalfMorning,
        afternoon: anyHalfAfternoon && !hasConfirmedHalfAfternoon,
        evening: (anyHalfEvening || anySunset) && !(hasConfirmedHalfEvening || hasConfirmedSunset)
      }};
    }
    return { available: true };
  };

  const WEB3FORMS_KEY = '970b85ef-e255-4ada-8ecf-52673d5cecc5';

  const getFinalTimeSlot = () => {
    if (!selectedTour) return '';
    if (selectedTour.slotType === 'half-day-choice' && halfDayChoiceTime) {
      const t = selectedTour.timeOfDay.find(td => td.id === halfDayChoiceTime);
      return `${t.label} (${t.time})`;
    }
    if (selectedTour.fixedTime) return selectedTour.fixedTime;
    if (selectedTour.isCustom) return 'To be agreed';
    return '';
  };
  const getFinalMeetingPoint = () => meetingPoint === 'Other' ? `Other: ${customMeetingPoint}` : meetingPoint;

  // versioni DA MOSTRARE al cliente nella sua lingua (getFinalTimeSlot / getFinalMeetingPoint restano in inglese per email e database)
  const lt = tr(selectedTour);
  const displayTimeSlot = () => {
    if (!selectedTour) return '';
    if (selectedTour.slotType === 'half-day-choice' && halfDayChoiceTime) {
      const td = lt.timeOfDay.find(x => x.id === halfDayChoiceTime);
      return `${td.label} (${td.time})`;
    }
    if (selectedTour.fixedTime) return selectedTour.fixedTime;
    if (selectedTour.isCustom) return t('tour.toAgree');
    return '';
  };
  const displayMeetingPoint = () => meetingPoint === 'Other' ? `${t('step2.other')}: ${customMeetingPoint}`
    : meetingPoint === CRUISE_PICKUP ? t('step2.cruiseTerminal') : meetingPoint;

  // mezza giornata: la fascia oraria è già occupata nel giorno scelto?
  const isPartBooked = (partId) => {
    if (!selectedDate) return false;
    const booked = getBookedSlotsOnDate(selectedDate);
    if (partId === 'evening') return booked.some(b => b.slotType === 'sunset' || (b.slotType === 'half-day-choice' && b.part === 'evening'));
    return booked.some(b => (b.slotType === 'half-day' || b.slotType === 'half-day-choice') && b.part === partId);
  };

  // cosa manca per andare avanti, nell'ordine della pagina: { id dell'elemento, testo }
  const missingStep2 = () => {
    if (!selectedTour) return [];
    const m = [];
    if (selectedTour.itineraryOptions?.length > 0 && !halfDayChoiceItinerary) m.push({ id: 'sr-itinerary', text: t('missing.itinerary') });
    if (!selectedDate) m.push({ id: 'sr-date', text: t('missing.date') });
    if (selectedTour.slotType === 'half-day-choice' && (!halfDayChoiceTime || isPartBooked(halfDayChoiceTime))) m.push({ id: 'sr-time', text: t('missing.time') });
    if (meetingPoint === 'Other' && !customMeetingPoint.trim()) m.push({ id: 'sr-meeting-other', text: t('missing.meeting') });
    return m;
  };
  const missingStep3 = () => {
    const m = [];
    if (customerData.name.trim().length < 2) m.push({ id: 'sr-name', text: t('missing.name') });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerData.email.trim())) m.push({ id: 'sr-email', text: t('missing.email') });
    if (customerData.phone.replace(/\D/g, '').length < 8) m.push({ id: 'sr-phone', text: t('missing.phone') });
    if (customerData.hasAllergies && !customerData.allergiesDetails.trim()) m.push({ id: 'sr-allergies', text: t('missing.allergies') });
    if (customerData.reducedMobility && !customerData.mobilityDetails.trim()) m.push({ id: 'sr-mobility', text: t('missing.mobility') });
    if (selectedTour?.isCustom && !customerData.notes.trim()) m.push({ id: 'sr-notes', text: t('missing.notes') });
    if (!privacyConsent) m.push({ id: 'sr-privacy', text: t('missing.privacy') });
    if ((customerData.hasAllergies || customerData.reducedMobility) && !healthConsent) m.push({ id: 'sr-health', text: t('missing.health') });
    return m;
  };
  // porta il cliente al primo punto da completare
  const goToMissing = (list) => {
    const el = document.getElementById(list[0].id);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    el.focus?.({ preventScroll: true });
  };
  // tour nuovo: niente avvisi del tour precedente
  useEffect(() => { setShowMissing2(false); setShowMissing3(false); }, [selectedTour?.slug]);
  const missing2 = showMissing2 ? missingStep2() : [];
  const missing3 = showMissing3 ? missingStep3() : [];
  const fieldError = (id) => missing3.find(x => x.id === id)?.text;

  // un solo invio alla volta: finché il primo non è finito, gli altri clic non fanno niente
  const handleSubmit = async () => {
    if (sendingRef.current) return;
    const missing = missingStep3();
    if (missing.length > 0) { setShowMissing3(true); goToMissing(missing); return; }
    sendingRef.current = true;
    setSending(true);
    try { await sendRequest(); } finally { sendingRef.current = false; setSending(false); }
  };

  const sendRequest = async () => {
    setSubmitError(null); // reset diagnostica precedente
    const addOnsText = selectedAddOns.length > 0 ? selectedAddOns.map(id => addOns.find(a => a.id === id)?.name).join(', ') : 'None';
    const allergiesText = customerData.hasAllergies ? (customerData.allergiesDetails || 'Yes (details to discuss)') : 'None';
    const mobilityText = customerData.reducedMobility ? (customerData.mobilityDetails || 'Yes (details to discuss)') : 'None';
    const itineraryText = selectedTour.itineraryOptions && halfDayChoiceItinerary
      ? selectedTour.itineraryOptions.find(o => o.id === halfDayChoiceItinerary)?.name : '';
    const dateFormatted = selectedDate.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    // email pulita, solo plain text. ordine: quando → chi → cosa → quanto → salute → note.
    // prezzo effettivo (base o custom della data) + nota se diverso dal base
    const effectivePrice = getEffectivePrice(selectedTour, selectedDate);
    const priceLine = effectivePrice !== selectedTour.basePrice
      ? `€${effectivePrice.toLocaleString()} (custom price for this date, base was €${selectedTour.basePrice.toLocaleString()})`
      : `€${selectedTour.basePrice.toLocaleString()}`;

    const emailBody = `NEW BOOKING REQUEST - ${selectedTour.name}

${dateFormatted}
${getFinalTimeSlot()} (${selectedTour.duration})
${numPeople} ${numPeople === 1 ? 'guest' : 'guests'}

CUSTOMER
${customerData.name.trim()}
Phone: ${customerData.phone.trim()}
Email: ${customerData.email.trim()}
Language: ${customerData.language}

TOUR
${selectedTour.name} - ${selectedTour.subtitle}${itineraryText ? `\nItinerary: ${itineraryText}` : ''}
Meeting point: ${getFinalMeetingPoint()}

PRICE
${priceLine}
Estimate - final quote to confirm

HEALTH & ACCESSIBILITY
Allergies: ${allergiesText}
Mobility: ${mobilityText}

NOTES
${customerData.notes || 'No special requests'}
`.trim();

    let emailDelivered = false;
    let emailErrorDetail = null;
    let rawResponse = null;

    if (WEB3FORMS_KEY && WEB3FORMS_KEY !== 'YOUR_ACCESS_KEY_HERE') {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `New Booking: ${selectedTour.name} - ${customerData.name}`,
            from_name: `Sea Runner - ${customerData.name}`,
            email: customerData.email.trim(),
            message: emailBody
          })
        });
        rawResponse = { status: response.status, ok: response.ok };
        const result = await response.json().catch(() => ({ parseError: true }));
        rawResponse.body = result;
        console.log('[sea-runner] web3forms response:', rawResponse);
        if (response.ok && result.success) {
          emailDelivered = true;
        } else {
          emailErrorDetail = result?.message || `HTTP ${response.status}`;
          console.error('[sea-runner] web3forms rejected:', emailErrorDetail, result);
        }
      } catch (error) {
        emailErrorDetail = `Network error: ${error.message || String(error)}`;
        console.error('[sea-runner] web3forms network error:', error);
      }
    } else {
      console.warn('[sea-runner] WEB3FORMS_KEY missing');
      emailErrorDetail = 'Configuration missing: WEB3FORMS_KEY not set';
    }

    if (!emailDelivered) {
      // salva diagnostica on-page invece di alert bloccante
      setSubmitError({
        message: emailErrorDetail,
        emailBody, // per il pulsante EMAIL già compilato: la richiesta non si perde
        rawResponse,
        timestamp: new Date().toLocaleString('it-IT')
      });
      // non prosegue con setSubmitted(true) — la pagina mostra l'errore invece della conferma
      return;
    }

    const newBooking = {
      id: bookings.length + 1, tourId: selectedTour.id, tourName: selectedTour.name,
      customerName: customerData.name, email: customerData.email, phone: customerData.phone,
      date: selectedDate, timeSlot: getFinalTimeSlot(), slotType: selectedTour.slotType,
      people: numPeople, notes: customerData.notes, addOns: selectedAddOns,
      meetingPoint: getFinalMeetingPoint(), status: 'pending', basePrice: selectedTour.basePrice,
      finalPrice: null, language: customerData.language, allergies: allergiesText, mobility: mobilityText
    };
    setBookings([newBooking, ...bookings]);
    // salviamo la prenotazione anche su supabase.
    // qui la politica è: se l'email del form è stata consegnata a marco via web3forms (emailDelivered=true),
    // la prenotazione è comunque arrivata — il salvataggio su db è un "nice to have" per la dashboard.
    // quindi non blocchiamo il submit se il db fallisce: logghiamo soltanto.
    try {
      const { error: dbError } = await supabase.from('bookings').insert({
        // 'custom' (su misura) non esiste nella tabella tours: con quell'id il salvataggio falliva sempre
        tour_id: selectedTour.isCustom ? null : selectedTour.id,
        tour_name: selectedTour.name,
        customer_name: customerData.name,
        email: customerData.email.trim(),
        phone: customerData.phone.trim(),
        language: customerData.language,
        date: dateToKey(selectedDate),
        time_slot: getFinalTimeSlot(),
        slot_type: selectedTour.slotType,
        people: numPeople,
        meeting_point: getFinalMeetingPoint(),
        itinerary_choice: itineraryText || null,
        notes: customerData.notes || null,
        allergies: customerData.hasAllergies ? (customerData.allergiesDetails || 'Yes') : null,
        mobility: customerData.reducedMobility ? (customerData.mobilityDetails || 'Yes') : null,
        base_price: effectivePrice,
        status: 'pending'
      });
      if (dbError) console.error('[sea-runner] booking DB save error:', dbError);
    } catch (e) {
      console.error('[sea-runner] booking DB save exception:', e);
    }

    // tracciamento conversione (solo se l'utente ha acconsentito ai cookie analitici:
    // window.gtag esiste unicamente dopo il consenso). Misura le richieste di preventivo.
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'generate_lead', {
        currency: 'EUR',
        value: effectivePrice || 0,
        tour: selectedTour?.name
      });
    }

    setSubmitted(true);
    // porta l'utente alla pagina di conferma con URL dedicato (/booking/thank-you).
    // serve a Google Ads per tracciare le conversioni in base all'URL raggiunto.
    navigate(p('/booking/thank-you'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetBooking = () => {
    navigate(p('/booking')); // torna all'URL pulito di scelta tour
    setSubmitted(false); setCurrentStep(1); setSelectedTour(null); setSelectedDate(null);
    setHalfDayChoiceItinerary(null); setHalfDayChoiceTime(null);
    setSelectedAddOns([]); setNumPeople(2); setMeetingPoint('Porto Mirabello (La Spezia)'); setCustomMeetingPoint('');
    setShowMissing2(false); setShowMissing3(false);
    setCustomerData({ name: '', email: '', phone: '', notes: '', language: formLang, hasAllergies: false, allergiesDetails: '', reducedMobility: false, mobilityDetails: '' });
  };

  // ============ CALENDARIO CLIENTE — griglia mensile navigabile ============
  // il calendario cliente mostra un mese alla volta, con frecce prev/next per scorrere.
  // stato del mese attualmente visualizzato nello step 2
  // (inizializzato al mese corrente)

  const generateCalendarMonth = (baseMonth) => {
    const dates = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const year = baseMonth.getFullYear();
    const month = baseMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    // giorno della settimana del primo giorno (lunedì = 0)
    const startWeekDay = (firstDay.getDay() + 6) % 7;

    // celle vuote per allineare il primo giorno del mese al giorno corretto
    for (let i = 0; i < startWeekDay; i++) {
      dates.push({ empty: true });
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
      const date = new Date(year, month, d);
      const isPast = date < today || date < CUSTOMER_SEASON_START;
      const availInfo = selectedTour && !isPast ? isTourAvailableOnDate(selectedTour, date) : { available: !isPast };
      // pallino verde SOLO per sconti: prezzo effettivo < prezzo base del tour.
      // non segnaliamo i prezzi maggiorati (scelta editoriale: evitiamo ancoraggio negativo).
      const effective = selectedTour && !isPast ? getEffectivePrice(selectedTour, date) : null;
      const isDiscounted = !!(selectedTour && effective != null && effective < selectedTour.basePrice);
      dates.push({
        date,
        isPast,
        available: !isPast && availInfo.available,
        needsConfirmation: availInfo.needsConfirmation,
        reason: availInfo.reason,
        bookedParts: availInfo.bookedParts,
        isDiscounted,
        dayNum: d
      });
    }
    return dates;
  };

  const calendarDates = generateCalendarMonth(customerCalendarMonth);

  // link già compilati per IA e agenti (dic 2026): /booking/<tour>?date=AAAA-MM-GG&guests=N
  // - guests: imposta il numero di ospiti (da 1 al massimo del tour)
  // - date: apre il calendario su quel mese e, SOLO se il giorno è libero, lo seleziona
  //   (dopo che il calendario Google è stato letto). Se è occupato il cliente vede il mese e sceglie lui.
  // Non salta nessun passaggio: il cliente controlla e invia la richiesta come sempre.
  const prefillDateRef = useRef(null);
  useEffect(() => {
    if (!selectedTour) return;
    const params = new URLSearchParams(bookingLocation.search);
    const guests = parseInt(params.get('guests') || params.get('people') || '', 10);
    if (Number.isFinite(guests) && guests > 0) {
      setNumPeople(Math.min(selectedTour.maxPeople || 8, guests));
    }
    // dalla pagina per i crocieristi: punto d'incontro già sul terminal
    if (bookingLocation.state?.meet === 'cruise') setMeetingPoint(CRUISE_PICKUP);
    // dal calendario navi: nave e orari già scritti nelle richieste speciali (senza coprire quello che il cliente ha scritto)
    const shipNotes = bookingLocation.state?.notes;
    if (shipNotes) setCustomerData(c => (c.notes ? c : { ...c, notes: shipNotes }));
    const ds = params.get('date');
    if (ds && /^\d{4}-\d{2}-\d{2}$/.test(ds)) {
      const [y, m, d] = ds.split('-').map(Number);
      const wanted = new Date(y, m - 1, d);
      const today = new Date(); today.setHours(0, 0, 0, 0);
      // data vera (niente 31 febbraio o mese 13) e non nel passato
      const isRealDate = wanted.getFullYear() === y && wanted.getMonth() === m - 1 && wanted.getDate() === d;
      if (isRealDate && wanted >= today && wanted >= CUSTOMER_SEASON_START) {
        prefillDateRef.current = wanted;
        setCustomerCalendarMonth(new Date(y, m - 1, 1));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTour?.slug]);
  useEffect(() => {
    const wanted = prefillDateRef.current;
    if (!wanted || currentStep !== 2) return;
    if (gcalStatus !== 'synced' && gcalStatus !== 'error') return;
    // una sola prova, appena il calendario è pronto: se nel frattempo il cliente ha cambiato mese, non si sceglie niente
    prefillDateRef.current = null;
    const day = calendarDates.find(x => !x.empty && x.date.toDateString() === wanted.toDateString());
    if (day && day.available && !selectedDate) setSelectedDate(day.date);
  }, [gcalStatus, currentStep, calendarDates]);

  // la data o l'orario scelti prima possono non andare più bene (cambio di tour, altro giorno, calendario
  // riletto): in quel caso si tolgono, così non parte una richiesta per un posto già occupato
  useEffect(() => {
    if (currentStep !== 2 || !selectedTour || !selectedDate) return;
    if (gcalStatus !== 'synced' && gcalStatus !== 'error') return;
    const info = isTourAvailableOnDate(selectedTour, selectedDate);
    if (!info.available) setSelectedDate(null);
    else if (halfDayChoiceTime && info.bookedParts?.[halfDayChoiceTime]) setHalfDayChoiceTime(null);
  }, [currentStep, selectedTour, selectedDate, halfDayChoiceTime, gcalStatus, gcalEvents, dateOverrides]);

  // ============ SKIPPER LOGIN ============
  if (showSkipperLogin) {
    return (
      <div className="sr-staff min-h-screen bg-slate-950 flex items-center justify-center p-4" style={{ fontFamily: 'Georgia, serif' }}>
        <div className="bg-slate-900 border border-amber-400/30 rounded-lg shadow-2xl p-8 max-w-md w-full">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <SeaRunnerLogoCompact size="sm" />
              <div><h2 className="text-xl text-white tracking-[0.2em]">SEA RUNNER</h2>
                <p className="text-[10px] text-amber-400 tracking-[0.3em]">SKIPPER ACCESS</p></div>
            </div>
            <button onClick={() => { setShowSkipperLogin(false); setPassword(''); setLoginEmail(''); setLoginError(''); }} className="text-slate-400 hover:text-white"><X className="w-6 h-6" /></button>
          </div>
          <p className="text-slate-400 text-sm mb-6">Enter your credentials to access the management dashboard</p>
          <div className="space-y-4">
            <input type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSkipperLogin()}
              disabled={loginSubmitting}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded text-white focus:border-amber-400 focus:outline-none disabled:opacity-50"
              placeholder="email" autoComplete="email" autoFocus />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSkipperLogin()}
              disabled={loginSubmitting}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded text-white focus:border-amber-400 focus:outline-none disabled:opacity-50"
              placeholder="password" autoComplete="current-password" />
            {loginError && <p className="text-red-400 text-sm">{loginError}</p>}
            <button onClick={handleSkipperLogin} disabled={loginSubmitting || !loginEmail || !password}
              className="w-full py-3 bg-amber-400 text-slate-950 rounded font-semibold hover:bg-amber-300 transition tracking-wider disabled:opacity-60 disabled:cursor-not-allowed">
              {loginSubmitting ? 'SIGNING IN…' : 'ACCESS DASHBOARD'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ============ SKIPPER DASHBOARD ============
  if (mode === 'skipper' && skipperUser) {
    return (
      <div className="sr-staff min-h-screen bg-slate-100" style={{ fontFamily: 'Georgia, serif' }}>
        <div className="bg-slate-950 text-white border-b-2 border-amber-400">
          <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <SeaRunnerLogoCompact size="sm" />
              <div><h1 className="text-xl tracking-[0.2em]">SEA RUNNER</h1>
                <p className="text-[10px] text-amber-400 tracking-[0.3em]">SKIPPER DASHBOARD</p></div>
            </div>
            <button onClick={handleSkipperLogout} className="flex items-center gap-2 text-slate-400 hover:text-white text-sm"><LogOut className="w-4 h-4" /> Logout</button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-2">
            <p className="text-amber-600 text-xs tracking-[0.3em] mb-1">BENVENUTA PAOLA!</p>
            <h2 className="text-3xl text-slate-900">Management Dashboard</h2>
          </div>

          <div className="flex gap-1 border-b border-slate-300 mt-6 mb-6 overflow-x-auto">
            {[
              { id: 'calendar', label: 'Calendar', icon: Calendar },
              { id: 'pricing', label: 'Pricing', icon: Euro }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button key={tab.id} onClick={() => setSkipperTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 text-sm tracking-wider transition whitespace-nowrap ${skipperTab === tab.id ? 'bg-slate-950 text-amber-400' : 'text-slate-600 hover:bg-slate-200'}`}>
                  <Icon className="w-4 h-4" /> {tab.label.toUpperCase()}
                </button>
              );
            })}
          </div>


          {skipperTab === 'calendar' && (
            <div>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-blue-900 font-semibold mb-1">Calendar Management</p>
                    <p className="text-xs text-blue-800 leading-relaxed">Click any date to open/close availability or set custom prices for specific tours on that date. Different tours can have different custom prices.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-6 text-xs">
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-emerald-100 border-2 border-emerald-500"></div><span className="text-slate-700">Available</span></div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-red-100 border-2 border-red-500"></div><span className="text-slate-700">Closed</span></div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-amber-100 border-2 border-amber-500"></div><span className="text-slate-700">Pending booking</span></div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-blue-100 border-2 border-blue-500"></div><span className="text-slate-700">Confirmed / gcal event</span></div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-purple-100 border-2 border-purple-500"></div><span className="text-slate-700">Custom prices</span></div>
              </div>

              <div className="bg-white shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <button onClick={() => changeSkipperMonth(-1)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 tracking-wider text-sm">← PREV</button>
                  <h3 className="text-2xl text-slate-900">
                    {skipperCalendarMonth.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                  </h3>
                  <button onClick={() => changeSkipperMonth(1)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 tracking-wider text-sm">NEXT →</button>
                </div>

                <div className="grid grid-cols-7 gap-1 mb-1">
                  {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(d => (
                    <div key={d} className="text-center text-[10px] tracking-widest text-slate-500 py-2">{d}</div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {generateSkipperMonthGrid(skipperCalendarMonth).map((date, idx) => {
                    if (!date) return <div key={idx} className="aspect-square"></div>;

                    const info = getDateInfo(date);
                    const todayStart = new Date(); todayStart.setHours(0,0,0,0);
                    const isPast = date < todayStart;
                    const isToday = date.toDateString() === new Date().toDateString();

                    let bgColor = 'bg-emerald-50 border-emerald-300 hover:bg-emerald-100';
                    let textColor = 'text-emerald-900';
                    if (isPast) {
                      bgColor = 'bg-slate-50 border-slate-200';
                      textColor = 'text-slate-400';
                    } else if (info.closed) {
                      bgColor = 'bg-red-50 border-red-400 hover:bg-red-100';
                      textColor = 'text-red-900';
                    } else if (info.confirmedBookings.length > 0 || info.gcalEvents.length > 0) {
                      bgColor = 'bg-blue-50 border-blue-400 hover:bg-blue-100';
                      textColor = 'text-blue-900';
                    } else if (info.pendingBookings.length > 0) {
                      bgColor = 'bg-amber-50 border-amber-400 hover:bg-amber-100';
                      textColor = 'text-amber-900';
                    } else if (info.hasCustomPrices) {
                      bgColor = 'bg-purple-50 border-purple-400 hover:bg-purple-100';
                      textColor = 'text-purple-900';
                    }

                    return (
                      <button key={idx} disabled={isPast}
                        onClick={() => {
                          setSelectedSkipperDate(date);
                          setTempTourPrices({ ...info.tourPrices });
                          setTempDateNote(info.note);
                        }}
                        className={`aspect-square p-1 border-2 transition relative ${bgColor} ${isToday ? 'ring-2 ring-amber-500' : ''} ${isPast ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
                        <div className={`text-sm font-semibold ${textColor}`}>{date.getDate()}</div>
                        {!isPast && (
                          <div className="absolute bottom-1 left-1 right-1 flex flex-col gap-0.5">
                            {info.hasCustomPrices && (
                              <div className="text-[9px] text-purple-700 font-semibold">custom €</div>
                            )}
                            {info.pendingBookings.length > 0 && (
                              <div className="text-[9px] text-amber-700">{info.pendingBookings.length} pending</div>
                            )}
                            {(info.confirmedBookings.length + info.gcalEvents.length) > 0 && (
                              <div className="text-[9px] text-blue-700">✓ {info.confirmedBookings.length + info.gcalEvents.length}</div>
                            )}
                            {info.closed && (
                              <div className="text-[9px] text-red-700 font-semibold">CLOSED</div>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* MODAL per gestire la data selezionata */}
              {selectedSkipperDate && (() => {
                const info = getDateInfo(selectedSkipperDate);
                return (
                  <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={() => setSelectedSkipperDate(null)}>
                    <div className="bg-white shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                      <div className="bg-slate-950 text-white p-5 flex items-center justify-between border-b-2 border-amber-400">
                        <div>
                          <p className="text-[10px] text-amber-400 tracking-widest">MANAGE DATE</p>
                          <h3 className="text-xl">{selectedSkipperDate.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h3>
                        </div>
                        <button onClick={() => setSelectedSkipperDate(null)} className="text-slate-400 hover:text-white"><X className="w-6 h-6" /></button>
                      </div>

                      <div className="p-5 space-y-5">
                        <div className={`p-3 text-center text-sm tracking-wider ${info.closed ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          {info.closed ? '🔒 DATE CLOSED — NOT BOOKABLE' : '✓ DATE OPEN — BOOKABLE'}
                        </div>

                        <div>
                          <p className="text-[10px] text-slate-500 tracking-widest mb-2">AVAILABILITY</p>
                          <button onClick={() => toggleDateClosed(selectedSkipperDate)}
                            className={`w-full py-3 text-sm tracking-wider transition ${info.closed ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-red-600 text-white hover:bg-red-700'}`}>
                            {info.closed ? '🔓 OPEN THIS DATE' : '🔒 CLOSE THIS DATE'}
                          </button>
                        </div>

                        {!info.closed && (
                          <div>
                            <p className="text-[10px] text-slate-500 tracking-widest mb-2">CUSTOM PRICES FOR THIS DATE</p>
                            <p className="text-[11px] text-slate-500 italic mb-3">Leave empty to use the default price. Enter a custom price only for the tours you want to override on this specific date.</p>
                            <div className="space-y-2 mb-3">
                              {tours.filter(t => !t.isCustom).map(t => {
                                const customValue = tempTourPrices[t.id];
                                const displayedPrice = customValue !== undefined && customValue !== '' ? customValue : '';
                                return (
                                  <div key={t.id} className="flex items-center gap-2 p-2 bg-slate-50">
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm text-slate-900 truncate">{t.name}</p>
                                      <p className="text-[10px] text-slate-500 tracking-wider">DEFAULT €{t.basePrice.toLocaleString()}</p>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <span className="text-slate-500 text-sm">€</span>
                                      <input type="number" value={displayedPrice}
                                        onChange={(e) => {
                                          const newPrices = { ...tempTourPrices };
                                          if (e.target.value === '') delete newPrices[t.id];
                                          else newPrices[t.id] = parseFloat(e.target.value);
                                          setTempTourPrices(newPrices);
                                        }}
                                        placeholder={String(t.basePrice)}
                                        className="w-24 px-2 py-1 border border-slate-300 text-right text-sm" />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                            <input type="text" value={tempDateNote} onChange={(e) => setTempDateNote(e.target.value)}
                              placeholder="Note (e.g. 'High season', 'Holiday')"
                              className="w-full px-3 py-2 border border-slate-300 text-sm mb-3" />
                            <button onClick={() => {
                                // pulisco prezzi vuoti o non validi
                                const cleaned = {};
                                for (const [k, v] of Object.entries(tempTourPrices)) {
                                  if (typeof v === 'number' && !isNaN(v) && v > 0) cleaned[k] = v;
                                }
                                setDateTourPrices(selectedSkipperDate, cleaned, tempDateNote);
                                setSelectedSkipperDate(null);
                              }}
                              className="w-full py-3 bg-amber-400 text-slate-950 text-sm tracking-wider hover:bg-amber-300 transition">
                              SAVE CUSTOM PRICES
                            </button>
                          </div>
                        )}

                        {info.hasAny && (
                          <div className="border-t pt-4">
                            <p className="text-[10px] text-slate-500 tracking-widest mb-3">EVENTS ON THIS DATE</p>
                            <div className="space-y-2">
                              {[...info.pendingBookings, ...info.confirmedBookings, ...info.declinedBookings].map(b => (
                                <div key={b.id} className="p-3 bg-slate-50 text-sm">
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="min-w-0 flex-1">
                                      <p className="text-slate-900 truncate">{b.customerName}</p>
                                      <p className="text-xs text-slate-500 truncate">{b.tourName} • {b.people} guests • {b.timeSlot}</p>
                                      {(b.email || b.phone) && (
                                        <p className="text-[10px] text-slate-400 mt-0.5 truncate">
                                          {b.phone && <a href={`tel:${b.phone}`} className="hover:text-slate-700">{b.phone}</a>}
                                          {b.phone && b.email && <span> · </span>}
                                          {b.email && <a href={`mailto:${b.email}`} className="hover:text-slate-700">{b.email}</a>}
                                        </p>
                                      )}
                                    </div>
                                    <span className={`text-[10px] px-2 py-1 tracking-wider ml-2 flex-shrink-0 ${
                                      b.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                                      b.status === 'declined' ? 'bg-red-100 text-red-800' :
                                      'bg-emerald-100 text-emerald-800'
                                    }`}>{b.status.toUpperCase()}</span>
                                  </div>
                                  {/* azioni rapide: confirm o reject se pending, reset se già chiusa */}
                                  {b.status === 'pending' ? (
                                    <div className="flex gap-2 mt-2">
                                      <button onClick={() => handleBookingAction(b.id, 'confirmed')}
                                        className="flex-1 px-3 py-1.5 bg-emerald-600 text-white text-[11px] tracking-wider hover:bg-emerald-700 transition flex items-center justify-center gap-1">
                                        <CheckCircle className="w-3 h-3" /> CONFIRM
                                      </button>
                                      <button onClick={() => {
                                          if (confirm(`Reject the booking from ${b.customerName}?`)) handleBookingAction(b.id, 'declined');
                                        }}
                                        className="flex-1 px-3 py-1.5 bg-slate-200 text-slate-700 text-[11px] tracking-wider hover:bg-red-100 hover:text-red-700 transition flex items-center justify-center gap-1">
                                        <XCircle className="w-3 h-3" /> DECLINE
                                      </button>
                                    </div>
                                  ) : (
                                    <button onClick={() => handleBookingAction(b.id, 'pending')}
                                      className="w-full mt-1 text-[10px] text-slate-500 hover:text-slate-700 tracking-wider">
                                      ↺ RESET TO PENDING
                                    </button>
                                  )}
                                </div>
                              ))}
                              {info.gcalEvents.map((e, i) => (
                                <div key={`gcal-${i}`} className="flex items-center justify-between p-3 bg-blue-50 text-sm">
                                  <div>
                                    <p className="text-slate-900">Google Calendar event</p>
                                    <p className="text-xs text-slate-500">{e.slotType}{e.part ? ` — ${e.part}` : ''}</p>
                                  </div>
                                  <span className="text-xs px-2 py-1 tracking-wider bg-blue-100 text-blue-800">GCAL</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {(info.closed || info.hasCustomPrices) && (
                          <button onClick={() => { clearDateOverride(selectedSkipperDate); setSelectedSkipperDate(null); }}
                            className="w-full py-2 text-xs text-red-600 hover:bg-red-50 tracking-wider">
                            RESET DATE TO DEFAULT
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {skipperTab === 'pricing' && (
            <div>
              <div className="grid md:grid-cols-2 gap-4">
                {tours.filter(t => !t.isCustom).map(tour => (
                  <div key={tour.id} className="bg-white shadow-sm overflow-hidden">
                    <div className="h-3" style={{ backgroundColor: tour.brandColor }}></div>
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-xs tracking-widest uppercase" style={{ color: tour.brandColor }}>{tour.subtitle}</p>
                          <h3 className="text-2xl text-slate-900">{tour.name}</h3>
                        </div>
                      </div>
                      <div className="border-t border-slate-100 pt-4">
                        <p className="text-xs text-slate-400 tracking-widest mb-2">STARTING PRICE</p>
                        {editingTourPrice === tour.id ? (
                          <div className="flex items-center gap-2">
                            <span className="text-slate-500 text-lg">€</span>
                            <input type="number" value={tempTourPrice} onChange={(e) => setTempTourPrice(e.target.value)}
                              className="flex-1 px-3 py-2 border-2 border-amber-400 text-2xl" autoFocus
                              onKeyDown={(e) => e.key === 'Enter' && handleSaveTourPrice(tour.id)} />
                            <button onClick={() => handleSaveTourPrice(tour.id)} className="p-2 bg-emerald-500 text-white hover:bg-emerald-600"><Save className="w-5 h-5" /></button>
                            <button onClick={() => { setEditingTourPrice(null); setTempTourPrice(''); }} className="p-2 bg-slate-200 hover:bg-slate-300"><X className="w-5 h-5" /></button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between">
                            <p className="text-4xl text-slate-900">€{tour.basePrice.toLocaleString()}</p>
                            <button onClick={() => { setEditingTourPrice(tour.id); setTempTourPrice(tour.basePrice); }}
                              className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-amber-100 text-slate-700 text-sm">
                              <Edit2 className="w-4 h-4" /> Edit
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ============ CONFIRMATION (URL dedicato /booking/thank-you) ============
  if (isThankYou) {
    // atterraggio diretto/refresh senza dati di invio → l'effetto reindirizza a /booking
    if (!submitted) return null;
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 py-8" style={{ fontFamily: 'Georgia, serif' }}>
        <Helmet>
          <title>{t('thanks.metaTitle')}</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <div className="max-w-md w-full text-center text-white">
          <div className="mb-6 flex justify-center"><SeaRunnerLogoCompact size="md" /></div>
          <p className="text-white text-sm tracking-[0.3em] mb-8">SEA RUNNER</p>
          <div className="inline-flex items-center justify-center w-16 h-16 border-2 border-amber-400 rounded-full mb-6">
            <Check className="w-8 h-8 text-amber-400" />
          </div>
          <p className="text-amber-400 text-xs tracking-[0.4em] mb-3">{t('thanks.kicker')}</p>
          <h2 className="text-4xl mb-6">{t('thanks.title')}<br/>{customerData.name.split(' ')[0]}</h2>
          <div className="w-16 h-px bg-amber-400 mx-auto mb-6"></div>
          <p className="text-slate-300 mb-6 leading-relaxed">
            {t('thanks.body1')}<span className="text-amber-400">{customerData.email}</span>{t('thanks.body2')}<span className="text-slate-400 text-sm">{t('thanks.noPayment')}</span>
          </p>
          <p className="text-slate-400 text-xs tracking-widest mb-3">{t('thanks.reachUs')}</p>
          {/* contatti sea runner: email generica + telefono attività */}
          <div className="flex items-center justify-center gap-3 mb-8 text-sm">
            <a href="mailto:searunnerprenotazioni@gmail.com" className="text-amber-400 hover:text-amber-300 transition">searunnerprenotazioni@gmail.com</a>
            <span className="text-slate-500 uppercase text-xs tracking-widest">{t('thanks.or')}</span>
            <a href="tel:+393488289438" className="text-amber-400 hover:text-amber-300 transition">+39 348 828 9438</a>
          </div>
          <div className="bg-slate-900 border border-slate-800 overflow-hidden mb-6">
            {/* immagine del tour prenotato */}
            {selectedTour && (
              <div className="relative w-full" style={{ backgroundColor: selectedTour.brandColor, aspectRatio: '3/2' }}>
                {selectedTour.cardImage ? (
                  <img src={selectedTour.cardImageSmall || selectedTour.cardImage} alt={tourImageAlt(selectedTour, lang)}
                    className="w-full h-full"
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                    onError={(e) => { e.target.style.display = 'none'; }} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <h3 className="text-white text-3xl" style={{ fontFamily: '"Brush Script MT", cursive' }}>{lt.name}</h3>
                  </div>
                )}
              </div>
            )}
            <div className="p-6 text-left">
              <p className="text-xs text-amber-400 tracking-widest mb-3">{t('thanks.yourRequest')}</p>
              <p className="text-white mb-1">{lt?.name}</p>
              <p className="text-sm text-slate-400 mb-3">{lt?.subtitle}</p>
              <div className="space-y-1 text-sm text-slate-300">
                <p>{t('thanks.date')}{selectedDate?.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
                <p>{t('thanks.time')}{displayTimeSlot()}</p>
                <p>{t('thanks.guests')}{numPeople}</p>
                <p>{t('thanks.meeting')}{displayMeetingPoint()}</p>
              </div>
            </div>
          </div>
          <button onClick={resetBooking} className="border border-amber-400 text-amber-400 px-8 py-3 tracking-widest hover:bg-amber-400 hover:text-slate-950 transition">{t('thanks.newBooking')}</button>

          {/* call-to-action whatsapp per domande post-prenotazione */}
          <div className="mt-8 pt-8 border-t border-slate-800">
            <p className="text-slate-400 text-sm mb-4">{t('thanks.moreQuestions')}</p>
            <a href={whatsappLink(t('thanks.whatsapp', lt?.name, selectedDate?.toLocaleDateString(locale, { day: 'numeric', month: 'long' })))}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3 tracking-wider transition">
              <WhatsAppIcon className="w-5 h-5" />
              <span>{t('thanks.whatsappButton')}</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  // ============ CUSTOMER FLOW ============
  // SEO dinamico: se il cliente è dentro un tour specifico (deep link ?tour=xxx),
  // il title si adatta (es. "Cinque Terre Private Boat Tour — Request a Quote").
  // se invece è nello step 1 generico, usiamo un title broad-keyword.
  const seoTitle = selectedTour && currentStep > 1
    ? t('booking.seoTitleTour', lt)
    : t('booking.seoTitle');
  const seoDescription = selectedTour && currentStep > 1
    ? t('booking.seoDescriptionTour', lt)
    : t('booking.seoDescription');

  // schema.org TouristTrip se siamo dentro un tour specifico:
  // dichiara a google "questa è un'esperienza turistica con prezzo da, durata, fornitore, location"
  const tourTripSchema = selectedTour ? {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `${absUrl(`/booking/${selectedTour.slug}`, lang)}#trip`,
    "name": t('schema.tripName', lt.name),
    "url": absUrl(`/booking/${selectedTour.slug}`, lang),
    "inLanguage": htmlLang,
    "description": lt.longDesc,
    "image": selectedTour.cardImage ? `${SITE_URL}${selectedTour.cardImage}` : SITE_OG_IMAGE,
    "touristType": t('schema.touristType'),
    // itinerario come elenco ordinato (forma consigliata da schema.org per TouristTrip)
    "itinerary": lt.itinerary ? {
      "@type": "ItemList",
      "numberOfItems": lt.itinerary.length,
      "itemListElement": lt.itinerary.map((stop, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "item": { "@type": "Place", "name": stop.place, "description": stop.note }
      }))
    } : undefined,
    "provider": BUSINESS_REF,
    // tour su misura (Tailored): prezzo su richiesta → nessuna offerta con prezzo
    "offers": selectedTour.isCustom ? undefined : {
      "@type": "Offer",
      "price": selectedTour.basePrice,
      "priceCurrency": "EUR",
      // prezzo per la barca intera (non a persona), fino a 8 ospiti, IVA inclusa: solo per Google, invisibile
      "description": t('schema.offerNote'),
      "eligibleQuantity": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 8, "unitText": "guests" },
      "priceSpecification": { "@type": "PriceSpecification", "price": selectedTour.basePrice, "priceCurrency": "EUR", "valueAddedTaxIncluded": true },
      "seller": { "@id": BUSINESS_ID },
      "availability": "https://schema.org/InStock",
      "validFrom": new Date().toISOString().split('T')[0],
      "url": absUrl(`/booking/${selectedTour.slug}`, lang)
    }
  } : null;

  // pagina /booking senza tour: elenco dei 6 tour per Google e per le IA (dic 2026)
  const toursListSchema = !selectedTour ? {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": t('schema.tours'),
    "itemListElement": SCHEMA_TOUR_SLUGS.map((slug, i) => {
      const tour = tours.find(x => x.slug === slug);
      return {
        "@type": "ListItem",
        "position": i + 1,
        "url": absUrl(`/booking/${slug}`, lang),
        "name": tour ? tr(tour).name : slug
      };
    })
  } : null;

  // breadcrumb per il booking — appare solo se c'è un tour selezionato (deep link).
  // mostra a google: Sea Runner › Tours › [Nome del tour selezionato]
  const bookingBreadcrumbSchema = selectedTour ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Sea Runner", "item": lang === 'en' ? SITE_URL : absUrl('/', lang) },
      { "@type": "ListItem", "position": 2, "name": t('schema.tours'), "item": absUrl('/booking', lang) },
      { "@type": "ListItem", "position": 3, "name": lt.name, "item": absUrl(`/booking/${selectedTour.slug}`, lang) }
    ]
  } : null;

  return (
    <div className="min-h-screen bg-slate-950" style={{ fontFamily: 'Georgia, serif' }}>
      <SEOMetadata
        title={seoTitle}
        description={seoDescription}
        path={selectedTour ? `/booking/${selectedTour.slug}` : '/booking'}
        image={selectedTour?.cardImage ? `${SITE_URL}${selectedTour.cardImage}` : undefined}
        imageWidth={selectedTour?.cardImage ? 2000 : undefined}
        imageHeight={selectedTour?.cardImage ? 1333 : undefined}
      />
      {/* schema TouristTrip + breadcrumb iniettati solo se c'è un tour selezionato (deep link) */}
      {tourTripSchema && (
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify(tourTripSchema)}
          </script>
        </Helmet>
      )}
      {toursListSchema && (
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify(toursListSchema)}
          </script>
        </Helmet>
      )}
      {bookingBreadcrumbSchema && (
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify(bookingBreadcrumbSchema)}
          </script>
        </Helmet>
      )}
      {/* navbar condivisa con home/boat/booking */}
      <SharedNav />
      {/* titolo principale per google, invisibile (sr-only): nome del tour come scritto nell'immagine */}
      <h1 className="sr-only">{selectedTour ? (lt.h1 || lt.imageTitle || lt.name) : t('booking.h1')}</h1>

      {/* barra step specifica del booking */}
      <div className="border-b border-slate-800 bg-slate-950/70 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-4 overflow-x-auto">
            {[t('steps.tour'), t('steps.date'), t('steps.details')].map((label, idx) => (
              <div key={label} className="flex items-center gap-2 flex-shrink-0">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${currentStep >= idx+1 ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-500'}`}>{idx + 1}</div>
                <span className={`text-[10px] tracking-widest ${currentStep >= idx+1 ? 'text-amber-400' : 'text-slate-500'}`}>{label}</span>
                {idx < 2 && <div className="w-4 md:w-6 h-px bg-slate-700 ml-1 md:ml-2"></div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* STEP 1 */}
      {currentStep === 1 && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <p className="text-amber-400 text-xs tracking-[0.4em] mb-3">{t('step1.kicker')}</p>
            <h2 className="text-5xl text-white mb-4">{t('step1.title')}</h2>
            <div className="w-24 h-px bg-amber-400 mx-auto mb-6"></div>
            <p className="text-slate-400 max-w-2xl mx-auto">{t('step1.intro')}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map(tr).map((tour) => (
              <Link key={tour.id} to={p(`/booking/${tour.slug}`)} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group block cursor-pointer bg-slate-900 hover:shadow-2xl hover:shadow-amber-400/10 transition overflow-hidden border border-slate-800 hover:border-amber-400">
                <TourCardImage tour={tour} />
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-4 pb-4 border-b border-slate-800">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {tour.duration}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> 1-{tour.maxPeople}</span>
                  </div>
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">{tour.shortDesc}</p>
                  <div className="flex items-center justify-between gap-3">
                    {tour.isCustom ? (
                      <div>
                        <p className="text-[10px] text-slate-500 tracking-widest">{t('card.price')}</p>
                        <p className="text-lg text-amber-400">{t('card.onRequest')}</p>
                      </div>
                    ) : (
                      <span className="text-[10px] text-slate-500 tracking-widest">{t('card.privateFlexible')}</span>
                    )}
                    <div className="border border-amber-400 text-amber-400 px-3 sm:px-4 py-2 text-[10px] sm:text-xs tracking-widest group-hover:bg-amber-400 group-hover:text-slate-950 transition whitespace-nowrap">
                      {t(tour.isCustom ? 'card.requestQuote' : 'card.checkPrice')}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* link FAQ per rassicurare chi ha dubbi prima di scegliere */}
          <div className="text-center mt-14 sm:mt-16 pt-8 border-t border-slate-800">
            <p className="text-slate-400 text-sm mb-3">{t('step1.faqQuestion')}</p>
            <Link to={p('/#faq')} className="inline-block text-amber-400 hover:text-amber-300 text-xs tracking-[0.3em] transition">
              {t('step1.faqLink')}
            </Link>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {currentStep === 2 && selectedTour && (
        <div className="max-w-5xl mx-auto px-4 py-12">
          <Link to={p('/booking')} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-block text-amber-400 hover:text-amber-300 text-xs tracking-widest mb-6">{t('step2.changeTour')}</Link>

          {/* box rassicurazione: il cliente sta solo richiedendo un preventivo, niente obblighi */}
          <div className="sr-note mb-6 p-4 bg-amber-400/5 border border-amber-400/20 flex items-start gap-3">
            <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              <span className="text-amber-400">{t('step2.noticeStrong')}</span>{t('step2.noticeText')}
            </p>
          </div>

          <div className="sr-tour-sheet mb-8 border border-slate-800 overflow-hidden">
            <TourCardImage tour={lt} large />
            <div className="bg-slate-900 p-5 sm:p-8">
              <p className="text-slate-300 leading-relaxed max-w-3xl mb-6">{lt.longDesc}</p>
              <div className="flex flex-wrap gap-4 text-sm text-slate-300 pt-4 border-t border-slate-800">
                <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-amber-400" /> {lt.duration}{selectedTour.fixedTime && t('step2.flexibleTime', selectedTour.fixedTime)}</span>
                <span className="flex items-center gap-1"><Users className="w-4 h-4 text-amber-400" /> {t('step2.guestsRange', selectedTour.maxPeople)}</span>
              </div>

              {/* TIMELINE ITINERARIO */}
              {(() => {
                // i tour con varianti (half-day-choice, sunset) mostrano le tappe sotto la scelta dell'itinerario:
                // qui sopra il cliente non le vedrebbe comparire e la pagina farebbe un salto
                const activeItinerary = lt.itinerary;
                if (!activeItinerary) return null;
                return (
                  <>
                    <div className="mt-8">
                      <ItineraryTimeline
                        itinerary={activeItinerary}
                        accentColor={selectedTour.itineraryAccent || '#d4a355'}
                        footnote={lt.itineraryFootnote}
                      />
                    </div>
                    <div className="mt-4 p-3 bg-slate-800/50 border border-slate-700 text-xs text-slate-400 italic leading-relaxed flex items-start gap-2">
                      <Info className="w-3 h-3 mt-0.5 flex-shrink-0 text-amber-400/70" />
                      <span>{t('step2.itineraryNote')}</span>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>

          {/* WHAT'S INCLUDED */}
          {lt.includes && lt.includes.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 p-6 mb-6">
              <p className="text-amber-400 text-[10px] tracking-[0.3em] mb-4 flex items-center gap-2"><Check className="w-3 h-3" /> {t('step2.included')}</p>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2">
                {lt.includes.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              {lt.notIncluded && (
                <div className="mt-4 pt-4 border-t border-slate-800 flex items-start gap-2 text-xs text-slate-400">
                  <Info className="w-3 h-3 mt-0.5 flex-shrink-0 text-slate-500" />
                  <span><span className="tracking-wider text-slate-500">{t('step2.notIncluded')}</span> {lt.notIncluded}</span>
                </div>
              )}
            </div>
          )}

          {/* ITINERARY CHOICE — half-day-choice e sunset hanno entrambi itineraryOptions */}
          {selectedTour.itineraryOptions && selectedTour.itineraryOptions.length > 0 && (
            <div id="sr-itinerary" className={`bg-slate-900 border p-6 mb-6 ${missing2.some(x => x.id === 'sr-itinerary') ? 'border-red-400' : 'border-slate-800'}`}>
              <p className="text-amber-400 text-[10px] tracking-[0.3em] mb-4 flex items-center gap-2"><MapPin className="w-3 h-3" /> {t('step2.chooseItinerary')}</p>
              <div className="grid md:grid-cols-2 gap-3">
                {lt.itineraryOptions.map(opt => (
                  <button key={opt.id} type="button" onClick={() => setHalfDayChoiceItinerary(opt.id)} aria-pressed={halfDayChoiceItinerary === opt.id}
                    className={`text-left p-4 border transition ${halfDayChoiceItinerary === opt.id ? 'border-amber-400 bg-amber-400/5' : 'border-slate-700 hover:border-slate-600'}`}>
                    <p className={`text-base mb-1 ${halfDayChoiceItinerary === opt.id ? 'text-white' : 'text-slate-300'}`}>{opt.name}</p>
                    <p className="text-xs text-slate-500">{opt.desc}</p>
                  </button>
                ))}
              </div>
              {(() => {
                const stops = lt.itineraryOptions.find(o => o.id === halfDayChoiceItinerary)?.itinerary;
                if (!stops) return null;
                return (
                  <div className="mt-6">
                    <ItineraryTimeline itinerary={stops} accentColor={selectedTour.itineraryAccent || '#d4a355'} footnote={lt.itineraryFootnote} />
                    <p className="mt-4 text-center text-xs text-slate-400 italic leading-relaxed">{t('step2.itineraryNote')}</p>
                  </div>
                );
              })()}
            </div>
          )}

          {/* DATE + TIME + GUESTS */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div id="sr-date" className={`bg-slate-900 border p-4 sm:p-6 ${missing2.some(x => x.id === 'sr-date') ? 'border-red-400' : 'border-slate-800'}`}>
              <div className="flex items-center justify-between mb-4">
                <p className="text-amber-400 text-[10px] tracking-[0.3em] flex items-center gap-2"><Calendar className="w-3 h-3" /> {t('step2.selectDate')}</p>
                <div className="flex items-center gap-1">
                  <button type="button" aria-label={t('step2.prevMonth')} onClick={() => changeCustomerMonth(-1)} disabled={!canGoPrevCustomerMonth} aria-disabled={!canGoPrevCustomerMonth} className={`w-7 h-7 flex items-center justify-center bg-slate-800 text-slate-300 transition text-sm ${canGoPrevCustomerMonth ? 'hover:bg-slate-700' : 'opacity-30 cursor-default'}`}>‹</button>
                  <button type="button" aria-label={t('step2.nextMonth')} onClick={() => changeCustomerMonth(1)} className="w-7 h-7 flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-300 transition text-sm">›</button>
                </div>
              </div>
              <p className="text-center text-white text-base mb-3">
                {customerCalendarMonth.toLocaleDateString(locale, { month: 'long', year: 'numeric' })}
              </p>
              {/* striscia di stato caricamento: visibile solo finché gcal non ha finito.
                  se 'synced' o 'error' (in error usiamo dati locali) la nascondiamo */}
              {(gcalStatus === 'idle' || gcalStatus === 'syncing') && (
                <div className="mb-3 p-2.5 bg-amber-400/10 border border-amber-400/30 flex items-center gap-2.5">
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400 animate-spin flex-shrink-0" />
                  <p className="text-[11px] text-amber-400 leading-tight">{t('step2.checkingBanner')}</p>
                </div>
              )}
              <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-1">
                {t('step2.weekdays').map((d, i) => (
                  <div key={i} className="text-center text-[9px] tracking-widest text-slate-500 py-1">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
                {calendarDates.map((day, idx) => {
                  if (day.empty) return <div key={idx} className="aspect-square"></div>;
                  const isSelected = selectedDate?.toDateString() === day.date.toDateString();
                  // durante la sync di google calendar: le date future appaiono "in attesa",
                  // non cliccabili. evita che il cliente scelga una data che in realtà è già occupata.
                  // le date passate restano passate (già barrate).
                  const isAvailabilityLoading = !day.isPast && (gcalStatus === 'idle' || gcalStatus === 'syncing');
                  const canClick = day.available && !isAvailabilityLoading;
                  return (
                    <button key={idx} onClick={() => canClick && setSelectedDate(day.date)} disabled={!canClick}
                      className={`relative aspect-square flex items-center justify-center text-sm transition ${
                        isSelected ? 'bg-amber-400 text-slate-950'
                        : isAvailabilityLoading ? 'bg-slate-900/60 text-slate-600 cursor-wait'
                        : day.available ? 'bg-slate-800 text-white hover:bg-slate-700'
                        : day.isPast ? 'bg-slate-900/50 text-slate-700 cursor-not-allowed'
                        : 'bg-slate-900 text-slate-700 cursor-not-allowed line-through'
                      }`}
                      title={isAvailabilityLoading ? t('step2.checkingTitle') : (day.isDiscounted ? t('step2.specialPrice') : '')}>
                      {/* durante la sync mostriamo un piccolo orologio al posto del numero, o entrambi in piccolo */}
                      {isAvailabilityLoading ? (
                        <span className="text-[11px] text-slate-600">{day.dayNum}</span>
                      ) : (
                        <>{day.dayNum}</>
                      )}
                      {/* badge sconto in alto a destra: piccolo ma riconoscibile. non lo mostriamo in loading */}
                      {!isAvailabilityLoading && day.available && day.isDiscounted && (
                        <span className={`absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 text-[9px] font-bold leading-none rounded-full shadow ${
                          isSelected ? 'bg-emerald-700 text-white' : 'bg-emerald-400 text-slate-950'
                        }`}>%</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* riga dinamica sotto calendario: mostra il prezzo effettivo quando una data è selezionata */}
              {selectedDate && selectedTour && !selectedTour.isCustom && (() => {
                const eff = getEffectivePrice(selectedTour, selectedDate);
                const base = selectedTour.basePrice;
                const note = dateOverrides[dateToKey(selectedDate)]?.note || '';
                const isDiscount = eff < base;
                const isSurcharge = eff > base;
                return (
                  <div className="mt-3 p-3 bg-slate-800/50 border border-slate-700" aria-live="polite">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-[11px] text-slate-400 tracking-wider">
                      {selectedDate.toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short' }).toUpperCase()}
                    </div>
                    <div className="flex items-center gap-2 text-right">
                      {isDiscount && (
                        <span className="text-[10px] text-slate-500 line-through">{formatPrice(base, locale)}</span>
                      )}
                      <span className={`text-lg font-semibold ${isDiscount ? 'text-emerald-400' : isSurcharge ? 'text-white' : 'text-white'}`}>
                        {/* ≈ = prezzo indicativo, confermato poi dallo skipper */}
                        ≈ {formatPrice(eff, locale)}
                      </span>
                      {note && isDiscount && (
                        <span className="text-[10px] text-emerald-400/80 italic">· {note}</span>
                      )}
                    </div>
                  </div>
                  </div>
                );
              })()}

              <div className="mt-3 space-y-1">
                <p className="text-[10px] text-slate-500 tracking-wider">{t('step2.crossedOut')}</p>
                {/* legenda "special price" tolta (ott 2026): il simbolo % resta sui giorni scontati, ma non si mostra in legenda */}
                {/* indicatore sincronizzazione google calendar */}
                <div className="flex items-center gap-2 pt-2 mt-2 border-t border-slate-800">
                  {gcalStatus === 'syncing' && (
                    <>
                      <RefreshCw className="w-3 h-3 text-slate-500 animate-spin" />
                      <p className="text-[10px] text-slate-500 tracking-wider">{t('step2.updating')}</p>
                    </>
                  )}
                  {gcalStatus === 'synced' && (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" />
                      <p className="text-[10px] text-emerald-500/80 tracking-wider">{t('step2.upToDate')}</p>
                    </>
                  )}
                  {gcalStatus === 'error' && (
                    <>
                      <AlertCircle className="w-3 h-3 text-amber-500" />
                      <p className="text-[10px] text-amber-500/80 tracking-wider">{t('step2.localOnly')}</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {selectedTour.slotType === 'half-day-choice' ? (
                <div id="sr-time" className={`bg-slate-900 border p-6 ${missing2.some(x => x.id === 'sr-time') ? 'border-red-400' : 'border-slate-800'}`}>
                  <p className="text-amber-400 text-[10px] tracking-[0.3em] mb-4 flex items-center gap-2"><Clock className="w-3 h-3" /> {t('step2.timeOfDay')}</p>
                  <div className="space-y-2">
                    {lt.timeOfDay.map(td => {
                      const partBooked = isPartBooked(td.id);
                      const Icon = td.icon === 'sunset' ? Sunset : Sun;
                      return (
                        <button key={td.id} onClick={() => !partBooked && setHalfDayChoiceTime(td.id)} disabled={partBooked}
                          className={`w-full text-left px-4 py-3 text-sm transition flex items-center justify-between ${
                            halfDayChoiceTime === td.id && !partBooked ? 'bg-amber-400 text-slate-950'
                            : partBooked ? 'bg-slate-900 text-slate-600 cursor-not-allowed line-through' 
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                          }`}>
                          <span className="flex items-center gap-2"><Icon className="w-4 h-4" /> {td.label}</span>
                          <span className="text-xs opacity-80">{td.time}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : selectedTour.isCustom ? (
                <div className="bg-slate-900 border border-slate-800 p-6">
                  <p className="text-amber-400 text-[10px] tracking-[0.3em] mb-4 flex items-center gap-2"><Clock className="w-3 h-3" /> {t('step2.schedule')}</p>
                  <p className="text-slate-300 text-sm italic">{t('step2.timeToAgree')}</p>
                </div>
              ) : null}

              <div className="bg-slate-900 border border-slate-800 p-6">
                <p className="text-amber-400 text-[10px] tracking-[0.3em] mb-4 flex items-center gap-2"><Users className="w-3 h-3" /> {t('step2.guests')}</p>
                <div className="flex items-center gap-4">
                  <button onClick={() => setNumPeople(Math.max(1, numPeople - 1))} aria-label={t('step2.fewerGuests')} className="w-12 h-12 border border-slate-700 text-white text-xl hover:border-amber-400 hover:text-amber-400 transition">−</button>
                  <div className="flex-1 text-center">
                    <div className="text-4xl text-white">{numPeople}</div>
                    <div className="text-[10px] text-slate-500 tracking-wider">{t('step2.max')} {selectedTour.maxPeople}</div>
                  </div>
                  <button onClick={() => setNumPeople(Math.min(selectedTour.maxPeople, numPeople + 1))} aria-label={t('step2.moreGuests')} className="w-12 h-12 border border-slate-700 text-white text-xl hover:border-amber-400 hover:text-amber-400 transition">+</button>
                </div>
              </div>

              {/* MEETING POINT con "Other" */}
              <div className="bg-slate-900 border border-slate-800 p-6">
                <p className="text-amber-400 text-[10px] tracking-[0.3em] mb-4 flex items-center gap-2"><MapPin className="w-3 h-3" /> {t('step2.meetingPoint')}</p>
                <div className="grid grid-cols-2 gap-2">
                  {[...defaultPickupPoints, 'Other'].map(point => {
                    // Porto Mirabello va spezzato su 2 righe con "(La Spezia)" intero sotto
                    const isMirabello = point === 'Porto Mirabello (La Spezia)';
                    return (
                      <button key={point} type="button" onClick={() => setMeetingPoint(point)} aria-pressed={meetingPoint === point}
                        className={`px-3 py-2 text-sm transition leading-tight ${point === 'Other' ? 'col-span-2' : ''} ${meetingPoint === point ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>
                        {isMirabello ? (
                          <>Porto Mirabello<br/><span className="text-xs opacity-80">(La Spezia)</span></>
                        ) : point === CRUISE_PICKUP ? (
                          <>{t('step2.cruiseTerminal1')}<br/><span className="text-xs opacity-80">{t('step2.cruiseTerminal2')}</span></>
                        ) : (point === 'Other' ? t('step2.other') : point)}
                      </button>
                    );
                  })}
                </div>
                {meetingPoint === CRUISE_PICKUP && (
                  <p className="text-xs text-slate-300 leading-relaxed mt-3">{t('step2.cruiseNote')}</p>
                )}
                {meetingPoint === 'Other' && (
                  <div className="mt-3">
                    <input id="sr-meeting-other" type="text" value={customMeetingPoint} onChange={(e) => setCustomMeetingPoint(e.target.value)}
                      aria-label={t('step2.otherPlaceholder')} aria-invalid={missing2.some(x => x.id === 'sr-meeting-other') || undefined}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white focus:border-amber-400 focus:outline-none text-base sm:text-sm"
                      placeholder={t('step2.otherPlaceholder')} />
                    <p className="text-[10px] text-slate-500 tracking-wider mt-2">{t('step2.feasibility')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* sempre attivo: se manca qualcosa lo dice e porta lì, invece di restare grigio senza spiegazioni */}
          {missing2.length > 0 && <MissingList title={t('missing.title')} items={missing2} />}
          <button type="button" onClick={() => {
              const missing = missingStep2();
              if (missing.length > 0) { setShowMissing2(true); goToMissing(missing); return; }
              setShowMissing2(false);
              setCurrentStep(3); window.scrollTo({ top: 0, behavior: 'smooth' });
              // #details nell'indirizzo: il tasto "indietro" del telefono riporta al passo 2 invece di uscire dal tour
              detailsPushed.current = true;
              navigate(`${bookingLocation.pathname}#details`);
              // quanti arrivano all'ultimo passo (solo con cookie accettati): si confronta con generate_lead
              if (window.gtag) window.gtag('event', 'begin_checkout', { tour: selectedTour.name });
            }}
            className="w-full py-4 tracking-[0.3em] text-sm transition bg-amber-400 text-slate-950 hover:bg-amber-300">
            {t('step2.continue')}
          </button>

          {/* sezione 'altri tour' — visibile solo se ci sono altri tour non-custom da mostrare */}
          {tours.filter(t => t.id !== selectedTour.id && !t.isCustom).length > 0 && (
            <div className="mt-14 sm:mt-20 pt-10 border-t border-slate-800">
              <div className="text-center mb-8">
                <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] mb-3">{t('step2.changedMind')}</p>
                <h2 className="text-xl sm:text-2xl text-white mb-2">{t('step2.otherTours')}</h2>
                <div className="w-12 h-px bg-amber-400/50 mx-auto"></div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {tours.filter(ot => ot.id !== selectedTour.id && !ot.isCustom).map(tr).map(ot => (
                  <Link key={ot.id} to={p(`/booking/${ot.slug}`)}
                    onClick={() => {
                      // reset delle scelte del tour precedente e switch al nuovo (via URL pulito)
                      setSelectedDate(null);
                      setHalfDayChoiceItinerary(null);
                      setHalfDayChoiceTime(null);
                      // il punto d'incontro resta: chi parte dal terminal crociere ci parte con qualsiasi tour
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="block text-left bg-slate-900 hover:shadow-2xl hover:shadow-amber-400/10 transition overflow-hidden border border-slate-800 hover:border-amber-400 group">
                    <TourCardImage tour={ot} />
                    <div className="p-4">
                      <p className="text-white text-sm mb-1" style={{ fontFamily: 'Georgia, serif', fontWeight: 600 }}>{ot.name}</p>
                      <p className="text-slate-500 text-[10px] tracking-widest mb-3">{ot.duration.toUpperCase()}</p>
                      <div className="inline-flex items-center gap-1 text-amber-400 text-[10px] tracking-widest group-hover:text-amber-300">
                        {t('step2.viewTour')}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="text-center mt-8">
                <Link to={p('/booking')} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="text-amber-400 hover:text-amber-300 text-xs tracking-[0.3em] transition">
                  {t('step2.backToAll')}
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* STEP 3 */}
      {currentStep === 3 && (
        <div className="max-w-2xl mx-auto px-4 py-12">
          <button onClick={() => {
            setCurrentStep(2); window.scrollTo({ top: 0, behavior: 'smooth' });
            // stesso comportamento del tasto indietro del browser (toglie #details)
            if (detailsPushed.current) navigate(-1); else navigate(bookingLocation.pathname, { replace: true });
          }} className="text-amber-400 hover:text-amber-300 text-xs tracking-widest mb-6">{t('step3.back')}</button>

          <div className="text-center mb-8">
            <p className="text-amber-400 text-xs tracking-[0.4em] mb-3">{t('step3.kicker')}</p>
            <h2 className="text-4xl text-white">{t('step3.title')}</h2>
            <div className="w-16 h-px bg-amber-400 mx-auto mt-4"></div>
            <p className="text-slate-400 text-sm mt-4 max-w-md mx-auto">{t('step3.intro')}</p>
          </div>

          {/* immagine del tour scelto: richiamo visivo di cosa si sta prenotando */}
          {selectedTour && (
            <div className="max-w-xs mx-auto mb-8">
              <div className="relative overflow-hidden rounded-lg border border-slate-800" style={{ backgroundColor: selectedTour.brandColor, aspectRatio: '3/2' }}>
                {selectedTour.cardImage ? (
                  <img src={selectedTour.cardImageSmall || selectedTour.cardImage} alt={tourImageAlt(selectedTour, lang)}
                    className="w-full h-full"
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                    onError={(e) => { e.target.style.display = 'none'; }} />
                ) : null}
              </div>
              <p className="text-center text-slate-400 text-xs tracking-[0.2em] mt-2">{lt.name.toUpperCase()}</p>
            </div>
          )}

          <div className="bg-slate-900 border border-slate-800 p-6 space-y-5">
            <div>
              <label htmlFor="sr-name" className="block text-[10px] text-amber-400 tracking-widest mb-2">{t('step3.name')}</label>
              <input id="sr-name" name="name" type="text" autoComplete="name" aria-invalid={!!fieldError('sr-name') || undefined} aria-describedby={fieldError('sr-name') ? 'sr-name-err' : undefined} value={customerData.name} onChange={(e) => setCustomerData({ ...customerData, name: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white focus:border-amber-400 focus:outline-none" placeholder={t('step3.namePlaceholder')} />
              <FieldError id="sr-name-err" text={fieldError('sr-name')} />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sr-email" className="block text-[10px] text-amber-400 tracking-widest mb-2">{t('step3.email')}</label>
                <input id="sr-email" name="email" type="email" autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck={false} aria-invalid={!!fieldError('sr-email') || undefined} aria-describedby={fieldError('sr-email') ? 'sr-email-err' : undefined} value={customerData.email} onChange={(e) => setCustomerData({ ...customerData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white focus:border-amber-400 focus:outline-none" placeholder={t('step3.emailPlaceholder')} />
                <FieldError id="sr-email-err" text={fieldError('sr-email')} />
              </div>
              <div>
                <label htmlFor="sr-phone" className="block text-[10px] text-amber-400 tracking-widest mb-2">{t('step3.phone')}</label>
                <input id="sr-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={!!fieldError('sr-phone') || undefined} aria-describedby={fieldError('sr-phone') ? 'sr-phone-err' : undefined} value={customerData.phone} onChange={(e) => setCustomerData({ ...customerData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white focus:border-amber-400 focus:outline-none" placeholder={t('step3.phonePlaceholder')} />
                <FieldError id="sr-phone-err" text={fieldError('sr-phone')} />
              </div>
            </div>
            <div>
              <label className="text-[10px] text-amber-400 tracking-widest mb-2 flex items-center gap-2"><Globe className="w-3 h-3" /> {t('step3.language')}</label>
              <div className="grid grid-cols-3 gap-2">
                {[{code:'EN',label:'English'},{code:'IT',label:'Italiano'},{code:'FR',label:'Français'}].map(lang => (
                  <button key={lang.code} type="button" aria-pressed={customerData.language === lang.code} onClick={() => setCustomerData({ ...customerData, language: lang.code })}
                    className={`py-2 text-xs transition ${customerData.language === lang.code ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>{lang.label}</button>
                ))}
              </div>
            </div>

            {/* ALLERGIES & DIETARY */}
            <div className="border-t border-slate-800 pt-5">
              <p className="text-[10px] text-amber-400 tracking-widest mb-3 flex items-center gap-2"><AlertCircle className="w-3 h-3" /> {t('step3.dietary')}</p>
              <label className="flex items-start gap-3 cursor-pointer p-3 bg-slate-800/50 hover:bg-slate-800 transition">
                <input type="checkbox" checked={customerData.hasAllergies}
                  onChange={(e) => setCustomerData({ ...customerData, hasAllergies: e.target.checked, allergiesDetails: e.target.checked ? customerData.allergiesDetails : '' })}
                  className="mt-1 w-4 h-4 accent-amber-400" />
                <span className="text-sm text-slate-300">{t('step3.allergiesCheck')}</span>
              </label>
              {customerData.hasAllergies && (
                <div className="mt-3">
                  <label className="block text-[10px] text-slate-500 tracking-widest mb-2">{t('step3.allergiesLabel')}</label>
                  <textarea id="sr-allergies" aria-label={t('step3.allergiesLabel')} aria-invalid={!!fieldError('sr-allergies') || undefined} value={customerData.allergiesDetails} onChange={(e) => setCustomerData({ ...customerData, allergiesDetails: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white focus:border-amber-400 focus:outline-none resize-none text-sm" rows="2"
                    placeholder={t('step3.allergiesPlaceholder')} />
                  <FieldError text={fieldError('sr-allergies')} />
                </div>
              )}
            </div>

            {/* MOBILITY */}
            <div className="border-t border-slate-800 pt-5">
              <p className="text-[10px] text-amber-400 tracking-widest mb-3 flex items-center gap-2"><Accessibility className="w-3 h-3" /> {t('step3.mobility')}</p>
              <label className="flex items-start gap-3 cursor-pointer p-3 bg-slate-800/50 hover:bg-slate-800 transition">
                <input type="checkbox" checked={customerData.reducedMobility}
                  onChange={(e) => setCustomerData({ ...customerData, reducedMobility: e.target.checked, mobilityDetails: e.target.checked ? customerData.mobilityDetails : '' })}
                  className="mt-1 w-4 h-4 accent-amber-400" />
                <span className="text-sm text-slate-300">{t('step3.mobilityCheck')}</span>
              </label>
              {customerData.reducedMobility && (
                <div className="mt-3">
                  <label className="block text-[10px] text-slate-500 tracking-widest mb-2">{t('step3.mobilityLabel')}</label>
                  <textarea id="sr-mobility" aria-label={t('step3.mobilityLabel')} aria-invalid={!!fieldError('sr-mobility') || undefined} value={customerData.mobilityDetails} onChange={(e) => setCustomerData({ ...customerData, mobilityDetails: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white focus:border-amber-400 focus:outline-none resize-none text-sm" rows="2"
                    placeholder={t('step3.mobilityPlaceholder')} />
                  <FieldError text={fieldError('sr-mobility')} />
                </div>
              )}
            </div>

            <div className="border-t border-slate-800 pt-5">
              <label className="block text-[10px] text-amber-400 tracking-widest mb-2">{t('step3.requests')} {selectedTour?.isCustom && '*'}</label>
              <textarea id="sr-notes" aria-label={t('step3.requests')} aria-invalid={!!fieldError('sr-notes') || undefined} value={customerData.notes} onChange={(e) => setCustomerData({ ...customerData, notes: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white focus:border-amber-400 focus:outline-none resize-none" rows="3"
                placeholder={meetingPoint === CRUISE_PICKUP ? t('step3.requestsPlaceholderCruise') : selectedTour?.isCustom ? t('step3.requestsPlaceholderCustom') : t('step3.requestsPlaceholder')} />
              <FieldError text={fieldError('sr-notes')} />
            </div>
          </div>

          {/* RECAP con stima chiara e add-ons */}
          <div className="bg-slate-900 border border-amber-400/30 p-6 my-6">
            <p className="text-amber-400 text-[10px] tracking-[0.3em] mb-4">{t('recap.title')}</p>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex justify-between"><span>{t('recap.tour')}</span><span className="text-white">{lt?.name}</span></div>
              {selectedTour?.itineraryOptions && halfDayChoiceItinerary && (
                <div className="flex justify-between"><span>{t('recap.itinerary')}</span><span className="text-white">{lt.itineraryOptions.find(o => o.id === halfDayChoiceItinerary)?.name}</span></div>
              )}
              <div className="flex justify-between"><span>{t('recap.date')}</span><span className="text-white">{selectedDate?.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })}</span></div>
              <div className="flex justify-between"><span>{t('recap.time')}</span><span className="text-white">{displayTimeSlot()}</span></div>
              <div className="flex justify-between"><span>{t('recap.guests')}</span><span className="text-white">{numPeople}</span></div>
              <div className="flex justify-between"><span>{t('recap.meetingPoint')}</span><span className="text-white text-right">{displayMeetingPoint()}</span></div>

              {!selectedTour?.isCustom && (() => {
                const effectivePrice = getEffectivePrice(selectedTour, selectedDate);
                const isCustomPrice = effectivePrice !== selectedTour.basePrice;
                const dateNote = selectedDate ? (dateOverrides[dateToKey(selectedDate)]?.note || '') : '';
                return (
                  <div className="pt-4 mt-4 border-t border-slate-700 space-y-2">
                    {isCustomPrice && (
                      <>
                        {effectivePrice < selectedTour.basePrice && (
                          <div className="flex justify-between">
                            <span className="text-slate-400">{t('recap.tourBase')}</span>
                            <span className="text-slate-500 line-through">{formatPrice(selectedTour.basePrice, locale)}</span>
                          </div>
                        )}
                        <div className="flex justify-between items-baseline gap-3">
                          <span className="text-amber-400 flex items-center gap-2 flex-wrap">
                            {t('recap.datePrice')}
                            {dateNote && (
                              <span className="text-[11px] text-amber-400/70 italic font-normal normal-case">
                                — {dateNote}
                              </span>
                            )}
                          </span>
                          <span className="text-amber-400 flex-shrink-0">≈ {formatPrice(effectivePrice, locale)}</span>
                        </div>
                      </>
                    )}
                    <div className="flex justify-between items-baseline">
                      <span className="text-slate-300">{t('recap.indicative')}</span>
                      <span className="text-white text-xl">≈ {formatPrice(effectivePrice, locale)}</span>
                    </div>
                    {lt.includes?.length > 0 && (
                      <p className="text-xs text-slate-400 leading-relaxed">{t('recap.includes')} {lt.includes.join(', ')}.</p>
                    )}
                    <div className="mt-3 p-3 bg-amber-400/10 border border-amber-400/20">
                      <p className="text-[11px] text-amber-400 leading-relaxed flex items-start gap-2">
                        <Info className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        <span>{t('recap.estimateNote')}</span>
                      </p>
                    </div>
                  </div>
                );
              })()}
              {selectedTour?.isCustom && (
                <div className="pt-4 mt-4 border-t border-slate-700">
                  <div className="p-3 bg-amber-400/10 border border-amber-400/20">
                    <p className="text-[11px] text-amber-400 leading-relaxed flex items-start gap-2">
                      <Info className="w-3 h-3 mt-0.5 flex-shrink-0" />
                      <span>{t('recap.tailoredNote')}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* diagnostica visuale se l'invio al backend è fallito */}
          {submitError && (
            <div className="bg-red-950/30 border border-red-500/50 p-5 my-6">
              <div className="flex items-start gap-3 mb-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-red-300 font-semibold text-sm mb-2">{t('error.title')}</p>
                  {/* messaggio specifico se la causa è il filtro antispam */}
                  {submitError.message && submitError.message.toLowerCase().includes('spam') ? (
                    <p className="text-slate-300 text-sm leading-relaxed mb-3">
                      {t('error.spam1')}<span className="text-amber-400">{t('error.carefully')}</span>{t('error.spam2')}<span className="text-amber-400">{t('error.phone')}</span>{t('error.and')}<span className="text-amber-400">{t('error.emailAddress')}</span>{t('error.spam3')}
                    </p>
                  ) : (
                    <p className="text-slate-300 text-sm leading-relaxed mb-3">
                      {t('error.generic')}
                    </p>
                  )}
                  <div className="flex flex-col sm:flex-row gap-2 mb-4">
                    <a href={whatsappLink(t('error.whatsapp', lt?.name, selectedDate?.toLocaleDateString(locale, { day: 'numeric', month: 'long' })))}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-2 text-xs tracking-wider transition">
                      <WhatsAppIcon className="w-4 h-4" /> WHATSAPP
                    </a>
                    <a href="tel:+393488289438" className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-400 px-4 py-2 text-xs tracking-wider transition">
                      +39 348 828 9438
                    </a>
                    <a href={`mailto:searunnerprenotazioni@gmail.com?subject=${encodeURIComponent(`Booking request: ${selectedTour?.name || ''} - ${customerData.name}`)}&body=${encodeURIComponent(submitError.emailBody || '')}`} className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-400 px-4 py-2 text-xs tracking-wider transition">
                      EMAIL
                    </a>
                  </div>
                  {/* dettaglio tecnico per diagnosi — utile quando marco/luca aprono il sito per capire cosa non va */}
                  <details className="mt-3">
                    <summary className="text-[10px] text-slate-500 tracking-widest cursor-pointer hover:text-slate-400">{t('error.technical')}</summary>
                    <pre className="mt-2 p-3 bg-slate-950 text-[10px] text-slate-400 overflow-x-auto whitespace-pre-wrap break-words">
{`Time: ${submitError.timestamp}
Error: ${submitError.message}
${submitError.rawResponse ? `Response: ${JSON.stringify(submitError.rawResponse, null, 2)}` : 'No response received (network error)'}`}
                    </pre>
                  </details>
                </div>
              </div>
            </div>
          )}

          {/* PRESA VISIONE INFORMATIVA (obbligatoria, art. 13 GDPR). Non è un "consenso": la base giuridica è il contratto (art. 6.1.b) */}
          <div className={`mb-4 p-4 bg-slate-900/50 border space-y-3 ${fieldError('sr-privacy') || fieldError('sr-health') ? 'border-red-400' : 'border-slate-800'}`}>
            <label className="flex items-start gap-3 cursor-pointer">
              <input id="sr-privacy" type="checkbox" aria-invalid={!!fieldError('sr-privacy') || undefined} checked={privacyConsent} onChange={(e) => setPrivacyConsent(e.target.checked)}
                className="mt-1 w-4 h-4 accent-amber-400 flex-shrink-0" />
              <span className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t('consent.privacy1')}<Link to={p('/privacy')} target="_blank" className="text-amber-400 hover:underline">{t('consent.privacyLink')}</Link>{t('consent.privacy2')}<span className="text-red-400">*</span>
              </span>
            </label>

            {/* consenso esplicito per dati sanitari — compare solo se uno ha flaggato allergie o mobility */}
            {(customerData.hasAllergies || customerData.reducedMobility) && (
              <label className="flex items-start gap-3 cursor-pointer pt-3 border-t border-slate-800">
                <input id="sr-health" type="checkbox" aria-invalid={!!fieldError('sr-health') || undefined} checked={healthConsent} onChange={(e) => setHealthConsent(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-amber-400 flex-shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {t('consent.health')}<span className="text-red-400">*</span>
                </span>
              </label>
            )}
          </div>

          {missing3.length > 0 && <MissingList title={t('missing.title')} items={missing3} />}
          <button type="button" onClick={handleSubmit} disabled={sending} aria-busy={sending}
            className={`w-full py-4 tracking-[0.3em] text-sm transition bg-amber-400 text-slate-950 hover:bg-amber-300 ${sending ? 'opacity-70 cursor-wait' : ''}`}>
            {sending ? t('step3.sending') : t('step3.submit')}
          </button>
          {/* microdisclaimer che abbassa l'ansia da impegno */}
          <div className="mt-4 text-center space-y-1">
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {t('step3.disclaimer')}
            </p>
            <p className="text-[10px] text-slate-500 tracking-widest">{t('step3.signature')}</p>
          </div>
        </div>
      )}

      <footer className="border-t border-slate-800 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-4"><SeaRunnerLogoCompact size="md" /></div>
          <p className="text-slate-300 text-sm tracking-[0.2em] mb-2">SEA RUNNER</p>
          <p className="text-amber-400/70 text-[10px] tracking-[0.3em] mb-4">{t('footer.tagline')}</p>
          <FooterContacts />
          <p className="text-slate-400 text-[10px] tracking-[0.3em] mt-2">{t('footer.place')}</p>
          <FooterLinks />
          {/* accesso dashboard skipper: spostato qui dall'intestazione (ott 2026) */}
          <button onClick={() => setShowSkipperLogin(true)} className="inline-flex items-center gap-1.5 mt-6 text-[10px] text-slate-400 hover:text-amber-400 transition tracking-widest">
            <Lock className="w-3 h-3" /> Area riservata
          </button>
        </div>
      </footer>

      {/* bottone whatsapp floating visibile in tutte le pagine cliente */}
      <WhatsAppFloatingButton message={
        currentStep === 1
          ? t('wa.tours')
          : selectedTour
            ? t('wa.tourQuestion', lt.name)
            : t('wa.tours')
      } />
    </div>
  );
}


// ============ NAVBAR CONDIVISA ============
// mostrata in tutte le pagine tranne booking step 2/3 e dashboard skipper
// (il booking ha già il suo header con gli step 1/2/3)
// selettore lingua: porta alla STESSA pagina nell'altra lingua.
// Nella barra: pillola con globo + codice (🌐 EN ⌄) che apre un piccolo menu in vetro
// con i nomi interi delle lingue. I link restano sempre nella pagina (anche a menu chiuso)
// così Google continua a vedere le versioni nelle altre lingue.
function useLangTargets() {
  const { pathname, search, hash } = useLocation();
  const { p } = useLang();
  // dalla pagina di conferma si torna alla scelta tour (la conferma non ha senso ricaricata)
  const base = stripLang(pathname) === '/booking/thank-you' ? p('/booking') : pathname;
  // guide (indirizzi diversi per lingua): la stessa guida nell'altra lingua se tradotta,
  // altrimenti l'elenco delle guide di quella lingua (se ne ha), altrimenti la home
  const gp = parseGuidePath(pathname);
  const guideTarget = (code) => {
    const same = gp.slug ? guideInLang(getGuide(gp.lang, gp.slug), code) : null;
    if (same) return guidePath(code, same.slug);
    return hasGuideHub(code) ? guidePath(code) : localizePath('/', code);
  };
  return (code) => (gp ? guideTarget(code) : switchLangPath(base, search, hash, code));
}

function LanguagePicker({ className = '' }) {
  const { lang, t } = useLang();
  const target = useLangTargets();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);

  // si chiude: tocco fuori, tasto Esc, cambio pagina
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btnRef.current && btnRef.current.focus(); } };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <div ref={wrapRef} className={`sr-lang relative ${className}`}>
      <button ref={btnRef} type="button" onClick={() => setOpen(o => !o)}
        className="sr-lang-btn" aria-haspopup="true" aria-expanded={open} aria-controls="sr-lang-pop"
        aria-label={`${t('nav.language')}: ${LANGS[lang].name}`}>
        <Globe className="w-[15px] h-[15px]" aria-hidden="true" />
        <span>{LANGS[lang].label}</span>
        <ChevronDown className="sr-lang-chev w-3 h-3" aria-hidden="true" />
      </button>
      <div id="sr-lang-pop" className="sr-lang-pop" data-open={open ? 'true' : 'false'}
        role="group" aria-label={t('nav.language')} inert={open ? undefined : ''}>
        {LANG_CODES.map(code => (
          <Link key={code} to={target(code)} hrefLang={LANGS[code].htmlLang} lang={LANGS[code].htmlLang}
            aria-current={code === lang ? 'true' : undefined} onClick={() => setOpen(false)}
            className={`sr-lang-item ${code === lang ? 'is-current' : ''}`}>
            <span className="sr-lang-code" aria-hidden="true">{LANGS[code].label}</span>
            <span className="flex-1">{LANGS[code].name}</span>
            {code === lang && <Check className="w-4 h-4" aria-hidden="true" />}
          </Link>
        ))}
      </div>
    </div>
  );
}

// nel menu del telefono: titolo "Lingua" con globo e tre pulsanti affiancati (stile iOS)
function LanguageSegmented() {
  const { lang, t } = useLang();
  const target = useLangTargets();
  return (
    <div className="sr-lang-menu px-6 pt-4 pb-5 border-t border-slate-800">
      <p className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-slate-400 mb-3">
        <Globe className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" /> {t('nav.language')}
      </p>
      <div className="sr-lang-seg" role="group" aria-label={t('nav.language')}>
        {LANG_CODES.map(code => (
          <Link key={code} to={target(code)} hrefLang={LANGS[code].htmlLang} lang={LANGS[code].htmlLang}
            aria-current={code === lang ? 'true' : undefined}
            className={code === lang ? 'is-current' : ''}>
            {LANGS[code].name}
          </Link>
        ))}
      </div>
    </div>
  );
}

function SharedNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { t, p } = useLang();

  const links = [
    { to: p('/'), label: t('nav.home') },
    { to: p('/boat'), label: t('nav.boat') },
    { to: p('/booking'), label: t('nav.quote') },
    { to: p('/#faq'), label: t('nav.faq') }
  ];

  const go = (to) => {
    setMenuOpen(false);
    navigate(to);
  };

  return (
    <header className="sr-nav border-b border-slate-800 bg-slate-950 sticky top-0 z-40" style={{ fontFamily: 'Georgia, serif' }}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between gap-2">
        <Link to={p('/')} className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex-shrink-0"><SeaRunnerLogoCompact size="sm" /></div>
          <div className="min-w-0">
            <p className="text-white text-sm sm:text-lg tracking-[0.15em] sm:tracking-[0.2em] truncate">SEA RUNNER</p>
            <p className="text-amber-400 text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.3em] truncate">{t('nav.tagline')}</p>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3 md:gap-6 flex-shrink-0">
        {/* nav desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <Link key={l.to} to={l.to}
              className={`text-xs tracking-[0.2em] uppercase transition ${
                location.pathname === l.to ? 'text-amber-400' : 'text-slate-400 hover:text-amber-400'
              }`}>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* lingua: pillola 🌐 EN in alto (computer e telefono); nel menu ☰ anche i nomi interi */}
        <LanguagePicker />

        {/* menu hamburger mobile */}
        <button onClick={() => setMenuOpen(!menuOpen)}
          className="sr-menu-btn md:hidden text-slate-400 hover:text-amber-400 transition p-2.5 -m-2.5"
          aria-label={t('nav.toggle')}>
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        </div>
      </div>

      {/* dropdown mobile */}
      {menuOpen && (
        <div className="sr-menu md:hidden border-t border-slate-800 bg-slate-950">
          <nav className="flex flex-col">
            {links.map(l => (
              <button key={l.to} onClick={() => go(l.to)}
                className={`px-6 py-4 text-left border-b border-slate-800 last:border-b-0 text-sm tracking-[0.2em] uppercase transition ${
                  location.pathname === l.to ? 'text-amber-400 bg-slate-900' : 'text-slate-400 hover:bg-slate-900 hover:text-amber-400'
                }`}>
                {l.label}
              </button>
            ))}
            {/* lingua anche nel menu del telefono */}
            <LanguageSegmented />
          </nav>
        </div>
      )}
    </header>
  );
}


// ============ FAQ SECTION ============
// accordion espandibile con le domande più frequenti, riutilizzabile in home e booking
// i testi delle domande sono nei file delle lingue (src/i18n/en.js, it.js → 'faq.items')

function FAQSection({ id = 'faq' }) {
  const [openIndex, setOpenIndex] = useState(null);
  const { t } = useLang();
  const FAQ_ITEMS = t('faq.items');

  // schema FAQPage: google può usarlo per mostrare le domande direttamente nei risultati di ricerca.
  // ricerche "frequently asked" come "is the cinque terre tour private?" possono attivare un rich snippet
  // che cita la nostra risposta direttamente, con link diretto al sito.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_ITEMS.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a
      }
    }))
  };

  return (
    <section id={id} className="border-t border-slate-800 py-14 sm:py-20">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] mb-3 sm:mb-4">{t('faq.kicker')}</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl mb-4">{t('faq.title')}</h2>
          <div className="w-16 h-px bg-amber-400 mx-auto"></div>
        </div>

        <div className="divide-y divide-slate-800 border-t border-b border-slate-800">
          {FAQ_ITEMS.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={i}>
                <button onClick={() => setOpenIndex(open ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-4 sm:py-5 text-left group">
                  <span className={`text-sm sm:text-base pr-2 transition-colors ${open ? 'text-amber-400' : 'text-white group-hover:text-amber-400'}`}>
                    {item.q}
                  </span>
                  <span className={`flex-shrink-0 text-amber-400 text-xl leading-none transition-transform ${open ? 'rotate-45' : ''}`}
                    style={{ transformOrigin: 'center' }}>
                    +
                  </span>
                </button>
                {open && (
                  <div className="pb-5 pr-8 text-slate-300 text-sm leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============ SOCIAL SECTION ============
function InstagramIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
function TikTokIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M16.6 5.82a4.28 4.28 0 0 1-1.06-2.82h-3.2v12.9a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 1 1 0-5.18c.27 0 .52.04.77.12V9.86a5.86 5.86 0 0 0-.77-.05 5.78 5.78 0 1 0 5.78 5.78V9.01a7.43 7.43 0 0 0 4.33 1.38V7.18a4.28 4.28 0 0 1-3.26-1.36z" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
    </svg>
  );
}
function YouTubeIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
    </svg>
  );
}

function SocialSection() {
  const { t } = useLang();
  const socials = [
    { name: 'Instagram', handle: '@searunner_boat_tours', url: 'https://www.instagram.com/searunner_boat_tours/', Icon: InstagramIcon },
    { name: 'TikTok', handle: '@searunner.5terre', url: 'https://www.tiktok.com/@searunner.5terre', Icon: TikTokIcon },
    // Facebook e YouTube aperti il 16/12/2026
    { name: 'Facebook', handle: 'Sea Runner 5 Terre Boat Tours', url: 'https://www.facebook.com/profile.php?id=61597887110603', Icon: FacebookIcon },
    { name: 'YouTube', handle: 'Sea Runner 5 Terre Boat Tours', url: 'https://www.youtube.com/channel/UCDFkt2lI0gSUd2XJ6cPAJmQ', Icon: YouTubeIcon }
  ];
  return (
    <section className="border-t border-slate-800 py-14 sm:py-20 bg-slate-900/30">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] mb-3 sm:mb-4">{t('social.kicker')}</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl mb-4">{t('social.title')}</h2>
        <div className="w-16 h-px bg-amber-400 mx-auto mb-6"></div>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-10">
          {t('social.text')}
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-lg lg:max-w-3xl mx-auto">
          {socials.map(({ name, handle, url, Icon }) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer"
              className="group bg-slate-900 border border-slate-800 hover:border-amber-400 transition p-6 flex flex-col items-center gap-3">
              <span className="w-14 h-14 rounded-full border border-slate-700 group-hover:border-amber-400 flex items-center justify-center text-slate-300 group-hover:text-amber-400 transition-all group-hover:-translate-y-0.5">
                <Icon />
              </span>
              <span className="text-xs tracking-[0.3em] uppercase text-white group-hover:text-amber-400 transition">{name}</span>
              <span className="text-[11px] text-slate-500">{handle}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ HOME VIDEO (drone) ============
function HomeVideoSection() {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [load, setLoad] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15, rootMargin: '300px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (visible && !load) setLoad(true);
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    if (visible) v.play?.().catch(() => {});
    else v.pause?.();
  }, [visible, load]);

  useEffect(() => {
    if (!load) return;
    const v = videoRef.current;
    if (v) { v.muted = true; v.load(); v.play().catch(() => {}); }
  }, [load]);

  return (
    <section ref={wrapRef} className="border-t border-slate-800 py-14 sm:py-20">
      <div className="max-w-5xl mx-auto px-4">
        <div className="sr-media relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
          <video
            ref={videoRef}
            poster="/drone-poster.webp"
            muted loop playsInline preload="none"
            className="w-full h-full block"
            style={{ objectFit: 'cover' }}>
            {load && <source src="/drone.mp4" type="video/mp4" />}
          </video>
        </div>
      </div>
    </section>
  );
}
// ============ HOMEPAGE (route /) ============
function HomePage() {
  const { t, p, tr, lang, htmlLang } = useLang();
  // dati strutturati JSON-LD per Google: dichiarano "questa è un'attività turistica nautica
  // con sede in italia, ecco prezzi/contatti/zona/recensioni". questi dati permettono a google
  // di mostrare rich snippets (stelle, prezzo da, indirizzo) direttamente nei risultati di ricerca.
  // name = nome ufficiale del google business profile (dal 24/11; alternateName = nome corto),
  // così google capisce che sito e profilo sono la stessa entità.
  // address: SEDE OPERATIVA (porto mirabello, dove i clienti si imbarcano) — coerente con google business.
  // la sede legale (via buonviaggio) resta solo nel footer per obblighi D.Lgs 70/2003 e in privacy.
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": BUSINESS_ID,
    "name": "Sea Runner 5 Terre Boat Tours",
    "alternateName": "Sea Runner",
    "description": t('home.schemaDescription'),
    "url": SITE_URL,
    "image": [SITE_OG_IMAGE, `${SITE_URL}/boat-1.webp`, `${SITE_URL}/boat-3.webp`],
    // logo quadrato (onde + scritta), più adatto a Google del logo orizzontale del sito
    "logo": { "@type": "ImageObject", "url": `${SITE_URL}/logo-square.png`, "width": 512, "height": 512 },
    "telephone": "+39 348 828 9438",
    "email": "searunnerprenotazioni@gmail.com",
    "priceRange": "€€€",
    "currenciesAccepted": "EUR",
    "foundingDate": "2021-06",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Passeggiata Costantino Morin",
      "addressLocality": "La Spezia",
      "addressRegion": "Liguria",
      "postalCode": "19121",
      "addressCountry": "IT"
    },
    // coordinate = stesse del profilo Google e di Apple Maps (porto mirabello)
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 44.1031309,
      "longitude": 9.8256482
    },
    "areaServed": [
      { "@type": "Place", "name": "Cinque Terre" },
      { "@type": "Place", "name": "Portofino" },
      { "@type": "Place", "name": "Portovenere" },
      { "@type": "Place", "name": "Golfo dei Poeti" },
      { "@type": "Place", "name": "La Spezia" },
      { "@type": "Place", "name": "Italian Riviera" }
    ],
    "hasMap": "https://www.google.com/maps/search/?api=1&query=Sea%20Runner%205%20Terre%20Boat%20Tours&query_place_id=ChIJfeTlhgX91BIRivaPPRJpeuo",
    "availableLanguage": ["Italian", "English", "French"],
    // stessi orari del profilo Google (tutti i giorni 05:00–24:00)
    "openingHoursSpecification": [{
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "05:00",
      "closes": "23:59"
    }],
    "founder": { "@type": "Person", "name": "Marco Bulgheresi", "jobTitle": "Captain" },
    "knowsAbout": ["Cinque Terre", "Portofino", "Portovenere", "Golfo dei Poeti", "Palmaria", "La Spezia cruise port", "Private boat tours"],
    // i 6 tour, collegati alle loro pagine (stessi @id dei dati delle pagine dei tour)
    "makesOffer": SCHEMA_TOUR_SLUGS.map(slug => ({
      "@type": "Offer",
      "itemOffered": { "@type": "TouristTrip", "@id": `${absUrl(`/booking/${slug}`, lang)}#trip`, "url": absUrl(`/booking/${slug}`, lang) }
    })),
    // come chiedere un preventivo con un link già compilato (per IA e agenti, dic 2026):
    // {tour} = cinque-terre | golfo-dei-poeti | portofino | half-day | sunset | tailored
    "potentialAction": {
      "@type": "ReserveAction",
      "name": "Request a free quote",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_URL}/booking/{tour}?date={date}&guests={guests}`,
        "actionPlatform": ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"]
      }
    },
    // aggregateRating rimosso (ott 2026): google non mostra stelle per recensioni dichiarate dall'azienda stessa
    // sameAs: link a tutti i profili "esterni" della stessa azienda.
    // questo aiuta google a confermare che sito + google business + tripadvisor + instagram sono la stessa entità.
"sameAs": [
      "https://www.instagram.com/searunner_boat_tours/",
      "https://www.tiktok.com/@searunner.5terre",
      "https://www.facebook.com/profile.php?id=61597887110603",
      "https://www.youtube.com/channel/UCDFkt2lI0gSUd2XJ6cPAJmQ",
      "https://www.tripadvisor.it/Attraction_Review-g187824-d23569863-Reviews-Sea_Runner_5_Terre_Boat_Tours-La_Spezia_Province_of_La_Spezia_Liguria.html",
      "https://www.tripadvisor.it/AttractionProductReview-g187824-d25176464-Cinque_Terre_and_Portovenere_Private_Boat_Tour_from_La_Spezia-La_Spezia_Province_o.html",
      "https://www.google.com/maps/search/?api=1&query=Sea%20Runner%205%20Terre%20Boat%20Tours&query_place_id=ChIJfeTlhgX91BIRivaPPRJpeuo"
    ]
  };

  // nome del sito per Google (il nome che compare sopra il risultato): "Sea Runner" (dic 2026)
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    "name": "Sea Runner",
    "alternateName": ["Sea Runner 5 Terre Boat Tours", "searunner.it"],
    "url": `${SITE_URL}/`,
    "inLanguage": htmlLang,
    "publisher": { "@id": BUSINESS_ID }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white" style={{ fontFamily: 'Georgia, serif' }}>
      <SEOMetadata
        title={t('home.seoTitle')}
        description={t('home.seoDescription')}
        path="/"
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
        {/* la foto di sfondo in alto è il primo elemento grande: la chiediamo subito (più veloce) */}
        <link rel="preload" as="image" href="/boat-2-hero.webp" fetchpriority="high" />
      </Helmet>
      <SharedNav />

      {/* HERO — più bassa su mobile per lasciare intravedere la sezione sotto */}
      <section className="sr-hero relative overflow-hidden" style={{ minHeight: '65vh' }}>
        {/* background: foto sfocata della barca + gradiente blu per leggibilità */}
        <div className="absolute inset-0"
          style={{
            backgroundImage: 'url(/boat-2-hero.webp)', // versione leggera: la foto è sfocata, a schermo non cambia nulla
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(8px) brightness(0.6)',
            transform: 'scale(1.1)'
          }}></div>
        {/* overlay blu per far risaltare il testo e dare il mood "italian riviera" */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, rgba(10,37,64,0.75) 0%, rgba(30,95,168,0.55) 50%, rgba(11,61,126,0.85) 100%)'
        }}></div>

        <div className="sr-hero-content relative max-w-5xl mx-auto px-4 py-20 sm:py-24 md:py-32 text-center">
          <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] sm:tracking-[0.5em] mb-4 sm:mb-6">{t('home.heroKicker')}</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl mb-5 sm:mb-6 leading-tight">
            {t('home.heroTitle')}{' '}<br/>
            <span style={{ fontFamily: '"Brush Script MT", "Lucida Handwriting", cursive', color: '#fbbf24', fontSize: '1.2em' }}>{t('home.heroTitleScript')}</span>
          </h1>
          <div className="w-20 sm:w-24 h-px bg-amber-400 mx-auto mb-5 sm:mb-6"></div>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2">
            {t('home.heroText')}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={p('/booking')} className="bg-amber-400 text-slate-950 px-6 sm:px-8 py-3 sm:py-4 tracking-[0.2em] sm:tracking-[0.3em] text-xs sm:text-sm hover:bg-amber-300 transition">
              {t('home.ctaQuote')}
            </Link>
            <Link to={p('/boat')} className="border border-amber-400 text-amber-400 px-6 sm:px-8 py-3 sm:py-4 tracking-[0.2em] sm:tracking-[0.3em] text-xs sm:text-sm hover:bg-amber-400 hover:text-slate-950 transition">
              {t('home.ctaBoat')}
            </Link>
          </div>
        </div>

        {/* indicatore scroll — una freccia discreta che "respira" per segnalare che c'è altro sotto */}
        <div className="sr-scroll-hint absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-amber-400/70"
          style={{ animation: 'scrollBounce 2s ease-in-out infinite' }}>
          <span className="text-[9px] tracking-[0.3em]">{t('home.scroll')}</span>
          <ChevronDown className="w-4 h-4" />
        </div>
        {/* keyframes inline per il bounce — così non serve toccare il css globale */}
        <style>{`
          @keyframes scrollBounce {
            0%, 100% { transform: translate(-50%, 0); opacity: 0.7; }
            50% { transform: translate(-50%, 6px); opacity: 1; }
          }
        `}</style>
      </section>

      {/* INTRO */}
      <section className="max-w-4xl mx-auto px-4 py-14 sm:py-20 text-center">
        <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] mb-3 sm:mb-4">{t('home.storyKicker')}</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl mb-5 sm:mb-6">{t('home.storyTitle')}</h2>
        <div className="w-16 h-px bg-amber-400 mx-auto mb-6 sm:mb-8"></div>
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-5 sm:mb-6">
          {t('home.storyText1')}
        </p>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          {t('home.storyText2')}
        </p>
      </section>

      {/* REVIEWS & RATINGS */}
      <section className="border-t border-slate-800 py-14 sm:py-20 bg-slate-900/30">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
            </div>
            <p className="text-amber-400 text-xs tracking-[0.4em] mb-3">{t('home.reviewsKicker')}</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl mb-4">{t('home.reviewsTitle')}</h2>
            <div className="w-16 h-px bg-amber-400 mx-auto mb-6"></div>
            <p className="text-slate-400 max-w-xl mx-auto">
              {t('home.reviewsText')}
            </p>
          </div>

          {/* platform rating cards con link veri */}
          <div className="grid sm:grid-cols-2 gap-4 mb-10 max-w-3xl mx-auto">
            {[
              { name: 'Google', url: 'https://share.google/6jVbuTak13P75aq2Y', cta: t('home.readOnGoogle') },
              { name: 'TripAdvisor', url: `https://www.tripadvisor.${{ it: 'it', fr: 'fr', de: 'de' }[lang] || 'com'}/Attraction_Review-g187824-d23569863-Reviews-Sea_Runner_5_Terre_Boat_Tours-La_Spezia_Province_of_La_Spezia_Liguria.html`, cta: t('home.readOnTripadvisor') }
            ].map(p => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                className="bg-slate-900 border border-slate-800 p-6 text-center hover:border-amber-400 transition block group">
                <p className="text-xs text-slate-500 tracking-[0.3em] mb-4">{p.name.toUpperCase()}</p>
                <div className="flex items-center justify-center gap-1 mb-3">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-sm text-amber-400 tracking-wider group-hover:underline">{p.cta} →</p>
              </a>
            ))}
          </div>
        </div>
      </section>
<HomeVideoSection />
      {/* TOURS PREVIEW */}
      <section className="border-t border-slate-800 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-amber-400 text-xs tracking-[0.4em] mb-3">{t('home.toursKicker')}</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl mb-4">{t('home.toursTitle')}</h2>
            <div className="w-16 h-px bg-amber-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {initialTours.map(tr).map(tour => (
              <Link key={tour.id} to={p(`/booking/${tour.slug}`)}
                className="group block bg-slate-900 hover:shadow-2xl hover:shadow-amber-400/10 transition overflow-hidden border border-slate-800 hover:border-amber-400">
                <TourCardImage tour={tour} />
                <div className="p-5 sm:p-6">
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">{tour.shortDesc}</p>
                  {/* riga info rapida (durata + guests) + CTA check price */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-[10px] sm:text-xs text-slate-500 tracking-widest">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {tour.duration.toUpperCase()}</span>
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" /> 1-{tour.maxPeople}</span>
                    </div>
                    <div className="border border-amber-400 text-amber-400 px-3 sm:px-4 py-2 text-[10px] sm:text-xs tracking-widest group-hover:bg-amber-400 group-hover:text-slate-950 transition whitespace-nowrap">
                      {t(tour.isCustom ? 'card.requestQuote' : 'card.checkPrice')}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to={p('/booking')} className="text-amber-400 hover:text-amber-300 text-sm tracking-[0.3em] transition">
              {t('home.viewAllTours')}
            </Link>
          </div>
        </div>
      </section>

      {/* BOAT TEASER */}
      <section className="border-t border-slate-800 py-14 sm:py-20 bg-slate-900/30">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] bg-slate-800 overflow-hidden relative" style={{ backgroundColor: '#0b3d7e' }}>
            <img src="/boat-1.webp" srcSet="/boat-1-small.webp 1000w, /boat-1.webp 1737w"
              sizes="(max-width: 768px) 100vw, 470px" alt={t('home.boatImageAlt')}
              className="w-full h-full"
              style={{ objectFit: 'cover', objectPosition: 'center' }}
              loading="lazy" />
          </div>
          <div>
            <p className="text-amber-400 text-xs tracking-[0.4em] mb-4">{t('home.boatKicker')}</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl mb-4">Cap Camarat 9.0 WA</h2>
            <p className="text-slate-400 italic text-sm mb-6">{t('boat.awards')}</p>
            <div className="w-16 h-px bg-amber-400 mb-6"></div>
            <p className="text-slate-300 leading-relaxed mb-6">
              {t('home.boatText')}
            </p>
            <Link to={p('/boat')} className="inline-block border border-amber-400 text-amber-400 px-6 py-3 text-xs tracking-[0.3em] hover:bg-amber-400 hover:text-slate-950 transition">
              {t('home.boatCta')}
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ — prima del contact, così chi scorre le trova prima di uscire */}
      <FAQSection />
<SocialSection />
      {/* CONTACT STRIP */}
      <section className="border-t border-slate-800 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] mb-3 sm:mb-4">{t('home.contactKicker')}</p>
          <h2 className="text-2xl sm:text-3xl mb-4 sm:mb-6">{t('home.contactTitle')}</h2>
          <p className="text-slate-400 text-sm sm:text-base mb-6 sm:mb-8">{t('home.contactText')}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center max-w-sm sm:max-w-none mx-auto">
            <a href={whatsappLink(t('wa.tours'))} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 sm:px-6 py-3 text-xs tracking-[0.2em] sm:tracking-[0.3em] transition">
              <WhatsAppIcon className="w-4 h-4" /> WHATSAPP
            </a>
            <a href="tel:+393488289438" className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-400 px-5 sm:px-6 py-3 text-xs tracking-[0.2em] sm:tracking-[0.3em] transition">
              <Phone className="w-4 h-4" /> +39 348 828 9438
            </a>
            <a href="mailto:searunnerprenotazioni@gmail.com" className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-400 px-5 sm:px-6 py-3 text-xs tracking-[0.2em] sm:tracking-[0.3em] transition">
              <Mail className="w-4 h-4" /> EMAIL
            </a>
          </div>
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}


// ============ BOAT PHOTO GALLERY ============
// gallery scorribile della barca. quando avremo le foto reali basta sostituire
// l'array BOAT_PHOTOS con i path delle immagini su github (es. '/boat-1.webp')
// small = versione leggera per telefono (il browser sceglie da solo con srcSet/sizes)
// ordine pensato: apro con le 2 esterne più spettacolari (faro + vista dall'alto),
// poi dettagli interni, poi chiudo con la foto "esperienza" del tavolo al tramonto
const BOAT_PHOTOS = [
  { src: '/boat-1.webp', small: '/boat-1-small.webp 1000w, /boat-1.webp 1737w', sizes: '(max-width: 640px) 100vw, 830px', alt: 'Sea Runner private boat at Tino island lighthouse, Cinque Terre' },
  { src: '/boat-2.webp', small: '/boat-2-small.webp 1000w, /boat-2.webp 1877w', sizes: '(max-width: 640px) 100vw, 830px', alt: 'Cap Camarat 9.0 WA Sea Runner cruising the Italian Riviera' },
  { src: '/boat-3.webp', small: '/boat-3-small.webp 700w, /boat-3.webp 1319w', sizes: '(max-width: 640px) 60vw, 440px', alt: 'Sea Runner boat aerial view over the Golfo dei Poeti' },
  { src: '/bathroom.webp', small: '/bathroom-small.webp 700w, /bathroom.webp 1155w', sizes: '(max-width: 640px) 60vw, 370px', alt: 'Bathroom on board Sea Runner Cap Camarat 9.0 WA' },
  { src: '/fridge.webp', small: '/fridge-small.webp 700w, /fridge.webp 1155w', sizes: '(max-width: 640px) 60vw, 370px', alt: 'Solar-powered fridge on board Sea Runner private boat' },
  { src: '/sunset-table.webp', small: '/sunset-table-small.webp 1000w, /sunset-table.webp 1920w', sizes: '(max-width: 640px) 100vw, 830px', alt: 'Sunset aperitivo at the table on Sea Runner private boat tour' },
];

function BoatPhotoGallery() {
  const [index, setIndex] = useState(0);
  const { t } = useLang();
  const alts = t('boat.photoAlts'); // testi alternativi delle foto nella lingua della pagina
  const photos = BOAT_PHOTOS;
  const hasPhotos = photos.length > 0;
  const total = photos.length;

  const prev = () => setIndex((index - 1 + total) % total);
  const next = () => setIndex((index + 1) % total);

  // se non ci sono foto, mostriamo placeholder con aspect 16:9
  if (!hasPhotos) {
    return (
      <div className="mb-12 aspect-[16/9] bg-slate-900 border border-slate-800 flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: '#0b3d7e' }}>
        <Anchor className="w-32 h-32 text-amber-400/20" />
        <div className="absolute bottom-4 left-4 right-4 text-center">
          <p className="text-white/50 text-xs tracking-widest italic">{t('boat.photosComingSoon')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12">
      {/* container senza aspect ratio fisso: si adatta alla foto.
          max-height scala in base al device per evitare che foto verticali diventino giganti su mobile */}
      <div className="bg-slate-900 border border-slate-800 relative overflow-hidden flex items-center justify-center"
        style={{ maxHeight: 'min(60vh, 550px)', minHeight: '240px' }}>
        <img src={photos[index].src} srcSet={photos[index].small} sizes={photos[index].small ? photos[index].sizes : undefined}
          alt={alts[index] || photos[index].alt || photos[index].caption || t('boat.photoFallbackAlt', index + 1)}
          className="block w-auto h-auto max-w-full"
          style={{ maxHeight: 'min(60vh, 550px)' }}
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchpriority={index === 0 ? 'high' : undefined}
          onError={(e) => { e.target.style.display = 'none'; }} />

        {photos[index].caption && (
          <div className="absolute bottom-4 left-4 bg-slate-950/70 px-3 py-2 z-10">
            <p className="text-white text-xs tracking-wider">{photos[index].caption}</p>
          </div>
        )}

        {/* frecce di navigazione — visibili solo se ci sono 2+ foto */}
        {total > 1 && (
          <>
            <button onClick={prev}
              className="sr-glass-btn absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-white flex items-center justify-center transition z-10"
              aria-label={t('boat.prevPhoto')}>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next}
              className="sr-glass-btn absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-white flex items-center justify-center transition z-10"
              aria-label={t('boat.nextPhoto')}>
              <ChevronRight className="w-5 h-5" />
            </button>
            {/* dots indicatore */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {photos.map((_, i) => (
                <button key={i} onClick={() => setIndex(i)}
                  className={`relative w-2 h-2 rounded-full transition after:content-[''] after:absolute after:-inset-3 ${i === index ? 'bg-amber-400 w-6' : 'bg-white/40 hover:bg-white/70'}`}
                  aria-label={t('boat.goToPhoto', i + 1)} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* counter sotto la gallery se ci sono più foto */}
      {total > 1 && (
        <p className="text-center text-[10px] text-slate-500 tracking-widest mt-3">{index + 1} / {total}</p>
      )}
    </div>
  );
}


// ============ PIANTA DELLA BARCA ============
// Disegno nostro (25/12/2026): coperta misurata sul video dal drone, interni confermati da Luca.
// Coordinate in cm sulla barca: x = 0 a poppa, verso prua; y = 0 al centro, negativo a sinistra.
// Il disegno copre x da -22 a 990 e y da -168 a 168. Sul telefono è girato con la prua in alto.
const PLAN_DECK = [[1, 752, 0], [2, 410, 63], [3, 540, -83], [4, 258, -84], [5, 200, 73], [6, 36, 117]];
const PLAN_BELOW = [[7, 797, 0], [8, 582, 60], [9, 404, 49]];
const PLAN_ROOF = 'M296 -112Q290 0 296 112Q298 118 306 118L540 112Q566 110 572 92Q580 0 572 -92Q566 -110 540 -112L306 -118Q298 -118 296 -112Z';
const PLAN_AWNING = 'M293 -106L170 -104Q160 -104 159 -94Q154 0 159 94Q160 104 170 104L293 106Q288 0 293 -106Z';

function PlanOutline({ d, className }) {
  // la stessa sagoma due volte: orizzontale (computer) e con la prua in alto (telefono)
  return (
    <>
      <svg className={`sr-plan-svg sr-plan-wide ${className}`} viewBox="-22 -168 1012 336" aria-hidden="true">
        <path d={d} className="sr-plan-halo" /><path d={d} className="sr-plan-dash" />
      </svg>
      <svg className={`sr-plan-svg sr-plan-tall ${className}`} viewBox="-168 -990 336 1012" aria-hidden="true">
        <g transform="rotate(-90)"><path d={d} className="sr-plan-halo" /><path d={d} className="sr-plan-dash" /></g>
      </svg>
    </>
  );
}

function PlanBoat({ name, alt, dots, children }) {
  return (
    <div className="sr-plan-boat">
      <picture>
        <source media="(max-width: 767px)" srcSet={`/${name}-telefono.webp`} width="560" height="1687" />
        <img src={`/${name}.webp`} alt={alt} width="2024" height="672" loading="lazy" />
      </picture>
      {children}
      {dots.map(([n, x, y]) => {
        const along = (x + 22) / 10.12;
        const across = (y + 168) / 3.36;
        return (
          <span key={n} aria-hidden="true" className={`sr-plan-dot sr-plan-pos sr-plan-dot-${n}`}
            style={{ '--wx': `${along}%`, '--wy': `${across}%`, '--tx': `${across}%`, '--ty': `${100 - along}%` }}>{n}</span>
        );
      })}
    </div>
  );
}

function BoatLayoutSection() {
  const [awning, setAwning] = useState(false);
  const { t } = useLang();
  const legend = t('boat.layoutLegend');
  const list = (dots) => (
    <ul>
      {dots.map(([n]) => (
        <li key={n}><span className="sr-plan-dot" aria-hidden="true">{n}</span><span>{legend[n - 1]}</span></li>
      ))}
    </ul>
  );
  return (
    <section className="max-w-4xl mx-auto px-4 mb-16">
      <div className="text-center mb-8">
        <p className="text-amber-400 text-xs tracking-[0.3em] mb-3">{t('boat.layoutKicker')}</p>
        <h2 className="text-2xl mb-2">{t('boat.layoutTitle')}</h2>
        <div className="w-16 h-px bg-amber-400/50 mx-auto"></div>
      </div>
      <div className={`sr-media sr-plan${awning ? ' is-open' : ''}`}>
        <button type="button" className="sr-plan-toggle" onClick={() => setAwning((v) => !v)}>
          <Umbrella size={17} strokeWidth={1.75} aria-hidden="true" />
          {t(awning ? 'boat.layoutAwningHide' : 'boat.layoutAwningShow')}
        </button>
        <div className="sr-plan-views">
          <div>
            <p className="sr-plan-label">{t('boat.layoutDeck')}</p>
            <PlanBoat name="pianta-coperta" alt={t('boat.layoutAltDeck')} dots={PLAN_DECK}>
              <PlanOutline d={PLAN_AWNING} className="sr-plan-awning" />
              <PlanOutline d={PLAN_ROOF} className="sr-plan-roof" />
            </PlanBoat>
          </div>
          <div>
            <p className="sr-plan-label">{t('boat.layoutBelow')}</p>
            <PlanBoat name="pianta-sottocoperta" alt={t('boat.layoutAltBelow')} dots={PLAN_BELOW} />
          </div>
        </div>
        <div className="sr-plan-legend">{list(PLAN_DECK)}{list(PLAN_BELOW)}</div>
      </div>
      <p className="text-center text-[10px] text-slate-500 italic mt-3 tracking-wider">{t('boat.layoutCredit')}</p>
    </section>
  );
}


// ============ ABOUTPAGE (route /about) — dic 2026 ============
// pagina "Chi siamo": persone vere, esperienza, autorizzazioni. Serve a Google e alle IA per fidarsi.
function AboutPage() {
  const { t, p, lang } = useLang();
  const paragraphs = t('about.paragraphs');
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "url": absUrl('/about', lang),
    "name": t('about.seoTitle'),
    "about": { "@id": BUSINESS_ID },
    "isPartOf": { "@id": WEBSITE_ID }
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Sea Runner", "item": lang === 'en' ? SITE_URL : absUrl('/', lang) },
      { "@type": "ListItem", "position": 2, "name": t('about.breadcrumb'), "item": absUrl('/about', lang) }
    ]
  };
  return (
    <div className="min-h-screen bg-slate-950 text-white" style={{ fontFamily: 'Georgia, serif' }}>
      <SEOMetadata title={t('about.seoTitle')} description={t('about.seoDescription')} path="/about" />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(aboutSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <SharedNav />
      <section className="max-w-3xl mx-auto px-4 pt-10 sm:pt-16 pb-12 sm:pb-16">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] mb-3 sm:mb-4">{t('about.kicker')}</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl mb-5">{t('about.h1')}</h1>
          <div className="w-20 sm:w-24 h-px bg-amber-400 mx-auto"></div>
        </div>
        <img src="/boat-1-small.webp" srcSet="/boat-1-small.webp 1000w, /boat-1.webp 1737w" sizes="(min-width: 768px) 768px, 100vw"
          alt="Sea Runner II, Jeanneau Cap Camarat 9.0 WA, Cinque Terre" width="1737" height="1158"
          className="sr-media w-full h-auto mb-8 sm:mb-10 border border-slate-800" fetchpriority="high" />
        <div className="space-y-5 text-slate-300 text-sm sm:text-base leading-relaxed">
          {Array.isArray(paragraphs) && paragraphs.map((txt, i) => <p key={i}>{txt}</p>)}
        </div>
        <div className="text-center mt-10">
          <Link to={p('/booking')} className="inline-block border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-950 px-8 py-3 text-xs tracking-[0.3em] transition">
            {t('about.cta')}
          </Link>
        </div>
      </section>
      <SharedFooter />
    </div>
  );
}

// ============ PRICESPAGE (route /prices) — dic 2026 ============
// "Prezzi dei tour": pagina normale, uguale per tutti, NON messa nei menu (scelta di Luca, 25/12/2026).
// Serve a chi cerca il prezzo e alle IA, che leggono solo il testo scritto nella pagina.
// I prezzi sono quelli base della dashboard (Supabase). Per chi non usa JavaScript (le IA) li aggiorna
// api/prices.js: cerca i <span data-price="id del tour">, quindi non cambiare quell'attributo.
function PricesPage() {
  const { t, p, tr, lang, locale } = useLang();
  const s = t('prices');
  const [prices, setPrices] = useState(() => Object.fromEntries(initialTours.map(x => [x.id, x.basePrice])));
  useEffect(() => {
    let alive = true;
    supabase.from('tours').select('id, base_price').then(({ data }) => {
      if (alive && data?.length) setPrices(cur => ({ ...cur, ...Object.fromEntries(data.filter(r => r.base_price != null).map(r => [r.id, r.base_price])) }));
    }, () => {}); // database non raggiungibile: restano i prezzi già scritti
    return () => { alive = false; };
  }, []);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Sea Runner", "item": lang === 'en' ? SITE_URL : absUrl('/', lang) },
      { "@type": "ListItem", "position": 2, "name": s.breadcrumb, "item": absUrl('/prices', lang) }
    ]
  };
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "url": absUrl('/prices', lang),
    "name": s.seoTitle,
    "about": { "@id": BUSINESS_ID },
    "isPartOf": { "@id": WEBSITE_ID }
  };
  return (
    <div className="min-h-screen bg-slate-950 text-white" style={{ fontFamily: 'Georgia, serif' }}>
      <SEOMetadata title={s.seoTitle} description={s.seoDescription} path="/prices" />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <SharedNav />
      <section className="max-w-3xl mx-auto px-4 pt-10 sm:pt-16 pb-12 sm:pb-16">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] mb-3 sm:mb-4">{s.kicker}</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl mb-5">{s.h1}</h1>
          <div className="w-20 sm:w-24 h-px bg-amber-400 mx-auto mb-6"></div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{s.intro}</p>
        </div>
        <h2 className="text-xl sm:text-2xl mb-4">{s.pricesTitle}</h2>
        <ul className="border-t border-slate-800">
          {initialTours.map(tour => {
            const x = tr(tour);
            const name = tour.id === 'golfo-poeti' && lang === 'en' ? 'Golfo dei Poeti' : x.name;
            return (
              <li key={tour.id} className="border-b border-slate-800 py-4 flex items-baseline justify-between gap-4">
                <span>
                  <Link to={p(`/booking/${tour.slug}`)} className="text-base sm:text-lg text-white underline decoration-amber-400/50 underline-offset-4">{name}</Link>
                  <span className="block text-slate-400 text-xs sm:text-sm mt-1">{x.duration}{x.fixedTime ? ` · ${x.fixedTime}` : ''}</span>
                </span>
                <span className="text-right text-base sm:text-lg text-amber-400 whitespace-nowrap">
                  {tour.isCustom ? s.onRequest : <>{s.from} <span data-price={tour.id}>{formatPrice(prices[tour.id], locale)}</span></>}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 sm:mt-12 rounded-3xl border border-amber-400/40 bg-slate-900/60 px-5 py-8 sm:px-10 sm:py-10 text-center">
          <h2 className="text-2xl sm:text-3xl mb-3">{s.ctaTitle}</h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">{s.pricesNote}</p>
          <Link to={p('/booking')} className="w-full sm:w-auto bg-amber-400 text-slate-950 hover:bg-amber-300 px-6 sm:px-10 py-4 text-sm sm:text-base tracking-wide font-semibold transition">
            {s.cta}<ChevronRight className="w-5 h-5 ml-1 flex-shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <SharedFooter />
    </div>
  );
}

// ============ BOATPAGE (route /boat) ============
function BoatPage() {
  const { t, p, lang } = useLang();
  // breadcrumb structured data: dice a google la gerarchia del sito.
  // nei risultati di ricerca, l'URL viene sostituito dal percorso visivo "Sea Runner › The Boat".
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Sea Runner",
        "item": lang === 'en' ? SITE_URL : absUrl('/', lang)
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": t('boat.breadcrumb'),
        "item": absUrl('/boat', lang)
      }
    ]
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white" style={{ fontFamily: 'Georgia, serif' }}>
      <SEOMetadata
        title={t('boat.seoTitle')}
        description={t('boat.seoDescription')}
        path="/boat"
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <SharedNav />

      {/* HERO con titolo e nome modello */}
      <section className="max-w-5xl mx-auto px-4 pt-10 sm:pt-16 pb-8 sm:pb-10">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] mb-3 sm:mb-4">{t('boat.kicker')}</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl mb-3">Cap Camarat 9.0 WA</h1>
          <p className="text-slate-400 italic text-xs sm:text-sm mb-4 sm:mb-5">{t('boat.awards')}</p>
          <div className="w-20 sm:w-24 h-px bg-amber-400 mx-auto mb-5 sm:mb-6"></div>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed px-2">
            {t('boat.intro')}
          </p>
        </div>

        {/* foto gallery scorribile */}
        <BoatPhotoGallery />
      </section>

      {/* 3 SPEC CARD — sempre su 3 colonne anche mobile, in formato compatto */}
      <section className="max-w-5xl mx-auto px-4 mb-12 sm:mb-16">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          <div className="bg-slate-900 border border-slate-800 p-3 sm:p-6 text-center">
            <Users className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 mx-auto mb-2 sm:mb-3" />
            <p className="text-[15px] sm:text-2xl mb-1 leading-tight">{t('boat.specGuestsValue')}</p>
            <p className="text-[9px] sm:text-xs text-slate-500 tracking-widest">{t('boat.specGuestsLabel')}</p>
            <p className="text-[8px] sm:text-[10px] text-slate-400 tracking-wider mt-1 sm:mt-2">{t('boat.specGuestsNote')}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-3 sm:p-6 text-center">
            <Droplets className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 mx-auto mb-2 sm:mb-3" />
            <p className="text-[15px] sm:text-2xl mb-1 leading-tight">{t('boat.specBathValue')}</p>
            <p className="text-[9px] sm:text-xs text-slate-500 tracking-widest">{t('boat.specBathLabel')}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-3 sm:p-6 text-center">
            <Sun className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 mx-auto mb-2 sm:mb-3" />
            <p className="text-[15px] sm:text-2xl mb-1 leading-tight">{t('boat.specBiminiValue')}</p>
            <p className="text-[9px] sm:text-xs text-slate-500 tracking-widest">{t('boat.specBiminiLabel')}</p>
          </div>
        </div>
      </section>

      {/* BLOCCHI ESPERIENZIALI: ogni feature è un beneficio sentito a bordo */}
      <section className="max-w-4xl mx-auto px-4 mb-12 sm:mb-16">
        <div className="space-y-7 sm:space-y-10">
          {/* silenzio */}
          <div>
            <p className="text-amber-400 text-xs tracking-[0.3em] mb-3">{t('boat.silenceKicker')}</p>
            <h2 className="text-xl sm:text-2xl mb-3">{t('boat.silenceTitle')}</h2>
            <p className="text-slate-300 leading-relaxed">
              {t('boat.silenceText')}
            </p>
          </div>

          {/* comfort navigazione */}
          <div className="pt-7 sm:pt-10 border-t border-slate-800">
            <p className="text-amber-400 text-xs tracking-[0.3em] mb-3">{t('boat.cruisingKicker')}</p>
            <h2 className="text-xl sm:text-2xl mb-3">{t('boat.cruisingTitle')}</h2>
            <p className="text-slate-300 leading-relaxed">
              {t('boat.cruisingText')}
            </p>
          </div>

          {/* ombra */}
          <div className="pt-7 sm:pt-10 border-t border-slate-800">
            <p className="text-amber-400 text-xs tracking-[0.3em] mb-3">{t('boat.shadeKicker')}</p>
            <h2 className="text-xl sm:text-2xl mb-3">{t('boat.shadeTitle')}</h2>
            <p className="text-slate-300 leading-relaxed">
              {t('boat.shadeText')}
            </p>
          </div>

          {/* comfort bordo */}
          <div className="pt-7 sm:pt-10 border-t border-slate-800">
            <p className="text-amber-400 text-xs tracking-[0.3em] mb-3">{t('boat.comfortKicker')}</p>
            <h2 className="text-xl sm:text-2xl mb-3">{t('boat.comfortTitle')}</h2>
            <p className="text-slate-300 leading-relaxed">
              {t('boat.comfortText')}
            </p>
          </div>
        </div>
      </section>

      {/* PIANTA DELLA BARCA — disegno nostro, col tasto del tendalino */}
      <BoatLayoutSection />

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 mb-16">
        <div className="text-center border-t border-slate-800 pt-12">
          <p className="text-slate-400 mb-6">{t('boat.ctaText')}</p>
          <Link to={p('/booking')} className="inline-block bg-amber-400 text-slate-950 px-8 py-4 tracking-[0.3em] text-sm hover:bg-amber-300 transition">
            {t('boat.ctaButton')}
          </Link>
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}


// ============ PAGINA PER I CROCIERISTI (route /shore-excursion, /it/shore-excursion, /fr/shore-excursion) ============
// pagina breve per chi arriva a La Spezia in crociera (lavoro 6.13): incontro vicino al terminal (~5 minuti a piedi),
// rientro al porto con largo anticipo, quali tour stanno nei tempi della nave. Testi in src/i18n (chiavi 'cruise.*').
// Regole di scrittura del 18/11: niente prezzi, niente elenco del non incluso, "possibilità di scendere a terra".
// ⚠️ è una pagina già pronta (prerender): se si cambia l'indirizzo aggiornare anche scripts/prerender.mjs,
// vercel.json, public/sitemap.xml e public/llms.txt.
// ============ CALENDARIO NAVI 2027 (sezione della pagina crocieristi) ============
// date e orari in src/cruise-calls-2027.js; il link apre la prenotazione con la data, il punto d'incontro al terminal
// e nave e orari già scritti nelle richieste speciali. Un mese per volta (chiusi all'inizio), oppure si cerca la nave.
const CRUISE_TOUR_BY_KIND = { full: 'cinque-terre', half: 'half-day', custom: 'tailored' };

function CruiseCallRow({ call, month }) {
  const { t, p } = useLang();
  const { ship, arr, dep, overnight, tour, iso } = call;
  const inPort = arr === null ? t('cruise.calTimesUnknown') : `${clock(arr)}–${clock(dep)}${overnight ? ` ${t('cruise.calNextDay')}` : ''}`;
  const suggested = tour ? `${clock(tour.from)}–${clock(tour.to)}` : t('cruise.calAsk');
  const tourName = tour ? t(tour.kind === 'full' ? 'cruise.calFull' : 'cruise.calHalf') : t('cruise.calTailored');
  const notes = `${t('cruise.calNoteShip')} ${ship}${arr === null ? '' : `, ${inPort}`}${tour ? ` · Tour: ${suggested}` : ''}`;
  return (
    <li className="grid grid-cols-[3.25rem_1fr_auto] sm:grid-cols-[4rem_1fr_auto] gap-x-3 items-center py-3 border-t border-slate-800">
      <div className="text-center leading-tight">
        <p className="text-lg sm:text-xl">{call.day}</p>
        <p className="text-[11px] text-slate-400">{t('cruise.calDays')[call.weekday]}{month ? ` · ${month}` : ''}</p>
      </div>
      <div className="min-w-0">
        <p className="text-[15px] sm:text-base leading-snug">{ship}</p>
        <p className="text-xs text-slate-400 mt-0.5">{arr === null ? inPort : `${t('cruise.calInPort')} ${inPort}`}</p>
      </div>
      <Link to={`${p(`/booking/${CRUISE_TOUR_BY_KIND[tour ? tour.kind : 'custom']}`)}?date=${iso}`} rel="nofollow"
        state={{ meet: 'cruise', notes }}
        aria-label={`${t('cruise.calRequest')}: ${ship}, ${call.day} ${t('cruise.calMonths')[Number(iso.slice(5, 7)) - 3]}`}
        className="sr-cal-link flex flex-col items-end justify-center text-right min-h-[44px] pl-2 text-amber-400">
        <span className="text-[15px] sm:text-base">{suggested} <span aria-hidden="true">→</span></span>
        <span className="text-[11px] text-slate-400">{tourName}</span>
      </Link>
    </li>
  );
}

function CruiseCalendar() {
  const { t } = useLang();
  const [query, setQuery] = useState('');
  const months = t('cruise.calMonths');
  const q = query.trim().toLowerCase();
  const found = q.length > 1 ? CRUISE_MONTHS.flatMap(m => m.calls.filter(c => c.ship.toLowerCase().includes(q))) : null;
  return (
    <section id="ships" className="max-w-4xl mx-auto px-4 mb-12 sm:mb-16 pt-10 sm:pt-12 border-t border-slate-800">
      <p className="text-amber-400 text-xs tracking-[0.3em] mb-3">{t('cruise.calKicker')}</p>
      <h2 className="text-xl sm:text-2xl mb-3">{t('cruise.calTitle')}</h2>
      <p className="text-slate-300 leading-relaxed mb-6">{t('cruise.calIntro')}</p>
      <label htmlFor="sr-ship" className="block text-sm text-slate-300 mb-2">{t('cruise.calSearch')}</label>
      <input id="sr-ship" type="text" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)}
        placeholder={t('cruise.calPlaceholder')}
        className="w-full px-4 py-3 mb-6 bg-slate-800 border border-slate-700 text-white focus:border-amber-400 focus:outline-none" />
      <div aria-live="polite">
        {found && (found.length > 0
          ? <ul className="bg-slate-900 border border-slate-800 px-4 pb-1 [&>li:first-child]:border-t-0">
              {found.map(c => <CruiseCallRow key={c.iso + c.ship} call={c} month={months[Number(c.iso.slice(5, 7)) - 3].slice(0, 3).toLowerCase()} />)}
            </ul>
          : <p className="bg-slate-900 border border-slate-800 p-4 text-slate-300">{t('cruise.calNotFound')}</p>)}
      </div>
      <div className={`sr-cal space-y-2 ${found ? 'hidden' : ''}`}>
        {CRUISE_MONTHS.map(({ month, calls }) => (
          <details key={month} className="bg-slate-900 border border-slate-800">
            <summary className="flex items-center justify-between gap-3 min-h-[52px] px-4 cursor-pointer list-none">
              <h3 className="text-base sm:text-lg">{months[month - 3]} {CRUISE_CALLS_YEAR}</h3>
              <span className="flex items-center gap-3 text-sm text-slate-400">
                {calls.length} {t('cruise.calCalls')} <ChevronDown className="w-4 h-4 text-amber-400" aria-hidden="true" />
              </span>
            </summary>
            <ul className="px-4 pb-1">
              {calls.map(c => <CruiseCallRow key={c.iso + c.ship} call={c} />)}
            </ul>
          </details>
        ))}
      </div>
      <p className="text-sm text-slate-400 leading-relaxed mt-5">{t('cruise.calDisclaimer')}</p>
    </section>
  );
}

const CRUISE_TOUR_IDS = ['half-day-choice', 'cinque-terre', 'golfo-poeti', 'custom'];

function CruisePage() {
  const { t, p, tr, lang } = useLang();
  const tourText = t('cruise.tourText');
  const steps = t('cruise.steps');
  const included = t('cruise.included');
  const tours = CRUISE_TOUR_IDS.map(id => initialTours.find(x => x.id === id)).filter(Boolean).map(tr);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Sea Runner", "item": lang === 'en' ? SITE_URL : absUrl('/', lang) },
      { "@type": "ListItem", "position": 2, "name": t('cruise.breadcrumb'), "item": absUrl('/shore-excursion', lang) }
    ]
  };
  const specs = [
    { Icon: MapPin, v: t('cruise.specWalkValue'), l: t('cruise.specWalkLabel'), n: t('cruise.specWalkNote') },
    { Icon: Users, v: t('cruise.specGuestsValue'), l: t('cruise.specGuestsLabel'), n: t('cruise.specGuestsNote') },
    { Icon: Anchor, v: t('cruise.specBackValue'), l: t('cruise.specBackLabel'), n: t('cruise.specBackNote') },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white" style={{ fontFamily: 'Georgia, serif' }}>
      <SEOMetadata
        title={t('cruise.seoTitle')}
        description={t('cruise.seoDescription')}
        path="/shore-excursion"
        image={`${SITE_URL}/cinque-terre.webp`}
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <SharedNav />

      {/* APERTURA: titolo, due righe e foto */}
      <section className="max-w-5xl mx-auto px-4 pt-10 sm:pt-16 pb-8 sm:pb-10">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] mb-3 sm:mb-4">{t('cruise.kicker')}</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl mb-4 leading-tight">{t('cruise.title')}</h1>
          <div className="w-20 sm:w-24 h-px bg-amber-400 mx-auto mb-5 sm:mb-6"></div>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed px-2">{t('cruise.intro')}</p>
        </div>
        <img
          src="/cinque-terre-1000.webp"
          srcSet="/cinque-terre-1000.webp 1000w, /cinque-terre.webp 1877w"
          sizes="(min-width: 1024px) 1000px, 100vw"
          alt={t('cruise.imageAlt')}
          className="sr-media w-full aspect-[16/9] object-cover border border-slate-800"
          loading="eager"
        />
      </section>

      {/* 3 CARD: a piedi dal terminal · ospiti · rientro */}
      <section className="max-w-5xl mx-auto px-4 mb-12 sm:mb-16">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {specs.map(({ Icon, v, l, n }) => (
            <div key={l} className="bg-slate-900 border border-slate-800 p-3 sm:p-6 text-center">
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 mx-auto mb-2 sm:mb-3" />
              <p className="text-[15px] sm:text-2xl mb-1 leading-tight">{v}</p>
              <p className="text-[9px] sm:text-xs text-slate-500 tracking-widest">{l}</p>
              <p className="text-[8px] sm:text-[10px] text-slate-400 tracking-wider mt-1 sm:mt-2">{n}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COME FUNZIONA: 4 passi */}
      <section className="max-w-4xl mx-auto px-4 mb-12 sm:mb-16">
        <p className="text-amber-400 text-xs tracking-[0.3em] mb-3">{t('cruise.howKicker')}</p>
        <h2 className="text-xl sm:text-2xl mb-6">{t('cruise.howTitle')}</h2>
        <ol className="space-y-4">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full border border-amber-400 text-amber-400 flex items-center justify-center text-sm">{i + 1}</span>
              <p className="text-slate-300 leading-relaxed pt-1">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <CruiseCalendar />

      {/* QUALE TOUR: card con link alle pagine dei tour */}
      <section className="max-w-5xl mx-auto px-4 mb-12 sm:mb-16 pt-10 sm:pt-12 border-t border-slate-800">
        <p className="text-amber-400 text-xs tracking-[0.3em] mb-3">{t('cruise.toursKicker')}</p>
        <h2 className="text-xl sm:text-2xl mb-6">{t('cruise.toursTitle')}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {tours.map(tour => (
            <Link key={tour.id} to={p(`/booking/${tour.slug}`)} state={{ meet: 'cruise' }}
              className="group bg-slate-900 border border-slate-800 hover:border-amber-400 transition flex flex-col">
              <img src={tour.cardImageSmall} alt={`${tour.imageTitle || tour.name}${t('tour.altSuffix')}`}
                className="w-full aspect-[16/9] object-cover" loading="lazy" />
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg sm:text-xl mb-1">{tour.name}</h3>
                <p className="text-amber-400/80 text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-3">{tour.duration}</p>
                <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-1">{tourText[tour.id]}</p>
                <span className="text-xs tracking-[0.2em] text-amber-400 group-hover:text-amber-300">{t('cruise.tourButton')}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SEMPRE INCLUSO */}
      <section className="max-w-4xl mx-auto px-4 mb-12 sm:mb-16">
        <p className="text-amber-400 text-xs tracking-[0.3em] mb-4">{t('cruise.includedKicker')}</p>
        <ul className="space-y-3">
          {included.map((s, i) => (
            <li key={i} className="flex gap-3 text-slate-300 leading-relaxed">
              <Check className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* GUIDE UTILI per chi arriva in crociera */}
      <section className="max-w-4xl mx-auto px-4 mb-12 sm:mb-16">
        <p className="text-amber-400 text-xs tracking-[0.3em] mb-4">{t('cruise.guidesKicker')}</p>
        <ul className="space-y-3">
          {guideLinks(CRUISE_GUIDES, lang, t).map(g => (
            <li key={g.to}>
              <Link to={g.to} className="text-slate-300 hover:text-amber-400 underline underline-offset-4 decoration-slate-600 transition">{g.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 mb-16">
        <div className="text-center border-t border-slate-800 pt-12">
          <p className="text-slate-400 mb-6">{t('cruise.ctaText')}</p>
          <Link to={p('/booking')} className="inline-block bg-amber-400 text-slate-950 px-8 py-4 tracking-[0.3em] text-sm hover:bg-amber-300 transition">
            {t('cruise.ctaButton')}
          </Link>
        </div>
      </section>

      <SharedFooter />
      <WhatsAppFloatingButton message={t('cruise.whatsapp')} />
    </div>
  );
}


// ============ LINK ALLE GUIDE PIÙ UTILI ============
// Google trova le guide soprattutto dai link delle pagine che conosce già (controllo del 22/12/2026: nessuna guida letta).
// slug inglese → stessa guida nella lingua della pagina; una guida che manca in quella lingua non viene mostrata.
const FOOTER_GUIDES = ['which-boat-tour-cinque-terre', 'portovenere-boat-tour', 'la-spezia-boat-tour', 'sunset-boat-tour-la-spezia', 'cinque-terre-day-trip-from-tuscany'];
const CRUISE_GUIDES = ['la-spezia-cruise-port-cinque-terre', 'which-boat-tour-cinque-terre', 'cinque-terre-boat-or-train', 'cinque-terre-with-kids'];
function guideLinks(slugs, lang, t) {
  return slugs
    .map(slug => ({ slug, guide: guideInLang(getGuide('en', slug), lang) }))
    .filter(x => x.guide)
    .map(x => ({ to: guidePath(lang, x.guide.slug), label: t(`guideLink.${x.slug}`) }));
}

// ============ FOOTER CONDIVISO ============
// telefono e Instagram del footer, cliccabili (usato da entrambi i footer: prenotazione e resto del sito)
// link nel piè di pagina: i 6 tour, la barca, le FAQ, email, WhatsApp e recensioni Google (analisi del 16/11, B9)
function FooterLinks() {
  const { t, p, tr, lang } = useLang();
  const cls = 'hover:text-amber-400 transition';
  return (
    <nav className="mt-5 text-[10px] text-slate-400 tracking-widest leading-loose" aria-label="Footer">
      <p className="sr-footer-row">
        {initialTours.map(tr).map(tour => (
          <Link key={tour.id} to={p(`/booking/${tour.slug}`)} className={cls}>{tour.name.toUpperCase()}</Link>
        ))}
      </p>
      <p className="sr-footer-row">
        <Link to={p('/boat')} className={cls}>{t('nav.boat').toUpperCase()}</Link>
        <Link to={p('/shore-excursion')} className={cls}>{t('footer.cruise')}</Link>
        <Link to={p('/about')} className={cls}>{t('about.footer')}</Link>
        {/* guide: link solo nelle lingue che hanno almeno una guida (src/guides/<lingua>/index.js) */}
        {hasGuideHub(lang) && <Link to={guidePath(lang)} className={cls}>{t('guides.footer')}</Link>}
        <Link to={p('/#faq')} className={cls}>{t('footer.faq')}</Link>
        <a href="mailto:searunnerprenotazioni@gmail.com" className={cls}>EMAIL</a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={cls}>WHATSAPP</a>
        <a href="https://share.google/6jVbuTak13P75aq2Y" target="_blank" rel="noopener noreferrer" className={cls}>{t('footer.reviews')}</a>
      </p>
      <p>
        {guideLinks(FOOTER_GUIDES, lang, t).map((g, i) => (
          <React.Fragment key={g.to}>
            {i > 0 && <span aria-hidden="true"> · </span>}
            <Link to={g.to} className={cls}>{g.label.toUpperCase()}</Link>
          </React.Fragment>
        ))}
      </p>
    </nav>
  );
}

function FooterContacts() {
  return (
    <p className="sr-footer-contacts text-slate-400 text-xs tracking-[0.3em]">
      <a href="tel:+393488289438" className="hover:text-amber-400 transition">+39 348 828 9438</a>
      {' • '}
      <a href="https://www.instagram.com/searunner_boat_tours/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition">@SEARUNNER_BOAT_TOURS</a>
    </p>
  );
}

function SharedFooter() {
  const { t, p } = useLang();
  return (
    <footer className="border-t border-slate-800 mt-20 py-10">
      <div className="max-w-7xl mx-auto px-4 text-center" style={{ fontFamily: 'Georgia, serif' }}>
        <div className="flex justify-center mb-4"><SeaRunnerLogoCompact size="md" /></div>
        <p className="text-slate-300 text-sm tracking-[0.2em] mb-2">SEA RUNNER</p>
        <p className="text-amber-400/70 text-[10px] tracking-[0.3em] mb-4">{t('footer.tagline')}</p>
        <FooterContacts />
        <p className="text-slate-400 text-[10px] tracking-[0.3em] mt-2">{t('footer.place')}</p>
          <FooterLinks />

        {/* info aziendali — d.lgs 70/2003 */}
        <div className="mt-6 pt-6 border-t border-slate-800/50">
          <p className="text-[10px] text-slate-400 tracking-wider leading-relaxed">
            M B di Bulgheresi Marco · Via Buonviaggio 152/A, La Spezia · P.IVA IT 01096850118
          </p>
          <div className="mt-3 flex items-center justify-center gap-4 text-[10px] text-slate-400 tracking-widest">
            <Link to={p('/privacy')} className="hover:text-amber-400 transition">{t('footer.privacy')}</Link>
            <span aria-hidden="true">·</span>
            {/* riapre il banner cookie per cambiare la scelta (linee guida Garante 2021) */}
            <button type="button" onClick={openCookieSettings} className="hover:text-amber-400 transition tracking-widest">{t('footer.cookieSettings')}</button>
          </div>
        </div>
      </div>
    </footer>
  );
}


// ============ PRIVACY POLICY PAGE (route /privacy, /it/privacy, /fr/privacy) ============
// informativa ex artt. 13-14 GDPR in inglese, italiano e francese: la lingua segue l'indirizzo (/it, /fr).
// se cambia qualcosa nel modo in cui il sito tratta i dati (nuovi fornitori, nuovi campi del modulo),
// aggiornare TUTTE E TRE le lingue e la data PRIVACY_LAST_UPDATED.
const PRIVACY_LAST_UPDATED = { en: 'October 2026', it: 'ottobre 2026', fr: 'octobre 2026' };

function PrivacyPage() {
  const { lang, t } = useLang();
  // L(inglese, italiano, francese) → il testo nella lingua della pagina
  const L = (en, it, fr) => (lang === 'it' ? it : lang === 'fr' ? fr : en);
  // in francese i due punti vogliono uno spazio prima (non divisibile, così non vanno a capo da soli)
  const C = lang === 'fr' ? '\u00a0:' : ':';

  const A = ({ href, children }) => <a href={href} className="text-amber-400 hover:underline">{children}</a>;
  const Ext = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline">{children}</a>;
  const B = ({ children }) => <strong className="text-white">{children}</strong>;
  const H2 = ({ children }) => <h2 className="text-xl sm:text-2xl text-white mb-3">{children}</h2>;
  const Basis = ({ children }) => <span className="text-slate-400 italic">{children}</span>;
  const mail = <A href="mailto:searunnerprenotazioni@gmail.com">searunnerprenotazioni@gmail.com</A>;
  const accept = t('cookie.accept');
  const decline = t('cookie.decline');
  const cookieLink = t('footer.cookieSettings');

  return (
    <div className="min-h-screen bg-slate-950 text-white" style={{ fontFamily: 'Georgia, serif' }}>
      <Helmet>
        <title>{L('Privacy Policy | Sea Runner', 'Informativa privacy | Sea Runner', 'Politique de confidentialité | Sea Runner')}</title>
        <meta name="description" content={L(
          'Sea Runner privacy policy: how we handle your personal data in compliance with the GDPR.',
          'Informativa privacy di Sea Runner: come trattiamo i tuoi dati personali nel rispetto del GDPR.',
          'Politique de confidentialité de Sea Runner : comment nous traitons vos données personnelles conformément au RGPD.')} />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={absUrl('/privacy', lang)} />
      </Helmet>
      <SharedNav />

      <section className="max-w-3xl mx-auto px-4 py-10 sm:py-16">
        <h1 className="text-3xl sm:text-4xl mb-3">{L('Privacy Policy', 'Informativa privacy', 'Politique de confidentialité')}</h1>
        <p className="text-slate-500 text-sm mb-10">{L('Last updated', 'Ultimo aggiornamento', 'Dernière mise à jour')}{C} {PRIVACY_LAST_UPDATED[lang] || PRIVACY_LAST_UPDATED.en}</p>

        <div className="space-y-8 text-slate-300 leading-relaxed">

          <section>
            <H2>{L('1. Data Controller', '1. Titolare del trattamento', '1. Responsable du traitement')}</H2>
            <div className="bg-slate-900 border border-slate-800 p-4 text-sm">
              <p><B>M B di Bulgheresi Marco</B> {L('(trading as "Sea Runner", also "Sea Runner 5 Terre Boat Tours")', '(marchio "Sea Runner", anche "Sea Runner 5 Terre Boat Tours")', '(sous le nom « Sea Runner », aussi « Sea Runner 5 Terre Boat Tours »)')}</p>
              <p>{L('VAT number', 'P.IVA', 'N° de TVA')}{C} IT 01096850118</p>
              <p>{L('Registered address', 'Sede legale', 'Siège social')}{C} Via Buonviaggio 152/A, La Spezia, Italy</p>
              <p>{L('Operational address (departures)', 'Sede operativa (partenze)', 'Adresse opérationnelle (départs)')}{C} Passeggiata Costantino Morin, Porto Mirabello, 19121 La Spezia, Italy</p>
              <p className="mt-2">{L('Email', 'Email', 'E-mail')}{C} {mail}</p>
              <p>{L('Phone', 'Telefono', 'Téléphone')}{C} <A href="tel:+393488289438">+39 348 828 9438</A></p>
              <p>PEC ({L('certified email', 'posta certificata', 'e-mail certifié')}){C} <A href="mailto:marco.bulgheresi@pec.it">marco.bulgheresi@pec.it</A></p>
            </div>
            <p className="mt-3 text-sm">{L(
              'We have not appointed a Data Protection Officer (DPO), as this is not required for our activity. For any privacy question, contact us at the addresses above.',
              'Non è stato nominato un Responsabile della protezione dei dati (DPO), perché non obbligatorio per la nostra attività. Per qualsiasi domanda sulla privacy scrivici agli indirizzi sopra.',
              "Nous n'avons pas désigné de délégué à la protection des données (DPO), car ce n'est pas obligatoire pour notre activité. Pour toute question relative à la vie privée, contactez-nous aux adresses ci-dessus.")}</p>
          </section>

          <section>
            <H2>{L('2. Data We Collect', '2. Quali dati trattiamo', '2. Données que nous collectons')}</H2>
            <p className="mb-3 text-sm">{L('When you send a quote request through our website, we collect:', 'Quando invii una richiesta di preventivo dal sito raccogliamo:', 'Lorsque vous envoyez une demande de devis via notre site, nous collectons :')}</p>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li><B>{L('Identification and contact data', 'Dati identificativi e di contatto', "Données d'identification et de contact")}</B>{C} {L('name, email address, phone number, preferred language', 'nome, email, telefono, lingua preferita', 'nom, adresse e-mail, numéro de téléphone, langue préférée')}</li>
              <li><B>{L('Request data', 'Dati della richiesta', 'Données de la demande')}</B>{C} {L('tour, date, time slot, number of guests, meeting point, notes', "tour, data, orario, numero di ospiti, punto d'incontro, note", 'excursion, date, créneau horaire, nombre de passagers, point de rendez-vous, remarques')}</li>
              <li><B>{L('Health data (optional)', 'Dati relativi alla salute (facoltativi)', 'Données de santé (facultatives)')}</B>{C} {L('food allergies/intolerances and reduced mobility, only if you choose to provide them', 'allergie/intolleranze alimentari e mobilità ridotta, solo se scegli di indicarli', 'allergies/intolérances alimentaires et mobilité réduite, uniquement si vous choisissez de les indiquer')}</li>
            </ul>
            <p className="mt-3 text-sm">{L(
              'If your request becomes a booking, we may ask for further data required for the contract and by law (for example address, place and date of birth).',
              'Se la richiesta diventa una prenotazione, possiamo chiederti altri dati necessari al contratto e alla normativa (ad esempio indirizzo, luogo e data di nascita).',
              "Si votre demande devient une réservation, nous pouvons vous demander d'autres données nécessaires au contrat et exigées par la loi (par exemple adresse, lieu et date de naissance).")}</p>
            <p className="mt-3 text-sm">{L(
              'Name, email, phone and request data are necessary to reply to you: without them we cannot handle your request. Health data is optional; if you do not provide it we will not be able to adapt the tour to any special needs. Browsing the website also involves the technical data described in sections 4 and 7.',
              'Nome, email, telefono e dati della richiesta sono necessari per risponderti: senza non possiamo gestire la richiesta. I dati sulla salute sono facoltativi; se non li fornisci non potremo adattare il tour a eventuali esigenze. Navigando il sito vengono inoltre trattati i dati tecnici descritti ai punti 4 e 7.',
              "Le nom, l'e-mail, le téléphone et les données de la demande sont nécessaires pour vous répondre : sans eux, nous ne pouvons pas traiter votre demande. Les données de santé sont facultatives ; si vous ne les fournissez pas, nous ne pourrons pas adapter l'excursion à d'éventuels besoins particuliers. La navigation sur le site implique également les données techniques décrites aux sections 4 et 7.")}</p>
          </section>

          <section>
            <H2>{L('3. Purposes and Legal Basis', '3. Finalità e basi giuridiche', '3. Finalités et bases juridiques')}</H2>
            <ul className="list-disc pl-6 space-y-2 text-sm">
              <li><B>{L('Handling your request and booking', 'Gestire la richiesta e la prenotazione', 'Gestion de votre demande et de votre réservation')}</B> — {L('replying to you, checking availability, preparing and running the tour.', 'risponderti, verificare la disponibilità, preparare e svolgere il tour.', "vous répondre, vérifier les disponibilités, préparer et réaliser l'excursion.")} <Basis>{L('Legal basis: pre-contractual steps and performance of a contract (GDPR art. 6.1.b).', 'Base giuridica: misure precontrattuali ed esecuzione del contratto (art. 6.1.b GDPR).', 'Base juridique : mesures précontractuelles et exécution du contrat (art. 6.1.b RGPD).')}</Basis></li>
              <li><B>{L('Safety and comfort on board', 'Sicurezza e comfort a bordo', 'Sécurité et confort à bord')}</B> — {L('using allergy and mobility information only for this purpose.', 'usare le informazioni su allergie e mobilità solo per questo scopo.', 'utiliser les informations sur les allergies et la mobilité uniquement à cette fin.')} <Basis>{L('Legal basis: your explicit consent (GDPR art. 9.2.a), which you can withdraw at any time.', 'Base giuridica: il tuo consenso esplicito (art. 9.2.a GDPR), che puoi revocare in qualsiasi momento.', 'Base juridique : votre consentement explicite (art. 9.2.a RGPD), que vous pouvez retirer à tout moment.')}</Basis></li>
              <li><B>{L('Legal obligations', 'Obblighi di legge', 'Obligations légales')}</B> — {L('tax, accounting and maritime law requirements.', 'adempimenti fiscali, contabili e della normativa nautica.', 'obligations fiscales, comptables et de droit maritime.')} <Basis>{L('Legal basis: legal obligation (GDPR art. 6.1.c).', 'Base giuridica: obbligo legale (art. 6.1.c GDPR).', 'Base juridique : obligation légale (art. 6.1.c RGPD).')}</Basis></li>
              <li><B>{L('Website operation and security', 'Funzionamento e sicurezza del sito', 'Fonctionnement et sécurité du site')}</B> — {L('technical server logs and technical cookies.', 'log tecnici del server e cookie tecnici.', 'journaux techniques du serveur et cookies techniques.')} <Basis>{L('Legal basis: legitimate interest in a working and secure website (GDPR art. 6.1.f).', 'Base giuridica: legittimo interesse a un sito funzionante e sicuro (art. 6.1.f GDPR).', 'Base juridique : intérêt légitime à disposer d\'un site fonctionnel et sécurisé (art. 6.1.f RGPD).')}</Basis></li>
              <li><B>{L('Visit statistics', 'Statistiche di visita', 'Statistiques de visite')}</B> — {L('Google Analytics, only if you accept analytics cookies.', 'Google Analytics, solo se accetti i cookie analitici.', 'Google Analytics, uniquement si vous acceptez les cookies analytiques.')} <Basis>{L('Legal basis: your consent (GDPR art. 6.1.a).', 'Base giuridica: il tuo consenso (art. 6.1.a GDPR).', 'Base juridique : votre consentement (art. 6.1.a RGPD).')}</Basis></li>
            </ul>
            <p className="mt-3 text-sm">{L(
              'We do not use your data for advertising or profiling, we do not sell it, and we do not make automated decisions about you.',
              'Non usiamo i tuoi dati per pubblicità o profilazione, non li vendiamo e non prendiamo decisioni automatizzate che ti riguardano.',
              "Nous n'utilisons pas vos données à des fins publicitaires ou de profilage, nous ne les vendons pas et nous ne prenons aucune décision automatisée vous concernant.")}</p>
          </section>

          <section>
            <H2>{L('4. Service Providers and Transfers Outside the EU', "4. Fornitori di servizi e trasferimenti fuori dall'UE", "4. Prestataires et transferts hors de l'UE")}</H2>
            <p className="mb-3 text-sm">{L(
              'Your data is handled by us (the controller and our authorised staff) and by the following providers, acting as processors on our behalf or, where stated, as independent controllers:',
              'I dati sono trattati da noi (il titolare e i nostri collaboratori autorizzati) e dai seguenti fornitori, che agiscono come responsabili del trattamento per nostro conto o, dove indicato, come titolari autonomi:',
              'Vos données sont traitées par nous (le responsable du traitement et notre personnel autorisé) et par les prestataires suivants, agissant en tant que sous-traitants pour notre compte ou, lorsque cela est indiqué, en tant que responsables indépendants :')}</p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
              <li><B>Web3Forms</B> (Web3Creative, {L('India', 'India', 'Inde')}) — {L(
                'delivers the requests sent through the form to our email inbox (all form fields). Safeguards: EU Commission standard contractual clauses.',
                'consegna alla nostra casella email le richieste inviate dal modulo (tutti i campi del modulo). Garanzie: clausole contrattuali standard della Commissione UE.',
                'achemine vers notre boîte e-mail les demandes envoyées via le formulaire (tous les champs du formulaire). Garanties : clauses contractuelles types de la Commission européenne.')}</li>
              <li><B>Supabase</B> (Supabase Pte. Ltd., {L('Singapore', 'Singapore', 'Singapour')}, {L('with support from Supabase Inc., USA', 'con supporto di Supabase Inc., USA', 'avec le support de Supabase Inc., États-Unis')}) — {L(
                'database storing a copy of the requests (all form fields) and our availability and price settings; the database is hosted in the EU (Ireland) and is accessible only to our staff. Safeguards for any access from outside the EU: standard contractual clauses.',
                "database che conserva una copia delle richieste (tutti i campi del modulo) e le nostre impostazioni di disponibilità e prezzi; il database si trova nell'UE (Irlanda) ed è accessibile solo al nostro personale. Garanzie per eventuali accessi da fuori UE: clausole contrattuali standard.",
                "base de données conservant une copie des demandes (tous les champs du formulaire) et nos réglages de disponibilités et de prix ; elle est hébergée dans l'UE (Irlande) et accessible uniquement à notre personnel. Garanties pour tout accès depuis l'extérieur de l'UE : clauses contractuelles types.")}</li>
              <li><B>Google Workspace</B> (Gmail, Calendar, {L('Sheets, Drive', 'Fogli, Drive', 'Sheets, Drive')} — Google Ireland Ltd., {L('with processing also in the USA', 'con trattamenti anche negli USA', 'avec des traitements également aux États-Unis')}) — {L(
                'internal use: receiving emails, keeping our booking records, preparing contracts, managing the tour calendar. The public calendar read by the website shows only busy time slots, never customer details. Safeguards: EU-US Data Privacy Framework and standard contractual clauses.',
                'uso interno: ricevere le email, tenere il registro delle prenotazioni, preparare i contratti, gestire il calendario dei tour. Il calendario pubblico letto dal sito mostra solo gli orari occupati, mai i dati dei clienti. Garanzie: EU-US Data Privacy Framework e clausole contrattuali standard.',
                "usage interne : réception des e-mails, registre des réservations, préparation des contrats, gestion du calendrier des excursions. Le calendrier public lu par le site n'affiche que les créneaux occupés, jamais les données des clients. Garanties : EU-US Data Privacy Framework et clauses contractuelles types.")}</li>
              <li><B>Vercel</B> (Vercel Inc., {L('USA', 'USA', 'États-Unis')}) — {L(
                'hosts the website; processes technical browsing data (IP address, browser, time of visit) in server logs. Safeguards: EU-US Data Privacy Framework.',
                'ospita il sito; tratta i dati tecnici di navigazione (indirizzo IP, browser, data e ora delle visite) nei log del server. Garanzie: EU-US Data Privacy Framework.',
                "héberge le site ; traite les données techniques de navigation (adresse IP, navigateur, heure de la visite) dans les journaux du serveur. Garanties : EU-US Data Privacy Framework.")}</li>
              <li><B>Google Analytics</B> (Google Ireland Ltd., {L('with processing also in the USA', 'con trattamenti anche negli USA', 'avec des traitements également aux États-Unis')}) — {L(
                'only with your consent: statistics on how the website is used (pages viewed, device, browser, approximate area). Safeguards: EU-US Data Privacy Framework.',
                'solo con il tuo consenso: statistiche su come viene usato il sito (pagine viste, dispositivo, browser, area geografica approssimativa). Garanzie: EU-US Data Privacy Framework.',
                'uniquement avec votre consentement : statistiques sur l\'utilisation du site (pages vues, appareil, navigateur, zone géographique approximative). Garanties : EU-US Data Privacy Framework.')}</li>
              <li><B>WhatsApp</B> (WhatsApp Ireland Ltd.) — {L(
                'only if you choose to message us with the WhatsApp button: in that case WhatsApp processes the data as an independent controller, under its own privacy policy.',
                'solo se scegli di scriverci con il pulsante WhatsApp: in quel caso WhatsApp tratta i dati come titolare autonomo, secondo la propria informativa.',
                'uniquement si vous choisissez de nous écrire avec le bouton WhatsApp : dans ce cas, WhatsApp traite les données en tant que responsable indépendant, selon sa propre politique de confidentialité.')}</li>
            </ul>
            <p className="mt-3 text-sm">{L(
              'Data may also be disclosed to advisers (e.g. our accountant) and authorities where required by law. You can ask us for a copy of the transfer safeguards by writing to the addresses in section 1.',
              'I dati possono inoltre essere comunicati a consulenti (es. commercialista) e autorità, quando richiesto dalla legge. Puoi chiederci copia delle garanzie per i trasferimenti scrivendo agli indirizzi del punto 1.',
              "Les données peuvent également être communiquées à des conseillers (par ex. notre expert-comptable) et aux autorités lorsque la loi l'exige. Vous pouvez nous demander une copie des garanties applicables aux transferts en écrivant aux adresses de la section 1.")}</p>
          </section>

          <section>
            <H2>{L('5. How Long We Keep Your Data', '5. Per quanto tempo conserviamo i dati', '5. Durée de conservation')}</H2>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li><B>{L('Requests that do not become bookings', 'Richieste che non diventano prenotazioni', 'Demandes qui ne deviennent pas des réservations')}</B>{C} {L('up to 12 months, then we delete them.', 'al massimo 12 mesi, poi le cancelliamo.', "jusqu'à 12 mois, puis nous les supprimons.")}</li>
              <li><B>{L('Confirmed bookings', 'Prenotazioni confermate', 'Réservations confirmées')}</B>{C} {L('up to 10 years, as required by Italian tax and civil law (art. 2220 Civil Code).', 'fino a 10 anni, come richiesto dalla normativa fiscale e civilistica (art. 2220 c.c.).', "jusqu'à 10 ans, comme l'exige le droit fiscal et civil italien (art. 2220 du Code civil).")}</li>
              <li><B>{L('Health data', 'Dati sulla salute', 'Données de santé')}</B>{C} {L('only for as long as needed for the tour; we delete it after the tour, or earlier if you withdraw your consent.', 'solo per il tempo necessario al tour; dopo il tour li cancelliamo, oppure prima se revochi il consenso.', "uniquement le temps nécessaire à l'excursion ; nous les supprimons après l'excursion, ou plus tôt si vous retirez votre consentement.")}</li>
              <li><B>{L('Technical data and statistics', 'Dati tecnici e statistiche', 'Données techniques et statistiques')}</B>{C} {L("server logs according to Vercel's technical retention; Google Analytics data for up to 14 months.", 'log del server secondo i tempi tecnici di Vercel; dati di Google Analytics al massimo 14 mesi.', "journaux du serveur selon la durée technique de Vercel ; données Google Analytics jusqu'à 14 mois.")}</li>
            </ul>
          </section>

          <section>
            <H2>{L('6. Your Rights', '6. I tuoi diritti', '6. Vos droits')}</H2>
            <p className="mb-3 text-sm">{L('Under the GDPR you can at any time:', 'In base al GDPR puoi in qualsiasi momento:', 'Conformément au RGPD, vous pouvez à tout moment :')}</p>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li>{L('access your data (art. 15)', 'accedere ai tuoi dati (art. 15)', 'accéder à vos données (art. 15)')}</li>
              <li>{L('have it corrected (art. 16)', 'farli correggere (art. 16)', 'les faire rectifier (art. 16)')}</li>
              <li>{L('have it erased (art. 17)', 'farli cancellare (art. 17)', 'les faire effacer (art. 17)')}</li>
              <li>{L('restrict its processing (art. 18)', 'limitarne il trattamento (art. 18)', 'en limiter le traitement (art. 18)')}</li>
              <li>{L('receive it in a portable format (art. 20)', 'riceverli in formato portabile (art. 20)', 'les recevoir dans un format portable (art. 20)')}</li>
              <li>{L('object to processing based on legitimate interest (art. 21)', 'opporti al trattamento basato sul legittimo interesse (art. 21)', "vous opposer au traitement fondé sur l'intérêt légitime (art. 21)")}</li>
              <li>{L('withdraw any consent you gave (health data, analytics cookies), without affecting processing carried out before (art. 7.3)', 'revocare i consensi che hai dato (dati sulla salute, cookie analitici), senza conseguenze sul trattamento già avvenuto (art. 7.3)', 'retirer les consentements donnés (données de santé, cookies analytiques), sans incidence sur les traitements déjà effectués (art. 7.3)')}</li>
            </ul>
            <p className="mt-3 text-sm">{L(
              <>To exercise them, write to {mail} or to the certified email (PEC) in section 1. We reply within one month.</>,
              <>Per esercitarli scrivi a {mail} o alla PEC del punto 1. Rispondiamo entro un mese.</>,
              <>Pour les exercer, écrivez à {mail} ou à l'e-mail certifié (PEC) de la section 1. Nous répondons dans un délai d'un mois.</>)}</p>
          </section>

          <section>
            <H2>{L('7. Cookies and Browser Storage', '7. Cookie e memoria del browser', '7. Cookies et stockage du navigateur')}</H2>
            <ul className="list-disc pl-6 space-y-2 text-sm">
              <li><B>{L('Technical (always on, no consent needed)', 'Tecnici (sempre attivi, non richiedono consenso)', 'Techniques (toujours actifs, sans consentement)')}</B>{C} {L(
                'your cookie choice, saved in your browser storage (key "sr-cookie-consent"); for staff logging in to the reserved area only, the login token.',
                'la tua scelta sui cookie, salvata nella memoria del browser (chiave "sr-cookie-consent"); per il solo personale che entra nell\'Area riservata, il codice di accesso.',
                'votre choix concernant les cookies, enregistré dans le stockage du navigateur (clé « sr-cookie-consent ») ; pour le seul personnel qui se connecte à l\'espace réservé, le jeton de connexion.')}</li>
              <li><B>{L('Analytics (only with your consent)', 'Analitici (solo con il tuo consenso)', 'Analytiques (uniquement avec votre consentement)')}</B>{C} {L(
                `Google Analytics cookies (_ga, _ga_*). They are not loaded until you click "${accept}" on the banner, and never if you click "${decline}".`,
                `cookie di Google Analytics (_ga, _ga_*). Non vengono caricati finché non clicchi "${accept}" nel banner e non vengono mai caricati se clicchi "${decline}".`,
                `cookies Google Analytics (_ga, _ga_*). Ils ne sont chargés que si vous cliquez sur « ${accept} » dans le bandeau, et jamais si vous cliquez sur « ${decline} ».`)}</li>
            </ul>
            <p className="mt-3 text-sm">{L(
              `We do not use advertising or profiling cookies. You can change your choice at any time with the "${cookieLink}" link at the bottom of every page.`,
              `Non usiamo cookie pubblicitari o di profilazione. Puoi cambiare la tua scelta in qualsiasi momento con il link "${cookieLink}" in fondo a ogni pagina.`,
              `Nous n'utilisons pas de cookies publicitaires ou de profilage. Vous pouvez modifier votre choix à tout moment avec le lien « ${cookieLink} » en bas de chaque page.`)}</p>
            <p className="mt-3"><button type="button" onClick={openCookieSettings} className="text-sm text-amber-400 hover:underline">{L('Open cookie settings', 'Apri le impostazioni dei cookie', 'Ouvrir les paramètres des cookies')}</button></p>
          </section>

          <section>
            <H2>{L('8. Complaints', '8. Reclamo al Garante', '8. Réclamation')}</H2>
            <p className="text-sm">{L(
              'If you believe your data is processed unlawfully, you can lodge a complaint with the Italian Data Protection Authority (or with the authority of the EU country where you live):',
              "Se ritieni che i tuoi dati siano trattati in modo non conforme, puoi presentare reclamo al Garante per la protezione dei dati personali (o all'autorità del Paese UE in cui vivi):",
              "Si vous estimez que vos données sont traitées de manière illicite, vous pouvez introduire une réclamation auprès de l'autorité italienne de protection des données (ou auprès de l'autorité du pays de l'UE où vous résidez, par exemple la CNIL en France) :")}</p>
            <div className="bg-slate-900 border border-slate-800 p-4 mt-3 text-sm">
              <p>Garante per la protezione dei dati personali</p>
              <p>Piazza Venezia 11, 00187 Roma, Italy</p>
              <p><Ext href="https://www.garanteprivacy.it">www.garanteprivacy.it</Ext></p>
            </div>
          </section>

          <section>
            <H2>{L('9. Changes', '9. Modifiche', '9. Modifications')}</H2>
            <p className="text-sm">{L(
              'We may update this policy; the date of the latest version is shown at the top. This policy is provided under articles 13 and 14 of Regulation (EU) 2016/679 (GDPR) and Italian Legislative Decree 196/2003.',
              "Possiamo aggiornare questa informativa; la data dell'ultima versione è indicata in alto. Questa informativa è resa ai sensi degli artt. 13 e 14 del Regolamento UE 2016/679 (GDPR) e del D.Lgs. 196/2003.",
              'Nous pouvons mettre à jour cette politique ; la date de la dernière version est indiquée en haut de la page. Cette politique est fournie en application des articles 13 et 14 du Règlement (UE) 2016/679 (RGPD) et du décret législatif italien 196/2003.')}</p>
          </section>

        </div>
      </section>

      <SharedFooter />
    </div>
  );
}


// ============ COOKIE BANNER + GOOGLE ANALYTICS (con consenso GDPR) ============
// Google Analytics viene caricato SOLO se l'utente accetta i cookie.
// Prima del consenso non parte nessun tracciamento (niente cookie, niente dati).
// La scelta viene memorizzata: chi ha già accettato non rivede il banner.
const GA_MEASUREMENT_ID = 'G-D1LWJXKQ2P';

// carica lo script ufficiale di Google Analytics, una sola volta, dopo il consenso
function loadGoogleAnalytics() {
  if (typeof window === 'undefined' || window.__gaLoaded) return; // evita doppio caricamento
  window.__gaLoaded = true;

  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = gtag;

  // consenso concesso dall'utente → attiva la memorizzazione analitica
  gtag('consent', 'update', { analytics_storage: 'granted' });

  // inietta lo script gtag.js
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(s);

  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);
}

// riapre il banner cookie (link "Cookie settings" nel footer) per cambiare la scelta in qualsiasi momento
function openCookieSettings() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('sr-open-cookie-settings'));
}

// cancella i cookie di Google Analytics (_ga, _ga_XXXX) quando l'utente revoca il consenso
function clearAnalyticsCookies() {
  if (typeof document === 'undefined') return;
  const host = window.location.hostname;
  const domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
  document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => n === '_ga' || n.startsWith('_ga_') || n === '_gid').forEach(name => {
    domains.forEach(d => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`;
    });
  });
}

function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const { t, p } = useLang();

  // link "Cookie settings" nel footer → mostra di nuovo il banner
  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener('sr-open-cookie-settings', open);
    return () => window.removeEventListener('sr-open-cookie-settings', open);
  }, []);

  useEffect(() => {
    // PRIMA di tutto: per default il tracciamento è NEGATO (GDPR / Consent Mode v2).
    // Così, finché l'utente non accetta, nulla viene memorizzato.
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      function gtag(){ window.dataLayer.push(arguments); }
      if (!window.__gaConsentDefault) {
        window.__gaConsentDefault = true;
        gtag('consent', 'default', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied'
        });
      }
    }

    let choice = null;
    try { choice = localStorage.getItem('sr-cookie-consent'); } catch {}
    if (choice === 'accepted') {
      // l'utente aveva già accettato in una visita precedente: carica Analytics
      loadGoogleAnalytics();
    } else if (!choice) {
      // nessuna scelta ancora fatta: mostra il banner
      setVisible(true);
    }
    // se 'declined' → non carichiamo nulla e non mostriamo il banner
  }, []);

  const save = (value) => {
    try { localStorage.setItem('sr-cookie-consent', value); } catch {}
    if (value === 'accepted') loadGoogleAnalytics();
    if (value === 'declined' && window.__gaLoaded) {
      // consenso revocato dopo averlo dato: blocca Analytics, cancella i suoi cookie
      // e ricarica la pagina, così lo script di Google non resta attivo
      if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
      clearAnalyticsCookies();
      window.location.reload();
      return;
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="sr-cookie fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 border-t border-slate-800 backdrop-blur"
      style={{ fontFamily: 'Georgia, serif' }}>
      {/* su telefono: testo breve centrato e pulsanti uguali; il pulsante WhatsApp sale sopra l'avviso (apple.css) */}
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed flex-1 text-center sm:text-left">
          <span className="sm:hidden">{t('cookie.short')}<Link to={p('/privacy')} className="text-amber-400 hover:underline">{t('cookie.privacyLink')}</Link></span>
          <span className="hidden sm:inline">{t('cookie.long1')}<Link to={p('/privacy')} className="text-amber-400 hover:underline">{t('cookie.privacyLink')}</Link>{t('cookie.long2')}</span>
        </p>
        {/* i due pulsanti hanno lo stesso aspetto: rifiutare deve essere facile e visibile quanto accettare (Garante 2021) */}
        <div className="flex gap-2 flex-shrink-0 w-full sm:w-auto">
          <button onClick={() => save('declined')}
            className="flex-1 basis-0 sm:basis-auto sm:flex-initial px-3 sm:px-5 py-2 text-xs tracking-widest text-white border border-slate-400 hover:border-amber-400 hover:text-amber-400 transition">
            {t('cookie.decline')}
          </button>
          <button onClick={() => save('accepted')}
            className="flex-1 basis-0 sm:basis-auto sm:flex-initial px-3 sm:px-5 py-2 text-xs tracking-widest text-white border border-slate-400 hover:border-amber-400 hover:text-amber-400 transition">
            {t('cookie.accept')}
          </button>
        </div>
      </div>
    </div>
  );
}


// ============ ROOT APP CON ROUTER ============

// ============ PAGINA NON TROVATA (404) ============
// mostrata per gli indirizzi che non esistono. Vercel restituisce anche il codice 404 vero (vedi vercel.json + vite.config.js, che crea dist/404.html)
function NotFoundPage() {
  const { t, p } = useLang();
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col" style={{ fontFamily: 'Georgia, serif' }}>
      <Helmet>
        <title>{t('notFound.metaTitle')}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <SharedNav />
      <div className="flex-1 flex items-center justify-center px-4 py-24">
        <div className="text-center max-w-lg">
          <p className="text-amber-400 text-xs tracking-[0.4em] mb-3">404</p>
          <h1 className="text-4xl sm:text-5xl mb-4">{t('notFound.title')}</h1>
          <div className="w-24 h-px bg-amber-400 mx-auto mb-6"></div>
          <p className="text-slate-300 mb-8">{t('notFound.text')}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={p('/')} className="px-6 py-3 border border-slate-600 text-sm tracking-widest hover:border-amber-400 transition">{t('notFound.home')}</Link>
            <Link to={p('/booking')} className="px-6 py-3 bg-amber-400 text-slate-950 text-sm tracking-widest hover:bg-amber-300 transition">{t('notFound.tours')}</Link>
          </div>
        </div>
      </div>
      <SharedFooter />
    </div>
  );
}

// resetta lo scroll in cima ogni volta che cambia l'url — altrimenti react router
// mantiene la posizione di scroll della pagina precedente e il cliente atterra a metà pagina.
// se c'è un hash (#faq) invece, scrolla all'elemento corrispondente.
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // aspetta che il DOM si aggiorni poi scrolla all'elemento
      setTimeout(() => {
        const el = document.getElementById(hash.replace('#', ''));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'instant' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

// imposta <html lang="…"> su ogni pagina in base alla lingua dell'indirizzo
function HtmlLang() {
  const { htmlLang } = useLang();
  return <Helmet><html lang={htmlLang} /></Helmet>;
}

// contenuto interno dell'app, indipendente dal tipo di router.
// così lo stesso blocco di route funziona sia col BrowserRouter (browser)
// sia col StaticRouter (durante il prerender in fase di build).
// helmetContext: usato solo dal prerender per leggere titolo e meta della pagina; nel browser non serve.
function AppRoutes({ helmetContext } = {}) {
  return (
    <HelmetProvider context={helmetContext}>
      {/* meta tag globale per la verifica di Google Search Console.
          presente su ogni pagina del dominio così google riesce sempre a verificare la proprietà. */}
      <Helmet>
        <meta name="google-site-verification" content="zpjKX-1DmcXTbp_XSXR0ilbmUl4t5G3SIlHYlPLoONQ" />
      </Helmet>
      <ScrollToTop />
      <HtmlLang />
      {/* <main>: contenitore principale della pagina (accessibilità / struttura HTML), non cambia la grafica */}
      <main>
      <Routes>
        {/* stesse pagine per ogni lingua: inglese senza prefisso, italiano sotto /it (francese in futuro sotto /fr).
            ricordarsi di aggiungere i nuovi indirizzi anche in vercel.json */}
        {LANG_CODES.map(code => {
          const pre = LANGS[code].prefix;
          return (
            <React.Fragment key={code}>
              <Route path={pre || '/'} element={<HomePage />} />
              {langHasPage(code, '/boat') && <Route path={`${pre}/boat`} element={<BoatPage />} />}
              {langHasPage(code, '/about') && <Route path={`${pre}/about`} element={<AboutPage />} />}
              {langHasPage(code, '/prices') && <Route path={`${pre}/prices`} element={<PricesPage />} />}
              <Route path={`${pre}/shore-excursion`} element={<CruisePage />} />
              <Route path={`${pre}/booking`} element={<BookingApp />} />
              <Route path={`${pre}/booking/thank-you`} element={<BookingApp />} />
              <Route path={`${pre}/booking/:slug`} element={<BookingApp />} />
              {langHasPage(code, '/privacy') && <Route path={`${pre}/privacy`} element={<PrivacyPage />} />}
            </React.Fragment>
          );
        })}
        {/* guide: /guides (en), /it/guide, /fr/guides — vedi src/guides/paths.js.
            Una lingua senza guide mostra "pagina non trovata" (le pagine controllano da sole). */}
        {LANG_CODES.filter(code => GUIDE_BASE[code]).map(code => (
          <React.Fragment key={`guides-${code}`}>
            <Route path={GUIDE_BASE[code]} element={<GuidesIndexPage />} />
            <Route path={`${GUIDE_BASE[code]}/:slug`} element={<GuidePage />} />
          </React.Fragment>
        ))}
        {/* indirizzi inesistenti: pagina "non trovata" (prima mostravano la home) */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </main>
      {/* cookie banner visibile fino a scelta esplicita */}
      <CookieBanner />
    </HelmetProvider>
  );
}

export default function SeaRunnerApp() {
  // nel browser usiamo BrowserRouter; durante il prerender (nessun window)
  // l'entry di build monterà invece lo StaticRouter, quindi qui ci basta il browser.
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

// esportiamo i pezzi che servono all'entry di prerender (vedi src/main.jsx):
// AppRoutes (l'app senza router) così l'entry di build può avvolgerla nello StaticRouter.
export { AppRoutes };
// usati dalle pagine delle guide (src/guides/GuidePages.jsx)
export { SEOMetadata, SharedNav, SharedFooter, WhatsAppFloatingButton, WhatsAppIcon, whatsappLink, initialTours, tourImageAlt, NotFoundPage, SITE_URL, SITE_NAME };
