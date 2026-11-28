// Lisää kuvien vaihtoehtoiset tekstit (imageAlt) kysymyksiin tiedostoista scripts/alt-texts-*.json
// Käyttö: node scripts/merge-alt-texts.mjs
import fs from 'fs';
import path from 'path';

const alts = {};
for (const f of fs.readdirSync('scripts').filter((f) => /^alt-texts-.*\.json$/.test(f))) {
  Object.assign(alts, JSON.parse(fs.readFileSync(path.join('scripts', f), 'utf8')));
}
const file = path.join('src', 'data', 'questions.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const missing = [];
for (const list of Object.values(data.history)) {
  list.forEach((q, i) => {
    const alt = alts[q.id];
    if (!alt) return missing.push(q.id);
    // imageAlt heti imageUrl:n perään
    const entries = Object.entries(q).filter(([k]) => k !== 'imageAlt');
    const at = entries.findIndex(([k]) => k === 'imageUrl') + 1;
    entries.splice(at, 0, ['imageAlt', alt]);
    list[i] = Object.fromEntries(entries);
  });
}
fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(missing.length ? `⚠ ilman alt-tekstiä: ${missing.join(', ')}` : '✓ kaikilla kysymyksillä on alt-teksti');
