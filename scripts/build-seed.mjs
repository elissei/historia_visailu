// Tekee kysymyksistä ja aikajanasta SQL-tiedoston private/seed.sql, joka ajetaan Supabasen
// SQL Editorissa aina kun kysymyksiä muutetaan. Lähde: private/questions.json ja private/timeline.json
// (eivät ole julkisessa repossa, koska niissä on oikeat vastaukset).
// Käyttö: node scripts/build-seed.mjs
import fs from 'fs';
import path from 'path';

const dir = path.join(process.cwd(), 'private');
const questions = JSON.parse(fs.readFileSync(path.join(dir, 'questions.json'), 'utf8')).history;
const timeline = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json'), 'utf8'));

// Suomi-kierroksen kysymykset: suomalaiset keksinnöt ja innovaatiot
const finnishIds = new Set([
  'hist_6_42', 'hist_6_52', 'hist_6_81', 'hist_7_25', 'hist_7_51', 'hist_7_70', 'hist_7_77', 'hist_7_82',
  'hist_7_105', 'hist_8_71', 'hist_8_72', 'hist_8_80', 'hist_8_82', 'hist_8_83', 'hist_8_94', 'hist_8_108',
  'hist_8_116', 'hist_9_29', 'hist_9_68', 'hist_9_72', 'hist_9_74', 'hist_9_77', 'hist_9_80', 'hist_9_82',
  'hist_9_83', 'hist_9_85', 'hist_9_93', 'hist_9_95', 'hist_9_103', 'hist_9_106', 'hist_9_114',
]);

const lit = (v) => (v === undefined || v === null ? 'null' : `'${String(v).replace(/'/g, "''")}'`);
const arr = (list) => `array[${list.map(lit).join(', ')}]::text[]`;

const ids = new Set();
const qRows = [];
for (const [grade, list] of Object.entries(questions)) {
  for (const q of list) {
    if (!q.options.includes(q.correct)) throw new Error(`${q.id}: oikea vastaus puuttuu vaihtoehdoista`);
    ids.add(q.id);
    qRows.push(
      `(${lit(q.id)}, ${lit(grade)}, ${finnishIds.has(q.id)}, ${lit(q.question)}, ${arr(q.options)}, ${lit(q.correct)}, ` +
        `${lit(q.imageUrl)}, ${lit(q.imageAlt)}, ${lit(q.explanation)})`
    );
  }
}
const tRows = timeline.map((e) => {
  if (!ids.has(e.id)) throw new Error(`${e.id}: aikajanan tapahtumalla ei ole kysymystä`);
  return `(${lit(e.id)}, ${e.year}, ${lit(e.label)}, ${lit(e.when)})`;
});

const sql = `-- Generoitu: node scripts/build-seed.mjs. Sisältää oikeat vastaukset, ei julkiseen repoon.
begin;
insert into public.questions (id, grade, finnish, question, options, correct, image_url, image_alt, explanation) values
${qRows.join(',\n')}
on conflict (id) do update set grade = excluded.grade, finnish = excluded.finnish, question = excluded.question,
  options = excluded.options, correct = excluded.correct, image_url = excluded.image_url,
  image_alt = excluded.image_alt, explanation = excluded.explanation;
delete from public.timeline_events;
insert into public.timeline_events (id, year, label, when_text) values
${tRows.join(',\n')};
delete from public.questions where id not in (${[...ids].map(lit).join(', ')});
commit;
select (select count(*) from public.questions) as questions, (select count(*) from public.timeline_events) as events;
`;
fs.writeFileSync(path.join(dir, 'seed.sql'), sql);
console.log(`private/seed.sql: ${qRows.length} kysymystä, ${tRows.length} aikajanan tapahtumaa, ${finnishIds.size} Suomi-kysymystä`);
