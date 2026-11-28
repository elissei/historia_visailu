// Keksinnöt 1500–1800-luvuilla, osa 2 (hist_7_88 – hist_7_107)
import * as p from './svg-parts.mjs';

const night = { sky: ['#3a4a6a', '#141a28'] };
const indoor = { sky: ['#f0dcb0', '#b88a52'] };
const evening = { sky: ['#e8c890', '#8a5a32'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const winter = { sky: ['#e6eef4', '#9fb4c6'] };
const desert = { sky: ['#fbe8b8', '#e0a860'] };
const grey = { sky: ['#cfcabe', '#8a857a'] };

const table = (x, y, w, h = 14) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#wood)"/><path d="M${x + 14} ${y + h} V${y + h + 60} M${x + w - 14} ${y + h} V${y + h + 60}" stroke-width="8"/>`;
const win = (x, y, w, h, scene = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#a9cde0"/>${scene}
   <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke-width="8"/>
   <path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke-width="5"/>`;
const gear = (cx, cy, r, fill = 'url(#bronze)') =>
  `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="none" stroke="#7a4a1c" stroke-width="9" stroke-dasharray="5 5"/>
   <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>
   <circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="none" stroke="#7a4a1c" stroke-width="2"/>
   <circle cx="${cx}" cy="${cy}" r="4" fill="#2b1a0c"/>`;
// Pukuun puettu hahmo seisomassa (jalat y:ssä), kädet piirretään erikseen
const gent = (x, y, coat = '#2b2b3a', skin = '#e8b98a', hair = '#5a3a1a', s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-12 0 V-62 M12 0 V-62" stroke="#3a3a4a" stroke-width="12"/>
    <path d="M-22 -58 L-18 -128 Q0 -138 18 -128 L22 -58 Z" fill="${coat}"/>
    <path d="M-6 -132 L0 -110 L6 -132" fill="#f7eed8" stroke-width="2"/>
    <circle cx="0" cy="-150" r="17" fill="${skin}"/>
    <path d="M-17 -152 Q-16 -172 0 -170 Q16 -172 17 -152 Q8 -162 -17 -152 Z" fill="${hair}"/>
  </g>`;
// Pitkähelmainen nainen seisomassa
const lady = (x, y, dress = '#5a3a6a', skin = '#e8b98a', hair = '#6b4220', s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-40 0 Q-30 -60 -14 -90 L-14 -128 Q0 -136 14 -128 L14 -90 Q30 -60 40 0 Z" fill="${dress}"/>
    <path d="M-14 -96 H14" stroke-width="3"/>
    <circle cx="0" cy="-148" r="16" fill="${skin}"/>
    <path d="M-16 -148 Q-16 -170 0 -168 Q16 -170 16 -148 Q10 -160 -16 -150 Z" fill="${hair}"/>
    <circle cx="0" cy="-168" r="9" fill="${hair}"/>
  </g>`;
const sheep = (x, y, s = 1, mark = '') =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-30 0 V-20 M-12 0 V-20 M14 0 V-20 M30 0 V-20" stroke-width="6"/>
    <path d="M-48 -30 q-4 -26 20 -30 q10 -16 30 -10 q20 -10 32 6 q22 4 14 30 q2 16 -20 16 h-56 q-24 0 -20 -12 Z" fill="#f2ecdc"/>
    <ellipse cx="54" cy="-44" rx="16" ry="12" fill="#3a3a3a"/><circle cx="58" cy="-47" r="2" fill="#fff" stroke="none"/>
    ${mark}
  </g>`;
const bricks = (x, y, w, h, step = 22) =>
  Array.from({ length: Math.floor(h / step) }, (_, i) =>
    `<path d="M${x} ${y + (i + 1) * step} H${x + w}" stroke="#7a3a2a" stroke-width="2" fill="none"/>`).join('');

export default {
  // Lyijykynä: kaatuneen puun juurista paljastuu mustaa kiiltävää ainetta, paimen merkitsee sillä lampaan
  hist_7_88: [`
    <path d="M30 210 Q150 120 290 190 Q410 110 610 170 V280 H30 Z" fill="#7d9a4e"/>
    ${p.cloud(120, 80, 0.9)}${p.cloud(460, 70, 0.8)}
    ${p.ground()}
    <ellipse cx="300" cy="282" rx="80" ry="22" fill="#5a3a1a"/>
    <g fill="#3a3d42"><path d="M250 282 l14 -14 l18 6 l-4 14 Z"/><path d="M296 290 l10 -18 l22 2 l2 16 Z"/><path d="M330 276 l12 -8 l12 8 l-10 10 Z"/></g>
    <path d="M258 272 l10 -2 M304 278 l10 -2 M336 274 l8 -2" stroke="#b9c2c8" stroke-width="3" fill="none"/>
    <rect x="340" y="214" width="230" height="34" rx="16" fill="url(#wood)" transform="rotate(-4 340 230)"/>
    <path d="M380 226 q40 -6 80 0 M420 238 q40 -6 80 0" fill="none" stroke="#5a3a1a" stroke-width="2"/>
    <circle cx="340" cy="232" r="46" fill="#7a5a3a"/>
    <path d="M310 210 q-20 -14 -30 4 M300 236 q-26 4 -34 20 M318 262 q-6 14 -20 18 M352 196 q8 -16 22 -16" fill="none" stroke="#5a3a1a" stroke-width="5"/>
    <g fill="#3a3d42"><path d="M318 218 l16 -6 l10 12 l-14 10 Z"/><path d="M344 242 l14 -4 l6 14 l-16 4 Z"/></g>
    ${gent(160, 300, '#7a5a3a', '#e8b98a', '#4a3a2a')}
    <path d="M140 170 Q120 200 128 230" fill="none" stroke="#7a5a3a" stroke-width="10"/>
    <path d="M132 300 L124 120 Q118 100 132 98" fill="none" stroke="#6b4220" stroke-width="6"/>
    <path d="M176 172 Q200 200 220 214" fill="none" stroke="#7a5a3a" stroke-width="10"/>
    <path d="M216 206 l14 -4 l6 12 l-12 6 Z" fill="#3a3d42"/>
    ${sheep(500, 312, 0.9, '<path d="M-20 -40 q10 -10 20 0 q10 10 20 0" fill="none" stroke="#3a3d42" stroke-width="6"/>')}`, blue],

  // Heilurikello: hollantilaisen tutkijan pöydällä avattu kellokoneisto ja rattaita, ikkunasta tuulimylly
  hist_7_89: [`
    ${p.floor('#6b4a2a', 280)}
    ${win(420, 50, 160, 140, `<path d="M420 160 Q500 150 580 158 V190 H420 Z" fill="#6a8a4a"/>
      <path d="M492 160 L496 110 H512 L516 160 Z" fill="#c69a5f" stroke-width="3"/>
      <path d="M504 112 L480 80 M504 112 L536 90 M504 112 L528 140 M504 112 L474 130" stroke-width="5"/>`)}
    ${table(60, 250, 520)}
    <rect x="110" y="110" width="150" height="140" rx="8" fill="url(#wood)"/>
    <circle cx="185" cy="175" r="54" fill="#f2e6cc"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M185 127 V137" stroke-width="3" transform="rotate(${i * 30} 185 175)"/>`).join('')}
    <path d="M185 175 L185 140 M185 175 L210 188" stroke-width="5"/><circle cx="185" cy="175" r="5" fill="#2b1a0c"/>
    ${gear(320, 212, 30)}${gear(372, 196, 18)}${gear(300, 160, 14)}
    <path d="M410 244 L470 230" stroke="#9aa6ad" stroke-width="7"/>
    <path d="M480 246 l40 -20 M486 236 l40 -20" stroke-width="3" fill="none"/>
    <rect x="540" y="208" width="16" height="42" fill="#f7eed8"/><path d="M548 208 q-8 -14 0 -24 q8 10 0 24 Z" fill="#f2a63a"/>`, indoor],

  // Kehruu-Jenny: mökin hyllyllä kahdeksan lankarullaa, korissa raakavillaa ja kehrätty vyyhti
  hist_7_90: [`
    ${p.floor('#6b4a2a', 280)}
    ${Array.from({ length: 6 }, (_, i) => `<path d="M30 ${60 + i * 36} H610" stroke="#8a6a4a" stroke-width="2" fill="none"/>`).join('')}
    ${win(450, 60, 120, 110, '<path d="M450 140 Q510 130 570 140 V170 H450 Z" fill="#6a8a4a"/>')}
    <rect x="70" y="140" width="330" height="14" fill="url(#wood)"/>
    <path d="M90 154 l20 26 M380 154 l-20 26" stroke-width="6"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const x = 92 + i * 39;
      return `<rect x="${x - 14}" y="94" width="28" height="8" fill="url(#wood)"/><rect x="${x - 10}" y="102" width="20" height="30" fill="${['#e9dcc0', '#d9b26a'][i % 2]}"/>
        <path d="M${x - 10} 110 h20 M${x - 10} 118 h20 M${x - 10} 126 h20" stroke="#8a6a4a" stroke-width="2" fill="none"/><rect x="${x - 14}" y="132" width="28" height="8" fill="url(#wood)"/>`;
    }).join('')}
    <path d="M110 300 L96 222 H264 L250 300 Z" fill="#a07a4a"/>
    <path d="M100 240 H260 M104 262 H256 M108 284 H252" stroke="#6b4220" stroke-width="3" fill="none"/>
    <path d="M100 222 q-10 -30 20 -32 q10 -26 40 -14 q24 -16 46 4 q30 -8 34 20 q22 6 14 22 Z" fill="#fbf6ea"/>
    <path d="M300 300 V250 M360 300 V250 M290 250 H370" stroke-width="8"/>
    <ellipse cx="330" cy="236" rx="38" ry="14" fill="#e9dcc0"/><path d="M296 234 q34 10 68 0 M298 240 q32 8 64 0" fill="none" stroke="#b09a70" stroke-width="2"/>
    <path d="M470 300 L492 248 M552 300 L530 248 M476 268 H566 M566 268 L560 300" stroke="#6b4220" stroke-width="6" fill="none"/>
    <circle cx="512" cy="208" r="42" fill="none" stroke="#8a5a2b" stroke-width="8"/>
    ${[0, 30, 60, 90, 120, 150].map((d) => `<path d="M512 170 V246" stroke="#6b4220" stroke-width="3" transform="rotate(${d} 512 208)"/>`).join('')}
    <circle cx="512" cy="208" r="7" fill="#6b4220"/>
    <path d="M512 208 L512 250" stroke-width="4" fill="none"/>
    <path d="M572 268 V210 M560 210 H584" stroke="#6b4220" stroke-width="5" fill="none"/>
    <path d="M572 196 q-14 -6 -8 -20 q14 -6 18 8 q6 10 -10 12 Z" fill="#fbf6ea" stroke-width="3"/>
    <path d="M470 174 Q520 190 572 196" fill="none" stroke="#b09a70" stroke-width="2"/>`, indoor],

  // Metrijärjestelmä: ranskalainen kauppias, vaaka, kymmeneen osaan jaettu mittakeppi ja punnussarja
  hist_7_91: [`
    ${p.floor('#8a6a4a', 280)}
    <rect x="400" y="50" width="120" height="80" fill="#f7eed8"/>
    <rect x="400" y="50" width="40" height="80" fill="#2f5d8a"/><rect x="480" y="50" width="40" height="80" fill="#b03a2e"/>
    <path d="M400 50 V150" stroke-width="5"/>
    ${table(60, 230, 520)}
    <path d="M200 230 V110 M150 110 H250" stroke-width="7"/>
    <path d="M200 110 l-10 -12 h20 Z" fill="url(#bronze)"/>
    <path d="M150 110 L130 170 M150 110 L170 170 M250 110 L230 170 M250 110 L270 170" stroke-width="2" fill="none"/>
    <path d="M122 170 Q150 192 178 170 Z M222 170 Q250 192 278 170 Z" fill="url(#bronze)"/>
    <rect x="236" y="150" width="28" height="20" rx="4" fill="#d9b26a"/>
    <path d="M140 170 h20 v-14 h-20 Z" fill="url(#metal)"/>
    ${[[330, 34], [372, 28], [408, 22], [438, 17], [462, 12]].map(([x, h]) => `<path d="M${x - h / 2 - 2} 230 L${x - h / 2 + 2} ${230 - h} H${x + h / 2 - 2} L${x + h / 2 + 2} 230 Z" fill="url(#metal)"/><rect x="${x - 3}" y="${230 - h - 6}" width="6" height="6" fill="url(#metal)" stroke-width="2"/>`).join('')}
    <rect x="90" y="250" width="460" height="22" fill="#f2d68a"/>
    ${Array.from({ length: 11 }, (_, i) => `<path d="M${90 + i * 46} 250 V${i % 5 === 0 ? 272 : 262}" stroke-width="3" fill="none"/>`).join('')}
    <path d="M500 230 V170 H556 V230 Z" fill="#d9c49a"/><path d="M500 170 l14 -12 h56 l-14 12 Z M556 170 l14 -12 V218 l-14 12 Z" fill="#c9b080"/>`, indoor],

  // Stetoskooppi: 1800-luvun lääkäri kuuntelee istuvan potilaan rintaa puisella putkella
  hist_7_92: [`
    ${p.floor('#7a5a3a', 285)}
    ${win(80, 50, 130, 130, '')}
    <rect x="380" y="200" width="200" height="20" fill="url(#wood)"/><path d="M396 220 V290 M564 220 V290" stroke-width="8"/>
    <path d="M520 200 V140 Q560 130 590 150 V200 Z" fill="#f2e6cc"/>
    <path d="M420 200 L426 150 Q450 136 476 150 L482 200 Z" fill="#f7eed8"/>
    <path d="M430 200 Q440 240 420 280 M470 200 Q480 240 470 280" stroke="#3a3a4a" stroke-width="14" fill="none"/>
    <circle cx="451" cy="126" r="17" fill="#e8b98a"/>
    <path d="M434 124 Q436 104 452 106 Q468 104 468 124 Q460 114 434 124 Z" fill="#8a5a2b"/>
    
    ${gent(290, 290, '#2b2b3a', '#e8b98a', '#9a9a9a')}
    <path d="M304 146 L440 170" stroke="#2b1a0c" stroke-width="14"/><path d="M304 146 L440 170" stroke="#b07a3e" stroke-width="7"/>
    <path d="M300 166 Q340 170 352 160" fill="none" stroke="#2b2b3a" stroke-width="10"/>
    <path d="M268 172 Q250 220 270 236" fill="none" stroke="#2b2b3a" stroke-width="10"/>`, indoor],

  // Tulitikku: ennen tulitikkuja tuli iskettiin piikivellä ja tulusraudalla taulaan pimeässä tuvassa
  hist_7_93: [`
    ${p.floor('#3a2818', 285)}
    <rect x="420" y="120" width="170" height="165" fill="url(#stone)"/>
    <path d="M450 285 V190 Q505 150 560 190 V285 Z" fill="#1a120a"/>
    <path d="M470 285 l20 -14 l30 6 l26 8 Z" fill="#4a3424"/>
    ${table(60, 210, 140)}
    <rect x="118" y="160" width="18" height="50" fill="#f7eed8"/><path d="M127 160 V150" stroke-width="3" fill="none"/>
    <path d="M108 210 Q127 196 146 210 Z" fill="url(#bronze)"/>
    <path d="M230 285 Q236 230 270 220 L310 222 Q330 240 330 285 Z" fill="#6b4a3a"/>
    <circle cx="300" cy="196" r="17" fill="#e8b98a"/><path d="M284 194 Q286 174 300 176 Q316 174 316 194 Q306 184 284 194 Z" fill="#4a3424"/>
    <rect x="320" y="268" width="60" height="22" rx="4" fill="url(#metal)"/>
    <path d="M326 268 q24 -10 48 0" fill="#c98a3c" stroke-width="2"/>
    <path d="M300 232 Q330 230 340 238" fill="none" stroke="#6b4a3a" stroke-width="9"/>
    <path d="M316 240 Q340 250 360 246" fill="none" stroke="#6b4a3a" stroke-width="9"/>
    <path d="M336 228 l14 -8 l8 12 l-14 6 Z" fill="#8a8a96"/>
    <path d="M352 250 q10 -12 26 -6" fill="none" stroke="#9aa6ad" stroke-width="8"/>
    <g fill="#ffd36b" stroke="none"><circle cx="360" cy="234" r="4"/><circle cx="374" cy="226" r="3"/><circle cx="352" cy="220" r="3"/><circle cx="368" cy="254" r="3"/><circle cx="380" cy="240" r="2.5"/></g>
    <rect x="250" y="60" width="80" height="70" fill="#1e2a44" stroke-width="7"/><path d="M290 60 V130 M250 95 H330" stroke-width="4"/><circle cx="312" cy="78" r="9" fill="#f2e6cc" stroke-width="2"/>`, night],

  // Ompelukone: nainen ompelee paitaa käsin lampun valossa, pöydällä pino ompelemattomia kankaita
  hist_7_94: [`
    ${p.floor('#5a3a1a', 285)}
    <circle cx="520" cy="80" r="34" fill="#f7eed8"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M520 52 V58" stroke-width="2" transform="rotate(${i * 30} 520 80)"/>`).join('')}
    <path d="M520 80 V60 M520 80 L536 88" stroke-width="3"/>
    ${table(250, 210, 330)}
    <rect x="440" y="186" width="100" height="24" fill="#e9dcc0"/><rect x="446" y="164" width="88" height="22" fill="#a9c0d6"/>
    <rect x="452" y="146" width="76" height="18" fill="#f2e6cc"/><rect x="458" y="130" width="64" height="16" fill="#c9a0a0"/>
    <path d="M300 210 Q298 180 310 170 H340 Q350 180 348 210 Z" fill="url(#bronze)"/>
    <path d="M314 170 V130 H336 V170" fill="#fbf6ea" opacity="0.8"/><path d="M325 138 q-8 -12 0 -22 q8 10 0 22 Z" fill="#f2a63a"/>
    <path d="M110 285 V230 M180 285 V230 M100 230 H190" stroke-width="8"/>
    <path d="M110 230 Q110 190 130 170 L160 170 Q180 190 180 230 Z" fill="#4a5a7a"/>
    <circle cx="146" cy="146" r="17" fill="#e8b98a"/><path d="M129 146 Q130 124 146 126 Q162 124 163 146 Q152 134 129 146 Z" fill="#6b4220"/>
    <circle cx="146" cy="126" r="9" fill="#6b4220"/>
    <path d="M160 238 Q210 222 250 236 L244 250 Q200 246 160 254 Z" fill="#f7eed8"/>
    <path d="M168 186 Q196 206 216 222 M134 190 Q160 220 196 230" fill="none" stroke="#4a5a7a" stroke-width="9"/>
    <path d="M216 222 L236 200" stroke="#9aa6ad" stroke-width="3"/>
    <path d="M236 200 Q256 190 262 210" fill="none" stroke="#b03a2e" stroke-width="2"/>`, evening],

  // Ada Lovelace: messinkinen rataskone ja pöydän ääressä kirjoittava nainen, edessä papereita
  hist_7_95: [`
    ${p.floor('#6b4a2a', 285)}
    <rect x="70" y="250" width="200" height="20" fill="url(#wood)"/>
    ${[100, 150, 200, 240].map((x) => `<path d="M${x} 250 V80" stroke="#9aa6ad" stroke-width="8"/>`).join('')}
    ${[100, 150, 200].map((x) => [100, 140, 180, 220].map((y) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="7" fill="url(#bronze)" stroke-width="3"/>`).join('')).join('')}
    <rect x="70" y="66" width="200" height="14" fill="url(#wood)"/>
    <path d="M240 140 h34 v30" fill="none" stroke-width="5"/><circle cx="274" cy="174" r="6" fill="#2b1a0c"/>
    ${table(320, 220, 260)}
    <rect x="360" y="190" width="70" height="30" fill="#f7eed8" transform="rotate(-6 395 205)"/>
    ${p.scroll(450, 166, 90, 44, 3)}
    ${p.quill(420, 200, 0.5)}
    
    ${lady(330, 285, '#3a4a6a', '#e8b98a', '#3a2514')}
    <path d="M340 160 Q370 180 390 196" fill="none" stroke="#3a4a6a" stroke-width="9"/>`, indoor],

  // Semmelweis: 1840-luvun synnytysosasto, äidit vuoteissa ja tummatakkinen lääkäri saapuu ovesta
  hist_7_96: [`
    ${p.floor('#9a8a72', 285)}
    <path d="M30 285 H610" stroke-width="3" fill="none"/>
    <rect x="50" y="90" width="80" height="195" fill="url(#wood)"/><circle cx="118" cy="190" r="5" fill="#f2c14e"/>
    ${[[230, '#f7eed8'], [400, '#f7eed8']].map(([x]) => `
      <rect x="${x - 10}" y="170" width="12" height="115" fill="url(#metal)"/>
      <rect x="${x}" y="220" width="140" height="30" fill="#f2e6cc"/>
      <path d="M${x} 220 Q${x + 70} 200 ${x + 140} 222 V250 H${x} Z" fill="#c9d6e2"/>
      <ellipse cx="${x + 22}" cy="214" rx="20" ry="11" fill="#fbf6ea"/>
      <circle cx="${x + 26}" cy="204" r="13" fill="#e8b98a"/>
      <path d="M${x + 13} 202 Q${x + 18} 186 ${x + 34} 192" fill="#6b4220"/>
      <path d="M${x + 140} 250 V285 M${x + 4} 250 V285" stroke-width="6"/>`).join('')}
    <path d="M560 285 V254 Q560 236 580 236 Q600 236 600 254 V285" fill="none" stroke-width="5"/>
    <path d="M548 254 H600 Q600 280 574 280 Q548 280 548 254 Z" fill="url(#wood)"/>
    ${gent(160, 285, '#2b2b3a', '#e8b98a', '#3a2514', 0.95)}
    <path d="M140 166 Q132 200 140 230 M180 166 Q188 200 182 230" fill="none" stroke="#2b2b3a" stroke-width="10"/>`, grey],

  // Lennätinkaapeli: suuri höyrylaiva laskee kaapelia Atlantin pohjaan kahden rannikon välissä
  hist_7_97: [`
    <path d="M30 150 Q60 120 90 130 L110 150 Z M610 150 Q580 116 540 126 L520 150 Z" fill="#7d9a4e"/>
    <rect x="0" y="150" width="640" height="210" fill="#4f86a6"/>
    <path d="M0 150 H640" stroke="#cfe6f2" stroke-width="3" fill="none"/>
    <path d="M0 150 L30 150 L80 230 L110 300 L0 330 Z M640 150 L610 150 L570 240 L540 300 L640 330 Z" fill="#8a6a4a"/>
    <path d="M60 306 Q320 290 580 306 L640 330 V360 H0 V330 Z" fill="#c9a86a"/>
    ${p.cloud(140, 70, 0.8)}${p.cloud(470, 60, 0.7)}
    <g transform="translate(300 150)">
      <path d="M-150 -26 H150 L130 12 H-138 Z" fill="#2b2b2b"/>
      <path d="M-140 -26 H140" stroke="#b03a2e" stroke-width="5"/>
      ${[-80, -40, 0, 40, 80].map((x) => `<rect x="${x - 7}" y="-62" width="14" height="36" fill="#6b6a66"/>`).join('')}
      ${[-125, -100, -60, 60, 100, 125].map((x) => `<path d="M${x} -26 V-96" stroke-width="3" fill="none"/>`).join('')}
      <circle cx="-20" cy="-4" r="10" fill="#c98a3c"/><circle cx="20" cy="-4" r="10" fill="#c98a3c"/>
    </g>
    <g fill="#9a9a9a" stroke="none" opacity="0.85"><circle cx="260" cy="72" r="12"/><circle cx="244" cy="56" r="14"/><circle cx="300" cy="70" r="10"/><circle cx="284" cy="52" r="14"/></g>
    <path d="M160 156 Q120 220 140 296 Q200 304 300 300" fill="none" stroke="#2b1a0c" stroke-width="5"/>
    <path d="M300 300 Q420 298 560 296" fill="none" stroke="#2b1a0c" stroke-width="5" stroke-dasharray="10 8"/>
    <path d="M80 306 Q90 298 110 300" fill="none" stroke="#2b1a0c" stroke-width="5"/>
    <g transform="translate(420 230)"><path d="M0 0 Q20 -14 40 0 Q20 14 0 0 Z M40 0 l12 -8 v16 Z" fill="#f2c14e"/></g>
    <g transform="translate(220 250) scale(0.7)"><path d="M0 0 Q20 -14 40 0 Q20 14 0 0 Z M40 0 l12 -8 v16 Z" fill="#e88a5a"/></g>`, blue],

  // Suezin kanava: suora kanava halkoo aavikkoa, höyrylaiva kulkee sitä pitkin, rannalla kameli ja palmu
  hist_7_98: [`
    ${p.sun(540, 80, 32)}
    <rect x="0" y="160" width="640" height="200" fill="#d9b26a"/><path d="M0 160 H640" stroke-width="3" fill="none"/>
    <path d="M0 172 Q160 150 300 166 T640 160 V200 H0 Z" fill="#e6c27a" stroke="none"/>
    <path d="M300 160 L340 160 L590 360 L100 360 Z" fill="#4f86a6"/>
    <path d="M300 160 L100 360 M340 160 L590 360" stroke-width="4" fill="none"/>
    <path d="M250 300 q20 -6 40 0 M380 290 q20 -6 40 0 M320 230 q14 -4 28 0" fill="none" stroke="#cfe6f2" stroke-width="3"/>
    <g transform="translate(330 250) scale(0.75)">
      <path d="M-90 -20 H90 L74 20 H-78 Z" fill="#2b2b2b"/>
      <rect x="-22" y="-70" width="26" height="50" fill="#b03a2e"/>
      <path d="M-60 -20 V-110 M50 -20 V-100" stroke-width="5" fill="none"/>
      <path d="M-56 -104 Q-30 -80 -56 -40 Z M54 -96 Q76 -74 54 -40 Z" fill="#f2e6cc"/>
    </g>
    <g fill="#8a8a8a" stroke="none" opacity="0.8"><circle cx="318" cy="180" r="10"/><circle cx="306" cy="164" r="12"/><circle cx="290" cy="150" r="14"/></g>
    <g transform="translate(330 166) scale(0.25)"><path d="M-90 -20 H90 L74 20 H-78 Z" fill="#2b2b2b"/></g>
    ${p.camel(500, 270, 0.9)}
    ${p.palm(110, 290, 0.9)}
    <path d="M420 200 l20 -30 l20 30 Z" fill="#c99a52" stroke-width="3"/>`, desert],

  // Kirjoituskone: 1870-luvun toimistossa kirjuri kirjoittaa käsin, ympärillä paperikasoja
  hist_7_99: [`
    ${p.floor('#6b4a2a', 285)}
    ${win(440, 50, 140, 120, '<path d="M440 120 H470 V100 H500 V130 H530 V90 H560 V120 H580 V170 H440 Z" fill="#8a7a6a" stroke-width="2"/>')}
    <circle cx="120" cy="80" r="30" fill="#f7eed8"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M120 56 V62" stroke-width="2" transform="rotate(${i * 30} 120 80)"/>`).join('')}
    <path d="M120 80 V62 M120 80 L134 86" stroke-width="3"/>
    <path d="M200 285 V190 M420 285 V190" stroke-width="10"/>
    <path d="M190 190 L430 170 V190 H190 Z" fill="url(#wood)"/>
    <rect x="250" y="160" width="90" height="16" fill="#f7eed8" transform="rotate(-5 295 170)"/>
    <rect x="390" y="150" width="18" height="18" rx="4" fill="#2b2b2b"/>
    ${p.quill(318, 164, 0.4)}
    ${[[60, 285, 8], [470, 285, 10], [530, 285, 6]].map(([x, y, n]) => Array.from({ length: n }, (_, i) => `<rect x="${x + (i % 2) * 4}" y="${y - (i + 1) * 12}" width="70" height="12" fill="${i % 2 ? '#efe2c4' : '#f7eed8'}" stroke-width="2"/>`).join('')).join('')}
    ${gent(230, 285, '#4a3a2a', '#e8b98a', '#3a2514')}
    <path d="M250 160 Q280 170 300 170" fill="none" stroke="#4a3a2a" stroke-width="10"/>
    `, indoor],

  // Separaattori: navetan maitotonkat, lehmä ja kulho, jossa kerma nousee hitaasti maidon pinnalle
  hist_7_100: [`
    ${p.floor('#8a6a3a', 280)}
    <path d="M30 60 L320 30 L610 60" fill="none" stroke-width="6"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${40 + i * 110} 60 V280" stroke="#6b4220" stroke-width="3" fill="none"/>`).join('')}
    <g transform="translate(160 270)">
      <path d="M-30 0 V-50 M-10 0 V-50 M70 0 V-50 M90 0 V-50" stroke-width="8"/>
      <path d="M-50 -50 Q-60 -130 30 -130 Q110 -130 110 -60 Q100 -40 80 -46 H-30 Q-50 -40 -50 -50 Z" fill="#f2ecdc"/>
      <path d="M10 -126 q20 30 -4 50 q30 6 40 -30 Z M70 -110 q10 30 30 20" fill="#3a3a3a"/>
      <path d="M-52 -110 Q-90 -120 -100 -90 Q-106 -60 -78 -60 Q-60 -64 -56 -90" fill="#f2ecdc"/>
      <path d="M-70 -118 l-10 -16 M-58 -116 l2 -18" stroke-width="5"/><circle cx="-82" cy="-92" r="3" fill="#2b1a0c"/>
      <ellipse cx="-88" cy="-70" rx="12" ry="8" fill="#e8a0a0"/>
      <path d="M20 -46 q6 14 18 0" fill="#e8a0a0"/>
    </g>
    ${[340, 400].map((x) => `<path d="M${x - 22} 280 V220 Q${x - 22} 204 ${x - 12} 198 V184 H${x + 12} V198 Q${x + 22} 204 ${x + 22} 220 V280 Z" fill="url(#metal)"/><rect x="${x - 16}" y="176" width="32" height="10" rx="4" fill="url(#metal)"/>`).join('')}
    ${table(440, 220, 150)}
    <path d="M460 220 Q515 250 570 220 Z" fill="#c98a3c"/>
    <ellipse cx="515" cy="220" rx="55" ry="10" fill="#fbf6ea"/>
    <ellipse cx="515" cy="218" rx="40" ry="6" fill="#f6dc8a" stroke-width="2"/>
    <path d="M490 280 L494 252 H530 L534 280 Z" fill="url(#wood)"/>
    <path d="M500 252 Q512 236 524 252" fill="#fbf6ea"/>`, indoor],

  // Metro: poikkileikkaus kaupungin kadusta, sen alla tiilitunnelissa kulkee savuava höyryjuna
  hist_7_101: [`
    ${p.house(60, 160, 90, 80, '#b88a6a')}${p.house(170, 160, 70, 60, '#c69a5f')}${p.house(470, 160, 100, 90, '#a87a5a')}
    <path d="M280 160 V100 M268 100 H292 M272 100 l8 -14 l8 14" stroke-width="4" fill="#f2c14e"/>
    <g transform="translate(370 160)">
      <rect x="-30" y="-44" width="54" height="32" rx="4" fill="#2b2b2b"/>
      <circle cx="-16" cy="-8" r="10" fill="#6b4220"/><circle cx="14" cy="-8" r="10" fill="#6b4220"/>
      <path d="M24 -24 H44" stroke-width="3"/>
      <path d="M44 -2 V-30 Q50 -46 70 -44 L78 -30 H62 V-2 Z" fill="#7a5a3a"/>
    </g>
    <rect x="30" y="160" width="580" height="170" fill="#8a6a4a"/>
    <path d="M30 160 H610" stroke-width="5" fill="none"/>
    <path d="M80 330 V250 Q80 196 140 196 H500 Q560 196 560 250 V330 Z" fill="#b25a3a"/>
    <path d="M96 330 V252 Q96 212 140 212 H500 Q544 212 544 252 V330 Z" fill="#3a2a22"/>
    <path d="M90 230 q4 -4 8 0 M552 230 q-4 -4 -8 0" fill="none" stroke="#7a3a2a" stroke-width="2"/>
    <path d="M96 318 H544" stroke="#9aa6ad" stroke-width="5"/>
    <g fill="#5a5a5a" stroke="none" opacity="0.85"><circle cx="380" cy="230" r="16"/><circle cx="350" cy="226" r="14"/><circle cx="410" cy="234" r="12"/><circle cx="320" cy="230" r="12"/></g>
    <path d="M330 310 V262 H420 L432 276 V310 Z" fill="#2f4f3a"/>
    <rect x="400" y="246" width="12" height="18" fill="#2b2b2b"/>
    <path d="M300 310 V262 H330" fill="#4a3a2a"/>
    <rect x="300" y="252" width="34" height="58" fill="#4a3a2a"/>
    ${[150, 230].map((x) => `<rect x="${x}" y="260" width="68" height="46" rx="4" fill="#8a3a2a"/><rect x="${x + 10}" y="270" width="18" height="14" fill="#f2c14e"/><rect x="${x + 40}" y="270" width="18" height="14" fill="#f2c14e"/>`).join('')}
    ${[166, 202, 246, 282, 316, 350, 400].map((x) => `<circle cx="${x}" cy="310" r="8" fill="#2b2b2b"/>`).join('')}
    <path d="M218 290 H230 M298 290 H300" stroke-width="3"/>`, blue],

  // Ilmarengas: lapsi ajaa kovarenkaisella kolmipyörällä kuoppaisella mukulakivikadulla, kyyti tärisee
  hist_7_102: [`
    ${p.house(40, 230, 110, 120, '#c69a5f')}${p.house(500, 230, 100, 110, '#b88a6a', '#5a3a2a')}
    <rect x="0" y="230" width="640" height="130" fill="#9a8a72"/>
    ${Array.from({ length: 8 }, (_, r) => Array.from({ length: 13 }, (_, c) => `<ellipse cx="${30 + c * 50 + (r % 2) * 25}" cy="${244 + r * 14}" rx="22" ry="6" fill="#b9ad94" stroke-width="2"/>`).join('')).join('')}
    <g transform="translate(300 300) rotate(-4)">
      <circle cx="-52" cy="-40" r="34" fill="none" stroke="#2b2b2b" stroke-width="5"/>
      <path d="M-70 -34 L-52 -40" stroke-width="5"/>
      <circle cx="-70" cy="-34" r="34" fill="none" stroke="#2b2b2b" stroke-width="5"/>
      <circle cx="-70" cy="-34" r="4" fill="#2b1a0c"/>
      ${[0, 45, 90, 135].map((d) => `<path d="M-70 -68 V0" stroke-width="2" fill="none" transform="rotate(${d} -70 -34)"/>`).join('')}
      <circle cx="70" cy="-20" r="20" fill="none" stroke="#2b2b2b" stroke-width="5"/>
      <circle cx="70" cy="-20" r="3" fill="#2b1a0c"/>
      <path d="M70 -60 V-0 M50 -20 H90" stroke-width="2" fill="none"/>
      <path d="M-70 -34 L0 -50 L70 -20 M70 -20 L60 -80 M48 -84 H74" fill="none" stroke="#2f5d8a" stroke-width="6"/>
      <path d="M-14 -56 H16" stroke-width="7"/>
      <path d="M-4 -60 Q-10 -100 0 -116 L24 -112 Q28 -90 16 -60 Z" fill="#b03a2e"/>
      <circle cx="12" cy="-130" r="15" fill="#e8b98a"/><path d="M-2 -132 Q0 -150 14 -146 Q26 -146 26 -132 Q16 -142 -2 -132 Z" fill="#c98a3c"/>
      <path d="M18 -104 L56 -84" fill="none" stroke="#b03a2e" stroke-width="7"/>
      <path d="M4 -60 L30 -40 L20 -24" fill="none" stroke="#3a3a4a" stroke-width="8"/>
    </g>
    <path d="M180 220 l-10 -10 M196 210 l-6 -14 M430 230 l10 -10 M420 214 l12 -6 M150 260 l-14 2 M152 278 l-14 6" stroke="#2b1a0c" stroke-width="3" fill="none"/>`, blue],

  // Aspiriini: jokivarren paju, pöydällä kuorittua pajunkuorta, huhmar ja kuppi kuorikeitettä
  hist_7_103: [`
    ${p.ground()}
    <path d="M24 296 Q120 282 220 292 Q320 300 380 326 Q300 340 24 336 Z" fill="#4f86a6"/>
    <path d="M60 314 q20 -6 40 0 M220 316 q20 -6 40 0" fill="none" stroke="#cfe6f2" stroke-width="3"/>
    <path d="M170 290 Q160 220 176 150 L200 150 Q206 220 210 290 Z" fill="url(#wood)"/>
    <path d="M186 150 Q140 100 90 110 M190 140 Q200 80 250 70 M196 150 Q260 110 300 120" fill="none" stroke="#6b4220" stroke-width="8"/>
    <path d="M60 100 Q190 30 320 100 Q300 120 290 100 Q200 60 110 100 Q90 120 60 100 Z" fill="#7d9a4e"/>
    ${Array.from({ length: 13 }, (_, i) => {
      const x = 70 + i * 20;
      return `<path d="M${x} ${100 - Math.sin((i / 12) * Math.PI) * 30} Q${x - 6} ${150 + (i % 3) * 14} ${x + 2} ${190 + (i % 4) * 16}" fill="none" stroke="#6f8f3e" stroke-width="5"/>`;
    }).join('')}
    ${table(380, 230, 210)}
    <path d="M396 228 q30 -14 60 -2 q-30 -8 -60 2 M410 214 q30 -12 56 0 q-26 -6 -56 0" fill="#a07a4a" stroke-width="3"/>
    <path d="M476 230 L482 196 H530 L536 230 Z" fill="url(#stone)"/>
    <path d="M512 196 L540 150" stroke="#7d776b" stroke-width="10"/>
    <path d="M550 230 V206 H584 V230 Z" fill="#f7eed8"/><path d="M584 212 q10 0 10 8 q0 8 -10 8" fill="none" stroke-width="3"/>
    <ellipse cx="567" cy="206" rx="17" ry="4" fill="#b08a4a" stroke-width="2"/>
    <path d="M560 196 q-6 -12 2 -20 M572 196 q-6 -12 2 -20" fill="none" stroke="#f7eed8" stroke-width="3"/>`, blue],

  // Vesivessa: poikkileikkaus kaupungista, talojen putket johtavat kadun alla kulkevaan tiiliviemäriin
  hist_7_104: [`
    ${p.house(70, 170, 100, 64, '#c69a5f')}${p.house(260, 170, 110, 70, '#b88a6a', '#5a3a2a')}${p.house(460, 170, 100, 64, '#a87a5a')}
    <rect x="30" y="170" width="580" height="160" fill="#8a6a4a"/>
    <path d="M30 170 H610" stroke-width="5" fill="none"/>
    <path d="M30 176 H610" stroke="#6b6a66" stroke-width="6" fill="none"/>
    <circle cx="320" cy="270" r="54" fill="#b25a3a"/>
    <circle cx="320" cy="270" r="40" fill="#3a2a22"/>
    <path d="M282 282 Q320 296 358 282 L356 296 Q320 314 284 296 Z" fill="#6f7f5a"/>
    ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => `<path d="M320 216 V230" stroke="#7a3a2a" stroke-width="2" transform="rotate(${d} 320 270)"/>`).join('')}
    <path d="M120 170 V230 Q120 262 264 266 M315 170 V216 M510 170 V230 Q510 262 376 266" fill="none" stroke="#9aa6ad" stroke-width="10"/>
    <path d="M120 170 V230 Q120 262 264 266 M315 170 V216 M510 170 V230 Q510 262 376 266" fill="none" stroke="#2b1a0c" stroke-width="2"/>
    <path d="M60 210 H580" fill="none" stroke="#4f86a6" stroke-width="8"/>
    <path d="M60 210 H580" fill="none" stroke="#2b1a0c" stroke-width="2" stroke-dasharray="20 14"/>`, blue],

  // Jäänmurtaja: höyrylaiva nousee keulallaan jäälle ja murskaa sitä, taustalla jäätynyt satama
  hist_7_105: [`
    <path d="M30 170 H180 V140 H220 V170 H260 V150 H290 V170 H610" fill="none" stroke-width="3"/>
    <path d="M30 170 H180 V140 H220 V170 H260 V150 H290 V170 H330 V190 H30 Z" fill="#8a857a"/>
    ${[[90, 170], [150, 160]].map(([x, h]) => `<path d="M${x} 186 V${186 - h / 2} M${x - 4} ${186 - h / 3} H${x + 30}" stroke-width="3" fill="none"/>`).join('')}
    <path d="M60 194 H130 L124 186 H66 Z" fill="url(#wood)" stroke-width="2"/>
    <rect x="0" y="186" width="640" height="174" fill="#eef2f5"/>
    <path d="M30 186 H610" stroke-width="3" fill="none"/>
    <path d="M30 240 L180 230 M120 300 L260 290 M380 210 L300 250 L330 300 M560 200 L520 260" fill="none" stroke="#a9c0d6" stroke-width="3"/>
    <path d="M290 360 L290 330 Q320 286 380 272 L640 262 V360 Z" fill="#4f86a6"/>
    <g transform="translate(420 268) rotate(-7) scale(0.92)">
      <path d="M-120 -30 H90 Q130 -26 150 -2 L120 20 H-110 Z" fill="#2b2b2b"/>
      <path d="M-120 -30 H100" stroke="#b03a2e" stroke-width="5"/>
      <rect x="-60" y="-60" width="90" height="30" fill="#f2e6cc"/>
      <rect x="-20" y="-100" width="24" height="40" fill="#e0a030"/><path d="M-20 -92 H4" stroke-width="3"/>
      <path d="M60 -30 V-90 M-100 -30 V-80" stroke-width="4" fill="none"/>
    </g>
    <g fill="#9a9a9a" stroke="none" opacity="0.85"><circle cx="402" cy="150" r="14"/><circle cx="384" cy="128" r="18"/><circle cx="356" cy="108" r="20"/></g>
    <path d="M290 300 l20 -14 l16 10 Z M320 322 l26 -10 l6 16 Z M262 272 l20 -8 l4 14 Z M330 262 l14 -12 l12 10 Z" fill="#dfe8ef" stroke-width="3"/>`, winter],

  // Mendel: luostarin puutarhassa munkki tutkii hernekasveja, joissa violetteja ja valkoisia kukkia
  hist_7_106: [`
    ${p.ground()}
    <rect x="30" y="90" width="580" height="170" fill="#d9ccae"/>
    ${[90, 200, 440, 550].map((x) => `<path d="M${x - 20} 200 V140 Q${x} 116 ${x + 20} 140 V200 Z" fill="#3a2514"/>`).join('')}
    <path d="M24 90 H616 L600 70 H40 Z" fill="#7a3a2a"/>
    <path d="M290 70 V30 M276 42 H304" stroke-width="5" fill="none"/>
    ${[140, 220, 300, 380].map((x, i) => `
      <path d="M${x} 300 V170" stroke="#8a5a2b" stroke-width="5"/>
      <path d="M${x} 296 Q${x - 18} 250 ${x + 2} 220 Q${x + 18} 196 ${x - 2} 176" fill="none" stroke="#4e8a2e" stroke-width="5"/>
      <ellipse cx="${x - 14}" cy="250" rx="12" ry="6" fill="#6aa83e" stroke-width="2"/><ellipse cx="${x + 14}" cy="214" rx="12" ry="6" fill="#6aa83e" stroke-width="2"/>
      <path d="M${x + 4} 266 q16 6 24 -6 q-14 -6 -24 6 Z" fill="#8ac04e" stroke-width="2"/>
      ${[[x - 10, 196], [x + 10, 180], [x - 6, 232]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="8" fill="${i % 2 ? '#fbf6ea' : '#9a4aa8'}" stroke-width="2"/>`).join('')}`).join('')}
    <g transform="translate(490 300)">
      <path d="M-34 0 Q-30 -70 -18 -110 Q0 -122 18 -110 Q30 -70 34 0 Z" fill="#3a2a22"/>
      <path d="M-20 -110 Q0 -100 20 -110 Q14 -126 0 -128 Q-14 -126 -20 -110 Z" fill="#2b1f18"/>
      <circle cx="0" cy="-138" r="16" fill="#e8b98a"/>
      <path d="M-16 -140 Q0 -150 16 -140 Q12 -158 0 -158 Q-12 -158 -16 -140 Z" fill="#6b4220"/>
      <path d="M-14 -90 Q-40 -70 -64 -60" fill="none" stroke="#3a2a22" stroke-width="10"/>
      <path d="M-90 -64 L-60 -54 L-64 -40 L-92 -48 Z" fill="url(#wood)" stroke-width="3"/>
      <path d="M-86 -56 q8 -6 14 0 q8 -6 14 0" fill="none" stroke="#8ac04e" stroke-width="4"/>
    </g>`, blue],

  // Dieselmoottori: 1890-luvun konepaja, korkea yksisylinterinen moottori ja suuri vauhtipyörä, ei höyrykattilaa
  hist_7_107: [`
    ${p.floor('#5a4a3a', 285)}
    ${win(60, 50, 120, 110, '')}${win(460, 50, 120, 110, '')}
    <rect x="200" y="270" width="230" height="20" fill="url(#stone)"/>
    <path d="M240 270 L270 90 H330 L360 270 Z" fill="#4a5a4a"/>
    <rect x="270" y="70" width="60" height="30" fill="url(#metal)"/>
    <rect x="280" y="50" width="40" height="22" fill="url(#metal)"/>
    <path d="M300 120 V230" stroke="#9aa6ad" stroke-width="10"/>
    <path d="M300 230 L330 250" stroke="#9aa6ad" stroke-width="8"/>
    <circle cx="400" cy="200" r="66" fill="none" stroke="#3a3a3a" stroke-width="16"/>
    <circle cx="400" cy="200" r="66" fill="none" stroke-width="2"/>
    <circle cx="400" cy="200" r="12" fill="url(#metal)"/>
    ${[0, 60, 120].map((d) => `<path d="M400 140 V260" stroke="#3a3a3a" stroke-width="6" transform="rotate(${d} 400 200)"/>`).join('')}
    <rect x="196" y="84" width="40" height="56" rx="6" fill="#8a3a2a"/><path d="M236 120 H252 Q262 120 266 104 L272 86" fill="none" stroke="#c98a3c" stroke-width="6"/>
    <path d="M330 250 L400 200" stroke="#9aa6ad" stroke-width="6"/>
    <path d="M500 285 L506 220 H554 L560 285 Z" fill="#8a3a2a"/>
    <path d="M500 236 H560 M502 262 H558" stroke-width="3" fill="none"/>
    <path d="M110 285 L116 250 H150 L156 285 Z" fill="url(#metal)"/>
    <path d="M150 256 L176 236" stroke="#9aa6ad" stroke-width="5"/><path d="M116 250 Q133 232 150 250" fill="none" stroke-width="4"/>
    <path d="M182 232 q4 8 0 12 q-4 -4 0 -12 Z" fill="#c9a03a" stroke-width="2"/>`, grey],
};
