// Link affiliati per blog e partner (dal 17/12/2026).
// Un blog linka il sito con ?ref=<codice> (es. https://searunner.it/?ref=everysteph).
// Il codice si salva nella memoria del browser per REFERRAL_DAYS giorni, così resta
// anche se il cliente torna più tardi; quando invia la richiesta il codice va
// nell'email (riga "Referral") e nella colonna `referral` della tabella bookings.
// Nessun dato personale: solo il codice del blog e la data di arrivo.
// Usare solo dentro useEffect o funzioni chiamate da un click (pre-render, zona rossa 17).

export const REFERRAL_KEY = 'sr-ref';
export const REFERRAL_DAYS = 30;

// codici ammessi: lettere minuscole, numeri, trattino e trattino basso, 2–40 caratteri
export function cleanReferralCode(raw) {
  if (!raw) return '';
  const code = String(raw).trim().toLowerCase();
  return /^[a-z0-9][a-z0-9_-]{1,39}$/.test(code) ? code : '';
}

// legge ?ref= dall'indirizzo e lo salva (l'ultimo link cliccato vince)
export function captureReferral(search) {
  try {
    const code = cleanReferralCode(new URLSearchParams(search || '').get('ref'));
    if (!code) return;
    localStorage.setItem(REFERRAL_KEY, JSON.stringify({ code, ts: Date.now() }));
  } catch {}
}

// codice ancora valido, oppure '' (scaduto o assente)
export function getReferral() {
  try {
    const saved = JSON.parse(localStorage.getItem(REFERRAL_KEY) || 'null');
    if (!saved || !saved.code) return '';
    if (Date.now() - saved.ts > REFERRAL_DAYS * 24 * 60 * 60 * 1000) {
      localStorage.removeItem(REFERRAL_KEY);
      return '';
    }
    return cleanReferralCode(saved.code);
  } catch {
    return '';
  }
}
