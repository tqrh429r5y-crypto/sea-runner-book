// ============ NAVI DA CROCIERA A LA SPEZIA NEL 2027 (pagina /shore-excursion, lavoro 6.25) ============
// Fonti: cruisetimetables.com e cruisemapper.com, lette e confrontate il 22/12/2026. Qui ci sono SOLO gli scali
// presenti in tutte e due. Il calendario ufficiale del porto (speziacarrara.cruises) a quella data era vuoto:
// ricontrollare quando esce e aggiornare anche CRUISE_CALLS_CHECKED.
// Una riga per scalo: MM-GG|nave|arrivo|partenza. Orari mancanti = le fonti non li danno.
// Partenza "+17" = la nave resta la notte e parte il giorno dopo alle 17.
export const CRUISE_CALLS_YEAR = 2027;
export const CRUISE_CALLS_CHECKED = '2026-12-22';

const RAW = `
03-06|Azamara Onward|8|18
03-10|Oceania Sirena|7|18
03-16|Explora II|8|20
03-17|Mein Schiff 4|7:30|19
03-25|Seven Seas Voyager|8|20
03-27|Mein Schiff Flow|7:30|19
04-05|Costa Fascinosa|8|18
04-07|Mein Schiff 4|7:30|19
04-09|Balmoral
04-12|Costa Fascinosa|8|18
04-16|Sun Princess|7|+17
04-19|Costa Fascinosa|8|18
04-23|Mein Schiff 4|7:30|18
04-24|Oceania Sirena|8|18
04-25|Marella Discovery|8|20
04-26|Costa Fascinosa|8|18
04-27|MSC World Europa|7|18
05-01|Seabourn Ovation|8|18
05-02|Royal Clipper
05-03|AIDAcosma|7|18
05-03|Mein Schiff Flow|7:30|19
05-04|MSC World Europa|7|18
05-05|Rhapsody of the Seas|7|19
05-05|Mein Schiff 1|7:30|19
05-08|Sun Princess|7|19
05-08|Odyssey of the Seas|7|18
05-08|AIDAperla|7:30|19
05-09|Celebrity Constellation|7|20
05-09|Explora I|8|20
05-09|Costa Fascinosa|8|18
05-10|Brilliance of the Seas|7|19
05-11|MSC World Europa|7|18
05-12|Legend of the Seas|8:30|20
05-13|Celebrity Xcel|7|19
05-14|Celebrity Equinox|7|+19
05-16|Arvia
05-16|Costa Fascinosa|8|18
05-17|Royal Clipper
05-17|AIDAcosma|7|18
05-18|MSC World Europa|7|18
05-19|Seven Seas Grandeur|7|22
05-19|Renaissance
05-19|Legend of the Seas|8:30|20
05-24|Mein Schiff Flow|7:30|18
05-24|Costa Fascinosa|8|18
05-25|Marella Discovery|7|19
05-25|MSC World Europa|7|18
05-25|Explorer of the Seas|7|19
05-26|Legend of the Seas|8:30|20
05-28|Sun Princess|7|+17
05-29|Celebrity Constellation|7|19
05-30|Star Legend|8|17
05-31|AIDAcosma|7|18
05-31|Azamara Onward|8|18
06-01|MSC World Europa|7|18
06-02|Legend of the Seas|8:30|20
06-03|Celebrity Xcel|7|19
06-03|Star Clipper
06-03|Star Legend|8|22
06-05|Celebrity Constellation|7|19
06-06|Azura
06-08|MSC World Europa|7|18
06-09|Legend of the Seas|8:30|20
06-11|Celebrity Equinox|7|+19
06-11|Mein Schiff Flow|7:30|19
06-13|Arvia
06-14|AIDAcosma|7|18
06-14|Crystal Symphony|7|18
06-15|Explorer of the Seas|7|19
06-15|Marella Discovery|7|19
06-15|MSC World Europa|7|18
06-16|Legend of the Seas|8:30|20
06-16|Queen Elizabeth
06-19|Oceania Sirena|8|18
06-20|Mein Schiff Flow|7:30|19
06-22|MSC World Europa|7|18
06-23|Legend of the Seas|8:30|20
06-23|Oceania Sirena|8|18
06-24|Resilient Lady|8|20
06-26|Celebrity Constellation|7|19
06-28|AIDAcosma|7|18
06-29|MSC World Europa|7|18
06-30|Legend of the Seas|7|20
07-04|Explora I|8|20
07-04|Oceania Allura|7|19
07-06|Celebrity Xcel|7|19
07-06|MSC World Europa|7|18
07-06|Resilient Lady|8|19
07-07|Legend of the Seas|7|20
07-07|Queen Elizabeth
07-09|Mein Schiff Flow|7:30|19
07-10|Celebrity Equinox|7|+19
07-11|Arvia
07-12|AIDAcosma|7|18
07-13|Celebrity Xcel|7|19
07-13|Marella Discovery|7|19
07-13|MSC World Europa|7|18
07-14|Legend of the Seas|7|20
07-17|Celebrity Constellation|7|19
07-20|MSC World Europa|7|18
07-21|Azamara Onward|8|22
07-21|Legend of the Seas|7|20
07-22|Star Clipper
07-24|Queen Elizabeth
07-26|AIDAcosma|7|18
07-27|Explorer of the Seas|7|19
07-27|MSC World Europa|7|18
07-28|Legend of the Seas|7|20
08-01|Explora I|8|20
08-03|MSC World Europa|7|18
08-04|Legend of the Seas|7|20
08-05|Europa 2|7|+4
08-06|Celebrity Equinox|7|+19
08-06|Mein Schiff Flow|7:30|19
08-08|Celebrity Constellation|7|19
08-08|Mariner of the Seas|6:45|20
08-09|AIDAcosma|7|18
08-10|Celebrity Xcel|7|19
08-10|MSC World Europa|7|18
08-10|Oceania Allura|7|19
08-11|Legend of the Seas|7|20
08-11|SeaDream II
08-14|Oceania Sirena|8|18
08-15|Mein Schiff Flow|7:30|19
08-15|Queen Elizabeth
08-17|Explorer of the Seas|7|17
08-17|MSC World Europa|7|18
08-18|Legend of the Seas|7|20
08-20|Sun Princess|7|+17
08-22|Arvia
08-22|Norwegian Dawn|7|19
08-23|AIDAcosma|7|18
08-24|Marella Discovery|7|19
08-24|MSC World Europa|7|18
08-25|Legend of the Seas|7|20
08-28|Celebrity Constellation|7|19
08-29|Explora I|8|20
08-31|Celebrity Xcel|7|19
08-31|MSC World Europa|7|18
09-01|Legend of the Seas|8:30|20
09-03|Celebrity Equinox|7|+19
09-03|Mein Schiff Flow|7:30|19
09-05|Queen Elizabeth
09-06|AIDAcosma|7|18
09-06|Celebrity Xcel|7|19
09-07|Explorer of the Seas|7|19
09-07|MSC World Europa|7|18
09-08|Legend of the Seas|8:30|20
09-10|Sun Princess|7|+17
09-11|Oceania Nautica|8|19
09-12|Celebrity Eclipse|7|19
09-12|Mein Schiff Flow|7:30|19
09-13|Norwegian Dawn|9|20
09-14|MSC World Europa|7|18
09-15|Legend of the Seas|8:30|20
09-18|Celebrity Apex|8|20
09-18|Celebrity Constellation|7|19
09-19|Arvia
09-20|AIDAcosma|7|18
09-20|Costa Fascinosa|8|18
09-21|Marella Discovery|7|19
09-21|MSC World Europa|7|18
09-22|Legend of the Seas|8:30|20
09-26|Explora I|8|20
09-26|Norwegian Viva|7|18:30
09-26|Queen Elizabeth
09-27|Costa Fascinosa|8|18
09-27|Crystal Symphony|7|21
09-27|Mein Schiff 3|7:30|19
09-28|MSC World Europa|7|18
09-28|Oceania Nautica|8|19
09-28|Resilient Lady|8|19
09-29|Legend of the Seas|8:30|20
10-01|Celebrity Equinox|7|+19
10-02|Sun Princess|7|19
10-03|Star Clipper
10-04|AIDAcosma|7|18
10-04|Costa Fascinosa|8|18
10-05|MSC World Europa|7|18
10-06|Legend of the Seas|8:30|20
10-09|Celebrity Constellation|7|19
10-11|Balmoral
10-11|Costa Fascinosa|8|18
10-12|MSC World Europa|7|18
10-13|Legend of the Seas|8:30|20
10-14|Celebrity Xcel|7|19
10-16|Oceania Marina|7|19
10-18|AIDAcosma|7|18
10-18|Costa Fascinosa|8|18
10-19|MSC World Europa|7|18
10-19|Resilient Lady|8|19
10-20|Legend of the Seas|8:30|20
10-20|Mein Schiff 3|7:30|19
10-21|Norwegian Viva|13|22
10-22|Sun Princess|7|+17
10-24|Oceania Allura|7|18
10-25|Costa Fascinosa|8|18
10-26|MSC World Europa|7|18
10-27|Legend of the Seas|8:30|20
10-29|Celebrity Equinox|7|+19
11-01|AIDAcosma|7|18
11-01|Seven Seas Splendor|7|19
11-15|Norwegian Star|9|18
11-17|Seven Seas Voyager|7:45|22
11-27|Bolette
`;

const toHours = (s) => { const [h, m = 0] = s.split(':').map(Number); return h + m / 60; };
export const clock = (h) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;

// Orario consigliato: si sale in barca almeno un'ora e mezza dopo l'arrivo (mai prima delle 9:00) e si torna
// almeno 2 ore prima della partenza. Se ci stanno 7 ore → giornata intera, se ce ne stanno 4 → mezza giornata.
function suggest(arr, dep) {
  if (arr === null) return null;
  const start = Math.max(9, Math.ceil((arr + 1.5) * 2) / 2);
  const latest = dep - 2;
  if (start + 7 <= latest) return { kind: 'full', from: start, to: start + 7 };
  if (start + 4 <= latest) return { kind: 'half', from: start, to: start + 4 };
  return null;
}

// [{ month: 3, calls: [{ iso, day, weekday (0 = domenica), ship, arr, dep, overnight, tour }] }]
export const CRUISE_MONTHS = RAW.trim().split('\n').reduce((months, line) => {
  const [md, ship, a, d] = line.split('|');
  const [month, day] = md.split('-').map(Number);
  const overnight = !!d && d.startsWith('+');
  const arr = a ? toHours(a) : null;
  const dep = d ? toHours(d.replace('+', '')) : null;
  const call = {
    iso: `${CRUISE_CALLS_YEAR}-${md}`, day, ship, arr, dep, overnight,
    weekday: new Date(Date.UTC(CRUISE_CALLS_YEAR, month - 1, day)).getUTCDay(),
    tour: suggest(arr, overnight ? dep + 24 : dep),
  };
  const last = months[months.length - 1];
  if (last && last.month === month) last.calls.push(call); else months.push({ month, calls: [call] });
  return months;
}, []);
