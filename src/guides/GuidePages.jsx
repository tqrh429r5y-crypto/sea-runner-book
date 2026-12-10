// ============ PAGINE DELLE GUIDE ============
// Elenco: /guides (en), /it/guide (it), /fr/guides (fr) · Guida: <elenco>/<slug nella lingua>
// I testi degli articoli stanno nei file JSON di src/guides/<lingua>/ (uno per guida);
// i testi dell'interfaccia (In breve, FAQ, pulsanti...) in src/i18n/<lingua>.js, chiavi 'guides.*'.
// Servono per Google / ricerche AI e portano il lettore al tour giusto.
import React, { useEffect, useRef, useState } from 'react';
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
const linkCls = 'text-amber-400 underline decoration-amber-400/40 underline-offset-[3px] hover:decoration-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400';
const focusCls = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400';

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

// ---------- blocchi del testo ----------
const P_CLS = 'text-slate-200 text-[17px] sm:text-[18px] leading-[1.8]';

// riquadro "tour" dentro l'articolo: tutto il riquadro è un link → il testo non contiene altri link (plain)
function TourCta({ block, photo }) {
  const { t, p, tr } = useLang();
  const base = initialTours.find(x => x.id === block.tourId);
  if (!base) return null;
  const tour = tr(base);
  return (
    <aside className="my-12">
      <Link to={p(TOUR_PATHS[base.id] || '/booking')}
        className={`group relative grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 hover:border-amber-400/60 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.8)] transition-colors ${focusCls}`}>
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-amber-400/0 via-amber-400 to-amber-400/0 z-10" aria-hidden="true"></span>
        <div className="relative overflow-hidden">
          <GuideImg imageKey={photo} alt="" sizes="(min-width: 640px) 280px, 100vw"
            className="w-full h-full aspect-[16/10] sm:aspect-auto sm:min-h-[15rem] object-cover group-hover:scale-[1.04] transition-transform duration-700" />
          <span className="absolute left-3 top-3 bg-slate-950/80 backdrop-blur-sm text-amber-400 text-[9px] tracking-[0.3em] uppercase px-2.5 py-1.5 border border-amber-400/30">
            {t('guides.privateTour')}
          </span>
        </div>
        <div className="p-6 sm:p-7 flex flex-col">
          <p className="text-slate-400 text-[10px] sm:text-[11px] tracking-[0.25em] uppercase mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-amber-400/80" aria-hidden="true" />{tour.duration}</span>
            <span className="inline-flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-amber-400/80" aria-hidden="true" />{t('guides.upTo', base.maxPeople || 8)}</span>
          </p>
          <p className="text-white text-[1.35rem] sm:text-[1.6rem] leading-snug mb-3">{block.title || tour.name}</p>
          {block.text && <p className="text-slate-300 text-[15px] sm:text-base leading-relaxed mb-6"><Rich text={block.text} plain /></p>}
          <span className="mt-auto inline-flex items-center gap-3 self-start text-amber-400 text-xs tracking-[0.25em]">
            <span className="border-b border-amber-400/50 pb-1 group-hover:border-amber-400 transition-colors">{t('guides.seeTour')}</span>
            <span className="w-9 h-9 border border-amber-400/60 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </span>
        </div>
      </Link>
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
    <div className="mb-8 -mx-4 sm:mx-0">
      {wide && (
        <p className="sm:hidden flex items-center gap-2 text-[10px] text-amber-400/90 tracking-[0.2em] uppercase mb-2 px-4" aria-hidden="true">
          {t('guides.swipe')} <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
        </p>
      )}
      <div className="relative">
        <div ref={ref} onScroll={onScroll} className="overflow-x-auto overscroll-x-contain border-y sm:border border-slate-800" role="region" aria-label={block.caption || t('guides.tableAria')} tabIndex={0}>
          <table className={`w-full text-left text-[15px] leading-snug ${wide ? 'min-w-[36rem]' : ''}`}>
            {block.caption && <caption className="sr-only">{block.caption}</caption>}
            {block.head && (
              <thead className="bg-slate-900">
                <tr>
                  {block.head.map((h, i) => (
                    <th key={i} scope="col" className={`px-4 py-3 text-amber-400 text-[11px] tracking-[0.2em] uppercase font-normal align-bottom`}>{h}</th>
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
        {wide && !atEnd && <div className="sm:hidden pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-slate-950 via-slate-950/70 to-transparent" aria-hidden="true"></div>}
      </div>
    </div>
  );
}

// foto tra un paragrafo e l'altro (per far respirare il testo): una foto larga oppure due verticali affiancate.
// Su telefono sempre a tutta larghezza (da bordo a bordo). Caricamento "lazy" del browser, niente effetti in JS:
// misure fisse (aspect-ratio) e fondo scuro → nessun salto e nessun buco bianco mentre la foto arriva.
const CAPTION_CLS = 'mt-3 px-4 sm:px-0 text-[10px] tracking-[0.3em] uppercase text-slate-500 flex items-center gap-3';
function PhotoCaption({ imageKey }) {
  const { lang } = useLang();
  const c = imageCaption(imageKey, lang);
  return c ? <figcaption className={CAPTION_CLS}><span className="w-6 h-px bg-amber-400/60 flex-shrink-0" aria-hidden="true"></span>{c}</figcaption> : null;
}
function InlinePhotos({ slot }) {
  const { lang } = useLang();
  if (slot.layout === 'pair') {
    return (
      <div className="my-10 sm:my-12 -mx-4 sm:mx-0 grid sm:grid-cols-2 gap-6 sm:gap-4">
        {slot.keys.map((k, n) => (
          <figure key={k} className={n === 1 ? 'sm:mt-10' : ''}>
            <GuideImg imageKey={k} lang={lang} sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
              className="block w-full aspect-[4/3] sm:aspect-[4/5] object-cover" />
            <PhotoCaption imageKey={k} />
          </figure>
        ))}
      </div>
    );
  }
  const k = slot.keys[0];
  return (
    <figure className="my-10 sm:my-12 -mx-4 sm:mx-0">
      <GuideImg imageKey={k} lang={lang} sizes="(min-width: 1024px) 704px, 100vw"
        className="block w-full aspect-[4/3] sm:aspect-[16/10] object-cover" />
      <PhotoCaption imageKey={k} />
    </figure>
  );
}

function Block({ block, photo }) {
  const { t } = useLang();
  switch (block.type) {
    case 'p':
      return <p className={`${P_CLS} mb-6`}><Rich text={block.text} /></p>;
    case 'list':
      return (
        <ul className="mb-7 space-y-3">
          {block.items.map((it, i) => (
            <li key={i} className={`${P_CLS} relative pl-6`}>
              <span className="absolute left-0 top-[0.72em] w-1.5 h-1.5 bg-amber-400" aria-hidden="true"></span>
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
              <span className="flex-shrink-0 w-8 h-8 mt-0.5 border border-amber-400 text-amber-400 flex items-center justify-center text-sm" aria-hidden="true">{i + 1}</span>
              <p className={P_CLS}><Rich text={it} /></p>
            </li>
          ))}
        </ol>
      );
    case 'table':
      return <GuideTable block={block} />;
    case 'tip':
      return (
        <aside className="my-8 border border-amber-400/50 bg-amber-400/[0.06] p-5 sm:p-6 flex gap-4">
          <Lightbulb className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-amber-400 text-[11px] tracking-[0.3em] uppercase mb-2">{block.title || t('guides.tip')}</p>
            <p className="text-slate-100 text-[16px] sm:text-[17px] leading-relaxed"><Rich text={block.text} /></p>
          </div>
        </aside>
      );
    case 'quote':
      return (
        <figure className="my-10 pl-6 sm:pl-8 border-l-2 border-amber-400">
          <blockquote className="text-white text-xl sm:text-2xl leading-snug italic">“{plainText(block.text)}”</blockquote>
          {block.by && <figcaption className="mt-3 text-slate-400 text-xs tracking-[0.25em] uppercase">— {block.by}, Sea Runner</figcaption>}
        </figure>
      );
    case 'tourCta':
      return <TourCta block={block} photo={photo} />;
    default:
      return null;
  }
}

// ---------- pezzi riutilizzati ----------
// briciole di pane: sempre su UNA riga; l'ultima voce (titolo lungo) si accorcia con "…"
function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[11px] tracking-[0.2em] uppercase text-slate-400">
      <ol className="flex flex-nowrap items-center gap-2 min-w-0">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className={`flex items-center gap-2 ${last ? 'min-w-0 flex-1' : 'flex-shrink-0'}`}>
              {i > 0 && <ChevronRight className="w-3 h-3 text-slate-600 flex-shrink-0" aria-hidden="true" />}
              {it.to
                ? <Link to={it.to} className={`whitespace-nowrap hover:text-amber-400 transition ${focusCls}`}>{it.label}</Link>
                : <span aria-current="page" className="block min-w-0 truncate text-slate-500">{it.label}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function GuideCard({ guide, featured = false }) {
  const { t, lang } = useLang();
  const to = guidePath(guide.lang, guide.slug);
  const heroKey = guideHeroKey(guide);
  if (featured) {
    return (
      <Link to={to} className={`group grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] bg-slate-900 border border-slate-800 hover:border-amber-400/70 transition-colors ${focusCls}`}>
        <div className="overflow-hidden">
          <GuideImg imageKey={heroKey} lang={lang} eager
            sizes="(min-width: 1280px) 470px, (min-width: 1024px) 40vw, 100vw"
            className="w-full h-full aspect-[3/2] lg:aspect-[4/5] object-cover group-hover:scale-[1.02] transition-transform duration-500" />
        </div>
        <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
          <p className="text-amber-400 text-[10px] sm:text-[11px] tracking-[0.35em] uppercase mb-4">{t('guides.featured')} · {guide.category}</p>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.4rem] leading-tight mb-5 group-hover:text-amber-50 transition-colors">{guide.title}</h2>
          <div className="w-16 h-px bg-amber-400 mb-5" aria-hidden="true"></div>
          <p className="text-slate-300 text-[15px] sm:text-lg leading-relaxed mb-8">{guide.excerpt}</p>
          <div className="flex items-center justify-between gap-4 text-[11px] tracking-[0.2em] uppercase">
            <span className="text-slate-400 flex items-center gap-2"><Clock className="w-3.5 h-3.5" aria-hidden="true" />{t('guides.minRead', guide.readMinutes)}</span>
            <span className="text-amber-400 flex items-center gap-2">{t('guides.readGuide')} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" /></span>
          </div>
        </div>
      </Link>
    );
  }
  return (
    <Link to={to} className={`group flex flex-col bg-slate-900 border border-slate-800 hover:border-amber-400/70 transition-colors ${focusCls}`}>
      <div className="overflow-hidden">
        <GuideImg imageKey={heroKey} lang={lang}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="w-full aspect-[3/2] object-cover group-hover:scale-[1.03] transition-transform duration-500" />
      </div>
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <p className="text-amber-400 text-[10px] tracking-[0.3em] uppercase mb-2">{guide.category}</p>
        <h3 className="text-lg sm:text-xl leading-snug mb-3">{guide.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">{guide.excerpt}</p>
        <p className="text-slate-500 text-[10px] tracking-[0.2em] uppercase flex items-center gap-2">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />{t('guides.minRead', guide.readMinutes)}
        </p>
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
    <Link to={p(TOUR_PATHS[base.id] || '/booking')}
      className={`group bg-slate-900 border border-slate-800 hover:border-amber-400/70 transition-colors flex flex-col ${focusCls}`}>
      <div className="overflow-hidden">
        <GuideImg imageKey={photo} alt="" sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="w-full aspect-[3/2] object-cover group-hover:scale-[1.03] transition-transform duration-500" />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg sm:text-xl mb-1">{tour.name}</h3>
        <p className="text-amber-400/80 text-[10px] tracking-[0.25em] uppercase mb-3">{tour.subtitle} · {tour.duration}</p>
        <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-1">{tour.shortDesc}</p>
        <span className="text-xs tracking-[0.2em] text-amber-400 group-hover:text-amber-300 flex items-center gap-2">{t('guides.seeTour')} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

// blocco finale "Chiedi a un locale": foto vera della barca a sinistra, testo e pulsanti a destra
function FinalCta({ title, text, waMessage, photo = 'boat-2' }) {
  const { t, p } = useLang();
  const points = t('guides.ctaPoints');
  return (
    <section className="max-w-6xl mx-auto px-4 mt-20" aria-labelledby="guide-cta-title">
      <div className="relative grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent z-10" aria-hidden="true"></div>
        <figure className="relative min-h-[14rem] sm:min-h-[18rem]">
          <GuideImg imageKey={photo} alt="" sizes="(min-width: 1024px) 460px, 100vw"
            className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" aria-hidden="true"></div>
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-slate-900" aria-hidden="true"></div>
          <figcaption className="absolute left-5 bottom-4 text-[10px] tracking-[0.3em] uppercase text-white/80">{t('guides.ctaPhotoCaption')}</figcaption>
        </figure>
        <div className="px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <p className="text-amber-400 text-[10px] sm:text-[11px] tracking-[0.35em] uppercase mb-4 flex items-center gap-3">
            <Anchor className="w-4 h-4" aria-hidden="true" />{t('guides.ctaKicker')}
          </p>
          <h2 id="guide-cta-title" className="text-[1.75rem] sm:text-[2.2rem] leading-tight mb-4">{title}</h2>
          <p className="text-slate-300 text-[15px] sm:text-lg leading-relaxed mb-6 max-w-xl">{text}</p>
          {Array.isArray(points) && (
            <ul className="mb-8 space-y-2">
              {points.map((pt, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-200 text-[15px]">
                  <Check className="w-4 h-4 text-amber-400 flex-shrink-0" aria-hidden="true" />{pt}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to={p('/booking')} className={`inline-flex items-center justify-center gap-2 whitespace-nowrap bg-amber-400 text-slate-950 px-7 py-4 tracking-[0.22em] text-xs sm:text-sm hover:bg-amber-300 transition ${focusCls}`}>
              {t('guides.ctaQuote')} <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 border border-slate-600 text-white px-7 py-4 tracking-[0.22em] text-xs sm:text-sm hover:border-[#25D366] hover:text-[#25D366] transition ${focusCls}`}>
              <WhatsAppIcon className="w-4 h-4" /> WHATSAPP
            </a>
          </div>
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

      <section className="max-w-6xl mx-auto px-4 pt-8 sm:pt-12">
        <Breadcrumbs items={[{ label: 'Sea Runner', to: lang === 'en' ? '/' : LANGS[lang].prefix }, { label: t('guides.breadcrumb') }]} />
        <div className="text-center max-w-3xl mx-auto mt-8 sm:mt-10 mb-10 sm:mb-14">
          <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] mb-4">{t('guides.indexKicker')}</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl leading-tight mb-5">{t('guides.indexTitle')}</h1>
          <div className="w-20 sm:w-24 h-px bg-amber-400 mx-auto mb-6"></div>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">{t('guides.indexIntro')}</p>
        </div>

        <GuideCard guide={featured} featured />
      </section>

      {guides.length > 1 && (
        <section className="max-w-6xl mx-auto px-4 mt-14 sm:mt-16" aria-labelledby="all-guides">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
            <h2 id="all-guides" className="text-xl sm:text-2xl whitespace-nowrap flex-shrink-0">{filter === 'all' ? t('guides.moreGuides') : filter}</h2>
            {categories.length > 2 && (
              <div className="flex flex-nowrap overflow-x-auto gap-2 -mx-4 px-4 pb-1 sm:flex-wrap sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0 sm:justify-end [scrollbar-width:none]" role="group" aria-label={t('guides.filterAria')}>
                {['all', ...categories].map(c => (
                  <button key={c} type="button" onClick={() => setFilter(c)} aria-pressed={filter === c}
                    className={`flex-shrink-0 whitespace-nowrap px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase border transition ${focusCls} ${filter === c ? 'border-amber-400 text-amber-400' : 'border-slate-700 text-slate-400 hover:text-white hover:border-slate-500'}`}>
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

      <FinalCta title={t('guides.ctaIndexTitle')} text={t('guides.ctaIndexText')} waMessage={t('guides.waIndex')} />

      <SharedFooter />
      <WhatsAppFloatingButton message={t('guides.waIndex')} compact />
    </div>
  );
}

// ============ una guida ============
// indice dei paragrafi: evidenzia il paragrafo che si sta leggendo (solo da computer, dove l'indice resta fisso a lato)
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const els = ids.map(id => document.getElementById(id)).filter(Boolean);
    const obs = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: '-90px 0px -65% 0px' });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [ids.join('|')]);
  return active;
}

function Toc({ sections, active, className = '' }) {
  return (
    <ol className={`space-y-1 ${className}`}>
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`}
            className={`flex gap-3 py-1.5 text-sm leading-snug transition border-l-2 pl-3 ${focusCls} ${active === s.id ? 'border-amber-400 text-white' : 'border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'}`}>
            <span className="text-amber-400/80 text-xs pt-0.5 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
            <span>{s.h2}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function GuidePage() {
  const { slug } = useParams();
  const { lang, t, p, htmlLang } = useLang();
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
  const active = useActiveSection(sections.map(s => s.id));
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
        {/* TESTATA "da rivista": testo a sinistra, foto verticale a destra (computer); su telefono la foto sotto il titolo */}
        <header className="max-w-6xl mx-auto px-4 pt-8 sm:pt-12">
          <Breadcrumbs items={[{ label: 'Sea Runner', to: lang === 'en' ? '/' : LANGS[lang].prefix }, { label: t('guides.breadcrumb'), to: guidePath(lang) }, { label: guide.title }]} />
          <div className="mt-8 sm:mt-10 lg:mt-12 grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-14 xl:gap-20 items-center">
            <div>
              <p className="text-amber-400 text-[10px] sm:text-xs tracking-[0.4em] uppercase mb-4">{guide.category}</p>
              <h1 className="text-[2rem] sm:text-5xl xl:text-[3.4rem] leading-[1.12] mb-6">{guide.title}</h1>
              <div className="w-20 sm:w-24 h-px bg-amber-400 mb-6" aria-hidden="true"></div>
              {guide.excerpt && <p className="text-slate-300 text-[17px] sm:text-xl leading-relaxed italic mb-7 max-w-2xl">{guide.excerpt}</p>}
              <div className="flex items-center gap-4">
                <span className="flex-shrink-0 w-11 h-11 border border-amber-400/60 flex items-center justify-center text-amber-400 text-sm tracking-wider" aria-hidden="true">M&amp;P</span>
                <p className="text-slate-400 text-[11px] sm:text-xs tracking-[0.15em] uppercase leading-relaxed">
                  <span className="block">{t('guides.by')} <a href="#author" className={`text-slate-200 hover:text-amber-400 transition ${focusCls}`}>{t('guides.authors')}</a></span>
                  <span className="block">
                    {t('guides.updated')} <time dateTime={guide.updated}>{date}</time>
                    <span aria-hidden="true" className="text-slate-600 mx-2">·</span>
                    {t('guides.minRead', guide.readMinutes)}
                  </span>
                </p>
              </div>
            </div>
            <figure>
              <div className="relative">
                {/* cornice dorata sfalsata dietro la foto (solo computer) */}
                <div className="hidden lg:block absolute inset-0 -translate-x-4 translate-y-4 border border-amber-400/35" aria-hidden="true"></div>
                <GuideImg imageKey={heroKey} lang={lang} eager
                  sizes="(min-width: 1280px) 440px, (min-width: 1024px) 38vw, 100vw"
                  className={`relative w-full aspect-[3/2] sm:aspect-[16/10] ${hero.h > hero.w ? 'lg:aspect-[4/5]' : 'lg:aspect-[4/3]'} object-cover`} />
              </div>
              {imageCaption(heroKey, lang) && (
                <figcaption className="mt-3 lg:mt-7 text-[10px] tracking-[0.3em] uppercase text-slate-500 flex items-center gap-3">
                  <span className="w-6 h-px bg-amber-400/60" aria-hidden="true"></span>{imageCaption(heroKey, lang)}
                </figcaption>
              )}
            </figure>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-4 mt-10 sm:mt-14 lg:mt-16 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          {/* indice fisso a lato (computer) */}
          <aside className="hidden lg:block" aria-label={t('guides.tocAria')}>
            <div className="sticky top-28">
              <p className="text-amber-400 text-[10px] tracking-[0.35em] uppercase mb-4">{t('guides.inThisGuide')}</p>
              <Toc sections={sections} active={active} />
              {full?.faq?.length > 0 && (
                <a href="#faq" className={`block mt-1 py-1.5 pl-3 border-l-2 border-slate-800 text-sm text-slate-400 hover:text-white hover:border-slate-600 transition ${focusCls}`}>
                  <span className="text-amber-400/80 text-xs mr-3">?</span>{t('guides.faq')}
                </a>
              )}
              <Link to={p('/booking')} className={`mt-8 flex items-center justify-center gap-2 border border-amber-400/60 text-amber-400 px-4 py-3 text-[11px] tracking-[0.25em] hover:bg-amber-400 hover:text-slate-950 transition ${focusCls}`}>
                {t('guides.requestQuote')}
              </Link>
            </div>
          </aside>

          <div className="max-w-[44rem] min-w-0 mx-auto lg:mx-0">
            {!full && <div className="min-h-screen" aria-busy="true"></div>}
            {full && <>
            {/* IN BREVE: la risposta diretta (Google / ricerche AI) */}
            <section aria-labelledby="in-short" className="border-l-2 border-amber-400 bg-slate-900 px-5 py-5 sm:px-7 sm:py-6 mb-6">
              <h2 id="in-short" className="text-amber-400 text-[11px] tracking-[0.35em] uppercase mb-3">{t('guides.inShort')}</h2>
              <p className="text-white text-[17px] sm:text-[19px] leading-[1.7]"><Rich text={full.quickAnswer} /></p>
            </section>

            {/* DATI CHIAVE */}
            {full.keyFacts?.length > 0 && (
              <dl className={`grid grid-cols-2 ${full.keyFacts.length >= 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'} gap-px bg-slate-800 border border-slate-800 mb-10`}>
                {full.keyFacts.map((f, i) => (
                  <div key={i} className="bg-slate-950 px-4 py-4 text-center flex flex-col-reverse justify-center">
                    <dt className="text-slate-400 text-[10px] tracking-[0.2em] uppercase mt-1.5 leading-snug">{f.label}</dt>
                    <dd className="text-white text-base sm:text-lg leading-tight">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* indice (telefono) */}
            {sections.length > 1 && (
              <details className="lg:hidden group border border-slate-800 mb-10">
                <summary className={`flex items-center justify-between cursor-pointer list-none [&::-webkit-details-marker]:hidden px-5 py-4 text-[11px] tracking-[0.3em] uppercase text-amber-400 ${focusCls}`}>
                  {t('guides.inThisGuide')}
                  <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="px-5 pb-4"><Toc sections={sections} active={null} /></div>
              </details>
            )}

            {(full.intro || []).map((para, i) => (
              <p key={i} className={`${P_CLS} mb-6 ${i === 0 ? 'sm:text-[19px] text-slate-100' : ''}`}><Rich text={para} /></p>
            ))}

            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-24 pt-8 sm:pt-10" aria-labelledby={`${s.id}-h`}>
                <p className="text-amber-400/80 text-xs tracking-[0.3em] mb-2 tabular-nums" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
                <h2 id={`${s.id}-h`} className="text-[1.6rem] sm:text-[2rem] leading-tight mb-6">{s.h2}</h2>
                {s.blocks.map((b, j) => <Block key={j} block={b} photo={ctaPhoto[i][j]} />)}
                {photos.slots.filter(sl => sl.after === i).map(sl => <InlinePhotos key={sl.after} slot={sl} />)}
              </section>
            ))}

            {/* DOMANDE FREQUENTI */}
            {full.faq?.length > 0 && (
              <section id="faq" className="scroll-mt-24 mt-14 pt-10 border-t border-slate-800" aria-labelledby="faq-h">
                <p className="text-amber-400 text-xs tracking-[0.3em] mb-2">{t('guides.faq')}</p>
                <h2 id="faq-h" className="text-[1.6rem] sm:text-[2rem] leading-tight mb-6">{t('guides.faqTitle')}</h2>
                <div className="border-t border-slate-800">
                  {full.faq.map((f, i) => (
                    <details key={i} className="group border-b border-slate-800">
                      <summary className={`flex items-start justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden py-5 text-white text-[17px] sm:text-lg leading-snug hover:text-amber-100 ${focusCls}`}>
                        <h3 className="font-normal">{f.q}</h3>
                        <ChevronDown className="w-5 h-5 mt-0.5 text-amber-400 flex-shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="text-slate-300 text-[16px] sm:text-[17px] leading-[1.75] pb-6 pr-8"><Rich text={f.a} /></p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* AUTORI */}
            <section id="author" className="scroll-mt-24 mt-14 border border-slate-800 bg-slate-900 p-6 sm:p-8" aria-labelledby="author-h">
              <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
                <div className="flex-shrink-0 w-16 h-16 border border-amber-400/60 flex items-center justify-center text-amber-400 text-lg tracking-wider" aria-hidden="true">M&amp;P</div>
                <div>
                  <p className="text-amber-400 text-[10px] tracking-[0.35em] uppercase mb-1">{t('guides.writtenBy')}</p>
                  <h2 id="author-h" className="text-xl sm:text-2xl mb-3">{t('guides.authors')}</h2>
                  <p className="text-slate-300 text-[15px] sm:text-base leading-relaxed mb-4">{t('guides.authorBio')}</p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] tracking-[0.15em] uppercase text-slate-400">
                    <li className="flex items-center gap-2"><Star className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />{t('guides.authorReviews')}</li>
                    <li className="flex items-center gap-2"><Users className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />{t('guides.authorPrivate')}</li>
                    <li className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />{t('guides.updated')} {date}</li>
                  </ul>
                </div>
              </div>
            </section>
            </>}
          </div>
        </div>
      </article>

      {/* TOUR COLLEGATI */}
      {relatedTourIds.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 mt-20" aria-labelledby="related-tours">
          <p className="text-amber-400 text-xs tracking-[0.3em] mb-2">{t('guides.relatedKicker')}</p>
          <h2 id="related-tours" className="text-2xl sm:text-3xl mb-8">{t('guides.relatedTitle')}</h2>
          <div className={`grid gap-5 sm:gap-6 sm:grid-cols-2 ${relatedTourIds.length >= 3 ? 'lg:grid-cols-3' : ''}`}>
            {relatedTourIds.map(id => <TourCard key={id} tourId={id} photo={photos.relatedTours[id]} />)}
          </div>
        </section>
      )}

      {/* ALTRE GUIDE */}
      {relatedGuides.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 mt-20" aria-labelledby="related-guides">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-amber-400 text-xs tracking-[0.3em] mb-2">{t('guides.moreKicker')}</p>
              <h2 id="related-guides" className="text-2xl sm:text-3xl">{t('guides.moreTitle')}</h2>
            </div>
            <Link to={guidePath(lang)} className={`hidden sm:inline-flex items-center gap-2 text-xs tracking-[0.2em] text-amber-400 hover:text-amber-300 ${focusCls}`}>{t('guides.allGuides')} <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedGuides.slice(0, 3).map(g => <GuideCard key={g.slug} guide={g} />)}
          </div>
        </section>
      )}

      <FinalCta title={t('guides.ctaArticleTitle')} text={t('guides.ctaArticleText')} waMessage={waMessage} photo={photos.finalCta} />

      <SharedFooter />
      <WhatsAppFloatingButton message={waMessage} compact />
    </div>
  );
}
