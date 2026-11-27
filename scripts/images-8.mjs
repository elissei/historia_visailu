// 8. luokka: itsenäisyyden alusta toisen maailmansodan loppuun (hist_8_03 – hist_8_40)
import * as p from './svg-parts.mjs';

const night = { sky: ['#4a5a7a', '#1f2738'] };
const winter = { sky: ['#e6eef2', '#9fb3c2'] };
const grey = { sky: ['#cfcabe', '#8a857a'] };
const dusk = { sky: ['#f2b07a', '#6a4a6a'] };

const armband = (x, y, fill) =>
  `<g transform="translate(${x} ${y})"><path d="M-70 -40 Q0 -60 70 -40 V40 Q0 20 -70 40 Z" fill="${fill}"/><path d="M-70 -40 Q-90 0 -70 40" fill="none" stroke-width="3"/><path d="M70 -40 Q90 0 70 40" fill="none" stroke-width="3"/></g>`;
const barracks = (x, y, w = 140) =>
  `<g><rect x="${x}" y="${y - 50}" width="${w}" height="50" fill="#7a6a52"/><path d="M${x - 8} ${y - 50} L${x + w / 2} ${y - 80} L${x + w + 8} ${y - 50} Z" fill="#4a3e30"/>${Array.from({ length: Math.floor(w / 35) }, (_, i) => `<rect x="${x + 12 + i * 35}" y="${y - 38}" width="16" height="14" fill="#2b2b2b"/>`).join('')}</g>`;
const fence = (y) =>
  `${Array.from({ length: 9 }, (_, i) => `<path d="M${30 + i * 72} ${y + 60} V${y}" stroke="#4a3a2a" stroke-width="6"/>`).join('')}
   ${[0, 20, 40].map((d) => `<path d="M30 ${y + d} H606" stroke="#5a5a5a" stroke-width="2"/>`).join('')}
   ${Array.from({ length: 40 }, (_, i) => `<path d="M${36 + i * 14} ${y - 4 + (i % 3) * 20} l6 8 m0 -8 l-6 8" stroke="#5a5a5a" stroke-width="2"/>`).join('')}`;
const tank = (x, y, s = 1, fill = '#5a6a4a') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 0 Q-120 -30 -90 -36 H90 Q120 -30 110 0 Q100 20 80 20 H-80 Q-100 20 -110 0 Z" fill="#3a3a3a"/>
   ${[-75, -40, -5, 30, 65].map((cx) => `<circle cx="${cx}" cy="-8" r="14" fill="url(#metal)"/>`).join('')}
   <path d="M-90 -36 L-70 -70 H70 L90 -36 Z" fill="${fill}"/><path d="M-40 -70 Q-30 -100 20 -100 Q40 -100 44 -70 Z" fill="${fill}"/><rect x="40" y="-92" width="110" height="12" fill="${fill}"/></g>`;
const plane = (x, y, s = 1, fill = '#6a6a6a') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 0 Q0 -14 60 0 Q0 10 -60 0 Z" fill="${fill}"/><path d="M-10 -2 L-30 -46 H-14 L14 -2 Z M-10 2 L-30 40 H-14 L14 2 Z" fill="${fill}"/><path d="M-56 0 L-70 -18 H-60 L-46 -2 Z" fill="${fill}"/></g>`;
const ruin = (x, y, w, h, fill = '#8a8070') =>
  `<path d="M${x} ${y} V${y - h} L${x + w * 0.3} ${y - h + 20} L${x + w * 0.5} ${y - h - 10} L${x + w * 0.8} ${y - h + 30} L${x + w} ${y - h + 10} V${y} Z" fill="${fill}"/>
   ${Array.from({ length: 3 }, (_, i) => `<rect x="${x + 12 + i * (w / 3)}" y="${y - h + 40}" width="${w / 6}" height="22" fill="#2b2b2b"/>`).join('')}`;
const candle = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="-80" width="32" height="80" fill="#f2ead8"/><path d="M0 -80 v-10" stroke-width="3"/><path d="M0 -92 q-12 -16 0 -40 q12 24 0 40" fill="#ffc04a"/><circle cx="0" cy="-104" r="40" fill="#ffe08a" opacity="0.25" stroke="none"/></g>`;
const skier = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0 H60" stroke="#5a3a1a" stroke-width="5"/><path d="M-12 -4 L-4 -40 L14 -40 L18 -4 Z" fill="#f7f7f2"/><path d="M-10 -40 Q4 -64 18 -40 Z" fill="#f7f7f2"/><circle cx="6" cy="-56" r="9" fill="#e8b98a"/><path d="M-6 -64 Q6 -76 18 -64 Z" fill="#f7f7f2"/><path d="M-12 -30 L-30 4 M20 -30 L40 4" stroke-width="3"/></g>`;
const helmetFi = (x, y, s = 1, fill = '#5a6a4a') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 20 Q-70 -60 0 -62 Q70 -60 70 20 L90 40 H-90 Z" fill="${fill}"/><path d="M-60 0 H60" stroke="#3a4a2a" stroke-width="4"/></g>`;
const suitcase = (x, y, fill = '#8a5a2b') =>
  `<g><rect x="${x}" y="${y}" width="60" height="44" rx="6" fill="${fill}"/><path d="M${x + 20} ${y} v-10 h20 v10" fill="none" stroke-width="4"/></g>`;
const child = (x, y, s, coat) =>
  `${p.person(x, y, s, coat)}<rect x="${x - 10 * s}" y="${y - 52 * s}" width="${20 * s}" height="${14 * s}" fill="#f7f7f2" stroke-width="2"/>`;

export default {
  // Sisällissota: valkoinen ja punainen käsivarsinauha
  hist_8_03: [`
    ${p.snow()}
    ${armband(200, 170, '#f7f7f2')}${armband(440, 170, '#c0202a')}
    <path d="M320 80 V260" stroke="#5a3a1a" stroke-width="3" stroke-dasharray="10 8"/>`, winter],

  // Mannerheim: kenraalin lakki ja sapeli talvimaisemassa
  hist_8_04: [`
    ${p.snow()}
    <g transform="rotate(-20 320 220)"><path d="M180 214 H460 l20 6 l-20 6 H180 Z" fill="url(#metal)"/><rect x="150" y="206" width="34" height="28" rx="6" fill="url(#bronze)"/></g>
    <g transform="translate(320 150)"><path d="M-70 10 Q-80 -50 0 -60 Q80 -50 70 10 Z" fill="#e8e2d2"/><rect x="-74" y="6" width="148" height="22" rx="6" fill="#3a3a3a"/>
      <circle cx="0" cy="-20" r="14" fill="#f2c14e"/></g>`, winter],

  // Tampere: tehdaskaupunki ja koski keväällä
  hist_8_05: [`
    ${p.ground()}
    <path d="M280 360 Q300 280 280 200 H360 Q340 280 360 360 Z" fill="#4f86a6"/>
    <path d="M290 230 q20 10 40 0 M296 270 q20 10 40 0 M294 310 q20 10 40 0" fill="none" stroke="#cfe6f2" stroke-width="4"/>
    ${p.factory(170, 230, 0.8)}
    <rect x="400" y="150" width="180" height="80" fill="#9a4a32"/>${Array.from({ length: 5 }, (_, i) => `<rect x="${412 + i * 34}" y="170" width="20" height="24" fill="#f2c14e"/>`).join('')}
    <rect x="540" y="60" width="22" height="90" fill="#7a3a2a"/>`],

  // Hanko 1918: harmaat sota-alukset satamassa
  hist_8_06: [`
    ${p.sea(240, '#5a7f9a')}
    <path d="M0 240 H160 V220 H0 Z" fill="url(#stone)"/>
    ${[[300, 250, 1], [500, 230, 0.7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-150 0 H150 L130 30 H-130 Z" fill="#6a6f74"/><rect x="-60" y="-40" width="100" height="40" fill="#7d838a"/><rect x="-20" y="-80" width="30" height="40" fill="#7d838a"/><rect x="50" y="-26" width="80" height="10" fill="#4a4f54"/><path d="M-5 -80 V-120" stroke-width="3"/></g>`).join('')}
    ${p.cloud(100, 80)}`, grey],

  // Vankileiri: parakit piikkilanka-aidan takana
  hist_8_07: [`
    ${p.ground('#8a7a5a')}
    ${barracks(120, 230, 160)}${barracks(360, 225, 170)}
    ${fence(240)}`, grey],

  // Petsamo: tunturi Jäämeren rannalla ja yöaurinko
  hist_8_10: [`
    ${p.sea(260, '#3f6f8f')}
    <path d="M0 270 L120 150 L220 220 L340 120 L470 230 L560 170 L640 240 V280 H0 Z" fill="#8a8a7a"/>
    <path d="M300 156 L340 120 L380 158 Z M100 170 L120 150 L140 170 Z" fill="#f7f7f2"/>
    ${p.sun(520, 90, 30, '#ffb86b')}`, dusk],

  // Ahvenanmaa: saaristo ja majakka
  hist_8_11: [`
    ${p.sea(220)}
    <path d="M40 250 Q120 210 200 250 Z M380 260 Q470 220 560 262 Z M240 290 Q300 270 360 292 Z" fill="#8a8a6a"/>
    ${p.tree(120, 242, 0.5, '#2f4a1e')}${p.tree(450, 250, 0.5, '#2f4a1e')}
    <path d="M500 250 L510 110 H530 L540 250 Z" fill="#f7f7f2"/><path d="M510 150 H530 M508 190 H532" stroke="#c0202a" stroke-width="10"/>
    <rect x="504" y="90" width="32" height="22" fill="#f2c14e"/><path d="M500 90 L520 70 L540 90 Z" fill="#c0202a"/>
    ${p.sailship(250, 230, 0.3)}`],

  // Kieltolaki: pullot ja yliviivattu merkki
  hist_8_14: [`
    ${p.floor('#5a3a1a', 280)}
    ${[220, 290, 360, 430].map((x, i) => `<path d="M${x - 22} 280 V190 Q${x - 22} 170 ${x - 8} 160 V120 H${x + 8} V160 Q${x + 22} 170 ${x + 22} 190 V280 Z" fill="${['#4e7a3a', '#7a5a2a', '#4e7a3a', '#6a4a2a'][i]}"/>`).join('')}
    <circle cx="325" cy="200" r="130" fill="none" stroke="#c0202a" stroke-width="18"/>
    <path d="M233 108 L417 292" stroke="#c0202a" stroke-width="18"/>`],

  // Lapuan liike: vanha auto yöllä maantiellä
  hist_8_15: [`
    ${p.snow()}
    <path d="M260 360 L310 250 H340 L400 360 Z" fill="#c8c2b4"/>
    ${p.tree(80, 270, 1, '#2f4a1e')}${p.tree(160, 255, 0.8, '#2f4a1e')}${p.tree(520, 265, 1, '#2f4a1e')}${p.tree(590, 255, 0.8, '#2f4a1e')}
    <g transform="translate(330 300) scale(0.6)"><path d="M-130 30 V-10 L-90 -10 L-70 -70 H40 L60 -10 H130 V30 Z" fill="#1d1d22"/><rect x="-60" y="-60" width="40" height="40" fill="#f2d68a"/><rect x="-10" y="-60" width="40" height="40" fill="#f2d68a"/>
      <circle cx="-80" cy="34" r="26" fill="#2b2b2b"/><circle cx="80" cy="34" r="26" fill="#2b2b2b"/></g>
    <circle cx="520" cy="70" r="26" fill="#f7f2d8"/>`, night],

  // Olympiajuoksu: stadion, juoksurata ja sekuntikello
  hist_8_16: [`
    <path d="M0 220 H640 V360 H0 Z" fill="#b8503a"/>
    ${[250, 280, 310, 340].map((y) => `<path d="M0 ${y} H640" stroke="#f7f2e0" stroke-width="3"/>`).join('')}
    <path d="M0 220 V140 H640 V220 Z" fill="#7a7a7a"/>${Array.from({ length: 4 }, (_, i) => `<path d="M0 ${150 + i * 18} H640" stroke="#5a5a5a" stroke-width="2"/>`).join('')}
    <path d="M480 140 V60" stroke-width="4"/><path d="M480 60 h70 v40 h-70" fill="#f7f7f2"/>
    <g transform="translate(160 110)"><circle r="56" fill="url(#metal)"/><circle r="44" fill="#f7f7f2"/><path d="M0 0 V-34 M0 0 L22 10" stroke-width="4"/><rect x="-10" y="-74" width="20" height="16" fill="url(#metal)"/></g>`],

  // Kansainliitto: pyöreä neuvottelupöytä ja liput
  hist_8_17: [`
    ${p.floor('#7a5a3a', 270)}
    <ellipse cx="320" cy="240" rx="220" ry="60" fill="url(#wood)"/>
    ${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; const x = 320 + Math.cos(a) * 180, y = 240 + Math.sin(a) * 44; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} v-60" stroke-width="2"/><rect x="${x.toFixed(0)}" y="${(y - 60).toFixed(0)}" width="30" height="20" fill="${['#c0202a', '#1d4f91', '#f2c14e', '#4e6b26', '#f7f7f2', '#8a1f1f', '#2f5d8a', '#d9a43a'][i]}"/>`; }).join('')}
    ${p.scroll(270, 200, 100, 40, 2)}`],

  // Pörssiromahdus: laskeva käyrä ja paperilappuja
  hist_8_19: [`
    ${p.floor('#5a5a5a', 290)}
    <rect x="80" y="50" width="480" height="230" fill="#f7f2e0"/>
    ${[100, 140, 180, 220].map((y) => `<path d="M90 ${y} H550" stroke="#c8c0a8" stroke-width="2"/>`).join('')}
    <path d="M100 120 L180 100 L240 110 L300 80 L340 90 L380 180 L430 210 L470 250 L540 265" fill="none" stroke="#c0202a" stroke-width="8"/>
    <path d="M525 252 l20 15 l-26 4 Z" fill="#c0202a"/>
    ${[[130, 300], [230, 320], [420, 310], [520, 330]].map(([x, y]) => `<rect x="${x}" y="${y}" width="40" height="22" fill="#f7f2e0" transform="rotate(${(x % 30) - 15} ${x} ${y})"/>`).join('')}`, grey],

  // Diktatuuri: palatsin parveke, liput ja väkijoukko
  hist_8_20: [`
    ${p.floor('#8a8070', 270)}
    <rect x="140" y="40" width="360" height="230" fill="#c8b89a"/>
    ${[180, 260, 380, 460].map((x) => `<rect x="${x - 16}" y="70" width="32" height="56" fill="#3a3a3a"/>`).join('')}
    <rect x="250" y="150" width="140" height="20" fill="#a89a7a"/><rect x="290" y="100" width="60" height="50" fill="#3a3a3a"/>
    ${[160, 480].map((x) => `<rect x="${x - 18}" y="150" width="36" height="110" fill="#2b2b2b"/>`).join('')}
    ${Array.from({ length: 24 }, (_, i) => `<circle cx="${40 + i * 25}" cy="${300 + (i % 2) * 18}" r="11" fill="#3a3a3a" stroke="none"/>`).join('')}`, grey],

  // Hitler valtaan: valtiopäivätalo, jonka kupoli on lasia
  hist_8_21: [`
    ${p.floor('#8a8070', 280)}
    <rect x="100" y="130" width="440" height="150" fill="#b8ae98"/>
    ${[100, 480].map((x) => `<rect x="${x}" y="100" width="60" height="180" fill="#a89e88"/>`).join('')}
    <path d="M250 130 L320 100 L390 130 Z" fill="#a89e88"/>
    ${[270, 300, 340, 370].map((x) => `<rect x="${x - 8}" y="134" width="16" height="110" fill="#d8d0bc"/>`).join('')}
    <path d="M250 100 Q320 20 390 100 Z" fill="#9ec3d8"/><path d="M270 100 Q320 40 370 100 M320 46 V100" fill="none" stroke-width="2"/>`, grey],

  // Gulag: parakit lumisessa taigassa
  hist_8_22: [`
    ${p.snow()}
    ${p.tree(60, 230, 0.9, '#2f4a1e')}${p.tree(580, 225, 1, '#2f4a1e')}
    ${barracks(130, 225, 150)}${barracks(360, 220, 160)}
    ${fence(232)}`, winter],

  // Espanjan sisällissota: auringon paahtama raunioitunut kylä
  hist_8_24: [`
    ${p.sand()}
    ${ruin(120, 270, 140, 110, '#d8c8a8')}${ruin(330, 265, 180, 140, '#c8b898')}
    ${p.sun(540, 70, 34)}
    <g fill="#8a8070" stroke="none" opacity="0.7"><circle cx="300" cy="120" r="20"/><circle cx="320" cy="96" r="26"/><circle cx="350" cy="72" r="30"/></g>`],

  // Holokausti: muistokynttilä ja kiviä
  hist_8_25: [`
    ${p.floor('#4a4a4a', 270)}
    ${candle(320, 270, 1.2)}
    ${[[200, 268], [240, 274], [400, 270], [440, 274], [280, 280], [370, 282]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="10" fill="url(#stone)"/>`).join('')}`, night],

  // 1.9.1939: panssarivaunu ja lentokoneet rajapuomin luona
  hist_8_26: [`
    ${p.ground('#8a7a5a')}
    <path d="M440 250 V180 M440 190 H620" stroke-width="6"/><path d="M440 190 H620" stroke="#c0202a" stroke-width="10" stroke-dasharray="30 30"/>
    ${tank(260, 268, 1)}
    ${plane(420, 80, 0.8)}${plane(540, 110, 0.6)}`, grey],

  // Molotov–Ribbentrop: kartta, jonka halki kulkee jakoviiva, ja kättely
  hist_8_27: [`
    ${p.floor('#5a3a1a', 290)}
    <rect x="120" y="40" width="400" height="240" fill="#e8dcc0"/>
    <path d="M140 80 Q200 60 260 100 Q300 160 260 220 Q200 260 150 240 Z" fill="#c8d0a8"/>
    <path d="M300 60 Q420 50 500 90 Q510 200 470 260 Q380 270 320 240 Z" fill="#d8c0a8"/>
    <path d="M290 50 Q270 150 300 270" fill="none" stroke="#c0202a" stroke-width="6" stroke-dasharray="14 8"/>
    <g transform="translate(320 300)"><path d="M-120 0 Q-60 -30 -10 -10 L10 10 Q-40 30 -120 20 Z" fill="#3a3a4a"/><path d="M120 0 Q60 -30 10 -10 L-10 10 Q40 30 120 20 Z" fill="#4a3a3a"/><circle cx="0" cy="0" r="16" fill="#e8b98a"/></g>`],

  // Talvisota: valkopukuiset hiihtäjät lumisessa metsässä
  hist_8_28: [`
    ${p.snow()}
    ${p.tree(80, 260, 1.2, '#2f4a1e')}${p.tree(170, 250, 1, '#2f4a1e')}${p.tree(560, 260, 1.3, '#2f4a1e')}
    ${skier(280, 290, 1.3)}${skier(400, 280, 1.1)}${skier(490, 300, 1)}
    ${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 97) % 620 + 10}" cy="${(i * 53) % 200 + 20}" r="3" fill="#fff" stroke="none"/>`).join('')}`, winter],

  // Moskovan rauha: kartta, jossa raja siirtyy länteen
  hist_8_29: [`
    ${p.floor('#5a3a1a', 300)}
    <rect x="140" y="30" width="360" height="270" fill="#e8dcc0"/>
    <path d="M200 280 Q180 200 220 140 Q240 80 300 50 L330 50 Q300 120 320 180 Q340 240 300 280 Z" fill="#c8d0a8"/>
    <path d="M320 180 Q340 240 300 280 H400 Q420 220 380 170 Q360 120 330 50" fill="#b8a888"/>
    <path d="M300 280 Q340 240 320 180 Q300 120 330 50" fill="none" stroke="#c0202a" stroke-width="5"/>
    <path d="M400 280 Q420 220 380 170 Q360 120 330 50" fill="none" stroke="#2b1a0c" stroke-width="3" stroke-dasharray="8 8"/>
    <path d="M380 220 L330 220" stroke="#c0202a" stroke-width="5"/><path d="M332 210 l-14 10 l14 10 Z" fill="#c0202a"/>
    <path d="M200 230 Q260 280 360 300" fill="none" stroke="#4f86a6" stroke-width="10"/>`],

  // Jatkosota: kypärä kesäisen metsän reunalla
  hist_8_31: [`
    ${p.ground()}
    ${p.tree(70, 270, 1.2)}${p.tree(150, 260, 1)}${p.tree(500, 270, 1.3)}${p.tree(580, 260, 1.1)}
    ${helmetFi(320, 250, 1.2)}
    ${p.sun(540, 70, 28)}`],

  // Stalingrad: raunioitunut kaupunki talvella
  hist_8_32: [`
    ${p.snow()}
    ${ruin(60, 270, 140, 150, '#8a8070')}${ruin(230, 260, 180, 190, '#7a7060')}${ruin(440, 270, 150, 130, '#8a8070')}
    <g fill="#6d6a66" stroke="none" opacity="0.7"><circle cx="330" cy="70" r="24"/><circle cx="360" cy="50" r="30"/><circle cx="400" cy="40" r="26"/></g>
    ${Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 83) % 620 + 10}" cy="${(i * 47) % 220 + 20}" r="3" fill="#fff" stroke="none"/>`).join('')}`, winter],

  // D-päivä: maihinnousualukset hiekkarannalla
  hist_8_33: [`
    ${p.sea(200, '#5a7f9a')}
    <path d="M0 300 Q320 260 640 300 V360 H0 Z" fill="#d9c08a"/>
    ${[[150, 250], [330, 230], [500, 260]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-60 -20 H60 V20 H-60 Z" fill="#6a6f74"/><path d="M60 -26 L80 -26 L80 24 L60 20 Z" fill="#7d838a"/></g>`).join('')}
    ${[[100, 310], [240, 300], [420, 305], [560, 315]].map(([x, y]) => `<path d="M${x - 16} ${y} l32 -20 m-32 0 l32 20 m-16 -26 v32" stroke="#3a3a3a" stroke-width="5"/>`).join('')}
    ${plane(470, 70, 0.6)}${plane(560, 100, 0.5)}`, grey],

  // Pearl Harbor: laivasto satamassa, savua ja lentokoneita
  hist_8_34: [`
    ${p.sea(220, '#4f86a6')}
    <path d="M0 220 Q100 180 200 220 Z" fill="#4e6b26"/>${p.palm(80, 210, 0.6)}
    ${[[300, 250], [480, 270]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-120 0 H120 L100 24 H-100 Z" fill="#6a6f74"/><rect x="-50" y="-30" width="80" height="30" fill="#7d838a"/><rect x="-14" y="-60" width="22" height="30" fill="#7d838a"/></g>`).join('')}
    <g fill="#3a3a3a" stroke="none" opacity="0.7"><circle cx="300" cy="190" r="24"/><circle cx="320" cy="150" r="32"/><circle cx="350" cy="110" r="36"/></g>
    ${plane(160, 80, 0.6)}${plane(250, 60, 0.5)}`, dusk],

  // Sotalapset: lapset nimilaput kaulassa matkalaukkujen kanssa
  hist_8_36: [`
    ${p.floor('#8a8070', 280)}
    <rect x="0" y="230" width="640" height="10" fill="#5a5a5a"/>
    <rect x="360" y="120" width="260" height="110" rx="10" fill="#6a2a2a"/>${[390, 450, 510, 570].map((x) => `<rect x="${x}" y="140" width="40" height="34" fill="#f2d68a"/>`).join('')}
    ${child(120, 290, 0.9, '#2f5d8a')}${child(200, 296, 0.75, '#8a3a2a')}${child(270, 290, 0.85, '#4e6b26')}
    ${suitcase(90, 260)}${suitcase(220, 266, '#5a3a1a')}`],

  // Evakot: hevonen ja kuormattu kärry maantiellä
  hist_8_37: [`
    ${p.snow()}
    <path d="M0 300 Q320 280 640 300" fill="none" stroke="#b8b0a0" stroke-width="30"/>
    <g transform="translate(220 270)">
      <path d="M-40 -40 Q-60 -80 -30 -90 L-20 -60 H60 Q80 -60 80 -40 V-30 H-40 Z" fill="#6b4220"/>
      <path d="M-30 -90 l-6 -14 l12 6 Z" fill="#6b4220"/>
      ${[-30, -10, 50, 70].map((x) => `<path d="M${x} -30 V10" stroke="#6b4220" stroke-width="8"/>`).join('')}</g>
    <path d="M300 230 H520" stroke-width="4"/>
    <rect x="320" y="190" width="200" height="50" fill="url(#wood)"/>
    <path d="M330 190 Q380 130 440 160 Q480 120 510 190 Z" fill="#8a6a42"/><rect x="380" y="150" width="40" height="30" fill="#2f5d8a"/>
    <circle cx="350" cy="250" r="20" fill="none" stroke-width="5"/><circle cx="490" cy="250" r="20" fill="none" stroke-width="5"/>
    ${p.person(560, 290, 0.8, '#5a4a3a')}`, winter],

  // Hiroshima: raunioitunut kupolirakennus
  hist_8_38: [`
    ${p.ground('#8a8070')}
    <rect x="190" y="150" width="260" height="120" fill="#c8c0ae"/>
    ${[220, 280, 360, 420].map((x) => `<rect x="${x - 12}" y="180" width="24" height="40" fill="#2b2b2b"/>`).join('')}
    <path d="M200 150 L230 130 L260 150 Z M380 150 L410 136 L440 150 Z" fill="#a89e88"/>
    <path d="M270 150 Q320 60 370 150" fill="none" stroke="#3a3a3a" stroke-width="5"/>
    ${[-40, -20, 0, 20, 40].map((d) => `<path d="M${320 + d} 150 Q${320 + d * 0.5} 80 320 70" fill="none" stroke="#3a3a3a" stroke-width="3"/>`).join('')}
    <path d="M300 160 H340" stroke="#3a3a3a" stroke-width="6"/>`, grey],

  // YK: maapallo oliivinoksien keskellä
  hist_8_39: [`
    <circle cx="320" cy="170" r="100" fill="#5a9ad0"/>
    ${[40, 80].map((r) => `<circle cx="320" cy="170" r="${r}" fill="none" stroke="#f7f7f2" stroke-width="3"/>`).join('')}
    <path d="M220 170 H420 M320 70 V270" stroke="#f7f7f2" stroke-width="3"/>
    ${[-1, 1].map((sd) => Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 2 + sd * (0.3 + i * 0.28); const x = 320 + Math.cos(a) * 130, y = 175 + Math.sin(a) * 125; return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="18" ry="8" fill="#4e6b26" transform="rotate(${((a * 180) / Math.PI + 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }).join('')).join('')}`],

  // Sotakorvaukset: tavarajuna koneineen ja kaapelikeloineen
  hist_8_40: [`
    ${p.ground()}
    <path d="M0 300 H640" stroke="#5a5a5a" stroke-width="6"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${10 + i * 40}" y="300" width="24" height="8" fill="#6b4220"/>`).join('')}
    <g transform="translate(90 290)"><rect x="-60" y="-70" width="100" height="60" fill="#2b2b2b"/><rect x="-60" y="-110" width="40" height="40" fill="#2b2b2b"/><rect x="10" y="-100" width="18" height="30" fill="#2b2b2b"/>
      <circle cx="-40" cy="-6" r="12" fill="#3a3a3a"/><circle cx="20" cy="-6" r="12" fill="#3a3a3a"/></g>
    ${[200, 340, 480].map((x, i) => `<g transform="translate(${x} 290)"><rect x="-60" y="-24" width="120" height="16" fill="#6b4220"/><circle cx="-40" cy="-4" r="10" fill="#3a3a3a"/><circle cx="40" cy="-4" r="10" fill="#3a3a3a"/>
      ${i === 1 ? '<circle cx="-20" cy="-50" r="26" fill="#8a5a2b"/><circle cx="-20" cy="-50" r="8" fill="#3a2514"/><circle cx="30" cy="-50" r="26" fill="#8a5a2b"/><circle cx="30" cy="-50" r="8" fill="#3a2514"/>' : '<rect x="-46" y="-80" width="92" height="56" fill="url(#metal)"/><circle cx="0" cy="-52" r="16" fill="#5b666d"/>'}</g>`).join('')}
    <g fill="#6d6a66" stroke="none" opacity="0.8"><circle cx="50" cy="160" r="16"/><circle cx="30" cy="130" r="22"/><circle cx="60" cy="100" r="26"/></g>`],
};
