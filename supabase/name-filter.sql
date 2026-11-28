-- Nimimerkkien kirosanasuodatin tietokantaan. Sama lista ja normalisointi ovat pelissä
-- (src/nameFilter.ts). Aja Supabasen SQL Editorissa; voi ajaa uudelleen listaa päivitettäessä.

-- Pienet kirjaimet, numerot ja merkit kirjaimiksi (p4sk4 → paska), muut merkit pois
-- ja toistuvat kirjaimet yhdeksi (paaaska → paska)
create or replace function public.normalize_name(value text)
returns text
language sql
immutable
set search_path = ''
as $$
  select regexp_replace(
    regexp_replace(translate(lower(value), '4@31!05$7', 'aaeiioost'), '[^a-zåäö]', '', 'g'),
    '(.)\1+', '\1', 'g'
  );
$$;

create or replace function public.is_clean_name(value text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select not exists (
    select 1
    from unnest(array[
      -- suomi
      'pippeli', 'pillu', 'paska', 'perse', 'kyrpä', 'huora', 'vittu', 'saatana', 'perkele',
      'runkkari', 'mulkku', 'kusipää', 'lutka', 'hintti', 'neekeri', 'ryssä', 'natsi',
      -- englanti
      'fuck', 'shit', 'bitch', 'cunt', 'whore', 'pussy', 'nigger', 'nigga', 'faggot', 'nazi', 'hitler'
    ]) as word
    where strpos(public.normalize_name(value), public.normalize_name(word)) > 0
  );
$$;

alter table public.scores drop constraint if exists scores_name_clean;
alter table public.scores add constraint scores_name_clean check (public.is_clean_name(name));
