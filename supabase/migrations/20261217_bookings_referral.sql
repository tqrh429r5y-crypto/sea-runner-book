-- Link affiliati (17/12/2026): codice del blog/partner da cui arriva la richiesta.
-- Colonna nuova, facoltativa (vuota per tutte le richieste esistenti e per quelle senza link partner).
-- Non cambia nessuna colonna esistente né le regole di sicurezza: il pubblico continua a poter solo inserire richieste "pending".
-- Il controllo accetta solo codici come quelli del sito (minuscole, numeri, - e _, 2–40 caratteri):
-- un inserimento con un codice strano viene rifiutato e il sito riprova senza codice (la richiesta non si perde).
alter table public.bookings add column if not exists referral text;
alter table public.bookings add constraint bookings_referral_format
  check (referral is null or referral ~ '^[a-z0-9][a-z0-9_-]{1,39}$');
comment on column public.bookings.referral is 'Codice partner da ?ref= (link affiliati dei blog), salvato dal sito per 30 giorni';
