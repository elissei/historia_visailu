-- Huijausten esto: tulokset tallennetaan vain palvelimen funktion kautta.
-- Aja setup.sql:n ja name-filter.sql:n jälkeen Supabasen SQL Editorissa. Voi ajaa uudelleen.
--
-- Peli pyytää alussa pelikerran (start_game) ja lähettää lopussa tuloksen (submit_score).
-- Palvelin tarkistaa, että pelikerta on oikea ja käyttämätön, peliin on kulunut uskottava aika
-- ja pisteet ovat mahdollisia. Pelitila, luokka ja maksimipisteet tulevat palvelimelta.
-- Kysymykset ja vastaukset ovat pelin koodissa, joten sinnikästä skriptaajaa tämä ei estä,
-- mutta keksityt ja mahdottomat tulokset sekä pikalähetykset eivät mene läpi.

create table if not exists public.game_sessions (
  id uuid primary key default gen_random_uuid(),
  started_at timestamptz not null default now(),
  grade text not null check (grade in ('6', '7', '8', '9', 'all', 'fi')),
  mode text not null check (mode in ('quiz', 'timeline')),
  timed boolean not null default false,
  used boolean not null default false
);

-- Pelikertoja ei voi lukea eikä muokata suoraan, vain alla olevien funktioiden kautta
alter table public.game_sessions enable row level security;
revoke all on public.game_sessions from anon, authenticated;

create or replace function public.start_game(p_mode text, p_grade text, p_timed boolean)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_id uuid;
begin
  -- Vanhat pelikerrat pois, ettei taulu kasva loputtomasti
  delete from public.game_sessions where started_at < now() - interval '1 day';
  insert into public.game_sessions (mode, grade, timed)
  values (p_mode, p_grade, p_mode = 'quiz' and coalesce(p_timed, false))
  returning id into new_id;
  return new_id;
end;
$$;

create or replace function public.submit_score(p_session uuid, p_name text, p_score integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  s public.game_sessions;
  elapsed interval;
  max_total integer;
  ok boolean;
begin
  -- Pelikerta lukitaan, jotta samaa ei voi käyttää kahdesti
  select * into s from public.game_sessions where id = p_session for update;
  if not found or s.used or s.started_at < now() - interval '2 hours' then
    raise exception 'Pelikerta ei kelpaa';
  end if;

  elapsed := now() - s.started_at;
  if elapsed < (case when s.mode = 'quiz' then interval '10 seconds' else interval '15 seconds' end) then
    raise exception 'Peli pelattiin liian nopeasti';
  end if;

  -- 10 kysymystä × 10 p (ajastimella 11–15 p), aikajana 4 × 5 korttia × 5 p
  max_total := case when s.mode = 'quiz' and s.timed then 150 else 100 end;
  if p_score is null or p_score < 0 or p_score > max_total then
    raise exception 'Mahdoton pistemäärä';
  end if;
  if s.mode = 'timeline' then
    ok := p_score % 5 = 0;
  elsif not s.timed then
    ok := p_score % 10 = 0;
  else
    -- k oikeaa vastausta antaa 11k–15k pistettä
    ok := exists (select 1 from generate_series(0, 10) k where p_score between 11 * k and 15 * k);
  end if;
  if not ok then
    raise exception 'Mahdoton pistemäärä';
  end if;

  update public.game_sessions set used = true where id = s.id;
  -- Nimimerkin pituus ja kirosanat tarkistetaan scores-taulun säännöissä
  insert into public.scores (name, grade, mode, timed, score, total)
  values (btrim(p_name), s.grade, s.mode, s.timed, p_score, max_total);
  return true;
end;
$$;

revoke execute on function public.start_game(text, text, boolean) from public;
revoke execute on function public.submit_score(uuid, text, integer) from public;
grant execute on function public.start_game(text, text, boolean) to anon;
grant execute on function public.submit_score(uuid, text, integer) to anon;

-- Suora lisäys tulostauluun pois: tulokset kulkevat vain submit_score-funktion kautta
drop policy if exists "Kuka tahansa voi lisätä tuloksen" on public.scores;
revoke insert on public.scores from anon;
