-- Link affiliati (17/12/2026): codice del blog/partner da cui arriva la richiesta.
-- Colonna nuova, facoltativa (vuota per tutte le richieste esistenti e per quelle senza link partner).
-- Non cambia nessuna colonna esistente né le regole di sicurezza: il pubblico continua a poter solo inserire richieste "pending".
alter table public.bookings add column if not exists referral text;
comment on column public.bookings.referral is 'Codice partner da ?ref= (link affiliati dei blog), salvato dal sito per 30 giorni';
