-- Historia visailun yhteinen tulostaulu.
-- Aja kerran Supabasen SQL Editorissa (Project → SQL Editor → New query → Run).

create table if not exists public.scores (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 20),
  grade text not null check (grade in ('6', '7', '8', '9', 'all', 'fi')),
  mode text not null check (mode in ('quiz', 'timeline')),
  timed boolean not null default false,
  score integer not null check (score >= 0),
  total integer not null check (total between 1 and 150),
  check (score <= total)
);

create index if not exists scores_board_idx on public.scores (mode, grade, score desc, created_at);

-- Rivitason suojaus: kuka tahansa saa lukea ja lisätä tuloksia, mutta ei muokata tai poistaa niitä
alter table public.scores enable row level security;

drop policy if exists "Tulokset näkyvät kaikille" on public.scores;
create policy "Tulokset näkyvät kaikille" on public.scores
  for select to anon using (true);

drop policy if exists "Kuka tahansa voi lisätä tuloksen" on public.scores;
create policy "Kuka tahansa voi lisätä tuloksen" on public.scores
  for insert to anon with check (created_at > now() - interval '1 minute');

-- Sallitaan anonyymille käyttäjälle vain luku ja lisäys
revoke all on public.scores from anon;
-- Kirjautuneilla käyttäjillä ei ole mitään oikeuksia (TRUNCATE ohittaisi rivitason säännöt)
revoke all on public.scores from authenticated;
grant select, insert on public.scores to anon;
