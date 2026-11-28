-- Pelin palvelinpuoli: kysymykset ja oikeat vastaukset ovat vain tietokannassa.
-- Palvelin arpoo kierroksen, tarkistaa jokaisen vastauksen, mittaa vastausajan ja laskee pisteet.
-- Selain ei koskaan saa oikeaa vastausta ennen kuin on vastannut.
-- Aja setup.sql:n ja name-filter.sql:n jälkeen Supabasen SQL Editorissa. Voi ajaa uudelleen.
-- Kysymykset tuodaan erikseen: node scripts/build-seed.mjs ja private/seed.sql SQL Editorissa.

-- Kysymykset ja aikajana: ei mitään oikeuksia selaimelle
create table if not exists public.questions (
  id text primary key,
  grade text not null check (grade in ('6', '7', '8', '9')),
  finnish boolean not null default false,
  question text not null,
  options text[] not null check (cardinality(options) between 2 and 6),
  correct text not null,
  image_url text,
  image_alt text,
  explanation text,
  check (correct = any (options))
);

create table if not exists public.timeline_events (
  id text primary key references public.questions (id) on delete cascade,
  year integer not null,
  label text not null,
  when_text text not null
);

-- Kierrokset: mitä kysyttiin, missä kohtaa ollaan ja paljonko pisteitä on kertynyt
create table if not exists public.rounds (
  id uuid primary key default gen_random_uuid(),
  started_at timestamptz not null default now(),
  grade text not null check (grade in ('6', '7', '8', '9', 'all', 'fi')),
  mode text not null check (mode in ('quiz', 'timeline')),
  timed boolean not null default false,
  items jsonb not null,               -- visailu: kysymysten id:t, aikajana: tehtävien id-listat
  position integer not null default 0, -- nykyinen kysymys tai tehtävä
  step_started_at timestamptz not null default now(),
  answered boolean not null default false,
  score integer not null default 0,
  max_score integer not null,
  finished boolean not null default false,
  submitted boolean not null default false
);

-- Pyyntöjen rajoitus: pelaajan IP-osoitteen tiiviste (ei itse osoitetta), poistuu vuorokaudessa
alter table public.rounds add column if not exists client text;
create index if not exists rounds_client_started_idx on public.rounds (client, started_at);
create index if not exists rounds_started_idx on public.rounds (started_at);

alter table public.questions enable row level security;
alter table public.timeline_events enable row level security;
alter table public.rounds enable row level security;
revoke all on public.questions, public.timeline_events, public.rounds from anon, authenticated;

-- Valintanäkymän määrät: montako kysymystä ja aikajanan tapahtumaa kullakin luokalla on
create or replace function public.game_catalog()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'quiz', jsonb_build_object(
      '6', count(*) filter (where q.grade = '6'), '7', count(*) filter (where q.grade = '7'),
      '8', count(*) filter (where q.grade = '8'), '9', count(*) filter (where q.grade = '9'),
      'all', count(*), 'fi', count(*) filter (where q.finnish)),
    'timeline', jsonb_build_object(
      '6', count(t.id) filter (where q.grade = '6'), '7', count(t.id) filter (where q.grade = '7'),
      '8', count(t.id) filter (where q.grade = '8'), '9', count(t.id) filter (where q.grade = '9'),
      'all', count(t.id), 'fi', count(t.id) filter (where q.finnish)))
  from public.questions q
  left join public.timeline_events t on t.id = q.id;
$$;

create or replace function public.start_round(p_mode text, p_grade text, p_timed boolean)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_timed boolean := p_mode = 'quiz' and coalesce(p_timed, false);
  v_items jsonb;
  v_max integer;
  v_round uuid;
  v_headers jsonb;
  v_client text;
  v_payload jsonb;
  -- aikajana
  v_gap integer := case p_grade when '6' then 15 when '7' then 4 when '8' then 2 when '9' then 2 when 'all' then 25 else 3 end;
  v_used text[] := '{}';
  v_picked text[];
  v_years integer[];
  v_puzzles jsonb := '[]';
  v_allow_used boolean;
  v_order text[];
  ev record;
  i integer;
begin
  if p_mode not in ('quiz', 'timeline') or p_grade not in ('6', '7', '8', '9', 'all', 'fi') then
    raise exception 'Tuntematon pelimuoto tai luokka';
  end if;
  delete from public.rounds where started_at < now() - interval '1 day';

  -- Rajoitus. Koululuokka voi olla saman osoitteen takana, joten rajat ovat väljät.
  v_headers := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb;
  v_client := md5(coalesce(
    v_headers ->> 'cf-connecting-ip',
    v_headers ->> 'x-real-ip',
    trim(split_part(v_headers ->> 'x-forwarded-for', ',', 1)),
    'tuntematon'
  ));
  if (select count(*) from public.rounds where client = v_client and started_at > now() - interval '1 minute') >= 60
     or (select count(*) from public.rounds where client = v_client and started_at > now() - interval '10 minutes') >= 400 then
    raise exception 'Liian monta peliä lyhyessä ajassa. Odota hetki ja yritä uudelleen.';
  end if;
  if (select count(*) from public.rounds where started_at > now() - interval '1 minute') >= 1000 then
    raise exception 'Palvelu on juuri nyt ruuhkainen. Yritä hetken päästä uudelleen.';
  end if;

  if p_mode = 'quiz' then
    select jsonb_agg(id) into v_items from (
      select id from public.questions
      where p_grade = 'all' or (p_grade = 'fi' and finnish) or grade = p_grade
      order by random() limit 10
    ) picked;
    if v_items is null or jsonb_array_length(v_items) < 5 then
      raise exception 'Tälle luokalle ei ole tarpeeksi kysymyksiä';
    end if;
    v_max := jsonb_array_length(v_items) * (case when v_timed then 15 else 10 end);
    -- Kysymykset selaimelle ilman oikeaa vastausta, vaihtoehdot sekoitettuina
    select jsonb_agg(jsonb_build_object(
      'id', q.id, 'question', q.question, 'imageUrl', q.image_url, 'imageAlt', q.image_alt,
      'options', (select jsonb_agg(o order by random()) from unnest(q.options) o)
    ) order by n.ord) into v_payload
    from jsonb_array_elements_text(v_items) with ordinality n(id, ord)
    join public.questions q on q.id = n.id;
  else
    -- 4 tehtävää × 5 korttia, korttien vuosien välillä riittävä ero. Ensin käyttämättömistä
    -- korteista, tarvittaessa myös jo nähdyistä (kuten pelin aiemmassa versiossa).
    for i in 1..4 loop
      v_picked := '{}';
      v_years := '{}';
      foreach v_allow_used in array array[false, true] loop
        for ev in
          select t.id, t.year from public.timeline_events t join public.questions q on q.id = t.id
          where p_grade = 'all' or (p_grade = 'fi' and q.finnish) or q.grade = p_grade
          order by random()
        loop
          exit when cardinality(v_picked) = 5;
          continue when (not v_allow_used and ev.id = any (v_used)) or ev.id = any (v_picked);
          if not exists (select 1 from unnest(v_years) y where abs(y - ev.year) < v_gap) then
            v_picked := v_picked || ev.id;
            v_years := v_years || ev.year;
          end if;
        end loop;
      end loop;
      exit when cardinality(v_picked) < 2;
      v_used := v_used || v_picked;
      -- Sekoita niin, ettei tehtävä ala valmiiksi oikeassa järjestyksessä
      loop
        select array_agg(id order by random()) into v_order from unnest(v_picked) id;
        exit when exists (
          select 1 from unnest(v_order) with ordinality a(id, n)
          join unnest(v_order) with ordinality b(id, n) on b.n = a.n + 1
          join public.timeline_events ta on ta.id = a.id
          join public.timeline_events tb on tb.id = b.id
          where ta.year > tb.year
        );
      end loop;
      v_puzzles := v_puzzles || jsonb_build_array(to_jsonb(v_order));
    end loop;
    if jsonb_array_length(v_puzzles) = 0 then
      raise exception 'Tälle luokalle ei ole tarpeeksi aikajanan tapahtumia';
    end if;
    v_items := v_puzzles;
    select count(*) * 5 into v_max from jsonb_array_elements(v_items) p, jsonb_array_elements_text(p) e;
    -- Kortit selaimelle ilman vuosilukuja
    select jsonb_agg((
      select jsonb_agg(jsonb_build_object('id', t.id, 'label', t.label, 'imageUrl', q.image_url) order by e.n)
      from jsonb_array_elements_text(p.puzzle) with ordinality e(id, n)
      join public.timeline_events t on t.id = e.id
      join public.questions q on q.id = t.id
    ) order by p.n) into v_payload
    from jsonb_array_elements(v_items) with ordinality p(puzzle, n);
  end if;

  insert into public.rounds (grade, mode, timed, items, max_score, client)
  values (p_grade, p_mode, v_timed, v_items, v_max, v_client)
  returning id into v_round;
  return jsonb_build_object('round', v_round, 'maxScore', v_max, 'items', v_payload);
end;
$$;

-- Vastaa nykyiseen kysymykseen. p_answer = null tarkoittaa, että aika loppui.
create or replace function public.answer_question(p_round uuid, p_answer text)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  r public.rounds;
  q public.questions;
  v_elapsed numeric;
  v_left integer;
  v_ok boolean;
  v_points integer := 0;
begin
  select * into r from public.rounds where id = p_round for update;
  if not found or r.mode <> 'quiz' or r.finished or r.answered then
    raise exception 'Kierros ei kelpaa';
  end if;
  select * into q from public.questions where id = r.items ->> r.position;

  -- Ajastimessa on 20 s; puoli sekuntia annetaan anteeksi verkkoviiveenä
  v_elapsed := greatest(extract(epoch from now() - r.step_started_at) - 0.5, 0);
  v_left := 20 - floor(v_elapsed)::integer;
  v_ok := p_answer is not null and p_answer = q.correct and (not r.timed or v_left > 0);
  if v_ok then
    v_points := 10 + case when r.timed then ceil(v_left / 4.0)::integer else 0 end;
  end if;

  update public.rounds set
    answered = true,
    score = score + v_points,
    finished = r.position + 1 >= jsonb_array_length(r.items)
  where id = r.id;
  return jsonb_build_object('ok', v_ok, 'correct', q.correct, 'explanation', q.explanation,
    'points', v_points, 'score', r.score + v_points);
end;
$$;

-- Siirry seuraavaan kysymykseen; ajastin käynnistyy palvelimella tästä
create or replace function public.next_question(p_round uuid)
returns boolean
language plpgsql
volatile
security definer
set search_path = ''
as $$
begin
  update public.rounds set position = position + 1, answered = false, step_started_at = now()
  where id = p_round and mode = 'quiz' and answered and not finished;
  if not found then
    raise exception 'Kierros ei kelpaa';
  end if;
  return true;
end;
$$;

-- Tarkista nykyisen aikajanatehtävän järjestys
create or replace function public.check_timeline(p_round uuid, p_order text[])
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  r public.rounds;
  v_puzzle text[];
  v_sorted text[];
  v_correct integer;
  v_events jsonb;
begin
  select * into r from public.rounds where id = p_round for update;
  if not found or r.mode <> 'timeline' or r.finished then
    raise exception 'Kierros ei kelpaa';
  end if;
  select array_agg(e) into v_puzzle from jsonb_array_elements_text(r.items -> r.position) e;
  -- Järjestyksessä pitää olla täsmälleen tehtävän kortit
  if cardinality(p_order) <> cardinality(v_puzzle) or not (p_order @> v_puzzle and v_puzzle @> p_order) then
    raise exception 'Väärät kortit';
  end if;

  select array_agg(t.id order by t.year), jsonb_agg(jsonb_build_object(
      'id', t.id, 'label', t.label, 'when', t.when_text, 'year', t.year, 'explanation', q.explanation
    ) order by t.year)
  into v_sorted, v_events
  from public.timeline_events t join public.questions q on q.id = t.id
  where t.id = any (v_puzzle);

  select count(*) into v_correct from generate_series(1, cardinality(v_sorted)) i where p_order[i] = v_sorted[i];

  update public.rounds set
    position = position + 1,
    score = score + v_correct * 5,
    finished = r.position + 1 >= jsonb_array_length(r.items)
  where id = r.id;
  return jsonb_build_object('correctCount', v_correct, 'sorted', v_events, 'score', r.score + v_correct * 5);
end;
$$;

-- Tallenna valmis kierros tulostaululle. Pisteet tulevat palvelimelta, eivät selaimesta.
create or replace function public.submit_round(p_round uuid, p_name text)
returns boolean
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  r public.rounds;
begin
  select * into r from public.rounds where id = p_round for update;
  if not found or not r.finished or r.submitted then
    raise exception 'Kierros ei kelpaa';
  end if;
  update public.rounds set submitted = true where id = r.id;
  -- Nimimerkin pituus ja kirosanat tarkistetaan scores-taulun säännöissä
  insert into public.scores (name, grade, mode, timed, score, total)
  values (btrim(p_name), r.grade, r.mode, r.timed, r.score, r.max_score);
  return true;
end;
$$;

revoke execute on function public.game_catalog() from public;
revoke execute on function public.start_round(text, text, boolean) from public;
revoke execute on function public.answer_question(uuid, text) from public;
revoke execute on function public.next_question(uuid) from public;
revoke execute on function public.check_timeline(uuid, text[]) from public;
revoke execute on function public.submit_round(uuid, text) from public;
grant execute on function public.game_catalog() to anon;
grant execute on function public.start_round(text, text, boolean) to anon;
grant execute on function public.answer_question(uuid, text) to anon;
grant execute on function public.next_question(uuid) to anon;
grant execute on function public.check_timeline(uuid, text[]) to anon;
grant execute on function public.submit_round(uuid, text) to anon;

-- Edellisen version funktiot (anti-cheat.sql) pois käytöstä
drop function if exists public.start_game(text, text, boolean);
drop function if exists public.submit_score(uuid, text, integer);
drop table if exists public.game_sessions;
