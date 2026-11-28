// Luo kysymysten SVG-kuvitukset kansioon public/images/history/
import fs from 'fs';
import path from 'path';
import { frame } from './svg-frame.mjs';
import images6a from './images-6a.mjs';
import images6b from './images-6b.mjs';
import images6c from './images-6c.mjs';
import images7 from './images-7.mjs';
import { grade7Images } from './add-grade7.mjs';
import imagesMore from './images-more.mjs';
import { moreImages } from './add-more-6-7.mjs';
import images8 from './images-8.mjs';
import { grade8Images } from './add-grade8.mjs';
import images9 from './images-9.mjs';
import { grade9Images } from './add-grade9.mjs';
import imagesMore89 from './images-more-8-9.mjs';
import { more89Images } from './add-more-8-9.mjs';
import invA from './images-inv-A.mjs';
import invB from './images-inv-B.mjs';
import invC from './images-inv-C.mjs';
import invD from './images-inv-D.mjs';
import invE from './images-inv-E.mjs';
import invF from './images-inv-F.mjs';
import invG7 from './images-inv2-7.mjs';
import invG6 from './images-inv2-6.mjs';
import invG8 from './images-inv2-8.mjs';
import invG9 from './images-inv2-9.mjs';

const ground = `    <path d="M0 270 Q160 245 320 262 T640 255 V360 H0 Z" fill="url(#grass)"/>`;

const images = {
  // Kivikauden työkalut: kivikirves ja piikiviterä
  hist_6_01: frame('a', `${ground}
    <g transform="rotate(-28 250 190)">
      <rect x="238" y="110" width="22" height="190" rx="8" fill="url(#wood)"/>
      <path d="M200 120 Q250 80 310 112 L300 160 Q250 150 205 165 Z" fill="url(#stone)"/>
      <path d="M232 128 l40 -6 M228 146 l44 -4" stroke="#e9e2d2" stroke-width="3" fill="none" opacity="0.7"/>
      <path d="M236 150 l26 0 M236 164 l26 0 M236 178 l26 0" stroke="#5a3a1a" stroke-width="5"/>
    </g>
    <g transform="rotate(18 420 200)">
      <path d="M380 120 L420 90 L450 140 L440 250 L410 255 L395 140 Z" fill="#6f6a7a"/>
      <path d="M400 120 L420 100 L436 140 L428 240 L414 242 L405 140 Z" fill="#9a94a8" stroke="none"/>
      <path d="M404 140 l22 8 M402 170 l26 6 M404 200 l22 4" stroke="#3a3542" stroke-width="2" fill="none"/>
    </g>
    <ellipse cx="510" cy="282" rx="40" ry="14" fill="#e8dcc2"/>
    <path d="M478 280 q30 -18 66 0" fill="none" stroke-width="3"/>`),

  // Metsästys, kalastus ja keräily: jousi, nuoli, kala ja marjat
  hist_6_02: frame('b', `${ground}
    <path d="M150 70 Q260 180 150 300" fill="none" stroke="url(#wood)" stroke-width="12"/>
    <path d="M150 70 Q260 180 150 300" fill="none" stroke-width="3"/>
    <line x1="150" y1="72" x2="150" y2="298" stroke="#e8dcc2" stroke-width="2"/>
    <line x1="140" y1="185" x2="330" y2="185" stroke="#6b4220" stroke-width="6"/>
    <path d="M330 172 L360 185 L330 198 Z" fill="url(#stone)"/>
    <path d="M140 175 l-20 -10 M140 195 l-20 10" stroke="#b03a2e" stroke-width="6"/>
    <g transform="translate(420 150)">
      <path d="M0 30 Q50 -20 110 30 Q50 80 0 30 Z" fill="#6f9fb8"/>
      <path d="M110 30 L145 5 L140 30 L145 55 Z" fill="#4e7f99"/>
      <circle cx="25" cy="24" r="5" fill="#2b1a0c"/>
      <path d="M50 12 q10 18 0 36 M70 10 q10 20 0 40" fill="none" stroke="#3d6a82" stroke-width="3"/>
    </g>
    <g transform="translate(470 270)">
      <path d="M-60 0 Q0 -40 60 0" fill="none" stroke="#4e6b26" stroke-width="5"/>
      <circle cx="-30" cy="-8" r="13" fill="#2f3f8f"/>
      <circle cx="-6" cy="-14" r="13" fill="#3a4ea8"/>
      <circle cx="20" cy="-8" r="13" fill="#b0263a"/>
      <circle cx="40" cy="2" r="11" fill="#c7354a"/>
    </g>`),

  // Maanviljelyn alku: kylä ja viljapelto
  hist_6_03: frame('c', `${ground}
    <circle cx="540" cy="80" r="34" fill="#ffd66b"/>
    <g>
      <rect x="110" y="170" width="120" height="90" fill="#c69a5f"/>
      <path d="M95 175 L170 105 L245 175 Z" fill="#d8b55a"/>
      <path d="M120 160 l100 0 M135 145 l70 0" stroke="#8f7232" stroke-width="3"/>
      <rect x="155" y="210" width="30" height="50" fill="#4a2e14"/>
      <rect x="260" y="195" width="90" height="65" fill="#b88a52"/>
      <path d="M248 200 L305 145 L362 200 Z" fill="#cfa84f"/>
      <rect x="292" y="225" width="24" height="35" fill="#4a2e14"/>
    </g>
    <g fill="#e2b93b" stroke-width="3">
      ${Array.from({ length: 9 }, (_, i) => {
        const x = 400 + i * 24;
        return `<line x1="${x}" y1="300" x2="${x}" y2="215" stroke="#8f7232"/><ellipse cx="${x}" cy="210" rx="7" ry="18"/>`;
      }).join('\n      ')}
    </g>
    <path d="M30 315 Q320 290 610 315" fill="none" stroke="#6b4a26" stroke-width="5" stroke-dasharray="14 12"/>`),

  // Pronssi = kupari + tina
  hist_6_04: frame('d', `
    <rect x="0" y="265" width="640" height="95" fill="#6b4a2a"/>
    <g>
      <path d="M70 210 L130 175 L210 190 L200 245 L110 255 Z" fill="#c8683a"/>
      <path d="M100 205 L140 188 L185 198" fill="none" stroke="#f0a070" stroke-width="3"/>
      <path d="M270 205 L320 185 L380 200 L372 245 L290 250 Z" fill="#b7bcc0"/>
      <path d="M295 207 L325 194 L360 203" fill="none" stroke="#eef1f3" stroke-width="3"/>
    </g>
    <text x="218" y="235" font-size="56" font-family="Georgia,serif" font-weight="bold" fill="#2b1a0c" stroke="none">+</text>
    <text x="400" y="235" font-size="56" font-family="Georgia,serif" font-weight="bold" fill="#2b1a0c" stroke="none">=</text>
    <path d="M460 190 L580 190 L560 245 L480 245 Z" fill="url(#bronze)"/>
    <path d="M475 200 L560 200" stroke="#ffe0a8" stroke-width="3"/>
    <path d="M300 335 q20 -40 0 -60 M320 335 q24 -46 0 -72 M340 335 q20 -40 0 -60" fill="none" stroke="#ff8a2a" stroke-width="6"/>`),

  // Rauta syrjäyttää pronssin: alasin, vasara ja hehkuva rautaterä
  hist_6_05: frame('e', `
    <rect x="0" y="275" width="640" height="85" fill="#4a3424"/>
    <path d="M200 205 L440 205 L420 230 L380 235 L380 275 L420 290 L220 290 L260 275 L260 235 L230 230 Z" fill="url(#metal)"/>
    <path d="M200 205 L140 212 L200 222 Z" fill="#7d8890"/>
    <path d="M250 200 L450 196 L470 186 L250 186 Z" fill="#ff7a2a"/>
    <path d="M260 192 L440 190" stroke="#ffe08a" stroke-width="3"/>
    <g transform="rotate(-35 470 120)">
      <rect x="455" y="60" width="22" height="170" rx="6" fill="url(#wood)"/>
      <rect x="425" y="40" width="82" height="42" rx="6" fill="url(#metal)"/>
    </g>
    <g fill="#ffd36b" stroke="none">
      <circle cx="330" cy="160" r="5"/><circle cx="300" cy="140" r="4"/><circle cx="365" cy="135" r="4"/>
      <circle cx="390" cy="160" r="3"/><circle cx="280" cy="168" r="3"/>
    </g>
    <path d="M90 300 L150 240 L165 255 L105 315 Z" fill="url(#bronze)"/>
    <path d="M135 255 l12 12" stroke-width="3"/>`),
};

// Muut kuvat: [runko, {sky}] -parit omista tiedostoistaan
for (const mod of [images6a, images6b, images6c, images7, imagesMore, images8, images9, imagesMore89, invA, invB, invC, invD, invE, invF, invG6, invG8, invG7, invG9]) {
  for (const [id, def] of Object.entries(mod)) {
    if (def) images[id] = frame(id, def[0], def[1]);
  }
}

// Kysymykset, joilla on sama aihe kuin toisella, käyttävät samaa kuvaa
const aliases = {
  hist_6_antiquity_04: 'hist_6_07',
  hist_6_middle_04: 'hist_6_14',
  hist_6_middle_08: 'hist_6_15',
  hist_6_ren_01: 'hist_6_19',
  hist_6_ren_06: 'hist_6_20',
  hist_7_01: 'hist_6_10',
  hist_7_02: 'hist_6_11',
  hist_8_01: 'hist_6_ind_01',
  ...grade7Images,
  ...moreImages,
  ...grade8Images,
  ...grade9Images,
  ...more89Images,
  // Keksintökysymykset, joille sopii jo olemassa oleva kuva
  hist_7_63: 'hist_9_39',
  hist_7_70: 'hist_8_05',
  hist_9_74: 'hist_9_53',
};

// Päivitä questions.json: jokaiselle kysymykselle imageUrl heti "correct"-rivin perään
const dataPath = path.join(process.cwd(), 'src', 'data', 'questions.json');
let currentId = '';
const missing = [];
const used = new Set();
const lines = fs.readFileSync(dataPath, 'utf8').split('\n').filter((l) => !/"imageUrl":/.test(l));
const out = [];
for (const line of lines) {
  const m = line.match(/"id": "(\w+)"/);
  if (m) currentId = m[1];
  out.push(line);
  if (/"correct":/.test(line)) {
    const file = aliases[currentId] ?? currentId;
    if (images[file]) {
      const indent = line.match(/^\s*/)[0];
      out.push(`${indent}"imageUrl": "images/history/${file}.svg",`);
      used.add(file);
    } else {
      missing.push(currentId);
    }
  }
}
const json = out.join('\n');
JSON.parse(json); // varmistus: tiedosto on yhä kelvollista JSONia
fs.writeFileSync(dataPath, json);
console.log(missing.length ? `⚠ ilman kuvaa: ${missing.join(', ')}` : '✓ kaikilla kysymyksillä on kuva');

// Kirjoita vain kysymysten käyttämät kuvat ja poista käyttämättömät
const outDir = path.join(process.cwd(), 'public', 'images', 'history');
fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) {
  if (f.endsWith('.svg') && !used.has(f.slice(0, -4))) fs.unlinkSync(path.join(outDir, f));
}
for (const id of used) fs.writeFileSync(path.join(outDir, `${id}.svg`), images[id]);
console.log(`✓ ${used.size} kuvaa kirjoitettu`);
