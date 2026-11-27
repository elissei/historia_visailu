// Keksinnöt 8. luokka, osa D: 1920–1940-lukujen keksinnöt (hist_8_81 – hist_8_99)
import * as p from './svg-parts.mjs';

const grey = { sky: ['#cfcabe', '#8a857a'] };
const winter = { sky: ['#e6eef2', '#9fb3c2'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const indoor = { sky: ['#f3e3bf', '#c9a06a'] };
const lab = { sky: ['#dfe8e4', '#93aaa4'] };
const stage = { sky: ['#5a3a5a', '#1e1222'] };

// Keittiön ikkunalauta ja seinä (sisäkuviin)
const wallWindow = (x, y, w = 110, h = 90) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#bfe0ef"/><path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke-width="5"/>`;

export default {
  // Pakastaminen: kalat jäätyvät pakkasessa jäälautalla, avannon vieressä huurteinen laatikko
  hist_8_81: [`
    ${p.snow()}
    <ellipse cx="200" cy="300" rx="90" ry="22" fill="#2f5d8a"/>
    ${[[330, 270], [380, 285], [430, 268]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-30 0 Q0 -18 26 0 Q0 18 -30 0 Z M26 0 L40 -12 V12 Z" fill="#9fb8c8"/><circle cx="-18" cy="-3" r="3" fill="#2b1a0c" stroke="none"/></g>`).join('')}
    <rect x="460" y="190" width="120" height="100" fill="#dfeef6"/>
    <path d="M460 190 H580 M470 210 h30 M520 230 h40 M480 260 h50" stroke="#ffffff" stroke-width="4"/>
    ${[[120, 60], [300, 90], [500, 60], [560, 130], [80, 150]].map(([x, y]) => `<path d="M${x - 10} ${y} H${x + 10} M${x} ${y - 10} V${y + 10} M${x - 7} ${y - 7} L${x + 7} ${y + 7} M${x + 7} ${y - 7} L${x - 7} ${y + 7}" stroke="#ffffff" stroke-width="3"/>`).join('')}
    ${p.cloud(220, 70, 0.9)}`, winter],

  // Suomalainen kuorma-auto ja linja-auto talvisella maantiellä metsän keskellä
  hist_8_82: [`
    ${p.snow()}
    ${p.tree(60, 270, 0.9, '#3e5a2a')}${p.tree(590, 265, 1, '#3e5a2a')}${p.tree(540, 262, 0.7, '#3e5a2a')}
    <rect x="0" y="292" width="640" height="26" fill="#8a8478"/>
    <g transform="translate(220 300)"><rect x="-120" y="-90" width="150" height="76" fill="#7d6a4a"/><path d="M30 -14 V-70 H70 L95 -40 V-14 Z" fill="#c0392b"/><path d="M40 -64 H66 L84 -42 H40 Z" fill="#bfe0ef"/>
      <circle cx="-80" cy="-8" r="18" fill="#2b2b2b"/><circle cx="60" cy="-8" r="18" fill="#2b2b2b"/></g>
    <g transform="translate(450 300)"><rect x="-90" y="-80" width="180" height="66" rx="14" fill="#e0b640"/>
      ${[-70, -36, -2, 32].map((wx) => `<rect x="${wx}" y="-68" width="26" height="22" fill="#bfe0ef"/>`).join('')}<rect x="62" y="-68" width="20" height="40" fill="#bfe0ef"/>
      <circle cx="-55" cy="-8" r="16" fill="#2b2b2b"/><circle cx="55" cy="-8" r="16" fill="#2b2b2b"/></g>`, winter],

  // Taivutetusta koivusta tehty kolmijalkainen jakkara valoisassa huoneessa, koivuhalkoja vieressä
  hist_8_83: [`
    ${p.floor('#b08a5a', 270)}
    ${wallWindow(80, 70)}
    <g transform="translate(330 300)">
      <path d="M-62 -110 Q-60 -40 -58 0 M62 -110 Q60 -40 58 0 M0 -104 Q0 -40 0 10" fill="none" stroke="#2b1a0c" stroke-width="18"/>
      <path d="M-62 -110 Q-60 -40 -58 0 M62 -110 Q60 -40 58 0 M0 -104 Q0 -40 0 10" fill="none" stroke="#e2c08a" stroke-width="10"/>
      <ellipse cx="0" cy="-118" rx="78" ry="20" fill="#e8cc96"/>
      <ellipse cx="0" cy="-122" rx="70" ry="14" fill="#f2dcae" stroke="none"/></g>
    ${[[480, 300], [520, 300], [500, 276]].map(([x, y]) => `<g><rect x="${x - 40}" y="${y - 11}" width="80" height="22" rx="11" fill="#f4efe4"/><path d="M${x - 24} ${y - 4} h12 M${x + 6} ${y + 3} h14" stroke-width="3"/><ellipse cx="${x + 40}" cy="${y}" rx="6" ry="11" fill="#e2c08a"/></g>`).join('')}`, indoor],

  // Sähkökitara ja vahvistin lavalla, johto kiemurtelee lattialla, valokeila
  hist_8_84: [`
    <path d="M250 30 L390 30 L520 300 L120 300 Z" fill="#f6e8b8" opacity="0.25" stroke="none"/>
    ${p.floor('#3a2a1e', 290)}
    <rect x="430" y="170" width="130" height="120" rx="8" fill="#2b2b2b"/><rect x="444" y="184" width="102" height="72" fill="#5a4a3a"/>
    ${[460, 480, 500, 520].map((cx) => `<circle cx="${cx}" cy="272" r="5" fill="#d9c49a"/>`).join('')}
    <g transform="translate(260 200) rotate(-30)">
      <path d="M-40 0 Q-80 -40 -40 -60 Q-20 -50 0 -60 Q40 -80 50 -30 Q60 0 40 30 Q0 60 -40 40 Q-70 20 -40 0 Z" fill="#c0392b"/>
      <rect x="-6" y="-200" width="12" height="160" fill="url(#wood)"/><rect x="-12" y="-232" width="24" height="34" rx="4" fill="#3a2514"/>
      <rect x="-20" y="-20" width="40" height="10" fill="#e8edf0"/><rect x="-20" y="4" width="40" height="10" fill="#e8edf0"/>
      <path d="M-4 -198 V20 M4 -198 V20" stroke="#e8edf0" stroke-width="1.5"/></g>
    <path d="M300 250 Q340 320 400 290 Q440 270 450 260" fill="none" stroke="#111" stroke-width="6"/>`, stage],

  // Uusi muovikuitu: kuitulanka kelalla, sukat pyykkinarulla ja laskuvarjo taivaalla
  hist_8_85: [`
    ${p.ground()}
    <path d="M40 120 Q320 150 600 120" fill="none" stroke-width="3"/>
    ${[[150, 128], [250, 138]].map(([x, y]) => `<path d="M${x} ${y} L${x - 6} ${y + 110} Q${x - 4} ${y + 126} ${x + 22} ${y + 124} L${x + 22} ${y + 112} L${x + 18} ${y}" fill="#d9a77a"/><rect x="${x - 2}" y="${y - 8}" width="8" height="14" fill="#8a5a2b"/>`).join('')}
    <g transform="translate(450 70)"><path d="M-60 0 Q0 -50 60 0 Q30 -10 0 0 Q-30 -10 -60 0 Z" fill="#f2e6cc"/>
      <path d="M-60 0 L0 60 M60 0 L0 60 M0 0 V60" stroke-width="2"/><rect x="-8" y="58" width="16" height="16" fill="#5a6a4a"/></g>
    <g transform="translate(470 270)"><rect x="-44" y="-70" width="88" height="14" fill="url(#wood)"/><rect x="-34" y="-56" width="68" height="46" fill="#f4f1ea"/>
      ${[-48, -38, -28, -18].map((dy) => `<path d="M-34 ${dy} H34" stroke="#c9c2b4" stroke-width="2"/>`).join('')}<rect x="-44" y="-10" width="88" height="14" fill="url(#wood)"/>
      <path d="M34 -30 Q70 -20 90 10" fill="none" stroke="#f4f1ea" stroke-width="3"/></g>`, blue],

  // Kääntyvä antenni rannikolla lähettää radioaaltoja; aallot heijastuvat lentokoneesta ja laivasta
  hist_8_86: [`
    ${p.sea(250, '#2f5d8a')}
    <path d="M0 250 Q60 220 140 240 L170 360 H0 Z" fill="#6a8a4a"/>
    <rect x="80" y="170" width="16" height="74" fill="url(#metal)"/>
    <path d="M40 150 Q88 196 136 150 Z" fill="url(#metal)"/><path d="M88 170 V150" stroke-width="5"/>
    ${[50, 90, 130].map((r) => `<path d="M${140 + r} ${150 - r * 0.7} Q${140 + r * 1.35} 150 ${140 + r} ${150 + r * 0.7}" fill="none" stroke="#f2c14e" stroke-width="4"/>`).join('')}
    <path d="M400 110 q16 -14 30 -6 M405 250 q16 -14 30 -4" fill="none" stroke="#f2c14e" stroke-width="3"/>
    <g transform="translate(470 90)"><path d="M-60 0 Q-60 -10 -40 -10 H50 Q66 -6 66 0 Q50 8 -40 8 Z" fill="#d8d0bc"/><path d="M-10 -8 L20 -40 H34 L20 -8 Z M-10 6 L16 30 H28 L18 6 Z M-50 -8 L-60 -26 H-50 L-38 -10 Z" fill="#c9c2b4"/></g>
    <g transform="translate(470 270) scale(0.8)"><path d="M-90 0 H90 L76 22 H-76 Z" fill="#6a6f74"/><rect x="-36" y="-26" width="60" height="26" fill="#7d838a"/><rect x="-8" y="-50" width="16" height="24" fill="#7d838a"/></g>
`, blue],

  // Ajatuskone: pitkä nauha täynnä ruutuja ja merkkejä, lukupää siirtyy ruudusta toiseen
  hist_8_87: [`
    ${p.floor('#6b4a2a', 280)}
    <rect x="40" y="160" width="560" height="64" fill="#f2e6cc"/>
    ${Array.from({ length: 10 }, (_, i) => `<path d="M${40 + i * 56 + 56} 160 V224" stroke-width="3"/>${i % 3 === 1 ? '' : `<text x="${40 + i * 56 + 28}" y="204" font-family="Georgia, serif" font-size="30" text-anchor="middle" fill="#2b1a0c" stroke="none">${[1, 0, 1, 1, 0, 1, 0, 0, 1, 1][i]}</text>`}`).join('')}
    <g transform="translate(320 160)"><path d="M-40 -90 H40 V-30 L0 -4 L-40 -30 Z" fill="url(#bronze)"/><circle cx="0" cy="-60" r="14" fill="#b03a2e"/></g>
    <path d="M200 260 H120 l14 -10 M120 260 l14 10 M440 260 H520 l-14 -10 M520 260 l-14 10" fill="none" stroke-width="4"/>
    ${p.scroll(470, 40, 110, 60, 3)}`, indoor],

  // Iso matkustajailmalaiva lipuu kiinnitysmaston luo kentän yllä
  hist_8_88: [`
    ${p.ground()}
    ${p.cloud(80, 70, 0.8)}${p.cloud(520, 60, 0.7)}
    <path d="M540 280 L560 120 L580 280 M548 220 H572 M552 170 H568" fill="none" stroke-width="6"/><rect x="552" y="108" width="16" height="14" fill="#5a5a5a"/>
    <g transform="translate(300 150)">
      <ellipse cx="0" cy="0" rx="230" ry="58" fill="url(#metal)"/>
      <path d="M-140 -54 V54 M-60 -58 V58 M20 -58 V58 M100 -52 V52" stroke="#5b666d" stroke-width="2"/>
      <path d="M-200 -28 L-250 -60 L-232 -14 Z M-200 28 L-250 60 L-232 14 Z" fill="#9aa6ad"/>
      <rect x="-40" y="54" width="80" height="20" rx="6" fill="#d8d0bc"/>
      ${[-28, -10, 8, 26].map((wx) => `<rect x="${wx}" y="58" width="10" height="10" fill="#2f5d8a" stroke="none"/>`).join('')}</g>
    <path d="M300 290 q10 -10 20 0 M180 300 q10 -10 20 0" fill="none" stroke-width="3"/>`, blue],

  // Laboratorio: raskas atomiydin halkeaa kahdeksi, neutroneja ja energiaa sinkoaa sivuille
  hist_8_89: [`
    ${p.floor('#6b4a2a', 280)}
    <rect x="60" y="250" width="520" height="30" fill="url(#wood)"/>
    <g transform="translate(180 150)">${[[-14, -10], [10, -14], [0, 8], [-18, 12], [16, 10], [-4, -26], [22, -4], [-24, -6], [6, 24]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="13" fill="${i % 2 ? '#c0392b' : '#4f86a6'}"/>`).join('')}</g>
    <circle cx="90" cy="150" r="9" fill="#d8d0bc"/><path d="M104 150 H138 l-10 -8 M138 150 l-10 8" fill="none" stroke-width="3"/>
    <path d="M250 150 H290 l-12 -9 M290 150 l-12 9" fill="none" stroke-width="5"/>
    <g transform="translate(400 100)">${[[-10, -6], [10, -8], [0, 10], [-12, 12]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="12" fill="${i % 2 ? '#c0392b' : '#4f86a6'}"/>`).join('')}</g>
    <g transform="translate(410 200)">${[[-10, 6], [10, 8], [0, -10], [12, -6]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="12" fill="${i % 2 ? '#4f86a6' : '#c0392b'}"/>`).join('')}</g>
    ${[[500, 140], [520, 175], [490, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#d8d0bc"/>`).join('')}
    <path d="M355 150 l-10 -14 M440 150 l18 -10 M440 150 l18 12 M405 150 l0 -14" stroke="#f2c14e" stroke-width="5"/>
    <path d="M140 250 V210 Q140 196 154 196 H166 Q180 196 180 210 V250 Z" fill="#bfe0ef"/><path d="M146 228 H174" stroke="#6aa86a" stroke-width="10"/>`, lab],

  // Kirjoituspöydällä uusi kynä vetää siistin viivan, vieressä tahriva mustekynä ja mustetahra
  hist_8_90: [`
    ${p.floor('#6b4a2a', 290)}
    <path d="M60 300 L120 120 H560 L590 300 Z" fill="url(#wood)"/>
    <path d="M160 140 H500 L520 280 H140 Z" fill="#f7eed8"/>
    <path d="M180 190 q20 -20 40 0 t40 0 t40 0 t40 0" fill="none" stroke="#2f5d8a" stroke-width="4"/>
    <g transform="translate(340 190) rotate(-50)"><rect x="-8" y="-150" width="16" height="140" rx="4" fill="#f2f2ec"/><rect x="-10" y="-160" width="20" height="30" rx="4" fill="#2f5d8a"/><path d="M-8 -10 L0 8 L8 -10 Z" fill="url(#metal)"/><circle cx="0" cy="8" r="3" fill="#2b1a0c" stroke="none"/></g>
    <path d="M220 250 q-20 -10 -10 -26 q20 -14 30 4 q24 -4 16 16 q-6 18 -36 6 Z" fill="#1d3f71"/>
    <g transform="translate(260 236) rotate(-110)"><rect x="-7" y="-110" width="14" height="100" rx="4" fill="#3a2514"/><path d="M-7 -10 L0 16 L7 -10 Z" fill="url(#bronze)"/></g>
    <rect x="440" y="230" width="44" height="36" rx="6" fill="#1d3f71"/>`, indoor],

  // Pyörivä roottori: pelastushelikopteri leijuu vuoristossa ja laskee köyden alas
  hist_8_91: [`
    <path d="M0 300 L140 150 L260 280 L380 120 L520 270 L640 190 V360 H0 Z" fill="url(#stone)"/>
    <path d="M380 120 L404 150 L370 160 L356 146 Z M140 150 L160 172 L126 176 Z" fill="#f4f6f8"/>
    ${p.snow()}
    ${p.cloud(90, 60, 0.7)}
    <g transform="translate(320 120)"><path d="M-50 0 Q-50 -34 -10 -34 H20 Q50 -30 50 0 Q40 14 0 14 H-30 Q-50 14 -50 0 Z" fill="#d8402e"/>
      <path d="M40 -14 H130 L140 -30 H150 L144 -4 H40 Z" fill="#d8402e"/><path d="M-120 -44 H130" stroke-width="5"/><path d="M0 -34 V-44" stroke-width="6"/>
      <path d="M-40 -6 Q-36 -26 -14 -26 V-6 Z" fill="#9ec3d8"/><path d="M-40 26 H40 M-24 14 V26 M24 14 V26" stroke-width="4"/>
      <path d="M-100 -52 Q-60 -60 -20 -52 M40 -52 Q80 -60 120 -52" fill="none" stroke="#fbf6ea" stroke-width="3"/></g>
    <path d="M320 146 V250" stroke-width="3"/><rect x="306" y="250" width="28" height="16" rx="4" fill="#f2c14e"/>`, blue],

  // Halkileikattu suihkumoottori telineellä: ilma virtaa sisään, kuumat kaasut purkautuvat ulos
  hist_8_92: [`
    ${p.floor('#7d776b', 285)}
    <path d="M130 120 L470 140 L540 160 V220 L470 240 L130 260 Z" fill="url(#metal)"/>
    <ellipse cx="130" cy="190" rx="26" ry="70" fill="#5b666d"/>
    ${[-50, -25, 0, 25, 50].map((dy) => `<path d="M130 190 L150 ${190 + dy}" stroke="#e8edf0" stroke-width="5"/>`).join('')}
    ${[230, 270, 310, 350].map((x, i) => `<path d="M${x} ${128 + i * 3} V${252 - i * 3}" stroke="#5b666d" stroke-width="4"/>`).join('')}
    <rect x="380" y="160" width="70" height="60" fill="#e08a3a"/>
    <path d="M540 170 Q590 175 610 160 M540 190 H620 M540 210 Q590 205 610 220" fill="none" stroke="#e8862a" stroke-width="6"/>
    <path d="M40 160 H90 l-12 -9 M90 160 l-12 9 M40 220 H90 l-12 -9 M90 220 l-12 9" fill="none" stroke="#4f86a6" stroke-width="5"/>
    <path d="M200 255 L180 290 M420 245 L440 290" stroke-width="8"/>`, grey],

  // Keittiössä uuni, jossa luukun takana poksahtelee popcornia; kulho jo täynnä
  hist_8_93: [`
    ${p.floor('#b08a5a', 270)}
    <rect x="40" y="220" width="560" height="60" fill="#e4d8bd"/>
    ${wallWindow(470, 70)}
    <rect x="150" y="110" width="230" height="110" rx="10" fill="#e8e4da"/>
    <rect x="166" y="126" width="150" height="80" rx="6" fill="#3a3a3a"/>
    <rect x="176" y="136" width="130" height="60" fill="#f6d68a" opacity="0.6" stroke="none"/>
    ${[[210, 170], [240, 160], [270, 172], [255, 184], [225, 186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fbf6ea"/>`).join('')}
    <circle cx="350" cy="140" r="9" fill="#9aa6ad"/><circle cx="350" cy="168" r="9" fill="#9aa6ad"/><rect x="336" y="186" width="28" height="12" fill="#5a5a5a"/>
    <path d="M420 220 Q450 260 490 220 Z" fill="#c0392b"/>
    ${[[430, 212], [450, 206], [470, 212], [442, 196], [462, 196]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fbf6ea"/>`).join('')}`, indoor],

  // Talvinen navetta: lehmä syö vihreää säilörehua, vieressä rehusiilo ja hanki
  hist_8_94: [`
    ${p.snow()}
    <rect x="50" y="120" width="250" height="150" fill="#a8402e"/><path d="M36 124 L175 50 L314 124 Z" fill="#5a3a2a"/>
    <path d="M140 270 V190 H210 V270 Z" fill="#3a2514"/><path d="M140 190 L210 270 M210 190 L140 270" stroke="#f2e6cc" stroke-width="4"/>
    <rect x="320" y="90" width="70" height="180" fill="url(#stone)"/><path d="M314 92 Q355 50 396 92 Z" fill="#5a3a2a"/>
    <g transform="translate(500 280)"><path d="M-80 -30 Q-80 -80 -30 -80 H40 Q70 -80 70 -50 L100 -66 Q118 -60 110 -36 L80 -24 V0 H66 V-24 H-50 V0 H-64 V-30 Z" fill="#f4f1ea"/>
      <path d="M-40 -70 q20 10 10 30 q-20 4 -24 -14 Z M20 -76 q20 6 14 26 q-18 2 -20 -12 Z" fill="#2b2b2b" stroke="none"/><circle cx="102" cy="-54" r="3" fill="#2b1a0c" stroke="none"/></g>
    <path d="M560 290 Q600 260 620 292 Z" fill="#6a9a3a"/>${p.cloud(440, 70, 0.8)}`, winter],

  // Huoneen täyttävä laskin: pitkät kaapit täynnä lamppuja, säätimiä ja kaapeleita
  hist_8_95: [`
    ${p.floor('#7d776b', 280)}
    ${[50, 170, 290, 410].map((x) => `<rect x="${x}" y="60" width="100" height="220" fill="#3a3a3a"/>
      ${Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<circle cx="${x + 18 + c * 21}" cy="${84 + r * 22}" r="6" fill="${(r + c + x) % 3 ? '#f2c14e' : '#c0392b'}" stroke="none"/>`).join('')).join('')}
      <rect x="${x + 12}" y="200" width="76" height="60" fill="#5a5a5a"/>${[0, 1, 2].map((k) => `<circle cx="${x + 28 + k * 22}" cy="230" r="7" fill="url(#metal)"/>`).join('')}`).join('')}
    <path d="M90 250 Q130 320 200 250 M330 250 Q380 320 440 250" fill="none" stroke="#c0392b" stroke-width="4"/>
    <path d="M530 280 V130 H600 V280" fill="#5a5a5a"/>
    <path d="M140 300 q60 30 120 0 M320 304 q80 20 160 -4" fill="none" stroke="#2b2b2b" stroke-width="5"/>`, grey],

  // Suuri lasinen radioputki ja sen vieressä pieni kolmijalkainen osa piirilevyllä
  hist_8_96: [`
    ${p.floor('#6b4a2a', 280)}
    <rect x="60" y="250" width="520" height="30" fill="url(#wood)"/>
    <path d="M150 250 V120 Q150 60 200 60 Q250 60 250 120 V250 Z" fill="#cfe6f2" opacity="0.85"/>
    <path d="M175 230 V120 M225 230 V120 M200 230 V100" stroke="#7d838a" stroke-width="4"/>
    <rect x="178" y="140" width="44" height="60" fill="none" stroke="#e08a3a" stroke-width="4"/>
    <rect x="140" y="230" width="120" height="24" fill="#3a3a3a"/>
    <rect x="360" y="200" width="200" height="50" fill="#3f6a4a"/>
    <path d="M370 222 H420 M480 222 H550 M440 236 V250" stroke="#d9a43a" stroke-width="3"/>
    <path d="M430 196 V170 Q430 150 450 150 Q470 150 470 170 V196 Z" fill="#2b2b2b"/>
    <path d="M438 196 V222 M450 196 V222 M462 196 V222" stroke="#9aa6ad" stroke-width="3"/>
    <path d="M290 160 l40 0 M318 150 l12 10 l-12 10" fill="none" stroke-width="4"/>`, lab],

  // Laatikkomainen kamera työntää ulos valokuvan, johon kuva on jo ilmestymässä
  hist_8_97: [`
    ${p.ground()}${p.sun(540, 80)}
    ${p.tree(80, 270, 1)}${p.tree(130, 262, 0.7)}
    <g transform="translate(300 180)">
      <path d="M-120 40 V-50 Q-120 -70 -100 -70 H100 Q120 -70 120 -50 V40 Z" fill="#e8e4da"/>
      <path d="M-120 -10 H120" stroke-width="3"/>
      <circle cx="0" cy="-12" r="38" fill="#3a3a3a"/><circle cx="0" cy="-12" r="22" fill="#5a7a9a"/><circle cx="-8" cy="-20" r="6" fill="#cfe6f2" stroke="none"/>
      <rect x="64" y="-60" width="40" height="22" fill="#3a3a3a"/><rect x="-100" y="-62" width="22" height="16" rx="4" fill="#c0392b"/>
      <path d="M-70 40 H70 V140 H-70 Z" fill="#fbf6ea"/>
      <rect x="-58" y="50" width="116" height="70" fill="#9fb8c8"/><path d="M-58 104 Q-20 80 10 100 T58 92 V120 H-58 Z" fill="#6a8a4a"/><circle cx="34" cy="68" r="9" fill="#f6d68a"/></g>`, blue],

  // Olohuoneessa pystymallinen kone imee pölyn matolta, vieressä vanha mattopiiska seinällä
  hist_8_98: [`
    ${p.floor('#8a6a4a', 270)}
    ${wallWindow(70, 70)}
    <path d="M140 300 L200 260 H560 L520 310 Z" fill="#b03a2e"/>
    <path d="M220 272 H520 M200 290 H500" stroke="#f2c14e" stroke-width="3"/>
    <g transform="translate(420 290)">
      <rect x="-50" y="-14" width="100" height="24" rx="8" fill="#5a5a5a"/>
      <path d="M-6 -14 L30 -200" stroke-width="8"/>
      <path d="M-4 -40 Q-30 -80 -14 -140 Q20 -150 28 -120 Q20 -70 14 -40 Z" fill="#c9a15a"/>
      <path d="M24 -200 h28" stroke-width="8"/></g>
    ${[[300, 286], [320, 276], [340, 290], [290, 270]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#9a8a7a" stroke="none"/>`).join('')}
    <path d="M360 288 q14 -6 20 0" fill="none" stroke="#9a8a7a" stroke-width="3"/>
    <g transform="translate(540 120)"><path d="M0 0 V80" stroke-width="5"/><path d="M0 0 q-30 -20 -10 -50 q20 -10 30 10 q10 30 -20 40" fill="none" stroke-width="5"/></g>`, indoor],

  // Keittiö: pyöreäkulmainen kylmäkaappi on auki ja täynnä ruokaa, vanha jäälohkare sulaa lattialla
  hist_8_99: [`
    ${p.floor('#b08a5a', 285)}
    ${wallWindow(80, 70)}
    <rect x="260" y="50" width="160" height="240" rx="24" fill="#f4f1ea"/>
    <rect x="272" y="66" width="136" height="210" rx="10" fill="#dfeef6"/>
    <path d="M272 140 H408 M272 210 H408" stroke="#9aa6ad" stroke-width="4"/>
    <rect x="290" y="100" width="40" height="38" rx="6" fill="#fbf6ea"/><circle cx="370" cy="122" r="16" fill="#c0392b"/>
    <rect x="290" y="170" width="24" height="38" fill="#f4f1ea"/><path d="M340 206 Q350 170 380 172 Q396 190 384 206 Z" fill="#e8b98a"/>
    <rect x="290" y="236" width="100" height="36" fill="#6a9a3a"/>
    <path d="M420 66 L520 90 V270 L420 280 Z" fill="#e8e4da"/><rect x="430" y="150" width="10" height="40" rx="4" fill="url(#metal)"/>
    <g transform="translate(150 300)"><path d="M-50 0 L-40 -50 H40 L50 0 Z" fill="#cfe6f2" opacity="0.85"/><path d="M-70 10 Q0 30 70 10" fill="none" stroke="#8fbcd6" stroke-width="5"/></g>`, indoor],
};
