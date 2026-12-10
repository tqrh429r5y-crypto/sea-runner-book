// ============ PAGINE DELLE GUIDE ============
// Elenco: /guides (en), /it/guide (it), /fr/guides (fr) · Guida: <elenco>/<slug nella lingua>
// I testi degli articoli stanno nei file JSON di src/guides/<lingua>/ (uno per guida);
// i testi dell'interfaccia (In breve, FAQ, pulsanti...) in src/i18n/<lingua>.js, chiavi 'guides.*'.
// Servono per Google / ricerche AI e portano il lettore al tour giusto.
import React, { useEffect, useRef, useState } from 'react';
import './guides.css';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Clock, ChevronDown, ChevronRight, Lightbulb, ArrowRight, Users, Calendar, Anchor, Star, Check } from 'lucide-react';
import {
  SEOMetadata, SharedNav, SharedFooter, WhatsAppFloatingButton, WhatsAppIcon, whatsappLink,
  initialTours, NotFoundPage, SITE_URL, SITE_NAME,
} from '../App.jsx';
import { useLang, LANGS, getLangFromPath } from '../i18n/index.js';
import {
  getGuides, getGuide, getLoadedGuide, loadGuide, guideImage, guideHeroKey, guideOgImage, imageAlt, guideKey,
  guideInLang, guideVersions, resolveGuide, hasGuides, guidePath, parseGuidePath, planGuidePhotos, imageCaption,
  TOUR_PATHS, formatGuideDate, plainText, GUIDE_LANGS,
} from './index.js';

const SERIF = { fontFamily: 'Georgia, serif' };
// @id dell'azienda e dei tour: definiti nei dati strutturati della home e delle pagine tour (stesso indirizzo = stessa "cosa")
const businessId = () => `${SITE_URL}/#business`;
const tripId = (tourId) => `${SITE_URL}${TOUR_PATHS[tourId] || '/booking'}#trip`;
// funzione (non costante): App.jsx e questo file si importano a vicenda, SITE_URL è pronto solo quando la pagina viene disegnata
const publisher = () => ({
  '@type': 'Organization',
  '@id': businessId(),
  name: SITE_NAME,
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.webp`, width: 400, height: 140 },
});
const abs = (path) => `${SITE_URL}${path}`;
const linkCls = 'text-amber-300 underline decoration-amber-300/40 underline-offset-[3px] hover:decoration-amber-300';

// ---------- foto (versione piccola nel srcSet dove esiste) ----------
function GuideImg({ imageKey, lang, sizes, eager = false, className = '', alt }) {
  const img = guideImage(imageKey);
  const srcSet = img.small ? `${img.small} ${img.smallW}w, ${img.src} ${img.w}w` : undefined;
  return (
    <img src={img.small || img.src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} alt={alt ?? imageAlt(imageKey, lang)}
      width={img.w} height={img.h} className={`bg-slate-800 ${className}`} style={img.pos ? { objectPosition: img.pos } : undefined}
      loading={eager ? 'eager' : 'lazy'} decoding={eager ? undefined : 'async'}
      {...(eager ? { fetchpriority: 'high' } : {})} />
  );
}

// ---------- testo con **grassetto** e [link](...) ----------
// link interni con react-router (indirizzi senza /it o /fr → nella lingua della pagina);
// link a una guida → la stessa guida nella lingua della pagina, se tradotta; se la guida non esiste: testo normale.
// esterni in una nuova scheda. plain = niente link (dentro un riquadro che è già un link: mai link dentro link).
function SmartLink({ href, children, plain }) {
  const { lang, p } = useLang();
  if (plain) return <>{children}</>;
  const gp = href.startsWith('/') ? parseGuidePath(href) : null;
  if (gp) {
    if (!gp.slug) return hasGuides(lang) ? <Link to={guidePath(lang)} className={linkCls}>{children}</Link>
      : <Link to={guidePath(gp.lang)} className={linkCls}>{children}</Link>;
    const here = resolveGuide(lang, gp.slug);
    const orig = getGuide(gp.lang, gp.slug) || resolveGuide(gp.lang, gp.slug);
    const target = here || orig;
    if (!target) return <>{children}</>;
    const hash = href.match(/#.*$/)?.[0] || '';
    return <Link to={guidePath(target.lang, target.slug) + hash} className={linkCls}>{children}</Link>;
  }
  if (href.startsWith('/')) {
    const to = getLangFromPath(href) === 'en' && lang !== 'en' ? p(href) : href;
    return <Link to={to} className={linkCls}>{children}</Link>;
  }
  if (href.startsWith('#')) return <a href={href} className={linkCls}>{children}</a>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={linkCls}>{children}</a>;
}

const INLINE_RE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
function Rich({ text = '', plain = false }) {
  const out = [];
  let last = 0, m, k = 0;
  const re = new RegExp(INLINE_RE.source, 'g');
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<strong key={k++} className="text-white font-semibold"><RichLinks text={m[1]} plain={plain} /></strong>);
    else out.push(<SmartLink key={k++} href={m[3]} plain={plain}>{m[2]}</SmartLink>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
// link dentro un grassetto
function RichLinks({ text, plain }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0, m, k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(<SmartLink key={k++} href={m[2]} plain={plain}>{m[1]}</SmartLink>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

// ---------- stile comune (vedi src/apple.css e src/guides/guides.css) ----------
// pillole: stesse classi dei pulsanti della home (apple.css le arrotonda, aggiunge ombra, molla e 44 px)
const BTN = 'inline-flex items-center justify-center gap-2 text-center sm:whitespace-nowrap px-6 sm:px-7 py-3.5 text-[12px] sm:text-[13px] tracking-[0.2em] uppercase leading-snug transition';
const BTN_PRIMARY = `${BTN} bg-amber-400 text-slate-950 hover:bg-amber-300`;
const BTN_WA = `${BTN} bg-[#25D366] text-white`;
const BTN_GHOST = `${BTN} border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-950`;
// occhiello ambra sopra i titoli (come sulla home)
const KICKER = 'text-amber-400 text-[11px] sm:text-xs tracking-[0.3em] uppercase';
const P_CLS = 'text-slate-200 text-[17px] sm:text-[18px] leading-[1.75]';
const CARD = 'bg-slate-900 border border-slate-800 rounded-[22px] overflow-hidden';

// pulsanti "prenota" (dove portano: la pagina del primo tour collegato) + WhatsApp
function BookButtons({ to, waMessage, label, className = '', stack = false }) {
  const { t } = useLang();
  return (
    <div className={`flex flex-col ${stack ? '' : 'sm:flex-row sm:flex-wrap'} gap-3 ${className}`}>
      <Link to={to} className={BTN_PRIMARY}>
        {label || t('guides.checkDates')} <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
      </Link>
      <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer" className={BTN_WA}>
        <WhatsAppIcon className="w-4 h-4 flex-shrink-0" /> {t('guides.askWhatsapp')}
      </a>
    </div>
  );
}

// ---------- blocchi del testo ----------
// riquadro "tour" dentro l'articolo: scheda di prenotazione (foto, durata, ospiti, cosa è incluso, due pulsanti)
function TourCta({ block, photo, waMessage }) {
  const { t, p, tr } = useLang();
  const base = initialTours.find(x => x.id === block.tourId);
  if (!base) return null;
  const tour = tr(base);
  const to = p(TOUR_PATHS[base.id] || '/booking');
  const includes = (tour.includes || []).slice(0, 3);
  return (
    <aside className={`my-12 ${CARD} shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]`} aria-label={tour.name}>
      <div className="grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Link to={to} tabIndex={-1} aria-hidden="true" className="relative block overflow-hidden group">
          <GuideImg imageKey={photo} alt="" sizes="(min-width: 640px) 280px, 100vw"
            className="w-full h-full aspect-[16/10] sm:aspect-auto sm:min-h-[19rem] object-cover" />
          <span className="sr-g-glass absolute left-3 top-3 rounded-full text-white text-[11px] font-semibold tracking-[0.12em] uppercase px-3 py-1.5">
            {t('guides.privateTour')}
          </span>
        </Link>
        <div className="p-6 sm:p-7 flex flex-col">
          <p className={`${KICKER} mb-2`}>{t('guides.bookCardKicker')}</p>
          <h3 className="text-white text-[1.45rem] sm:text-[1.6rem] leading-snug mb-3">{block.title || tour.name}</h3>
          {block.text && <p className="text-slate-300 text-[15px] sm:text-base leading-relaxed mb-4"><Rich text={block.text} plain /></p>}
          <ul className="flex flex-wrap gap-2 mb-4 text-[13px] text-slate-200">
            <li className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1.5"><Clock className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />{tour.duration}</li>
            <li className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1.5"><Users className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />{t('guides.upTo', base.maxPeople || 8)}</li>
          </ul>
          {includes.length > 0 && (
            <ul className="mb-6 grid gap-1.5 text-[14px] text-slate-300" aria-label={t('guides.included')}>
              {includes.map((it, i) => (
                <li key={i} className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-400 flex-shrink-0" aria-hidden="true" />{it}</li>
              ))}
            </ul>
          )}
          <BookButtons to={to} waMessage={waMessage} className="mt-auto" stack />
        </div>
      </div>
    </aside>
  );
}

// tabella: su telefono scorre in orizzontale, con sfumatura a destra e scritta "scorri" finché non si arriva in fondo
function GuideTable({ block }) {
  const { t } = useLang();
  const wide = (block.head?.length || block.rows?.[0]?.length || 0) >= 3;
  const ref = useRef(null);
  const [atEnd, setAtEnd] = useState(false);
  const onScroll = () => {
    const el = ref.current;
    if (el) setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  };
  return (
    <div className="mb-8">
      {wide && (
        <p className="sm:hidden flex items-center gap-2 text-[13px] text-slate-400 mb-2" aria-hidden="true">
          {t('guides.swipe')} <ArrowRight className="w-3.5 h-3.5" />
        </p>
      )}
      <div className="relative rounded-[22px] border border-slate-800 overflow-hidden">
        <div ref={ref} onScroll={onScroll} className="overflow-x-auto overscroll-x-contain" role="region" aria-label={block.caption || t('guides.tableAria')} tabIndex={0}>
          <table className={`w-full text-left text-[15px] leading-snug ${wide ? 'min-w-[36rem]' : ''}`}>
            {block.caption && <caption className="sr-only">{block.caption}</caption>}
            {block.head && (
              <thead className="bg-slate-900">
                <tr>
                  {block.head.map((h, i) => (
                    <th key={i} scope="col" className="px-4 py-3 text-amber-400 text-[12px] tracking-[0.12em] uppercase font-semibold align-bottom">{h}</th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-slate-800 even:bg-slate-900/40">
                  {row.map((cell, c) => c === 0
                    ? <th key={c} scope="row" className="px-4 py-3 text-white font-semibold align-top"><Rich text={cell} /></th>
                    : <td key={c} className="px-4 py-3 text-slate-300 align-top"><Rich text={cell} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {wide && !atEnd && <div className="sm:hidden pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-slate-950 via-slate-950/60 to-transparent" aria-hidden="true"></div>}
      </div>
    </div>
  );
}

// foto tra un paragrafo e l'altro: una foto larga oppure due verticali affiancate; angoli arrotondati,
// misure fisse e fondo scuro → nessun salto e nessun buco mentre la foto arriva ("lazy" del browser)
function PhotoCaption({ imageKey }) {
  const { lang } = useLang();
  const c = imageCaption(imageKey, lang);
  return c ? <figcaption className="mt-3 px-1 text-[13px] leading-snug text-slate-400">{c}</figcaption> : null;
}
function InlinePhotos({ slot }) {
  const { lang } = useLang();
  if (slot.layout === 'pair') {
    return (
      <div className="my-10 grid grid-cols-2 gap-3 sm:gap-4">
        {slot.keys.map(k => (
          <figure key={k}>
            <div className="sr-g-photo">
              <GuideImg imageKey={k} lang={lang} sizes="(min-width: 768px) 350px, 50vw" className="block w-full aspect-[4/5] object-cover" />
            </div>
            <PhotoCaption imageKey={k} />
          </figure>
        ))}
      </div>
    );
  }
  const k = slot.keys[0];
  const img = guideImage(k);
  return (
    <figure className="my-10">
      <div className="sr-g-photo">
        <GuideImg imageKey={k} lang={lang} sizes="(min-width: 768px) 704px, 100vw"
          className={`block w-full ${img.h > img.w ? 'aspect-[4/5] sm:aspect-[5/4]' : 'aspect-[3/2]'} object-cover`} />
      </div>
      <PhotoCaption imageKey={k} />
    </figure>
  );
}

function Block({ block, photo, waMessage }) {
  const { t } = useLang();
  switch (block.type) {
    case 'p':
      return <p className={`${P_CLS} mb-6`}><Rich text={block.text} /></p>;
    case 'list':
      return (
        <ul className="mb-7 space-y-3">
          {block.items.map((it, i) => (
            <li key={i} className={`${P_CLS} relative pl-6`}>
              <span className="absolute left-0.5 top-[0.68em] w-2 h-2 rounded-full bg-amber-400" aria-hidden="true"></span>
              <Rich text={it} />
            </li>
          ))}
        </ul>
      );
    case 'steps':
      return (
        <ol className="mb-8 space-y-4">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 mt-0.5 rounded-full bg-amber-400 text-slate-950 font-semibold flex items-center justify-center text-sm" aria-hidden="true">{i + 1}</span>
              <p className={P_CLS}><Rich text={it} /></p>
            </li>
          ))}
        </ol>
      );
    case 'table':
      return <GuideTable block={block} />;
    case 'tip':
      return (
        <aside className="my-8 rounded-[22px] border border-amber-400/30 bg-amber-400/[0.07] p-5 sm:p-6 flex gap-4">
          <span className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-400/15 flex items-center justify-center" aria-hidden="true">
            <Lightbulb className="w-5 h-5 text-amber-400" />
          </span>
          <div>
            <p className="text-amber-400 text-[13px] font-semibold mb-1.5">{block.title || t('guides.tip')}</p>
            <p className="text-slate-100 text-[16px] sm:text-[17px] leading-relaxed"><Rich text={block.text} /></p>
          </div>
        </aside>
      );
    case 'quote':
      return (
        <figure className="my-10 pl-6 sm:pl-8 border-l-2 border-amber-400">
          <blockquote className="text-white text-xl sm:text-2xl leading-snug" style={{ fontFamily: 'var(--sr-serif)' }}>“{plainText(block.text)}”</blockquote>
          {block.by && <figcaption className="mt-3 text-slate-400 text-[13px]">— {block.by}, Sea Runner</figcaption>}
        </figure>
      );
    case 'tourCta':
      return <TourCta block={block} photo={photo} waMessage={waMessage} />;
    default:
      return null;
  }
}

// ---------- pezzi riutilizzati ----------
// briciole di pane: sempre su UNA riga; l'ultima voce (titolo lungo) si accorcia con "…"
function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px] text-slate-400">
      <ol className="flex flex-nowrap items-center gap-1.5 min-w-0">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className={`flex items-center gap-1.5 ${last ? 'min-w-0 flex-1' : 'flex-shrink-0'}`}>
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" aria-hidden="true" />}
              {it.to
                ? <Link to={it.to} className="whitespace-nowrap inline-flex items-center min-h-[44px] hover:text-amber-400 transition">{it.label}</Link>
                : <span aria-current="page" className="block min-w-0 truncate text-slate-400">{it.label}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function MetaLine({ guide }) {
  const { t } = useLang();
  return (
    <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" aria-hidden="true" />{t('guides.minRead', guide.readMinutes)}</span>
  );
}

function GuideCard({ guide, featured = false }) {
  const { t, lang } = useLang();
  const to = guidePath(guide.lang, guide.slug);
  const heroKey = guideHeroKey(guide);
  if (featured) {
    return (
      <Link to={to} className={`group grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] ${CARD} hover:border-amber-400/50`}>
        <div className="overflow-hidden">
          <GuideImg imageKey={heroKey} lang={lang} eager
            sizes="(min-width: 1280px) 470px, (min-width: 1024px) 40vw, 100vw"
            className="w-full h-full aspect-[4/3] lg:aspect-[4/5] object-cover" />
        </div>
        <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
          <p className={`${KICKER} mb-4`}>{t('guides.featured')} · {guide.category}</p>
          <h2 className="text-[1.75rem] sm:text-3xl lg:text-[2.5rem] leading-tight mb-4">{guide.title}</h2>
          <p className="text-slate-300 text-[16px] sm:text-lg leading-relaxed mb-7">{guide.excerpt}</p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-slate-400 text-[13px]"><MetaLine guide={guide} /></span>
            <span className="inline-flex items-center gap-2 text-amber-400 text-[13px] font-semibold tracking-[0.12em] uppercase">{t('guides.readGuide')} <ArrowRight className="w-4 h-4" aria-hidden="true" /></span>
          </div>
        </div>
      </Link>
    );
  }
  return (
    <Link to={to} className={`group flex flex-col ${CARD} hover:border-amber-400/50`}>
      <div className="overflow-hidden">
        <GuideImg imageKey={heroKey} lang={lang}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="w-full aspect-[3/2] object-cover" />
      </div>
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <p className="text-amber-400 text-[11px] tracking-[0.2em] uppercase font-semibold mb-2">{guide.category}</p>
        <h3 className="text-[1.2rem] sm:text-xl leading-snug mb-2.5">{guide.title}</h3>
        <p className="text-slate-400 text-[15px] leading-relaxed mb-5 flex-1">{guide.excerpt}</p>
        <p className="text-slate-400 text-[13px]"><MetaLine guide={guide} /></p>
      </div>
    </Link>
  );
}

function TourCard({ tourId, photo }) {
  const { t, p, tr } = useLang();
  const base = initialTours.find(x => x.id === tourId);
  if (!base) return null;
  const tour = tr(base);
  return (
    <Link to={p(TOUR_PATHS[base.id] || '/booking')} className={`group flex flex-col ${CARD} hover:border-amber-400/50`}>
      <div className="overflow-hidden">
        <GuideImg imageKey={photo} alt="" sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="w-full aspect-[3/2] object-cover" />
      </div>
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <p className="text-amber-400 text-[11px] tracking-[0.2em] uppercase font-semibold mb-2">{tour.subtitle} · {tour.duration}</p>
        <h3 className="text-[1.2rem] sm:text-xl mb-2">{tour.name}</h3>
        <p className="text-slate-300 text-[15px] leading-relaxed mb-5 flex-1">{tour.shortDesc}</p>
        <span className="inline-flex items-center gap-2 text-amber-400 text-[13px] font-semibold tracking-[0.12em] uppercase">{t('guides.seeTour')} <ArrowRight className="w-4 h-4" aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

// blocco finale di prenotazione: foto vera a sinistra, testo, garanzie e pulsanti a destra
function FinalCta({ title, text, waMessage, photo = 'boat-2', to, label, id = 'guide-cta' }) {
  const { t, p } = useLang();
  const points = t('guides.ctaPoints');
  return (
    <section id={id} className="max-w-6xl mx-auto px-4 mt-20 sm:mt-24" aria-labelledby={`${id}-title`}>
      <div className={`grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] ${CARD} shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]`}>
        <figure className="relative min-h-[15rem] sm:min-h-[20rem]">
          <GuideImg imageKey={photo} alt="" sizes="(min-width: 1024px) 460px, 100vw"
            className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" aria-hidden="true"></div>
          <figcaption className="absolute left-5 bottom-4 text-[13px] text-white">{t('guides.ctaPhotoCaption')}</figcaption>
        </figure>
        <div className="px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <p className={`${KICKER} mb-4 flex items-center gap-2`}>
            <Anchor className="w-4 h-4" aria-hidden="true" />{t('guides.ctaKicker')}
          </p>
          <h2 id={`${id}-title`} className="text-[1.85rem] sm:text-[2.3rem] leading-tight mb-4">{title}</h2>
          <p className="text-slate-300 text-[16px] sm:text-lg leading-relaxed mb-6 max-w-xl">{text}</p>
          {Array.isArray(points) && (
            <ul className="mb-8 grid gap-2.5">
              {points.map((pt, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-200 text-[15px]">
                  <span className="w-6 h-6 rounded-full bg-amber-400/15 flex items-center justify-center flex-shrink-0" aria-hidden="true"><Check className="w-3.5 h-3.5 text-amber-400" /></span>{pt}
                </li>
              ))}
            </ul>
          )}
          <BookButtons to={to || p('/booking')} label={label} waMessage={waMessage} />
        </div>
      </div>
    </section>
  );
}

const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
});

// hreflang tra le versioni (stessa guida o elenco delle guide) + x-default = inglese
function alternatesFor(versions) {
  const list = versions.map(v => ({ hrefLang: LANGS[v.lang].htmlLang, href: abs(v.path) }));
  const en = versions.find(v => v.lang === 'en') || versions[0];
  return [...list, { hrefLang: 'x-default', href: abs(en.path) }];
}

// ============ elenco delle guide ============
export function GuidesIndexPage() {
  const { lang, t, htmlLang } = useLang();
  const [filter, setFilter] = useState('all');
  const guides = getGuides(lang);
  if (!guides.length) return <NotFoundPage />;
  const [featured, ...rest] = guides;
  const categories = [...new Set(guides.map(g => g.category))];
  const list = filter === 'all' ? rest : guides.filter(g => g.category === filter);
  const title = t('guides.indexMetaTitle');
  const description = t('guides.indexMetaDescription');
  const url = abs(guidePath(lang));
  const og = guideOgImage(featured);
  const alternates = alternatesFor(GUIDE_LANGS.filter(hasGuides).map(l => ({ lang: l, path: guidePath(l) })));
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': url,
    name: title,
    description,
    url,
    inLanguage: htmlLang,
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
    publisher: publisher(),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: guides.length,
      itemListElement: guides.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(guidePath(lang, g.slug)), name: g.title })),
    },
  };
  const homeUrl = abs(lang === 'en' ? '/' : LANGS[lang].prefix);

  return (
    <div className="min-h-screen bg-slate-950 text-white" style={SERIF}>
      <SEOMetadata title={title} description={description} path={guidePath(lang)} canonical={url} alternates={alternates}
        image={abs(og.src)} imageWidth={og.w} imageHeight={og.h} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(collectionSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema([{ name: SITE_NAME, url: homeUrl }, { name: t('guides.breadcrumb'), url }]))}</script>
      </Helmet>
      <SharedNav />

      <section className="max-w-6xl mx-auto px-4 pt-3 sm:pt-6">
        <Breadcrumbs items={[{ label: 'Sea Runner', to: lang === 'en' ? '/' : LANGS[lang].prefix }, { label: t('guides.breadcrumb') }]} />
        <div className="sr-hero-content text-center max-w-3xl mx-auto mt-6 sm:mt-10 mb-10 sm:mb-14">
          <p className={`${KICKER} mb-4`}>{t('guides.indexKicker')}</p>
          <h1 className="text-[2.1rem] sm:text-5xl md:text-[3.4rem] leading-[1.1] mb-5">{t('guides.indexTitle')}</h1>
          <div className="w-16 sm:w-20 h-px bg-amber-400 mx-auto mb-6" aria-hidden="true"></div>
          <p className="text-slate-300 text-[17px] sm:text-lg leading-relaxed">{t('guides.indexIntro')}</p>
        </div>

        <GuideCard guide={featured} featured />
      </section>

      {guides.length > 1 && (
        <section className="max-w-6xl mx-auto px-4 mt-14 sm:mt-20" aria-labelledby="all-guides">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <h2 id="all-guides" className="text-[1.6rem] sm:text-3xl flex-shrink-0">{filter === 'all' ? t('guides.moreGuides') : filter}</h2>
            {categories.length > 2 && (
              <div className="sr-g-chips flex flex-nowrap overflow-x-auto gap-2 -mx-4 px-4 pb-1 lg:flex-wrap lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0 lg:justify-end" role="group" aria-label={t('guides.filterAria')}>
                {['all', ...categories].map(c => (
                  <button key={c} type="button" onClick={() => setFilter(c)} aria-pressed={filter === c} className="sr-g-chip flex-shrink-0">
                    {c === 'all' ? t('guides.all') : c}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {list.map(g => <GuideCard key={g.slug} guide={g} />)}
          </div>
        </section>
      )}

      <FinalCta title={t('guides.ctaIndexTitle')} text={t('guides.ctaIndexText')} waMessage={t('guides.waIndex')} label={t('guides.ctaQuote')} />

      <SharedFooter />
      <WhatsAppFloatingButton message={t('guides.waIndex')} compact />
    </div>
  );
}

// ============ una guida ============
// barra di prenotazione in basso (telefono e tablet): compare dopo il riquadro "In breve",
// sparisce quando si arriva al blocco finale di prenotazione o se c'è il banner dei cookie.
// Contiene anche WhatsApp: nelle guide il pulsante WhatsApp flottante si vede solo da computer.
function BookBar({ to, tourName, waMessage, startId, endId }) {
  const { t } = useLang();
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const start = document.getElementById(startId);
      const end = document.getElementById(endId);
      const vh = window.innerHeight;
      const past = start ? start.getBoundingClientRect().bottom < 0 : window.scrollY > vh;
      const beforeEnd = end ? end.getBoundingClientRect().top > vh - 40 : true;
      setShow(past && beforeEnd && !document.querySelector('.sr-cookie'));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [startId, endId]);
  return (
    <div className="sr-g-bar sr-g-glass" data-show={show ? 'true' : 'false'}>
      <nav aria-label={t('guides.bookBarAria')} className="flex items-center gap-2 pl-5 pr-1.5 py-1.5">
        <p className="flex-1 min-w-0 text-[13px] leading-tight text-slate-200 truncate">{t('guides.bookBarTour', tourName)}</p>
        <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer" className="sr-g-wa" aria-label={t('guides.askWhatsapp')}>
          <WhatsAppIcon className="w-5 h-5" />
        </a>
        <Link to={to} className={`${BTN_PRIMARY} !px-5 !py-2.5 !tracking-[0.12em]`}>{t('guides.bookShort')}</Link>
      </nav>
    </div>
  );
}

// "vai a": riga compatta di pillole con i paragrafi (al posto dell'indice laterale: gli articoli ora sono brevi)
function JumpTo({ sections, hasFaq }) {
  const { t } = useLang();
  if (sections.length < 2) return null;
  return (
    <nav aria-label={t('guides.tocAria')} className="mb-10">
      <p className="text-slate-400 text-[13px] mb-2.5">{t('guides.jumpTo')}</p>
      <ul className="sr-g-chips flex flex-nowrap overflow-x-auto gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible">
        {sections.map(s => (
          <li key={s.id} className="flex-shrink-0">
            <a href={`#${s.id}`} className="sr-g-chip max-w-[17rem]" title={s.h2}><span className="truncate">{s.h2}</span></a>
          </li>
        ))}
        {hasFaq && <li className="flex-shrink-0"><a href="#faq" className="sr-g-chip">{t('guides.faq')}</a></li>}
      </ul>
    </nav>
  );
}

export function GuidePage() {
  const { slug } = useParams();
  const { lang, t, p, tr, htmlLang } = useLang();
  const meta = getGuide(lang, slug);
  // testo completo: già pronto se si è aperta direttamente la guida (main.jsx) o nel prerender;
  // se ci si arriva da un link interno, si scarica adesso (titolo e foto si vedono subito)
  const full = getLoadedGuide(lang, slug);
  const [, setTick] = useState(0);
  useEffect(() => {
    if (meta && !full) loadGuide(lang, slug).then(() => setTick(x => x + 1));
  }, [lang, slug]);
  const guide = full ? { ...full, lang } : meta;
  const sections = full?.sections || [];
  if (!guide) return <NotFoundPage />;

  const path = guidePath(lang, guide.slug);
  const url = abs(path);
  const heroKey = guideHeroKey(guide);
  const hero = guideImage(heroKey);
  const og = guideOgImage(guide);
  const date = formatGuideDate(guide.updated, lang);
  const relatedTourIds = (guide.relatedTours || []).filter(id => initialTours.some(x => x.id === id));
  const relatedGuides = (guide.relatedGuides || []).map(ref => resolveGuide(lang, ref)).filter(g => g && g.slug !== guide.slug);
  const waMessage = t('guides.waArticle', guide.title);
  // prenotazione: la pagina del primo tour collegato (nella lingua della pagina), altrimenti /booking
  const bookTourId = relatedTourIds[0];
  const bookTo = p(TOUR_PATHS[bookTourId] || '/booking');
  const bookTourName = bookTourId ? tr(initialTours.find(x => x.id === bookTourId)).name : SITE_NAME;
  // tutte le foto della pagina, senza ripetizioni (vedi planGuidePhotos in images.js)
  const ctaIds = sections.flatMap(s => s.blocks.filter(b => b.type === 'tourCta').map(b => b.tourId));
  const photos = planGuidePhotos({ enSlug: guideKey(guide), heroKey, sectionCount: sections.length, tourCtaIds: ctaIds, relatedTourIds,
    reserved: relatedGuides.slice(0, 3).map(guideHeroKey) });
  let ctaN = 0;
  const ctaPhoto = sections.map(s => s.blocks.map(b => (b.type === 'tourCta' ? photos.tourCta[ctaN++] : null)));
  const versions = guideVersions(guide).map(v => ({ lang: v.lang, path: guidePath(v.lang, v.guide.slug) }));
  const enVersion = lang !== 'en' ? guideInLang(guide, 'en') : null;
  const hubUrl = abs(guidePath(lang));
  const homeUrl = abs(lang === 'en' ? '/' : LANGS[lang].prefix);
  const authors = [
    { '@type': 'Person', name: 'Captain Marco', jobTitle: 'Skipper', worksFor: { '@type': 'Organization', '@id': businessId(), name: SITE_NAME, url: SITE_URL } },
    { '@type': 'Person', name: 'Paola', jobTitle: 'Hostess', worksFor: { '@type': 'Organization', '@id': businessId(), name: SITE_NAME, url: SITE_URL } },
  ];
  const tripRef = (id) => ({ '@type': 'TouristTrip', '@id': tripId(id), name: initialTours.find(x => x.id === id)?.name, url: abs(TOUR_PATHS[id] || '/booking') });

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: guide.title,
    description: guide.metaDescription,
    image: [...new Set([abs(og.src), abs(hero.src)])],
    datePublished: guide.published || guide.updated,
    dateModified: guide.updated,
    inLanguage: htmlLang,
    articleSection: guide.category,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: { '@type': 'CollectionPage', '@id': hubUrl, url: hubUrl },
    author: authors,
    publisher: publisher(),
    ...(relatedTourIds.length ? { about: tripRef(relatedTourIds[0]) } : {}),
    ...(relatedTourIds.length > 1 ? { mentions: relatedTourIds.slice(1).map(tripRef) } : {}),
    ...(enVersion ? { translationOfWork: { '@id': `${abs(guidePath('en', enVersion.slug))}#article` } } : {}),
    ...(lang === 'en' && versions.length > 1 ? { workTranslation: versions.filter(v => v.lang !== 'en').map(v => ({ '@id': `${abs(v.path)}#article` })) } : {}),
  };
  const faqSchema = full?.faq?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: htmlLang,
    mainEntity: full.faq.map(f => ({ '@type': 'Question', name: plainText(f.q), acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) } })),
  } : null;

  return (
    <div className="min-h-screen bg-slate-950 text-white" style={SERIF}>
      <SEOMetadata title={guide.seoTitle || guide.title} description={guide.metaDescription} path={path} canonical={url}
        alternates={alternatesFor(versions)} type="article" image={abs(og.src)} imageWidth={og.w} imageHeight={og.h} />
      <Helmet>
        <meta property="article:modified_time" content={guide.updated} />
        <meta property="article:section" content={guide.category} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema([
          { name: SITE_NAME, url: homeUrl }, { name: t('guides.breadcrumb'), url: hubUrl }, { name: guide.title, url },
        ]))}</script>
        {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      </Helmet>
      <SharedNav />

      <article>
        {/* TESTATA: titolo a sinistra, foto verticale a destra (computer); su telefono la foto sotto il titolo */}
        <header className="max-w-6xl mx-auto px-4 pt-3 sm:pt-6">
          <Breadcrumbs items={[{ label: 'Sea Runner', to: lang === 'en' ? '/' : LANGS[lang].prefix }, { label: t('guides.breadcrumb'), to: guidePath(lang) }, { label: guide.title }]} />
          <div className="mt-5 sm:mt-8 grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-7 lg:gap-14 xl:gap-20 items-center">
            <div className="sr-hero-content">
              <p className={`${KICKER} mb-4`}>{guide.category}</p>
              <h1 className="text-[2.05rem] sm:text-5xl xl:text-[3.5rem] leading-[1.1] mb-5">{guide.title}</h1>
              <div className="w-16 sm:w-20 h-px bg-amber-400 mb-5" aria-hidden="true"></div>
              {guide.excerpt && <p className="text-slate-300 text-[17px] sm:text-xl leading-relaxed mb-6 max-w-2xl">{guide.excerpt}</p>}
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 w-11 h-11 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-[13px] font-semibold" aria-hidden="true">M&amp;P</span>
                <p className="text-slate-400 text-[13px] sm:text-sm leading-snug">
                  <span className="block">{t('guides.by')} <a href="#author" className="text-white hover:text-amber-400 transition">{t('guides.authors')}</a></span>
                  <span className="block">
                    {t('guides.updated')} <time dateTime={guide.updated}>{date}</time>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    {t('guides.minRead', guide.readMinutes)}
                  </span>
                </p>
              </div>
            </div>
            <figure>
              <div className="sr-g-photo shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
                <GuideImg imageKey={heroKey} lang={lang} eager
                  sizes="(min-width: 1280px) 440px, (min-width: 1024px) 38vw, 100vw"
                  className={`block w-full aspect-[4/3] sm:aspect-[16/10] ${hero.h > hero.w ? 'lg:aspect-[4/5]' : 'lg:aspect-[4/3]'} object-cover`} />
              </div>
              {imageCaption(heroKey, lang) && <figcaption className="mt-3 px-1 text-[13px] leading-snug text-slate-400">{imageCaption(heroKey, lang)}</figcaption>}
            </figure>
          </div>
        </header>

        <div className="max-w-[46rem] mx-auto px-4 mt-10 sm:mt-14 lg:mt-16">
          {!full && <div className="min-h-screen" aria-busy="true"></div>}
          {full && <>
          {/* IN BREVE: la risposta diretta (Google / ricerche AI) + subito i pulsanti per prenotare */}
          <section id="in-short-box" aria-labelledby="in-short" className="sr-g-glass rounded-[22px] p-5 sm:p-8 mb-6">
            <h2 id="in-short" className="sr-g-label text-amber-400 text-[12px] tracking-[0.2em] uppercase mb-3">{t('guides.inShort')}</h2>
            <p className="text-white text-[17px] sm:text-[19px] leading-[1.65] mb-6"><Rich text={full.quickAnswer} /></p>
            <BookButtons to={bookTo} waMessage={waMessage} />
            <p className="mt-3 text-slate-400 text-[13px]">{t('guides.checkDatesNote')}</p>
          </section>

          {/* DATI CHIAVE */}
          {full.keyFacts?.length > 0 && (
            <dl className={`grid grid-cols-2 ${full.keyFacts.length >= 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'} gap-2 mb-10`}>
              {full.keyFacts.map((f, i) => (
                <div key={i} className="rounded-[14px] bg-slate-900 border border-slate-800 px-4 py-3.5 flex flex-col-reverse justify-center">
                  <dt className="text-slate-400 text-[12px] mt-1 leading-snug">{f.label}</dt>
                  <dd className="text-white text-[16px] sm:text-[17px] font-semibold leading-tight">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <JumpTo sections={sections} hasFaq={full.faq?.length > 0} />

          {(full.intro || []).map((para, i) => (
            <p key={i} className={`${P_CLS} mb-6 ${i === 0 ? 'sm:text-[19px] text-slate-100' : ''}`}><Rich text={para} /></p>
          ))}

          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 pt-8 sm:pt-10" aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`} className="text-[1.65rem] sm:text-[2.05rem] leading-tight mb-5">{s.h2}</h2>
              {s.blocks.map((b, j) => <Block key={j} block={b} photo={ctaPhoto[i][j]} waMessage={waMessage} />)}
              {photos.slots.filter(sl => sl.after === i).map(sl => <InlinePhotos key={sl.after} slot={sl} />)}
            </section>
          ))}

          {/* DOMANDE FREQUENTI */}
          {full.faq?.length > 0 && (
            <section id="faq" className="scroll-mt-24 mt-14" aria-labelledby="faq-h">
              <p className={`${KICKER} mb-2`}>{t('guides.faq')}</p>
              <h2 id="faq-h" className="text-[1.65rem] sm:text-[2.05rem] leading-tight mb-6">{t('guides.faqTitle')}</h2>
              <div className={`sr-g-faq ${CARD} divide-y divide-slate-800`}>
                {full.faq.map((f, i) => (
                  <details key={i} className="group">
                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none min-h-[44px] px-5 sm:px-6 py-4 text-white text-[16px] sm:text-[17px] leading-snug hover:bg-slate-800/40 transition-colors">
                      <h3 className="sr-g-label text-[16px] sm:text-[17px]">{f.q}</h3>
                      <ChevronDown className="w-5 h-5 text-amber-400 flex-shrink-0" aria-hidden="true" />
                    </summary>
                    <div className="px-5 sm:px-6 pb-5">
                      <p className="text-slate-300 text-[16px] sm:text-[17px] leading-[1.7]"><Rich text={f.a} /></p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* AUTORI */}
          <section id="author" className={`scroll-mt-24 mt-14 ${CARD} p-6 sm:p-8`} aria-labelledby="author-h">
            <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-lg font-semibold" aria-hidden="true">M&amp;P</div>
              <div>
                <p className={`${KICKER} mb-1`}>{t('guides.writtenBy')}</p>
                <h2 id="author-h" className="text-xl sm:text-2xl mb-3">{t('guides.authors')}</h2>
                <p className="text-slate-300 text-[15px] sm:text-base leading-relaxed mb-4">{t('guides.authorBio')}</p>
                <ul className="flex flex-wrap gap-2 text-[13px] text-slate-200">
                  <li className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1.5"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" aria-hidden="true" />{t('guides.authorReviews')}</li>
                  <li className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1.5"><Users className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />{t('guides.authorPrivate')}</li>
                  <li className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1.5"><Calendar className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />{t('guides.updated')} {date}</li>
                </ul>
              </div>
            </div>
          </section>
          </>}
        </div>
      </article>

      {/* BLOCCO FINALE DI PRENOTAZIONE */}
      <FinalCta id="guide-book" title={t('guides.ctaArticleTitle')} text={t('guides.ctaArticleText')} waMessage={waMessage} photo={photos.finalCta} to={bookTo} />

      {/* TOUR COLLEGATI */}
      {relatedTourIds.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 mt-20 sm:mt-24" aria-labelledby="related-tours">
          <p className={`${KICKER} mb-2`}>{t('guides.relatedKicker')}</p>
          <h2 id="related-tours" className="text-[1.65rem] sm:text-3xl mb-8">{t('guides.relatedTitle')}</h2>
          <div className={`grid gap-5 sm:gap-6 sm:grid-cols-2 ${relatedTourIds.length >= 3 ? 'lg:grid-cols-3' : ''}`}>
            {relatedTourIds.map(id => <TourCard key={id} tourId={id} photo={photos.relatedTours[id]} />)}
          </div>
        </section>
      )}

      {/* ALTRE GUIDE */}
      {relatedGuides.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 mt-20 sm:mt-24 mb-4" aria-labelledby="related-guides">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className={`${KICKER} mb-2`}>{t('guides.moreKicker')}</p>
              <h2 id="related-guides" className="text-[1.65rem] sm:text-3xl">{t('guides.moreTitle')}</h2>
            </div>
            <Link to={guidePath(lang)} className="hidden sm:inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.12em] uppercase text-amber-400 hover:text-amber-300">{t('guides.allGuides')} <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedGuides.slice(0, 3).map(g => <GuideCard key={g.slug} guide={g} />)}
          </div>
        </section>
      )}

      <SharedFooter />
      {/* WhatsApp: da computer il pulsante flottante; su telefono e tablet è dentro la barra di prenotazione */}
      <div className="hidden lg:block"><WhatsAppFloatingButton message={waMessage} compact /></div>
      {full && <BookBar to={bookTo} tourName={bookTourName} waMessage={waMessage} startId="in-short-box" endId="guide-book" />}
    </div>
  );
}
