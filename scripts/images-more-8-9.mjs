// Lisäkuvat 8. ja 9. luokan kysymyksiin (hist_8_42 – hist_8_59, hist_9_42 – hist_9_60)
import * as p from './svg-parts.mjs';
import { stars, star5, tank, crowd, block, kremlinTower } from './images-9.mjs';

const night = { sky: ['#3a4a6a', '#141a28'] };
const winter = { sky: ['#e6eef2', '#9fb3c2'] };
const grey = { sky: ['#cfcabe', '#8a857a'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const warm = { sky: ['#f6e8b8', '#c9a86a'] };
const dusk = { sky: ['#f2b07a', '#6a4a6a'] };

const plane = (x, y, s = 1, fill = '#6a6a6a') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 0 Q0 -14 60 0 Q0 10 -60 0 Z" fill="${fill}"/><path d="M-10 -2 L-30 -46 H-14 L14 -2 Z M-10 2 L-30 40 H-14 L14 2 Z" fill="${fill}"/><path d="M-56 0 L-70 -18 H-60 L-46 -2 Z" fill="${fill}"/></g>`;
const dome = (x, y, r, fill = '#e0b03a') => `<path d="M${x - r} ${y} Q${x - r} ${y - r * 1.3} ${x} ${y - r * 1.5} Q${x + r} ${y - r * 1.3} ${x + r} ${y} Z" fill="${fill}"/>`;
const sunflower = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V80" stroke="#4e6b26" stroke-width="6"/><path d="M0 50 q20 -16 34 -4 q-18 14 -34 4" fill="#4e6b26"/>
   ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="0" cy="-26" rx="8" ry="16" fill="#f2c14e" transform="rotate(${i * 30})"/>`).join('')}<circle r="16" fill="#5a3a1a"/></g>`;
const virus = (x, y, r, fill = '#c0505a') =>
  `<g transform="translate(${x} ${y})">${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `<path d="M${(Math.cos(a) * r).toFixed(0)} ${(Math.sin(a) * r).toFixed(0)} L${(Math.cos(a) * r * 1.35).toFixed(0)} ${(Math.sin(a) * r * 1.35).toFixed(0)}" stroke-width="3"/><circle cx="${(Math.cos(a) * r * 1.4).toFixed(0)}" cy="${(Math.sin(a) * r * 1.4).toFixed(0)}" r="${(r * 0.14).toFixed(1)}" fill="${fill}"/>`; }).join('')}<circle r="${r}" fill="${fill}"/><circle cx="${-r * 0.3}" cy="${-r * 0.2}" r="${r * 0.15}" fill="#e88a90" stroke="none"/></g>`;

export default {
  // Neuvostoliiton perustaminen: Kremlin torni ja punalippu
  hist_8_42: [`
    ${p.snow()}
    <rect x="0" y="210" width="640" height="60" fill="#a8402e"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 40} 210 v-14 h20 v14" fill="#a8402e"/>`).join('')}
    ${kremlinTower(200, 280, 0.8)}${kremlinTower(470, 280, 0.6)}
    <path d="M330 270 V70" stroke-width="5"/><path d="M332 70 Q370 60 410 74 Q440 86 470 76 V140 Q440 150 410 138 Q370 124 332 134 Z" fill="#c0202a"/>`, winter],

  // Kollektivisointi: traktori ja suuri yhteispelto
  hist_8_43: [`
    ${p.ground('#c8a84a')}
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${-40 + i * 90} 360 L${280 + i * 12} 262" stroke="#a8883a" stroke-width="3"/>`).join('')}
    <g transform="translate(330 300)"><rect x="-70" y="-50" width="90" height="40" fill="#8a2a1e"/><rect x="-10" y="-90" width="50" height="50" fill="#8a2a1e"/><rect x="0" y="-82" width="30" height="26" fill="#9ec3d8"/><path d="M-60 -50 V-80" stroke-width="6"/>
      <circle cx="20" cy="-10" r="34" fill="#3a3a3a"/><circle cx="20" cy="-10" r="14" fill="#c0202a"/><circle cx="-56" cy="0" r="20" fill="#3a3a3a"/><circle cx="-56" cy="0" r="8" fill="#c0202a"/></g>
    ${p.person(120, 300, 0.7, '#6a5a4a')}${p.person(170, 306, 0.7, '#4a5a6a')}${p.person(520, 300, 0.7, '#5a4a3a')}
    ${p.sun(540, 70, 30)}`, warm],

  // Kristalliyö: rikotut näyteikkunat ja lasinsirut yöllä
  hist_8_44: [`
    ${p.floor('#4a4a4a', 290)}
    <rect x="40" y="60" width="560" height="230" fill="#8a7a6a"/>
    ${[70, 250, 430].map((x) => `<rect x="${x}" y="150" width="140" height="120" fill="#1d1d26"/><path d="M${x} 150 L${x + 50} 200 L${x + 30} 240 L${x + 90} 210 L${x + 140} 270 M${x + 140} 150 L${x + 100} 190 L${x + 70} 180" fill="none" stroke="#cfe6f8" stroke-width="3"/>`).join('')}
    ${[100, 200, 300, 400, 480].map((x) => `<rect x="${x - 20}" y="80" width="40" height="40" fill="#1d1d26"/>`).join('')}
    ${Array.from({ length: 22 }, (_, i) => `<path d="M${30 + i * 27} ${300 + (i % 4) * 12} l${8 + (i % 3) * 4} -6 l-4 ${10 + (i % 2) * 4} Z" fill="#cfe6f8" stroke-width="1"/>`).join('')}`, night],

  // Itävallan liittäminen: rajapuomi auki Alppien solassa
  hist_8_46: [`
    <path d="M0 260 L120 90 L230 200 L330 60 L450 190 L540 110 L640 220 V360 H0 Z" fill="#8a8a7a"/>
    <path d="M95 126 L120 90 L145 126 Z M300 104 L330 60 L360 104 Z M515 146 L540 110 L565 146 Z" fill="#f7f7f2"/>
    ${p.ground()}
    <path d="M250 360 L300 270 H340 L390 360 Z" fill="#c8c2b4"/>
    <path d="M410 300 V240" stroke-width="6"/><path d="M412 246 L470 140" stroke="#f7f7f2" stroke-width="12"/><path d="M412 246 L470 140" stroke="#c0202a" stroke-width="12" stroke-dasharray="20 20"/>
    <rect x="440" y="250" width="60" height="50" fill="#c8b898"/><path d="M432 250 L470 226 L508 250 Z" fill="#7a3a2a"/>
    ${p.tree(80, 290, 0.8, '#2f4a1e')}${p.tree(570, 290, 0.9, '#2f4a1e')}`, blue],

  // Münchenin sopimus: kartasta revitään pala
  hist_8_47: [`
    ${p.floor('#5a3a1a', 290)}
    <path d="M110 50 H520 V280 H110 Z" fill="#e8dcc0"/>
    <path d="M170 160 Q240 110 330 130 Q420 120 470 160 Q450 220 340 230 Q240 230 170 160 Z" fill="#c8d0a8"/>
    <path d="M170 160 Q240 110 330 130 L320 150 Q250 140 190 175 Z" fill="#c8a888" transform="translate(-20 -40) rotate(-8 250 140)"/>
    <path d="M150 120 Q240 70 310 90" fill="none" stroke="#c0202a" stroke-width="4" stroke-dasharray="10 8"/>
    <g transform="translate(470 80) rotate(30)"><path d="M0 0 L60 -10 M0 0 L60 10" stroke="url(#metal)" stroke-width="6"/><circle cx="-14" cy="-10" r="12" fill="none" stroke="#2b2b2b" stroke-width="5"/><circle cx="-14" cy="10" r="12" fill="none" stroke="#2b2b2b" stroke-width="5"/></g>`],

  // Salamasota: salama, panssarivaunut ja lentokoneet
  hist_8_48: [`
    ${p.ground('#8a7a5a')}
    <path d="M330 20 L280 140 H330 L290 260 L400 110 H346 L390 20 Z" fill="#f2c14e"/>
    ${tank(170, 300, 0.7)}${tank(480, 310, 0.6)}
    ${plane(130, 80, 0.7)}${plane(520, 70, 0.6)}
    <path d="M60 330 H130 M70 345 H140 M380 340 H430 M390 352 H440" stroke="#5a4a3a" stroke-width="3"/>`, grey],

  // Lotat: kenttäkeittiö höyryävine patoineen
  hist_8_52: [`
    ${p.snow()}
    ${p.tree(60, 260, 1, '#2f4a1e')}${p.tree(580, 255, 1.1, '#2f4a1e')}
    <g transform="translate(300 290)"><rect x="-90" y="-80" width="140" height="70" rx="20" fill="#5a6a4a"/><rect x="-100" y="-90" width="160" height="16" rx="6" fill="#4a5a3a"/>
      <rect x="50" y="-130" width="16" height="70" fill="#3a3a3a"/><circle cx="-60" cy="0" r="22" fill="#3a3a3a"/><circle cx="20" cy="0" r="22" fill="#3a3a3a"/>
      <g fill="#f7f7f2" stroke="none" opacity="0.8"><circle cx="58" cy="-150" r="12"/><circle cx="70" cy="-172" r="16"/><circle cx="-30" cy="-110" r="12"/><circle cx="-20" cy="-130" r="14"/></g></g>
    ${p.person(450, 300, 0.85, '#7a7a72')}<path d="M436 250 h28 v8 h-28 Z" fill="#f7f7f2"/>
    <path d="M466 260 l24 30" stroke="#8a5a2b" stroke-width="5"/>`, winter],

  // Leningradin piiritys: talvinen kaupunki ja kuorma-autot jäätiellä
  hist_8_54: [`
    <rect x="0" y="230" width="640" height="130" fill="#dfe8ee"/>
    <path d="M0 230 H640" stroke="#9fb3c2" stroke-width="3"/>
    <rect x="60" y="150" width="220" height="80" fill="#a8a090"/>${dome(170, 150, 40)}<rect x="164" y="70" width="12" height="20" fill="#e0b03a"/>
    <rect x="360" y="160" width="230" height="70" fill="#9a9282"/><path d="M470 160 V60" stroke="#e0b03a" stroke-width="8"/>
    ${[120, 240, 400, 520].map((x) => `<rect x="${x}" y="180" width="18" height="24" fill="#3a3a3a"/>`).join('')}
    ${[[150, 300], [330, 320], [500, 300]].map(([x, y]) => `<g transform="translate(${x} ${y})"><rect x="-40" y="-30" width="54" height="30" fill="#5a6a4a"/><rect x="14" y="-22" width="26" height="22" fill="#4a5a3a"/><circle cx="-26" cy="4" r="9" fill="#2b2b2b"/><circle cx="26" cy="4" r="9" fill="#2b2b2b"/></g>`).join('')}
    ${Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 83) % 620 + 10}" cy="${(i * 47) % 200 + 10}" r="3" fill="#fff" stroke="none"/>`).join('')}`, winter],

  // Britannian taistelu: lentokoneet valkoisten kalkkikallioiden yllä
  hist_8_55: [`
    ${p.sea(260, '#4f7a96')}
    <path d="M300 360 L330 230 Q470 210 640 230 V360 Z" fill="#f2efe6"/><path d="M330 230 Q470 210 640 230 V244 Q470 226 336 246 Z" fill="#6a8a4a"/>
    ${[360, 420, 500, 580].map((x) => `<path d="M${x} 250 l-8 100" stroke="#d8d2c4" stroke-width="3"/>`).join('')}
    ${plane(170, 100, 0.7, '#5a5a5a')}${plane(300, 70, 0.55, '#5a5a5a')}${plane(460, 130, 0.6, '#6a7a5a')}
    <path d="M100 100 Q200 140 300 120 M260 70 Q380 60 460 130" fill="none" stroke="#f7f7f2" stroke-width="3" stroke-dasharray="8 8"/>
    ${p.cloud(520, 60)}`, blue],

  // Sota päättyy Euroopassa: valkoinen lippu raunioiden keskellä
  hist_8_57: [`
    ${p.ground('#8a8070')}
    ${[[60, 270, 130, 140], [430, 270, 150, 160]].map(([x, y, w, h]) => `<path d="M${x} ${y} V${y - h} L${x + w * 0.3} ${y - h + 20} L${x + w * 0.5} ${y - h - 10} L${x + w * 0.8} ${y - h + 30} L${x + w} ${y - h + 10} V${y} Z" fill="#8a8070"/>${[0, 1, 2].map((i) => `<rect x="${x + 12 + i * (w / 3)}" y="${y - h + 40}" width="${w / 6}" height="22" fill="#2b2b2b"/>`).join('')}`).join('')}
    <path d="M320 290 V80" stroke="#6b4220" stroke-width="6"/><path d="M322 82 Q370 70 410 88 Q440 100 460 92 V160 Q430 168 400 154 Q360 140 322 150 Z" fill="#f7f7f2"/>
    ${[[230, 290], [400, 296], [280, 310]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="12" fill="url(#stone)"/>`).join('')}`, grey],

  // Jaltan konferenssi: kolme tuolia terassilla meren rannalla
  hist_8_58: [`
    ${p.sea(200, '#4f86a6')}
    ${p.floor('#d8c8a8', 250)}
    ${[150, 560].map((x) => `<path d="M${x} 250 Q${x - 26} 150 ${x} 60 Q${x + 26} 150 ${x} 250 Z" fill="#2f4a1e"/>`).join('')}
    <ellipse cx="350" cy="300" rx="120" ry="24" fill="url(#wood)"/>
    ${[230, 350, 470].map((x) => `<g transform="translate(${x} 260)"><rect x="-30" y="-70" width="60" height="70" rx="10" fill="#8a2a2a"/><rect x="-36" y="-10" width="72" height="22" rx="6" fill="#a83a3a"/></g>`).join('')}
    ${p.sun(540, 80, 26, '#ffe08a')}`, winter],

  // Nürnbergin oikeudenkäynti: tuomarien pöytä ja oikeuden vaaka
  hist_8_59: [`
    <rect x="0" y="0" width="640" height="360" fill="#6a5040"/>
    ${p.floor('#4a3020', 280)}
    <rect x="80" y="160" width="480" height="120" fill="url(#wood)"/>${[130, 230, 330, 430].map((x) => `<rect x="${x}" y="180" width="80" height="80" fill="#7a5030"/>`).join('')}
    ${[160, 270, 380, 490].map((x) => `<circle cx="${x}" cy="130" r="16" fill="#e8b98a"/><path d="M${x - 22} 160 Q${x} 136 ${x + 22} 160 Z" fill="#1d1d22"/>`).join('')}
    <g transform="translate(320 70)"><path d="M0 -40 V40 M-60 -20 H60" stroke="#d9a43a" stroke-width="5"/><path d="M-60 -20 L-80 20 H-40 Z M60 -20 L40 20 H80 Z" fill="#d9a43a"/><path d="M-20 44 H20" stroke="#d9a43a" stroke-width="6"/></g>`],

  // Prahan kevät: panssarivaunu vanhan kaupungin kadulla ja kukkia
  hist_9_42: [`
    ${p.floor('#8a8070', 280)}
    ${[[0, 110, '#d8b88a'], [110, 90, '#c89a7a'], [200, 120, '#e0c89a'], [440, 100, '#c8a080'], [540, 100, '#d8c09a']].map(([x, w, c]) => `<rect x="${x}" y="90" width="${w}" height="190" fill="${c}"/><path d="M${x} 90 L${x + w / 2} 40 L${x + w} 90 Z" fill="#a8402e"/>${[0, 1].map((r) => `<rect x="${x + w / 2 - 12}" y="${120 + r * 60}" width="24" height="32" fill="#4a4a5a"/>`).join('')}`).join('')}
    ${tank(330, 320, 0.8, '#5a5a4a')}
    ${[[200, 320, '#e04a5a'], [460, 330, '#f2c14e'], [520, 316, '#e86aa0']].map(([x, y, c]) => `<path d="M${x} ${y} v-20" stroke="#4e6b26" stroke-width="3"/><circle cx="${x}" cy="${y - 24}" r="8" fill="${c}"/>`).join('')}`, grey],

  // Solidaarisuus: telakan nosturit ja lakkolaisten joukko
  hist_9_43: [`
    ${p.sea(260, '#5a7f9a')}
    ${[[120, 1], [480, 0.9]].map(([x, s]) => `<g transform="translate(${x} 260) scale(${s})"><path d="M-20 0 L-10 -200 H10 L20 0 Z" fill="none" stroke="#c0402e" stroke-width="6"/><path d="M-10 -190 H150 M-10 -170 L150 -190" stroke="#c0402e" stroke-width="6"/><path d="M130 -190 V-120" stroke-width="2"/><rect x="120" y="-120" width="20" height="16" fill="#3a3a3a"/></g>`).join('')}
    <rect x="0" y="280" width="640" height="80" fill="#8a8070"/>
    ${crowd(300, 22, 10, 30)}
    <path d="M200 280 V200 M440 280 V200" stroke-width="4"/><rect x="200" y="200" width="240" height="40" fill="#f7f7f2"/><path d="M220 220 Q260 206 300 222 T380 216 T420 220" fill="none" stroke="#c0202a" stroke-width="7"/>`, grey],

  // Berliinin ilmasilta: kuljetuskone laskeutuu kaupungin yllä
  hist_9_44: [`
    ${p.floor('#7a7a72', 290)}
    ${block(20, 290, 100, 120, '#a8a090')}${block(130, 290, 80, 90, '#b8b0a0')}${block(470, 290, 140, 110, '#a8a090')}
    <path d="M220 300 H460" stroke="#f7f7f2" stroke-width="4" stroke-dasharray="20 14"/>
    <g transform="translate(330 140) rotate(8)"><path d="M-120 0 Q-110 -24 -60 -24 H110 Q130 -20 130 0 Q110 16 -60 16 Q-110 16 -120 0 Z" fill="#8a929a"/>
      <path d="M-20 -6 L-50 -90 H-20 L30 -6 Z M-20 6 L-50 80 H-20 L30 6 Z" fill="#7a828a"/><path d="M110 -4 L140 -40 H152 L136 0 Z" fill="#7a828a"/>
      <circle cx="-36" cy="-60" r="10" fill="#3a3a3a"/><circle cx="-36" cy="54" r="10" fill="#3a3a3a"/>${[-90, -70, -50].map((x) => `<rect x="${x + 100}" y="-14" width="10" height="8" fill="#cfe6f8"/>`).join('')}</g>
    ${[[250, 280], [290, 280], [270, 256]].map(([x, y]) => `<rect x="${x - 18}" y="${y - 24}" width="36" height="24" fill="url(#wood)"/>`).join('')}`, blue],

  // Kennedyn kuolema: valkoinen talo ja lippu puolitangossa
  hist_9_46: [`
    ${p.ground()}
    <rect x="140" y="140" width="360" height="130" fill="#f7f5ee"/><path d="M250 140 L320 100 L390 140 Z" fill="#ece8dc"/>
    ${[262, 290, 318, 346, 374].map((x) => `<rect x="${x - 6}" y="140" width="12" height="110" fill="#fbfaf4"/>`).join('')}
    ${[170, 210, 430, 470].map((x) => [170, 220].map((y) => `<rect x="${x - 10}" y="${y}" width="20" height="28" fill="#5a6a7a"/>`).join('')).join('')}
    <path d="M320 100 V30" stroke-width="4"/>
    <rect x="320" y="62" width="60" height="36" fill="#f7f7f2"/>${[0, 1, 2].map((i) => `<rect x="320" y="${64 + i * 12}" width="60" height="6" fill="#c0202a" stroke="none"/>`).join('')}<rect x="320" y="62" width="24" height="18" fill="#1d3f71"/>`, grey],

  // Israel: kivimuuri, oliivipuut ja kuivat kukkulat
  hist_9_47: [`
    <path d="M0 230 Q160 180 320 210 T640 200 V360 H0 Z" fill="#d9b26a"/>
    <rect x="80" y="170" width="480" height="110" fill="#e0cca0"/>${Array.from({ length: 8 }, (_, r) => `<path d="M80 ${180 + r * 13} H560" stroke="#c8b080" stroke-width="2"/>`).join('')}
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${80 + i * 40}" y="156" width="24" height="16" fill="#e0cca0"/>`).join('')}
    <path d="M290 280 V220 Q320 190 350 220 V280 Z" fill="#5a3a1a"/>
    ${[[60, 320], [580, 320]].map(([x, y]) => `<path d="M${x} ${y} V${y - 50}" stroke="#6b4220" stroke-width="10"/><ellipse cx="${x}" cy="${y - 70}" rx="44" ry="30" fill="#8a9a5a"/>`).join('')}
    ${p.floor('#c8a86a', 300)}
    ${p.sun(540, 70, 30)}`, warm],

  // Baltian ketju: ihmisketju käsi kädessä peltojen halki
  hist_9_49: [`
    ${p.ground()}
    <path d="M0 300 Q320 250 640 280" fill="none" stroke="#a8a090" stroke-width="20"/>
    ${Array.from({ length: 12 }, (_, i) => { const x = 30 + i * 52, y = 296 - i * 2 - Math.sin(i / 2) * 6; return `${p.person(x, y, 0.75 - i * 0.02, ['#2f5d8a', '#8a3a2a', '#4e6b26', '#d9a43a', '#5a4a6a', '#c0202a'][i % 6])}${i < 11 ? `<path d="M${x + 10} ${y - 30} L${x + 42} ${y - 32}" stroke-width="5"/>` : ''}`; }).join('')}
    ${p.sun(540, 70, 30)}${p.cloud(120, 60)}`, blue],

  // Rauhanturvaaja: sininen kypärä hiekalla
  hist_9_52: [`
    ${p.sand()}
    ${p.palm(100, 270, 1)}${p.palm(560, 260, 0.8)}
    <g transform="translate(320 250)"><path d="M-80 20 Q-80 -70 0 -72 Q80 -70 80 20 L100 40 H-100 Z" fill="#5aa0e0"/><path d="M-70 0 H70" stroke="#3a7ab8" stroke-width="4"/>
      <text x="0" y="-14" font-size="34" font-family="Georgia,serif" font-weight="bold" fill="#f7f7f2" stroke="none" text-anchor="middle">UN</text></g>
    ${p.sun(520, 70, 34)}`, warm],

  // Tšernobyl: ydinvoimala ja säteilyvaroitus
  hist_9_53: [`
    ${p.ground('#8a8a6a')}
    <rect x="200" y="160" width="300" height="110" fill="#c8c2b4"/><rect x="230" y="190" width="240" height="12" fill="#9a9488"/>
    <path d="M350 160 V50 H372 V160" fill="#d8d2c4"/>${[70, 100, 130].map((y) => `<path d="M350 ${y} H372" stroke="#c0202a" stroke-width="6"/>`).join('')}
    <path d="M200 160 L230 140 L260 162 Z" fill="#7a746a"/>
    ${p.tree(560, 280, 0.8, '#4a5a2a')}${p.tree(600, 270, 0.6, '#4a5a2a')}
    <g transform="translate(110 210)"><path d="M0 -70 L64 44 H-64 Z" fill="#f2c14e" stroke-width="4"/><circle cy="10" r="8" fill="#2b2b2b"/>
      ${[0, 120, 240].map((d) => `<path d="M0 10 L-12 -12 A26 26 0 0 1 12 -12 Z" fill="#2b2b2b" transform="rotate(${d} 0 10)"/>`).join('')}</g>`, grey],

  // Ukraina 2022: auringonkukkapelto ja savua horisontissa
  hist_9_54: [`
    ${p.ground('#7a9a3a')}
    <g fill="#6d6a66" stroke="none" opacity="0.6"><circle cx="480" cy="210" r="30"/><circle cx="510" cy="170" r="40"/><circle cx="560" cy="130" r="44"/></g>
    ${[[80, 250, 0.9], [170, 270, 1.1], [270, 255, 0.9], [360, 280, 1.2], [460, 262, 0.95], [560, 280, 1.1]].map(([x, y, s]) => sunflower(x, y, s)).join('')}`, blue],

  // Krim: niemimaa meressä kartalla
  hist_9_55: [`
    ${p.floor('#5a3a1a', 300)}
    <rect x="80" y="30" width="480" height="270" fill="#9ec3d8"/>
    <path d="M80 30 H560 V90 Q460 110 380 96 Q330 110 300 96 Q200 100 80 80 Z" fill="#c8d0a8"/>
    <path d="M300 96 L310 130 Q240 150 220 190 Q250 250 330 260 Q420 250 450 200 Q440 160 380 140 Q360 120 340 104 Z" fill="#d8c8a0"/>
    <path d="M310 130 Q300 116 300 96" fill="none" stroke="#c0202a" stroke-width="5" stroke-dasharray="10 8"/>
    <path d="M120 180 q20 -8 40 0 M480 260 q20 -8 40 0" fill="none" stroke="#f7f7f2" stroke-width="3"/>`],

  // Kiinan talouskasvu: vanha pagodi ja nousevat pilvenpiirtäjät
  hist_9_56: [`
    ${p.floor('#7a7a72', 290)}
    ${block(260, 290, 80, 220, '#9aa8b8')}${block(350, 290, 70, 170, '#a8b4c0')}${block(430, 290, 90, 240, '#8a98a8')}${block(530, 290, 70, 150, '#b0b8c4')}
    <path d="M470 50 V20 M440 50 H500" stroke-width="3"/>
    <path d="M600 140 V60 H520" fill="none" stroke="#e0b03a" stroke-width="5"/><path d="M540 60 V90" stroke-width="2"/>
    <g transform="translate(130 290)">${[0, 1, 2, 3].map((i) => `<rect x="${-40 + i * 6}" y="${-50 - i * 50}" width="${80 - i * 12}" height="40" fill="#b03a2e"/><path d="M${-60 + i * 6} ${-50 - i * 50} Q0 ${-70 - i * 50} ${60 - i * 6} ${-50 - i * 50} L${46 - i * 6} ${-60 - i * 50} H${-46 + i * 6} Z" fill="#2f5a4a"/>`).join('')}<path d="M0 -210 V-240" stroke-width="4"/></g>`, dusk],

  // Taivaallisen rauhan aukio: yksinäinen ihminen panssarivaunujonon edessä
  hist_9_57: [`
    ${p.floor('#b8b0a0', 230)}
    ${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${250 + i * 20} H640" stroke="#a8a090" stroke-width="2"/>`).join('')}
    ${[[290, 262, 0.55], [420, 250, 0.45], [530, 242, 0.38]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(-1 1)">${tank(0, 0, s, "#4a5a3a")}</g>`).join("")}
    ${p.person(110, 320, 0.9, '#f7f7f2', '#e8b98a')}<path d="M84 286 V300 M136 286 V300" stroke-width="6"/>`, grey],

  // Globalisaatio: maapallo, konttialus ja lentoreitit
  hist_9_58: [`
    <circle cx="320" cy="170" r="110" fill="#4f86c6"/>
    <path d="M250 90 Q300 80 330 110 Q320 160 280 180 Q240 150 250 90 Z M300 190 Q360 180 380 220 Q360 270 320 270 Q300 230 300 190 Z M380 100 Q440 100 450 140 Q420 160 390 140 Z" fill="#6a9a4a"/>
    ${[[230, 110, 410, 120], [280, 220, 420, 150], [260, 160, 350, 250]].map(([a, b, c, d]) => `<path d="M${a} ${b} Q${(a + c) / 2} ${Math.min(b, d) - 60} ${c} ${d}" fill="none" stroke="#f2c14e" stroke-width="3" stroke-dasharray="8 6"/><circle cx="${a}" cy="${b}" r="5" fill="#f2c14e"/><circle cx="${c}" cy="${d}" r="5" fill="#f2c14e"/>`).join('')}
    <g transform="translate(520 300)"><path d="M-90 0 H90 L76 22 H-76 Z" fill="#3a4a5a"/>${[-70, -40, -10, 20].map((x, i) => `<rect x="${x}" y="-22" width="28" height="22" fill="${['#c0402e', '#2f5d8a', '#d9a43a', '#4e6b26'][i]}"/>`).join('')}<rect x="50" y="-40" width="20" height="40" fill="#f7f7f2"/></g>`, blue],

  // Pandemia: kasvomaski ja viruspartikkeleita
  hist_9_59: [`
    ${p.floor('#c8c2b4', 290)}
    <g transform="translate(320 190)"><path d="M-120 -50 Q0 -80 120 -50 V40 Q0 90 -120 40 Z" fill="#cfe6f2"/>
      ${[-24, 0, 24].map((y) => `<path d="M-110 ${y} Q0 ${y - 16} 110 ${y}" fill="none" stroke="#9ec3d8" stroke-width="3"/>`).join('')}
      <path d="M-120 -40 Q-200 -40 -190 20 Q-180 50 -120 30 M120 -40 Q200 -40 190 20 Q180 50 120 30" fill="none" stroke="#f7f7f2" stroke-width="6"/></g>
    ${virus(90, 80, 26)}${virus(560, 110, 32, '#c06a50')}${virus(520, 280, 20)}${virus(120, 280, 16, '#c06a50')}`, blue],

  // Arabikevät: mielenosoittajat aukiolla kupolien ja tornien edessä
  hist_9_60: [`
    ${p.floor('#d8c09a', 260)}
    <rect x="60" y="150" width="200" height="110" fill="#e0cca0"/>${dome(160, 150, 50, '#c8a86a')}
    <rect x="300" y="60" width="26" height="200" fill="#e8d8b0"/><path d="M296 60 L313 30 L330 60 Z" fill="#c8a86a"/>
    <rect x="380" y="140" width="220" height="120" fill="#d8c09a"/>${[410, 470, 530].map((x) => `<path d="M${x} 260 V220 Q${x + 16} 200 ${x + 32} 220 V260 Z" fill="#7a5a3a"/>`).join('')}
    ${crowd(300, 21, 20, 30)}
    ${[[100, 250, '#c0202a'], [280, 246, '#4e6b26'], [470, 250, '#f7f7f2']].map(([x, y, c]) => `<path d="M${x} ${y + 40} V${y - 30}" stroke-width="4"/><rect x="${x}" y="${y - 30}" width="50" height="30" fill="${c}"/>`).join('')}`, warm],
};
