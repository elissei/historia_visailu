// 9. luokka: kylmä sota, sotien jälkeinen Suomi ja nykymaailma (hist_9_02 – hist_9_40)
import * as p from './svg-parts.mjs';

const night = { sky: ['#3a4a6a', '#141a28'] };
const space = { sky: ['#2a2f4a', '#07080f'] };
const winter = { sky: ['#e6eef2', '#9fb3c2'] };
const grey = { sky: ['#cfcabe', '#8a857a'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const tropic = { sky: ['#f6e8b8', '#c9a86a'] };

const stars = (n = 40, maxY = 220) =>
  Array.from({ length: n }, (_, i) => `<circle cx="${(i * 97) % 630 + 5}" cy="${(i * 61) % maxY + 8}" r="${1 + (i % 3) * 0.8}" fill="#fff" stroke="none"/>`).join('');
const star5 = (cx, cy, r, fill) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.42 : r;
    return `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
  });
  return `<polygon points="${pts.join(' ')}" fill="${fill}"/>`;
};
const compass = (cx, cy, r, fill = '#f7f7f2') =>
  `<g transform="translate(${cx} ${cy})"><circle r="${r * 0.55}" fill="none" stroke="${fill}" stroke-width="4"/>
   ${[0, 90, 180, 270].map((d) => `<path d="M0 ${-r} L${r * 0.14} 0 L0 ${r * 0.14} L${-r * 0.14} 0 Z" fill="${fill}" transform="rotate(${d})"/>`).join('')}</g>`;
const tank = (x, y, s = 1, fill = '#5a6a4a') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 0 Q-120 -30 -90 -36 H90 Q120 -30 110 0 Q100 20 80 20 H-80 Q-100 20 -110 0 Z" fill="#3a3a3a"/>
   ${[-75, -40, -5, 30, 65].map((cx) => `<circle cx="${cx}" cy="-8" r="14" fill="url(#metal)"/>`).join('')}
   <path d="M-90 -36 L-70 -70 H70 L90 -36 Z" fill="${fill}"/><path d="M-40 -70 Q-30 -100 20 -100 Q40 -100 44 -70 Z" fill="${fill}"/><rect x="40" y="-92" width="110" height="12" fill="${fill}"/></g>`;
const flag = (x, y, h, w, body) =>
  `<path d="M${x} ${y} V${y - h}" stroke-width="5"/><g transform="translate(${x} ${y - h})">${body(w)}</g>`;
const fiFlag = (w) => `<rect width="${w}" height="${w * 0.61}" fill="#f7f7f2"/><rect x="${w * 0.28}" width="${w * 0.17}" height="${w * 0.61}" fill="#1d4f91" stroke="none"/><rect y="${w * 0.22}" width="${w}" height="${w * 0.17}" fill="#1d4f91" stroke="none"/>`;
const kremlinTower = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-150" width="80" height="150" fill="#a8402e"/>
   <rect x="-30" y="-200" width="60" height="50" fill="#b84a36"/><path d="M-30 -200 L0 -290 L30 -200 Z" fill="#3f6a4a"/>
   <rect x="-14" y="-180" width="28" height="22" fill="#f2e6cc"/>${star5(0, -305, 18, '#d02a2a')}
   <path d="M-14 0 V-40 Q0 -56 14 -40 V0 Z" fill="#3a2514"/></g>`;
const crowd = (y, n = 20, x0 = 30, dx = 30) =>
  Array.from({ length: n }, (_, i) => `<circle cx="${x0 + i * dx}" cy="${y - (i % 2) * 12}" r="11" fill="#3a3a3a" stroke="none"/><path d="M${x0 + i * dx - 14} ${y + 30 - (i % 2) * 12} Q${x0 + i * dx} ${y + 4 - (i % 2) * 12} ${x0 + i * dx + 14} ${y + 30 - (i % 2) * 12} Z" fill="#4a4a4a" stroke="none"/>`).join('');
const block = (x, y, w, h, fill = '#c8c2b4') =>
  `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${fill}"/>
   ${Array.from({ length: Math.floor(h / 30) }, (_, r) => Array.from({ length: Math.floor(w / 26) }, (_, c) => `<rect x="${x + 8 + c * 26}" y="${y - h + 10 + r * 30}" width="14" height="16" fill="${(r + c) % 3 ? '#4a5a6a' : '#f2d68a'}" stroke="none"/>`).join('')).join('')}`;
const helicopter = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0 Q-50 -34 -10 -34 H20 Q50 -30 50 0 Q40 14 0 14 H-30 Q-50 14 -50 0 Z" fill="#4e5a3a"/>
   <path d="M40 -14 H130 L140 -30 H150 L144 -4 H40 Z" fill="#4e5a3a"/><path d="M-120 -44 H130" stroke-width="5"/><path d="M0 -34 V-44" stroke-width="6"/>
   <path d="M-40 -6 Q-36 -26 -14 -26 V-6 Z" fill="#9ec3d8"/><path d="M-40 26 H40 M-24 14 V26 M24 14 V26" stroke-width="4"/></g>`;

export default {
  // Rautaesirippu: raskas verho laskeutuu Euroopan kartan halki
  hist_9_02: [`
    ${p.floor('#5a3a1a', 300)}
    <rect x="80" y="30" width="480" height="270" fill="#e8dcc0"/>
    <path d="M110 120 Q160 70 230 90 Q260 140 240 200 Q200 260 140 250 Q100 200 110 120 Z" fill="#c8d0a8"/>
    <path d="M360 70 Q460 50 530 90 Q540 200 500 270 Q420 280 370 250 Q340 160 360 70 Z" fill="#d8c0a8"/>
    <rect x="270" y="30" width="80" height="20" fill="#3a3a3a"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M${276 + i * 18} 50 Q${270 + i * 18} 170 ${284 + i * 18} 296 H${294 + i * 18} Q${282 + i * 18} 170 ${292 + i * 18} 50 Z" fill="url(#metal)"/>`).join('')}
    <path d="M266 296 H354" stroke-width="5"/>`],

  // Nato 1949: kompassitähti Atlantin yllä, laivat kahden rannikon välillä
  hist_9_03: [`
    ${p.sea(210, '#2f5d8a')}
    <path d="M0 210 Q40 180 90 200 Q110 240 80 360 H0 Z" fill="#6a8a4a"/>
    <path d="M640 200 Q590 170 540 190 Q520 250 560 360 H640 Z" fill="#6a8a4a"/>
    ${[[220, 270, 0.7], [410, 300, 0.8]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-90 0 H90 L76 20 H-76 Z" fill="#6a6f74"/><rect x="-36" y="-26" width="60" height="26" fill="#7d838a"/><rect x="-8" y="-50" width="16" height="24" fill="#7d838a"/></g>`).join("")}
    <circle cx="320" cy="110" r="70" fill="#1d3f71"/>${compass(320, 110, 62)}`, blue],

  // Varsovan liitto: punainen tähti ja panssarivaunujen rivi
  hist_9_04: [`
    ${p.snow()}
    ${star5(320, 110, 70, '#c0202a')}
    ${tank(150, 300, 0.7, '#5a5a4a')}${tank(330, 310, 0.75, '#5a5a4a')}${tank(510, 300, 0.7, '#5a5a4a')}`, grey],

  // Marshall-apu: rahtilaiva, viljasäkit ja laatikot satamassa
  hist_9_06: [`
    ${p.sea(250, '#4f86a6')}
    <rect x="0" y="250" width="300" height="110" fill="url(#stone)"/>
    <g transform="translate(460 260)"><path d="M-150 0 H150 L130 40 H-130 Z" fill="#5a3a2a"/><rect x="-100" y="-40" width="90" height="40" fill="#d8d0bc"/><rect x="40" y="-60" width="26" height="60" fill="#2b2b2b"/><path d="M-20 -40 V-120 L60 -100" fill="none" stroke-width="4"/></g>
    ${[[60, 250], [130, 250], [95, 210]].map(([x, y]) => `<rect x="${x}" y="${y - 40}" width="60" height="40" fill="url(#wood)"/><path d="M${x} ${y - 40} l60 40 M${x + 60} ${y - 40} l-60 40" stroke="#5a3a1a" stroke-width="2"/>`).join('')}
    ${[200, 240].map((x) => `<path d="M${x - 22} 250 Q${x - 26} 214 ${x - 10} 206 H${x + 10} Q${x + 26} 214 ${x + 22} 250 Z" fill="#e8dcc0"/><path d="M${x - 10} 206 l-4 -8 h28 l-4 8" fill="#d8c8a0"/>`).join('')}
    ${p.cloud(120, 70)}`, blue],

  // Kuuban ohjuskriisi: saari, ohjuksen siluetti ja sota-alukset
  hist_9_07: [`
    ${p.sea(230, '#3f7fa6')}
    <path d="M60 240 Q200 200 360 225 Q300 250 60 250 Z" fill="#6a8a4a"/>
    ${p.palm(120, 238, 0.45)}${p.palm(300, 232, 0.4)}
    <g transform="translate(210 230)"><rect x="-40" y="-8" width="80" height="8" fill="#5a5a4a"/><path d="M-30 -8 L30 -64" stroke="#e8e2d2" stroke-width="10"/><path d="M30 -64 l10 -10 l-2 14 Z" fill="#c0202a"/></g>
    ${[[470, 290, 1], [560, 260, 0.6]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-90 0 H90 L76 20 H-76 Z" fill="#6a6f74"/><rect x="-36" y="-26" width="60" height="26" fill="#7d838a"/><rect x="-8" y="-50" width="16" height="24" fill="#7d838a"/></g>`).join('')}`, tropic],

  // Sputnik: pallosatelliitti antenneineen maapallon yllä
  hist_9_08: [`
    ${stars(50, 240)}
    <path d="M-40 360 Q320 220 680 360 Z" fill="#3f7fb6"/><path d="M60 330 Q140 300 200 320 Q170 340 100 345 Z M380 300 Q460 285 520 305 Q480 325 400 320 Z" fill="#4e7a3a"/>
    <g transform="translate(320 140)">
      ${[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([sx, sy]) => `<path d="M${sx * 10} ${sy * 8} L${-sx * 150 + sx * 40} ${sy * 60 + 60}" stroke="#d8d8d8" stroke-width="3" transform="rotate(${sx * sy * 10})"/>`).join('')}
      <circle r="38" fill="url(#metal)"/><path d="M-30 -18 Q0 -36 30 -18" fill="none" stroke="#f7f7f2" stroke-width="3"/></g>`, space],

  // Ensimmäinen ihminen avaruuteen: raketti lähtee laukaisualustalta
  hist_9_09: [`
    ${stars(40, 200)}
    ${p.ground('#5a5a4a')}
    <path d="M220 280 V80 M200 280 L220 120 L240 280" fill="none" stroke="#8a5a2a" stroke-width="5"/>
    <g transform="translate(330 0)">
      <path d="M-26 250 V110 Q0 40 26 110 V250 Z" fill="#e8e8e2"/>
      <path d="M-26 250 L-56 270 V230 L-26 200 Z M26 250 L56 270 V230 L26 200 Z" fill="#c8c8c0"/>
      <path d="M-26 130 H26" stroke="#c0202a" stroke-width="8"/>
      <path d="M-30 254 Q0 330 30 254 Z" fill="#ffb84a"/><path d="M-14 254 Q0 300 14 254 Z" fill="#fff0b0"/></g>
    <g fill="#d8d0c0" stroke="none" opacity="0.8"><circle cx="270" cy="300" r="30"/><circle cx="390" cy="300" r="32"/><circle cx="330" cy="320" r="36"/></g>`, night],

  // Kuu: harmaa pinta, jalanjälki, lippu ja maapallo taivaalla
  hist_9_10: [`
    ${stars(50, 200)}
    <circle cx="520" cy="80" r="40" fill="#3f7fb6"/><path d="M495 70 Q515 55 535 75 Q520 95 500 90 Z" fill="#4e7a3a"/>
    <path d="M0 250 Q160 230 320 248 T640 240 V360 H0 Z" fill="#a8a8a2"/>
    ${[[100, 300, 30], [460, 320, 40], [560, 280, 18]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.35}" fill="#8a8a84"/>`).join('')}
    <path d="M260 250 V120" stroke-width="4"/>
    <rect x="260" y="120" width="90" height="56" fill="#f7f7f2"/>${[0, 1, 2, 3].map((i) => `<rect x="260" y="${126 + i * 14}" width="90" height="7" fill="#c0202a" stroke="none"/>`).join('')}<rect x="260" y="120" width="38" height="30" fill="#1d3f71"/>
    <g transform="translate(330 300) rotate(-10)"><path d="M-22 0 Q-24 -50 0 -54 Q24 -50 22 0 Z" fill="#6a6a64"/>${[-34, -20, -6].map((y) => `<path d="M-18 ${y} H18" stroke="#8a8a84" stroke-width="4"/>`).join('')}</g>`, space],

  // Korean sota: lumiset vuoret ja panssarivaunu
  hist_9_11: [`
    <path d="M0 260 L110 120 L200 200 L300 90 L420 210 L520 130 L640 230 V360 H0 Z" fill="#8a8a7a"/>
    <path d="M80 158 L110 120 L140 158 Z M270 130 L300 90 L330 130 Z M490 168 L520 130 L550 168 Z" fill="#f7f7f2"/>
    ${p.snow()}
    ${tank(320, 300, 0.9, '#5a6a4a')}
    ${p.tree(80, 280, 0.6, '#2f4a1e')}${p.tree(560, 285, 0.7, '#2f4a1e')}`, winter],

  // Vietnamin sota: viidakko, riisipelto ja helikopteri
  hist_9_12: [`
    ${p.ground('#5a8a3a')}
    <path d="M0 290 H640 V360 H0 Z" fill="#7fae9a"/>
    ${[40, 120, 200, 280, 360, 440, 520, 600].map((x) => `<path d="M${x} 330 v-14 m6 14 v-10 m-12 10 v-10" stroke="#3f6a2a" stroke-width="3"/>`).join('')}
    ${p.palm(70, 270, 0.9)}${p.palm(560, 265, 1)}${p.palm(480, 275, 0.7)}
    <path d="M140 280 Q200 220 260 280 Z M360 278 Q420 230 470 278 Z" fill="#3f6a2a"/>
    ${helicopter(300, 120, 1)}`, tropic],

  // Kiinan kansantasavalta: punainen portti keltaisine katoineen
  hist_9_13: [`
    ${p.floor('#b8ae98', 280)}
    <rect x="80" y="170" width="480" height="110" fill="#b03a2e"/>
    ${[160, 240, 400, 480].map((x) => `<path d="M${x - 22} 280 V240 Q${x} 220 ${x + 22} 240 V280 Z" fill="#3a2514"/>`).join('')}
    <path d="M300 280 V230 Q320 210 340 230 V280 Z" fill="#3a2514"/>
    <rect x="130" y="110" width="380" height="60" fill="#c0402e"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${140 + i * 31}" y="120" width="10" height="44" fill="#8a2a1e" stroke="none"/>`).join('')}
    <path d="M90 116 Q320 90 550 116 L520 96 Q320 70 120 96 Z" fill="#e0b03a"/>
    <path d="M110 176 Q320 150 530 176 L510 164 Q320 140 130 164 Z" fill="#e0b03a"/>
    <path d="M160 96 Q320 40 480 96 Z" fill="#e0b03a"/>
    ${star5(320, 220, 14, '#f2c14e')}`, grey],

  // Glasnost ja perestroika: Kremlin torni ja avoin sanomalehti
  hist_9_14: [`
    ${p.floor('#8a8070', 290)}
    <rect x="0" y="230" width="640" height="60" fill="#a8402e"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 40} 230 v-14 h20 v14" fill="#a8402e"/>`).join('')}
    ${kremlinTower(150, 290, 0.8)}
    <g transform="translate(420 170) rotate(-6)"><rect x="-120" y="-80" width="240" height="160" fill="#f2ede0"/><path d="M0 -80 V80" stroke-width="2"/>
      ${[-60, -44, -28, -12, 4, 20, 36, 52].map((y) => `<path d="M-108 ${y} h${y < -40 ? 96 : 80} M12 ${y} h${y < -40 ? 96 : 84}" stroke="#7a7a7a" stroke-width="${y < -40 ? 6 : 3}"/>`).join('')}</g>`, winter],

  // Berliinin muuri murtuu: ihmisiä muurin päällä ja ilotulitus yöllä
  hist_9_15: [`
    ${p.floor('#4a4a4a', 290)}
    <rect x="0" y="180" width="640" height="110" fill="#b8b4aa"/>${[80, 160, 240, 400, 480, 560].map((x) => `<path d="M${x} 180 V290" stroke-width="2"/>`).join('')}
    <path d="M290 180 L310 220 L300 250 L330 290 H360 L340 240 L356 200 L340 180 Z" fill="#4a4a4a"/>
    ${[[120, 180], [190, 180], [440, 180], [520, 180]].map(([x, y]) => p.person(x, y, 0.7, ['#2f5d8a', '#8a3a2a', '#4e6b26', '#d9a43a'][x % 4], '#e8b98a', true)).join('')}
    ${[[150, 70, '#f2c14e'], [470, 60, '#e86a8a'], [320, 90, '#8ad0f2']].map(([x, y, c]) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<path d="M${x} ${y} l${(Math.cos(a) * 36).toFixed(0)} ${(Math.sin(a) * 36).toFixed(0)}" stroke="${c}" stroke-width="3"/>`; }).join('')).join('')}`, night],

  // Neuvostoliiton loppu: punainen lippu lasketaan lumisateessa
  hist_9_16: [`
    ${p.snow()}
    ${kremlinTower(480, 280, 0.75)}
    <path d="M220 280 V60" stroke-width="6"/>
    <path d="M222 150 h110 v66 h-110 Z" fill="#c0202a"/>${star5(244, 166, 9, '#f2c14e')}
    <path d="M226 70 L250 64 M226 80 L250 74" stroke-width="2" opacity="0.6"/>
    <path d="M300 230 l0 30 m-8 -12 l8 12 l8 -12" stroke="#5a5a5a" stroke-width="4"/>
    ${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 83) % 620 + 10}" cy="${(i * 47) % 230 + 10}" r="3" fill="#fff" stroke="none"/>`).join('')}`, winter],

  // YYA-sopimus: sopimuspaperi, kaksi kynää ja kättely
  hist_9_17: [`
    ${p.floor('#5a3a1a', 260)}
    <rect x="0" y="230" width="640" height="40" fill="url(#wood)"/>
    <rect x="200" y="70" width="240" height="190" fill="#f7f2e0" transform="rotate(-4 320 165)"/>
    ${[100, 124, 148, 172, 196].map((y) => `<path d="M230 ${y} h${y === 100 ? 180 : 160}" stroke="#7a7a7a" stroke-width="3" transform="rotate(-4 320 165)"/>`).join('')}
    <path d="M250 226 q20 -14 40 0 M350 222 q20 -14 40 0" fill="none" stroke="#1d3f71" stroke-width="3"/>
    <path d="M470 250 L560 180" stroke="#2b2b2b" stroke-width="8"/><path d="M80 250 L160 190" stroke="#8a1f1f" stroke-width="8"/>
    <g transform="translate(320 296) scale(0.8)"><path d="M-130 0 Q-60 -30 -10 -10 L10 10 Q-40 30 -130 20 Z" fill="#3a3a4a"/><path d="M130 0 Q60 -30 10 -10 L-10 10 Q40 30 130 20 Z" fill="#4a3a3a"/><circle r="16" fill="#e8b98a"/></g>`],

  // Presidentinlinna: vaalea rakennus satamarannassa
  hist_9_18: [`
    ${p.sea(280, '#4f86a6')}
    <rect x="100" y="140" width="440" height="140" fill="#f2ecd8"/>
    <rect x="250" y="110" width="140" height="170" fill="#ece4cc"/><path d="M240 110 L320 76 L400 110 Z" fill="#ece4cc"/>
    ${[270, 300, 340, 370].map((x) => `<rect x="${x - 7}" y="120" width="14" height="120" fill="#fbf8ee"/>`).join('')}
    ${[130, 170, 210, 430, 470, 510].map((x) => [170, 220].map((y) => `<rect x="${x - 10}" y="${y}" width="20" height="30" fill="#5a6a7a"/>`).join('')).join('')}
    <rect x="96" y="132" width="448" height="10" fill="#8a9aa0"/>
    ${flag(320, 76, 50, 46, fiFlag)}`, blue],

  // Olympialaiset 1952: valkoinen stadionin torni ja olympiatuli
  hist_9_20: [`
    ${p.ground()}
    <path d="M60 270 V210 H580 V270 Z" fill="#ece8dc"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${80 + i * 40} 214 V268" stroke="#c8c2b4" stroke-width="3"/>`).join('')}
    <rect x="410" y="40" width="34" height="172" fill="#f7f5ee"/>${[60, 90, 120, 150, 180].map((y) => `<rect x="420" y="${y}" width="14" height="12" fill="#5a6a7a"/>`).join('')}
    <path d="M404 40 H450" stroke-width="5"/>
    <g transform="translate(190 210)"><path d="M-40 0 L-26 -60 H26 L40 0 Z" fill="url(#bronze)"/><rect x="-34" y="-72" width="68" height="14" fill="url(#bronze)"/>
      <path d="M-26 -72 Q-30 -120 0 -150 Q-6 -110 14 -100 Q26 -120 20 -140 Q40 -110 26 -72 Z" fill="#ff8a2a"/><path d="M-10 -72 Q-10 -100 4 -116 Q6 -90 14 -72 Z" fill="#ffe08a"/></g>`],

  // Porkkala: rannikon rajapuomi nousee ja ihmiset palaavat
  hist_9_21: [`
    ${p.sea(250, '#4f86a6')}
    <path d="M0 250 Q200 230 380 250 Q420 270 640 280 V360 H0 Z" fill="url(#grass)"/>
    ${p.tree(60, 260, 0.9, '#2f4a1e')}${p.tree(130, 250, 0.7, '#2f4a1e')}
    ${p.house(500, 290, 80, 60, '#c0402e', '#5a3a2a')}
    <path d="M260 310 V250" stroke-width="6"/><path d="M262 256 L400 170" stroke="#f7f7f2" stroke-width="12"/><path d="M262 256 L400 170" stroke="#c0202a" stroke-width="12" stroke-dasharray="22 22"/>
    ${p.person(330, 330, 0.6, '#2f5d8a')}${p.person(370, 335, 0.5, '#8a3a2a')}
    ${p.sun(540, 80, 30)}`, blue],

  // ETYK 1975: valkoinen konserttitalo ja lippurivi
  hist_9_23: [`
    ${p.ground()}
    <path d="M80 270 V170 L200 150 V120 L420 100 V150 L560 170 V270 Z" fill="#f7f5ee"/>
    <path d="M200 120 L420 100 L420 150" fill="none" stroke-width="2"/>
    ${Array.from({ length: 10 }, (_, i) => `<rect x="${100 + i * 46}" y="190" width="22" height="50" fill="#5a6a7a"/>`).join('')}
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${70 + i * 64} 330 V280" stroke-width="3"/><rect x="${70 + i * 64}" y="280" width="34" height="22" fill="${['#c0202a', '#1d4f91', '#f2c14e', '#f7f7f2', '#4e6b26', '#2f5d8a', '#d9a43a', '#8a1f1f', '#f7f7f2'][i]}"/>`).join('')}`, blue],

  // Suuri muutto: mökki maalla, kerrostalot kaupungissa ja tie välissä
  hist_9_24: [`
    ${p.ground()}
    <path d="M0 330 Q320 280 640 300" fill="none" stroke="#a8a090" stroke-width="26"/>
    ${p.house(60, 280, 90, 60, '#b03a2e', '#5a3a2a')}${p.tree(190, 280, 0.7, '#2f4a1e')}
    ${block(400, 270, 90, 170)}${block(500, 280, 110, 130, '#d8d2c4')}
    ${suitcaseAt(250, 290)}${p.person(300, 312, 0.7, '#2f5d8a')}
    <path d="M330 270 l30 -10 m-10 -8 l10 8 l-10 8" stroke-width="4"/>`],

  // Peruskoulu: luokkahuone, liitutaulu ja pulpetit
  hist_9_25: [`
    <rect x="0" y="0" width="640" height="360" fill="#e8dcc0"/>
    ${p.floor('#8a6a42', 270)}
    <rect x="140" y="50" width="360" height="160" fill="#2f4a3a"/><rect x="130" y="40" width="380" height="180" fill="none" stroke="#8a5a2b" stroke-width="10"/>
    <path d="M180 100 h80 M180 130 h120 M340 100 l20 30 l20 -30 M400 160 h60" fill="none" stroke="#f7f7f2" stroke-width="4"/>
    ${[[110, 300], [270, 300], [430, 300], [190, 340], [350, 340], [510, 340]].map(([x, y]) => `<rect x="${x}" y="${y - 30}" width="100" height="14" fill="url(#wood)"/><path d="M${x + 10} ${y - 16} V${y + 10} M${x + 90} ${y - 16} V${y + 10}" stroke="#5a3a1a" stroke-width="4"/>`).join('')}`, grey],

  // EU-jäsenyys: tähtikehä sinisellä pohjalla
  hist_9_26: [`
    <rect x="160" y="50" width="320" height="214" fill="#1d3f91"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; return star5(320 + Math.cos(a) * 72, 157 + Math.sin(a) * 72, 13, '#f2c14e'); }).join('')}
    <path d="M150 300 V40" stroke-width="6"/>
    ${p.floor('#7a7a72', 300)}`, blue],

  // Euro: kolikoita ja seteli
  hist_9_27: [`
    ${p.floor('#7a5a3a', 260)}
    <rect x="320" y="110" width="240" height="120" rx="8" fill="#e8c8a0" transform="rotate(8 440 170)"/>
    <rect x="290" y="100" width="240" height="120" rx="8" fill="#a8c8e0" transform="rotate(-6 410 160)"/>
    <path d="M330 140 h80 M330 160 h60 M330 180 h70" stroke="#5a7a9a" stroke-width="5" transform="rotate(-6 410 160)"/>
    ${[[150, 220, 60], [240, 270, 46], [110, 300, 40], [520, 290, 44]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#bronze)"/><circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="url(#metal)"/>
      <path d="M${x + r * 0.25} ${y - r * 0.3} Q${x - r * 0.4} ${y - r * 0.45} ${x - r * 0.3} ${y} Q${x - r * 0.4} ${y + r * 0.45} ${x + r * 0.25} ${y + r * 0.3} M${x - r * 0.48} ${y - r * 0.1} h${r * 0.45} M${x - r * 0.48} ${y + r * 0.1} h${r * 0.45}" fill="none" stroke="#3a3a3a" stroke-width="${r * 0.08}"/>`).join('')}`],

  // 1990-luvun lama: työttömien jono suljetun tehtaan edessä
  hist_9_28: [`
    ${p.floor('#7a7a72', 280)}
    <path d="M60 280 V140 L140 100 V140 L220 100 V140 L300 100 V280 Z" fill="#8a6a5a"/>
    ${[90, 160, 230].map((x) => `<rect x="${x}" y="190" width="40" height="40" fill="#5a4a3a"/><path d="M${x} 190 l40 40 M${x + 40} 190 l-40 40" stroke="#3a2a1a" stroke-width="3"/>`).join('')}
    <rect x="330" y="160" width="250" height="120" fill="#b8b4aa"/><rect x="530" y="210" width="40" height="70" fill="#3a3a3a"/>
    ${[330, 370, 410, 450, 490].map((x, i) => p.person(x, 280, 0.75, ['#4a4a5a', '#5a4a3a', '#3a4a5a', '#5a5a4a', '#4a3a3a'][i], '#d8b08a')).join('')}`, grey],

  // Matkapuhelin: 1990-luvun kännykkä ja signaalikaaret
  hist_9_29: [`
    ${p.floor('#6a6a72', 290)}
    <g transform="translate(320 180)">
      <rect x="-60" y="-140" width="120" height="270" rx="26" fill="#2f3a4a"/>
      <rect x="-42" y="-110" width="84" height="66" rx="6" fill="#a8c89a"/><path d="M-30 -90 h40 M-30 -72 h56" stroke="#4a6a3a" stroke-width="4"/>
      ${[-20, 10, 40, 70].map((y) => [-28, 0, 28].map((x) => `<rect x="${x - 10}" y="${y}" width="20" height="16" rx="5" fill="#8a96a6"/>`).join('')).join('')}
      <rect x="-20" y="-34" width="40" height="12" rx="6" fill="#5a6a7a"/></g>
    ${[50, 80, 110].map((r) => `<path d="M${400 + r * 0.5} ${80 - r * 0.4} A${r} ${r} 0 0 1 ${400 + r} ${80 + r * 0.3}" fill="none" stroke="#f7f7f2" stroke-width="5"/>`).join('')}`, blue],

  // Nato-jäsenyys: Suomen lippu ja kompassitähti
  hist_9_30: [`
    ${p.snow()}
    ${flag(200, 280, 200, 140, fiFlag)}
    <rect x="300" y="70" width="210" height="140" fill="#1d3f71"/>${compass(405, 140, 56)}
    <path d="M300 280 V70" stroke-width="6"/>`, winter],

  // Nobelin rauhanpalkinto: kultamitali ja rauhankyyhky
  hist_9_31: [`
    ${p.floor('#5a2a2a', 290)}
    <path d="M200 20 L260 150 M440 20 L380 150" stroke="#1d4f91" stroke-width="26"/>
    <circle cx="320" cy="200" r="86" fill="url(#bronze)"/><circle cx="320" cy="200" r="70" fill="none" stroke="#ffe0a8" stroke-width="4"/>
    <g transform="translate(320 200)"><path d="M-40 0 Q-10 -30 30 -20 L60 -34 L44 -10 Q40 20 0 22 Q-30 20 -40 0 Z" fill="#f7f7f2"/><path d="M-20 -6 Q0 -40 20 -10" fill="#e8e2d2"/><circle cx="34" cy="-20" r="3" fill="#2b2b2b"/><path d="M58 -30 q14 4 18 -6" fill="none" stroke="#4e6b26" stroke-width="4"/></g>`],

  // Intian itsenäistyminen: rukki eli kehruupyörä
  hist_9_33: [`
    ${p.floor('#c8a06a', 280)}
    ${p.palm(560, 280, 1)}
    <g transform="translate(260 200)">
      <circle r="90" fill="none" stroke="url(#wood)" stroke-width="10"/>
      ${Array.from({ length: 8 }, (_, i) => `<path d="M0 0 L${(Math.cos((i * Math.PI) / 4) * 88).toFixed(0)} ${(Math.sin((i * Math.PI) / 4) * 88).toFixed(0)}" stroke="#8a5a2b" stroke-width="4"/>`).join('')}
      <circle r="12" fill="#5a3a1a"/><path d="M-60 80 L0 0 L60 80" fill="none" stroke="#6b4220" stroke-width="10"/></g>
    <rect x="160" y="276" width="300" height="12" fill="#6b4220"/>
    <path d="M260 110 Q350 120 420 230" fill="none" stroke="#f7f2e0" stroke-width="2"/>
    <ellipse cx="430" cy="250" rx="18" ry="26" fill="#f7f2e0"/>`, tropic],

  // Dekolonisaatio: katkennut kahle maapallon edessä
  hist_9_34: [`
    <circle cx="320" cy="170" r="110" fill="#4f86c6"/>
    <path d="M250 90 Q300 80 330 110 Q320 160 280 180 Q240 150 250 90 Z M300 190 Q360 180 380 220 Q360 270 320 270 Q300 230 300 190 Z M380 100 Q440 100 450 140 Q420 160 390 140 Z" fill="#6a9a4a"/>
    ${[[-150, 0], [-110, -10], [-70, 0]].map(([x, y]) => `<ellipse cx="${320 + x}" cy="${290 + y}" rx="24" ry="14" fill="none" stroke="url(#metal)" stroke-width="10"/>`).join('')}
    ${[[70, 0], [110, -10], [150, 0]].map(([x, y]) => `<ellipse cx="${320 + x}" cy="${290 + y}" rx="24" ry="14" fill="none" stroke="url(#metal)" stroke-width="10"/>`).join('')}
    <path d="M276 274 q8 -10 12 0 M352 274 q-8 -10 -12 0" fill="none" stroke="#7d8890" stroke-width="10"/>
    <path d="M310 260 l8 16 m10 -18 l-4 18" stroke="#ffd66b" stroke-width="5"/>`, blue],

  // Kansalaisoikeusliike: marssijat kylttien kanssa muistomerkin edessä
  hist_9_35: [`
    ${p.floor('#b8b0a0', 260)}
    ${p.temple(170, 200, 300, 140)}
    <rect x="0" y="250" width="640" height="10" fill="#8a8070"/>
    ${crowd(300, 21, 20, 30)}
    ${[[90, 250], [250, 240], [420, 246], [560, 250]].map(([x, y]) => `<path d="M${x} ${y + 40} V${y}" stroke-width="4"/><rect x="${x - 36}" y="${y - 36}" width="72" height="40" fill="#f7f2e0"/><path d="M${x - 26} ${y - 22} h52 M${x - 26} ${y - 8} h40" stroke="#3a3a3a" stroke-width="4"/>`).join('')}`, blue],

  // Apartheid: vankilan ikkunan kalterit ja nouseva aurinko
  hist_9_36: [`
    <rect x="0" y="0" width="640" height="360" fill="#8a8070"/>
    ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 9 }, (_, c) => `<rect x="${c * 80 - (r % 2) * 40}" y="${r * 60}" width="76" height="56" fill="#9a9080" stroke="none"/>`).join('')).join('')}
    <rect x="180" y="60" width="280" height="200" fill="#f2b07a"/>
    <circle cx="320" cy="240" r="60" fill="#ffd66b"/>
    <path d="M180 220 Q250 200 320 215 T460 210 V260 H180 Z" fill="#6a5a3a"/>
    ${[220, 270, 320, 370, 420].map((x) => `<rect x="${x - 6}" y="60" width="12" height="200" fill="url(#metal)"/>`).join('')}
    <rect x="176" y="56" width="288" height="208" fill="none" stroke="#4a4038" stroke-width="10"/>`],

  // Maastrichtin sopimus: allekirjoituspöytä, asiakirja ja täytekynä
  hist_9_37: [`
    ${p.floor('#4a3020', 280)}
    <path d="M40 360 L100 220 H540 L600 360 Z" fill="url(#wood)"/>
    <rect x="220" y="180" width="200" height="140" fill="#f7f2e0" transform="rotate(-3 320 250)"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return star5(320 + Math.cos(a) * 28, 225 + Math.sin(a) * 28, 6, '#d9a43a'); }).join('')}
    <path d="M250 280 h140 M250 296 h100" stroke="#7a7a7a" stroke-width="3"/>
    <path d="M440 300 L520 230" stroke="#1d1d22" stroke-width="10"/><path d="M440 300 l-6 10 l12 -4 Z" fill="#f2c14e"/>
    ${[[120, 150, '#1d3f91'], [520, 150, '#1d3f91']].map(([x, y, c]) => `<path d="M${x} 220 V${y - 90}" stroke-width="4"/><rect x="${x}" y="${y - 90}" width="56" height="38" fill="${c}"/>`).join('')}`, grey],

  // 11.9.2001: muistovalot kaupungin yllä yöllä
  hist_9_38: [`
    ${stars(30, 160)}
    <path d="M270 300 L250 0 H300 L290 300 Z M350 300 L340 0 H390 L370 300 Z" fill="#cfe6f8" opacity="0.45" stroke="none"/>
    ${[[0, 60, 120], [60, 50, 170], [110, 70, 100], [180, 60, 150], [400, 60, 160], [460, 50, 110], [510, 70, 190], [580, 60, 130]].map(([x, w, h]) => block(x, 300, w, h, '#2a3042')).join('')}
    ${p.sea(300, '#1d2a3a')}`, night],

  // Pariisin ilmastosopimus: maapallo ja lämpömittari
  hist_9_39: [`
    <circle cx="280" cy="180" r="110" fill="#4f86c6"/>
    <path d="M210 100 Q260 90 290 120 Q280 170 240 190 Q200 160 210 100 Z M260 200 Q320 190 340 230 Q320 280 280 280 Q260 240 260 200 Z M330 110 Q390 110 400 150 Q370 170 340 150 Z" fill="#6a9a4a"/>
    <g transform="translate(470 180)"><rect x="-18" y="-130" width="36" height="200" rx="18" fill="#f7f7f2"/><circle cx="0" cy="90" r="34" fill="#f7f7f2"/>
      <rect x="-8" y="-60" width="16" height="140" fill="#c0202a"/><circle cx="0" cy="90" r="24" fill="#c0202a"/>
      ${[-110, -80, -50, -20, 10, 40].map((y) => `<path d="M18 ${y} h14" stroke-width="3"/>`).join('')}</g>
    ${p.sun(110, 70, 40, '#ffb84a')}`, tropic],

  // WWW: vanha tietokone ja verkon solmut ruudulla
  hist_9_40: [`
    ${p.floor('#7a5a3a', 280)}
    <rect x="0" y="270" width="640" height="20" fill="url(#wood)"/>
    <rect x="180" y="40" width="280" height="220" rx="14" fill="#d8d2c0"/>
    <rect x="204" y="62" width="232" height="160" rx="8" fill="#1d2a3a"/>
    ${(() => { const n = [[240, 100], [320, 84], [400, 110], [260, 180], [340, 150], [410, 190]]; return [[0, 1], [1, 2], [0, 3], [1, 4], [2, 4], [3, 4], [4, 5], [2, 5], [0, 4]].map(([a, b]) => `<path d="M${n[a][0]} ${n[a][1]} L${n[b][0]} ${n[b][1]}" stroke="#6ad08a" stroke-width="3"/>`).join('') + n.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#9af0b0"/>`).join(''); })()}
    <rect x="280" y="260" width="80" height="14" fill="#c8c2b0"/>
    <rect x="150" y="300" width="340" height="40" rx="6" fill="#e8e2d0"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${164 + i * 27}" y="310" width="20" height="10" fill="#b8b2a0"/>`).join('')}`],
};

function suitcaseAt(x, y) {
  return `<g><rect x="${x}" y="${y}" width="44" height="34" rx="5" fill="#8a5a2b"/><path d="M${x + 14} ${y} v-8 h16 v8" fill="none" stroke-width="4"/></g>`;
}

export { stars, star5, tank, crowd, block, kremlinTower, helicopter, flag, fiFlag };
