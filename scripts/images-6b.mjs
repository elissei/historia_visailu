// 6. luokka: muinaiset kulttuurit ja keskiaika (antiquity_*, middle_*)
import * as p from './svg-parts.mjs';

const desert = { sky: ['#fbe3a8', '#e0a85a'] };
const dusk = { sky: ['#f2b072', '#8a3a2a'] };

export default {
  // Mesopotamia: porraspyramidi (zikkurat) ja nuolenpääkirjoitettu savitaulu
  hist_6_antiquity_01: [`
    ${p.sand()}${p.sun(540, 70, 30)}
    <g fill="#c9a06a"><rect x="90" y="220" width="280" height="50"/><rect x="130" y="170" width="200" height="50"/><rect x="170" y="120" width="120" height="50"/><rect x="205" y="85" width="50" height="35"/></g>
    <path d="M230 270 V120" stroke-width="18" stroke="#a8804a"/>
    <rect x="420" y="150" width="140" height="120" rx="14" fill="#c48a5a"/>
    ${[175, 200, 225, 250].map((y) => Array.from({ length: 5 }, (_, i) => `<path d="M${440 + i * 22} ${y} l10 6 l-10 6 Z" fill="#5a3a1a" stroke="none"/>`).join('')).join('')}`, desert],

  // Muinainen Egypti: Niili, palmut ja faaraon päähine
  hist_6_antiquity_02: [`
    ${p.sand()}${p.sun(530, 80, 40, '#ffc04a')}
    <path d="M0 320 Q320 290 640 315 V340 Q320 320 0 345 Z" fill="#4f86a6"/>
    ${p.palm(80, 300, 0.9)}${p.palm(560, 295, 0.8)}
    <g transform="translate(320 230)">
      <path d="M-90 40 L-70 -70 Q0 -130 70 -70 L90 40 L45 40 L40 -20 H-40 L-45 40 Z" fill="#f2c14e"/>
      ${[-60, -30, 30, 60].map((x) => `<path d="M${x} -60 L${x * 1.3} 40" stroke="#2f5d8a" stroke-width="10"/>`).join('')}
      <path d="M-40 -60 Q0 -40 40 -60 V30 Q0 60 -40 30 Z" fill="#c98a5a"/>
      <path d="M-24 -20 h16 M8 -20 h16" stroke-width="5"/><path d="M-8 60 v30 h16 v-30" fill="#2f5d8a"/>
    </g>`, desert],

  // Muinaiset urheilukilpailut: laakeriseppele, soihtu ja juoksija
  hist_6_antiquity_03: [`
    ${p.ground('#c9b58a')}
    ${p.column(60, 270, 180)}${p.column(580, 270, 180)}
    <g transform="translate(230 170)" fill="#6f9a3a">
      ${Array.from({ length: 9 }, (_, i) => { const a = (Math.PI * (i + 1)) / 10; return `<ellipse cx="${-Math.cos(a) * 70}" cy="${Math.sin(a) * 70}" rx="16" ry="8" transform="rotate(${(a * 180) / Math.PI} ${-Math.cos(a) * 70} ${Math.sin(a) * 70})"/>`; }).join('')}
    </g>
    <g transform="translate(430 290)">
      <path d="M-15 0 L0 -60 L20 0 M0 -60 L-30 -90 M0 -60 L30 -100" stroke="#c98a5a" stroke-width="10"/>
      <circle cx="4" cy="-82" r="14" fill="#c98a5a"/>
      <path d="M30 -100 L40 -140" stroke="url(#wood)" stroke-width="8"/><path d="M40 -140 q-14 -30 4 -50 q16 20 4 50 Z" fill="#ff8a2a"/>
    </g>`],

  // Roomalainen vesijohtosilta
  hist_6_antiquity_05: [`
    ${p.ground()}
    <path d="M20 90 H620 V120 H20 Z" fill="#d9c49a"/>
    <path d="M20 90 H620" stroke="#4f86a6" stroke-width="10"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${30 + i * 85} 120 h70 v-0 M${36 + i * 85} 270 V170 Q${65 + i * 85} 130 ${94 + i * 85} 170 V270" fill="none"/>`).join('')}
    <path d="M20 120 H620 V270 H20 Z" fill="#d9c49a" stroke="none"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${36 + i * 85} 272 V170 Q${66 + i * 85} 128 ${96 + i * 85} 170 V272 Z" fill="#a8d0e0"/>`).join('')}
    <path d="M20 120 H620" stroke-width="4"/>
    ${p.ground()}
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${36 + i * 85} 300 V170 Q${66 + i * 85} 128 ${96 + i * 85} 170 V300" fill="none" stroke-width="3"/>`).join('')}`],

  // Tulivuoren purkaus kaupungin yllä
  hist_6_antiquity_06: [`
    <path d="M220 280 L330 110 H390 L500 280 Z" fill="#5a4a40"/>
    <path d="M330 110 Q360 130 390 110 L370 160 L350 150 Z" fill="#ff6a2a"/>
    <g fill="#4a4040" stroke="none" opacity="0.9"><circle cx="360" cy="80" r="34"/><circle cx="320" cy="50" r="30"/><circle cx="400" cy="45" r="36"/><circle cx="450" cy="70" r="28"/><circle cx="280" cy="80" r="24"/></g>
    <g fill="#ff8a2a" stroke="none"><circle cx="300" cy="120" r="6"/><circle cx="430" cy="110" r="7"/><circle cx="470" cy="150" r="5"/></g>
    ${p.ground('#8a7a5a')}
    ${p.temple(60, 300, 140, 70)}
    ${[260, 340, 420, 500].map((x) => p.house(x, 305, 60, 45, '#efe6d2', '#b05a3a')).join('')}`, dusk],

  // Roomalainen betoni: Pantheonin kupoli
  hist_6_antiquity_07: [`
    ${p.ground('#a8875a')}
    <path d="M140 270 V170 Q320 30 500 170 V270 Z" fill="#d9ccae"/>
    <path d="M300 58 h40" stroke-width="10"/>
    <path d="M170 170 Q320 70 470 170" fill="none" stroke-width="3"/>
    ${[200, 250, 300, 350, 400, 440].map((x) => `<rect x="${x - 10}" y="190" width="20" height="80" fill="#efe6d2"/>`).join('')}
    <path d="M170 180 H470" stroke-width="5"/>
    <g transform="translate(560 300)"><path d="M-40 -10 h80 l-10 -30 h-60 Z" fill="#8a8a80"/><path d="M-30 -40 l10 -10 l10 10 l10 -12 l10 12 l10 -8" fill="none" stroke-width="3"/></g>`],

  // Suuri kirjasto: hyllyt täynnä kääröjä
  hist_6_antiquity_08: [`
    ${p.floor('#a8875a', 290)}
    ${p.column(50, 290, 250)}${p.column(590, 290, 250)}
    ${[80, 150, 220].map((y) => `<rect x="90" y="${y + 50}" width="460" height="10" fill="url(#wood)"/>
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${110 + i * 31}" cy="${y + 34}" r="15" fill="${i % 3 ? '#efe2c2' : '#d9c49a'}"/><circle cx="${110 + i * 31}" cy="${y + 34}" r="5" fill="#a8804a"/>`).join('')}`).join('')}`],

  // Keskiajan linna ja turnajaisliput
  hist_6_middle_01: [`
    ${p.ground()}${p.castle(320, 280, 1, '#b03a2e')}
    ${p.shield(90, 230, 0.6, '#2f5d8a', '<path d="M-30 -20 L30 30 M30 -20 L-30 30" stroke="#f2c14e" stroke-width="8"/>')}
    ${p.shield(550, 230, 0.6, '#b03a2e', '<path d="M0 -40 V40 M-30 0 H30" stroke="#f2c14e" stroke-width="8"/>')}`],

  // Luostarin kirjuri: avoin kirja, sulkakynä ja kynttilä
  hist_6_middle_02: [`
    <rect x="0" y="0" width="640" height="360" fill="#3a2a1e" opacity="0.35" stroke="none"/>
    <path d="M60 330 L120 230 H520 L580 330 Z" fill="url(#wood)"/>
    ${p.book(320, 280, 1.3)}
    <path d="M220 150 l12 6 l-12 6 Z M250 150 h20" fill="#b03a2e" stroke="none"/>
    ${p.quill(470, 250, 0.9)}
    <rect x="130" y="170" width="24" height="60" fill="#f2e6cc"/><path d="M142 170 q-12 -20 0 -40 q12 20 0 40" fill="#ffc04a"/>
    <circle cx="142" cy="150" r="40" fill="#ffd66b" opacity="0.25" stroke="none"/>`, { sky: ['#8a6a4a', '#3a2a1e'] }],

  // Viikinkien purjehdusretki
  hist_6_middle_03: [`
    ${p.sea(250, '#3f6f8f')}
    <path d="M0 200 L80 120 L150 200 Z M520 210 L590 110 L640 160 V210 Z" fill="#6a7a80"/>
    ${p.longship(320, 280, 1)}`, { sky: ['#d8e2e6', '#8ea4b0'] }],

  // Mekaaninen kello: torni ja hammasrattaat
  hist_6_middle_04: null, // killat: sama kuva kuin hist_6_14 (asetetaan build-skriptissä)
  hist_6_middle_05: [`
    ${p.ground()}
    <rect x="120" y="70" width="140" height="210" fill="#d9c49a"/>
    <path d="M110 70 L190 10 L270 70 Z" fill="#7a3a2a"/>
    <circle cx="190" cy="130" r="40" fill="#f2e6cc"/>
    <path d="M190 130 V100 M190 130 L210 140" stroke-width="5"/>
    <path d="M165 280 v-50 q25 -30 50 0 v50 Z" fill="#3a2514"/>
    ${[[420, 150, 70, '#c98a3c'], [520, 240, 50, '#9aa6ad'], [400, 270, 36, '#c98a3c']].map(([x, y, r, c]) => {
      const n = Math.round(r / 6);
      const teeth = Array.from({ length: n }, (_, i) => { const a = (i / n) * 360; return `<rect x="${x - 6}" y="${y - r - 10}" width="12" height="16" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`; }).join('');
      return `${teeth}<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r / 3}" fill="#5a3a1a"/>`;
    }).join('')}`],

  // Goottilainen tyyli: suippokaari-ikkuna ja ruusuikkuna lasimaalauksin
  hist_6_middle_06: [`
    <rect x="40" y="20" width="560" height="320" fill="#a8a090"/>
    <circle cx="320" cy="110" r="70" fill="#2f5d8a"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M320 110 L${320 + Math.cos((i * Math.PI) / 4) * 70} ${110 + Math.sin((i * Math.PI) / 4) * 70}" stroke-width="5"/>`).join('')}
    <circle cx="320" cy="110" r="22" fill="#b03a2e"/>
    ${[120, 470].map((x) => `<path d="M${x} 330 V170 Q${x + 25} 100 ${x + 50} 170 V330 Z" fill="#b03a2e"/>
      <path d="M${x} 230 h50 M${x} 280 h50 M${x + 25} 130 V330" stroke-width="4"/>
      <path d="M${x + 4} 280 h20 v46 h-20 Z" fill="#f2c14e"/><path d="M${x + 26} 180 h20 v48 h-20 Z" fill="#4e8a5a"/>`).join('')}
    <path d="M240 330 V230 Q320 160 400 230 V330 Z" fill="#3a2514"/>`],

  // Silkkitie: kamelikaravaani aavikolla
  hist_6_middle_07: [`
    ${p.sand()}${p.sun(540, 80, 40, '#ffc04a')}
    <path d="M0 230 Q120 190 260 220 Q380 180 520 215 Q600 200 640 210 V260 H0 Z" fill="#e6c27a"/>
    ${p.camel(170, 290, 1)}${p.camel(330, 285, 0.9)}${p.camel(480, 280, 0.8)}
    ${p.person(250, 292, 0.7, '#2f5d8a')}`, desert],

  hist_6_middle_08: null, // rutto: sama kuva kuin hist_6_15
};
