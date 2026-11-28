// Keksinnöt 9. luokka, osa 2: 1950-luvulta nykypäivään (hist_9_95 – hist_9_114)
import * as p from './svg-parts.mjs';
import { stars, star5 } from './images-9.mjs';

const night = { sky: ['#3a4a6a', '#141a28'] };
const space = { sky: ['#2a2f4a', '#07080f'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const lab = { sky: ['#eef1ea', '#b9c4b4'] };
const room = { sky: ['#f3e3bf', '#c9a46a'] };
const arctic = { sky: ['#f4e6e0', '#9fb4c8'] };

const skin = '#e8b98a';

// Pöytä ja lattia
const desk = (y = 280) =>
  `${p.floor('#6b4a2a', y + 20)}<rect x="40" y="${y}" width="560" height="22" fill="url(#wood)"/>`;

// Pöytätietokone (näytön sisältö parametrina, origo näytön keskellä)
const monitor = (x, y, s = 1, screen = '', screenFill = '#1e2a24') =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-80" y="-150" width="160" height="110" rx="8" fill="#d8d2c2"/>
    <rect x="-68" y="-138" width="136" height="86" rx="4" fill="${screenFill}"/>
    <path d="M-16 -40 L-24 -16 H24 L16 -40 Z" fill="#c8c2b2"/>
    <rect x="-90" y="-10" width="180" height="16" rx="4" fill="#d8d2c2"/>
    <g transform="translate(0 -95)">${screen}</g>
  </g>`;

// Poro (jalat y:ssä, katse oikealle; flip=-1 vasemmalle)
const reindeer = (x, y, s = 1, flip = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
    <path d="M-24 -30 v30 M-14 -30 v30 M18 -30 v30 M28 -30 v30" stroke-width="5"/>
    <ellipse cx="0" cy="-38" rx="34" ry="16" fill="#8a6a4a"/>
    <path d="M20 -46 L36 -72 L48 -68 L36 -36 Z" fill="#8a6a4a"/>
    <ellipse cx="50" cy="-70" rx="13" ry="7" fill="#8a6a4a"/>
    <path d="M30 -44 q8 4 6 -14" fill="#efe6d2" stroke-width="3"/>
    <path d="M40 -76 q-8 -18 4 -34 M38 -92 l-12 -6 M42 -102 l10 -8 M46 -76 q6 -16 20 -22 M58 -94 l6 -10" fill="none" stroke="#5a3a1a" stroke-width="4"/>
  </g>`;

// 1990-luvun kännykkä, jossa on antenni ja näppäimet
const oldPhone = (x, y, rot = 0, screen = '') =>
  `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="12" y="-100" width="10" height="30" rx="4" fill="#2e3236"/>
    <rect x="-32" y="-75" width="64" height="150" rx="14" fill="#3a4046"/>
    <rect x="-22" y="-60" width="44" height="36" rx="3" fill="#b8d48a"/>
    ${screen}
    ${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${-20 + c * 15}" y="${-10 + r * 16}" width="10" height="9" rx="2" fill="#c8ccd0" stroke-width="1.5"/>`).join('')).join('')}
  </g>`;

// Nuotti
const note = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="9" ry="7" fill="#2b1a0c" transform="rotate(-20)"/>
   <path d="M8 -3 V-40 q10 6 14 16" fill="none" stroke-width="4"/></g>`;

// Isometrinen 3x3-kuutio (kolme näkyvää tahkoa kohtaavat pisteessä cx,cy)
const cube = (cx, cy, a, top, left, right) => {
  const s = a / 3;
  const A = [-0.866 * s, -0.5 * s];
  const B = [0.866 * s, -0.5 * s];
  const D = [0, s];
  const pt = (u, U, v, V) => `${(cx + u * U[0] + v * V[0]).toFixed(1)},${(cy + u * U[1] + v * V[1]).toFixed(1)}`;
  const face = (U, V, cols) =>
    [0, 1, 2].map((i) => [0, 1, 2].map((j) =>
      `<polygon points="${pt(i, U, j, V)} ${pt(i + 1, U, j, V)} ${pt(i + 1, U, j + 1, V)} ${pt(i, U, j + 1, V)}" fill="${cols[i * 3 + j]}" stroke-width="5"/>`).join('')).join('');
  return face(A, B, top) + face(A, D, left) + face(B, D, right);
};

// DNA-kierre (palauttaa kaksi juostetta ja niiden välissä askelmat)
const helix = (x0, x1, cy, amp, k, rungCols) => {
  const pts1 = []; const pts2 = []; const rungs = [];
  for (let x = x0; x <= x1; x += 4) {
    const t = (x - x0) * k;
    pts1.push(`${x},${(cy + amp * Math.sin(t)).toFixed(1)}`);
    pts2.push(`${x},${(cy - amp * Math.sin(t)).toFixed(1)}`);
  }
  let i = 0;
  for (let x = x0 + 8; x < x1; x += 18, i++) {
    const t = (x - x0) * k;
    const ya = cy + amp * Math.sin(t); const yb = cy - amp * Math.sin(t);
    const c = rungCols[i % rungCols.length];
    rungs.push(`<path d="M${x} ${ya.toFixed(1)} V${cy}" stroke="${c[0]}" stroke-width="7"/><path d="M${x} ${cy} V${yb.toFixed(1)}" stroke="${c[1]}" stroke-width="7"/>`);
  }
  return `${rungs.join('')}
    <polyline points="${pts1.join(' ')}" fill="none" stroke="#2b1a0c" stroke-width="14"/><polyline points="${pts1.join(' ')}" fill="none" stroke="#3a6fb0" stroke-width="8"/>
    <polyline points="${pts2.join(' ')}" fill="none" stroke="#2b1a0c" stroke-width="14"/><polyline points="${pts2.join(' ')}" fill="none" stroke="#d8643a" stroke-width="8"/>`;
};

// Kuusikulmio (kärki ylöspäin)
const hex = (cx, cy, r, fill) => {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = Math.PI / 6 + (i * Math.PI) / 3;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  });
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke-width="3"/>`;
};

// Piikikäs virus
const virus = (x, y, r, fill = '#c86a8a') =>
  `<g transform="translate(${x} ${y})">
    ${Array.from({ length: 10 }, (_, i) => {
      const a = (i * Math.PI) / 5;
      const c = Math.cos(a); const s = Math.sin(a);
      return `<path d="M${(c * r).toFixed(1)} ${(s * r).toFixed(1)} L${(c * (r + 14)).toFixed(1)} ${(s * (r + 14)).toFixed(1)}" stroke-width="4"/><circle cx="${(c * (r + 16)).toFixed(1)}" cy="${(s * (r + 16)).toFixed(1)}" r="5" fill="#f2c14e" stroke-width="3"/>`;
    }).join('')}
    <circle r="${r}" fill="${fill}"/>
    <circle cx="${-r * 0.3}" cy="${-r * 0.3}" r="${r * 0.18}" fill="#e8a0b8" stroke="none"/>
  </g>`;

export default {
  // Tekstiilisuunnittelijan pöytä: kangasrullia ja abstrakteja kuosiluonnoksia
  hist_9_95: [`
    ${p.floor('#6b4a2a', 290)}
    <rect x="60" y="48" width="260" height="128" fill="#d9c49a"/>
    <rect x="74" y="60" width="72" height="96" fill="#fbf6ea" transform="rotate(-4 110 108)"/>
    <g stroke-width="3" transform="rotate(-4 110 108)"><circle cx="94" cy="80" r="9" fill="#2f5d8a"/><circle cx="124" cy="86" r="12" fill="#d8443a"/><circle cx="100" cy="116" r="13" fill="#f2c14e"/><circle cx="130" cy="132" r="8" fill="#2f5d8a"/></g>
    <rect x="160" y="58" width="70" height="100" fill="#fbf6ea"/>
    <path d="M168 80 l12 -12 l12 12 l12 -12 l12 12 l10 -10 M168 108 l12 -12 l12 12 l12 -12 l12 12 l10 -10 M168 136 l12 -12 l12 12 l12 -12 l12 12 l10 -10" fill="none" stroke="#4e8a4a" stroke-width="5"/>
    <rect x="244" y="64" width="62" height="92" fill="#fbf6ea" transform="rotate(5 275 110)"/>
    <path d="M256 70 v80 M272 70 v80 M288 70 v80" stroke="#c8643a" stroke-width="7" transform="rotate(5 275 110)"/>
    <circle cx="110" cy="58" r="5" fill="#b03a2e"/><circle cx="195" cy="56" r="5" fill="#2f5d8a"/><circle cx="276" cy="62" r="5" fill="#4e8a4a"/>
    <rect x="50" y="222" width="340" height="16" fill="url(#wood)"/>
    <rect x="66" y="238" width="14" height="52" fill="url(#wood)"/><rect x="360" y="238" width="14" height="52" fill="url(#wood)"/>
    <path d="M100 222 h200 v44 q-100 12 -200 0 Z" fill="#f2c14e"/>
    <g fill="#2b1a0c" stroke="none">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${112 + i * 27}" y="232" width="12" height="12" transform="rotate(45 ${118 + i * 27} 238)"/><rect x="${125 + i * 27}" y="252" width="10" height="10" transform="rotate(45 ${130 + i * 27} 257)"/>`).join('')}</g>
    <rect x="96" y="214" width="208" height="10" fill="#f2c14e"/>
    <g transform="translate(330 208) rotate(-20)"><path d="M0 0 L40 -6 M0 0 L40 6" stroke="url(#metal)" stroke-width="5"/><circle cx="-8" cy="-6" r="7" fill="none" stroke="#b03a2e" stroke-width="4"/><circle cx="-8" cy="8" r="7" fill="none" stroke="#b03a2e" stroke-width="4"/></g>
    <rect x="200" y="194" width="22" height="28" rx="3" fill="#cfe6f2"/>
    <path d="M206 194 l-6 -28 M212 194 v-30 M218 194 l8 -26" stroke-width="3"/>
    <path d="M200 166 l-2 -6 M212 164 v-6 M226 168 l2 -6" stroke="#d8443a" stroke-width="5"/>
    <g transform="translate(428 290)">
      <path d="M-18 -56 L-34 -10 M18 -56 L30 -14" stroke-width="7"/>
      <path d="M-20 0 L-16 -60 Q0 -70 16 -60 L20 0 Z" fill="#2f5d8a"/>
      <circle cx="0" cy="-82" r="15" fill="${skin}"/>
      <path d="M-16 -86 q2 -20 18 -18 q16 0 14 20 q-2 -10 -16 -10 q-12 0 -16 8 Z" fill="#6b3a1a"/>
    </g>
    <g>
      <rect x="480" y="120" width="34" height="170" fill="#3a7ab0"/><path d="M480 145 h34 M480 175 h34 M480 205 h34 M480 235 h34 M480 265 h34" stroke="#f2e6cc" stroke-width="7"/>
      <ellipse cx="497" cy="120" rx="17" ry="6" fill="#d8e6ee"/>
      <rect x="522" y="140" width="34" height="150" fill="#d8443a"/>
      <g fill="#fbf6ea" stroke="none">${[160, 190, 220, 250, 278].map((cy, i) => `<circle cx="${i % 2 ? 532 : 546}" cy="${cy}" r="6"/>`).join('')}</g>
      <ellipse cx="539" cy="140" rx="17" ry="6" fill="#f0b0a0"/>
      <rect x="564" y="104" width="34" height="186" fill="#4e8a4a"/>
      <path d="M564 130 q8 -8 17 0 t17 0 M564 165 q8 -8 17 0 t17 0 M564 200 q8 -8 17 0 t17 0 M564 235 q8 -8 17 0 t17 0 M564 270 q8 -8 17 0 t17 0" fill="none" stroke="#f2e6cc" stroke-width="5"/>
      <ellipse cx="581" cy="104" rx="17" ry="6" fill="#b8d8a8"/>
    </g>`, room],

  // Lapin talvi: poroja, poromies ja leveä telajälki lumessa
  hist_9_96: [`
    <circle cx="520" cy="96" r="30" fill="#f8c89a" stroke="none"/>
    <path d="M0 236 Q110 150 240 222 Q370 136 510 206 Q580 176 640 206 V280 H0 Z" fill="#dfe8ef"/>
    <path d="M200 205 q40 -18 60 -6 M400 168 q40 -14 70 6" fill="none" stroke="#b8c8d6" stroke-width="3"/>
    ${p.snow()}
    ${p.tree(528, 262, 0.7, '#3e5a2a')}${p.tree(580, 270, 0.85, '#3e5a2a')}${p.tree(60, 262, 0.6, '#3e5a2a')}
    <path d="M390 340 Q440 300 480 252" fill="none" stroke="#c2d0dc" stroke-width="34" stroke-linecap="butt"/>
    <path d="M390 340 Q440 300 480 252" fill="none" stroke="#9fb0c0" stroke-width="26" stroke-dasharray="4 9" stroke-linecap="butt"/>
    <path d="M362 334 Q414 288 462 244 M418 346 Q466 312 498 260" fill="none" stroke="#9fb0c0" stroke-width="4"/>
    <ellipse cx="482" cy="250" rx="34" ry="10" fill="#eef2f5" stroke="none"/>
    <g fill="#b9bcc0" stroke="none" opacity="0.8"><circle cx="486" cy="232" r="9"/><circle cx="500" cy="220" r="12"/><circle cx="518" cy="206" r="14"/></g>
    ${reindeer(90, 290, 1)}${reindeer(250, 312, 1.05, -1)}
    <g transform="translate(330 306)">
      <path d="M-20 0 L-16 -60 Q0 -70 16 -60 L20 0 Z" fill="#2f5d8a"/>
      <path d="M-18 -10 h38 M-17 -26 h34" stroke="#d8443a" stroke-width="5"/>
      <path d="M-14 -58 L-34 -34 M14 -58 L30 -30" stroke-width="7"/>
      <circle cx="0" cy="-80" r="14" fill="${skin}"/>
      <path d="M-16 -86 q16 -22 32 0 Z" fill="#d8443a"/><circle cx="0" cy="-98" r="5" fill="#f2c14e"/>
      <path d="M30 -30 q30 -10 40 14 q-10 22 -38 10" fill="none" stroke="#c8a878" stroke-width="3"/>
    </g>`, arctic],

  // Avaruusalus kiertoradalla: lastiruuma auki, robottikäsi päästää teleskoopin irti
  hist_9_97: [`
    ${stars(46, 230)}
    <circle cx="320" cy="660" r="410" fill="#3f7fb6"/>
    <path d="M90 300 Q160 268 250 280 Q230 310 150 318 Z M400 268 Q470 256 560 290 Q500 300 430 292 Z" fill="#5a8a3e"/>
    <path d="M200 262 q60 -10 110 0 M420 250 q40 -6 80 4" fill="none" stroke="#e8f2f8" stroke-width="6" opacity="0.8"/>
    <path d="M40 226 L360 226 L340 186 L70 186 Z" fill="#e8edf0"/>
    <path d="M80 196 h250 M86 208 h244 M92 218 h238" stroke="#b9c4ca" stroke-width="3"/>
    <rect x="40" y="226" width="320" height="44" fill="#3a3f4a"/>
    <path d="M90 232 v34 M150 232 v34 M210 232 v34 M270 232 v34 M330 232 v34" stroke="#59606c" stroke-width="3"/>
    <rect x="32" y="266" width="336" height="20" rx="4" fill="#f2f2ee"/>
    <path d="M110 232 L190 150 L330 128" fill="none" stroke="#2b1a0c" stroke-width="18"/>
    <path d="M110 232 L190 150 L330 128" fill="none" stroke="#e8edf0" stroke-width="10"/>
    <circle cx="110" cy="232" r="10" fill="#9aa6ad"/><circle cx="190" cy="150" r="10" fill="#9aa6ad"/><circle cx="330" cy="128" r="9" fill="#9aa6ad"/>
    <g transform="translate(440 112) rotate(-12)">
      <rect x="-44" y="-78" width="30" height="48" fill="#2f4a8a"/><rect x="-44" y="30" width="30" height="48" fill="#2f4a8a"/>
      <path d="M-44 -62 h30 M-44 -46 h30 M-44 46 h30 M-44 62 h30" stroke-width="2"/>
      <path d="M-29 -30 v6 M-29 24 v6" stroke-width="4"/>
      <rect x="-90" y="-26" width="160" height="52" rx="6" fill="url(#metal)"/>
      <path d="M-50 -26 v52 M10 -26 v52" stroke-width="2"/>
      <ellipse cx="70" cy="0" rx="10" ry="26" fill="#2b1a0c"/>
      <path d="M70 -26 L96 -40" stroke-width="4"/><rect x="92" y="-50" width="10" height="14" fill="url(#metal)" stroke-width="2"/>
    </g>`, space],

  // Varhainen tietokone: osoitinnuoli näytöllä ja käsi pöydällä johdon päässä
  hist_9_98: [`
    ${desk(280)}
    ${monitor(250, 282, 1.35, `
      <rect x="-56" y="-34" width="112" height="68" fill="#1e2a24" stroke="none"/>
      <path d="M-52 -26 h40 M-52 -14 h56 M-52 -2 h30" stroke="#7ad87a" stroke-width="3"/>
      <rect x="10" y="4" width="40" height="24" fill="none" stroke="#7ad87a" stroke-width="3"/>
      <path d="M22 10 l0 20 l5 -5 l5 9 l4 -2 l-5 -9 l7 0 Z" fill="#f2f7f2" stroke="#f2f7f2" stroke-width="1.5"/>`)}
    <rect x="160" y="264" width="150" height="14" rx="3" fill="#c8c2b2"/>
    <path d="M170 271 h130" stroke="#8a8478" stroke-width="3" stroke-dasharray="6 4"/>
    <path d="M300 230 Q360 230 380 262 Q396 286 444 276" fill="none" stroke="#3a3a3a" stroke-width="5"/>
    <rect x="440" y="260" width="60" height="20" rx="4" fill="url(#wood)"/>
    <g transform="translate(548 280)">
      <path d="M-34 0 Q-38 -80 0 -88 Q38 -80 34 0 Z" fill="#5a6f8a"/>
      <path d="M-24 -62 L-56 -26 L-78 -14" fill="none" stroke="#2b1a0c" stroke-width="16"/>
      <path d="M-24 -62 L-56 -26 L-78 -14" fill="none" stroke="#5a6f8a" stroke-width="10"/>
      <rect x="-8" y="-100" width="16" height="14" fill="${skin}"/>
      <circle cx="0" cy="-116" r="24" fill="${skin}"/>
      <path d="M-24 -116 q-2 -32 26 -30 q24 2 22 30 q-4 -8 -10 -10 q-20 2 -30 -6 q-2 10 -8 16 Z" fill="#2b1a0c"/>
      <circle cx="-16" cy="-114" r="2.5" fill="#2b1a0c" stroke="none"/>
    </g>
    <path d="M450 268 Q456 250 476 250 Q490 252 492 264 L494 272 L452 274 Z" fill="${skin}"/>
    <path d="M462 252 v12 M474 250 v14" stroke="#b9875a" stroke-width="3"/>`, room],

  // 1970-luvun laskupöytä: laskutikku, helmitaulu ja laskuja – tuolin takin taskussa jotain hehkuu
  hist_9_99: [`
    ${desk(280)}
    <g transform="rotate(-6 160 210)">
      <rect x="70" y="150" width="190" height="120" fill="#fbf6ea"/>
      <path d="M88 172 h40 M104 160 v24 M150 172 h30 M150 166 h30 M196 172 h46" stroke="#2f4a8a" stroke-width="4"/>
      <path d="M88 204 h24 M124 196 l16 16 M140 196 l-16 16 M152 206 h30 M152 200 h30 M196 204 h40" stroke="#2f4a8a" stroke-width="4"/>
      <path d="M88 236 q10 -12 20 0 t20 0 M150 236 h30 M150 230 h30 M196 236 h20" fill="none" stroke="#2f4a8a" stroke-width="4"/>
      <path d="M190 252 l10 8 l20 -16" fill="none" stroke="#b03a2e" stroke-width="4"/>
    </g>
    <g transform="rotate(-10 300 268)"><rect x="196" y="258" width="210" height="20" fill="#efe6d2"/><rect x="230" y="262" width="80" height="12" fill="#f8f4ea" stroke-width="2"/>
      ${Array.from({ length: 18 }, (_, i) => `<path d="M${204 + i * 11} 258 v${i % 3 ? 5 : 9}" stroke-width="2"/>`).join('')}</g>
    <g>
      <rect x="290" y="130" width="120" height="110" fill="none" stroke="url(#wood)" stroke-width="12"/>
      <rect x="290" y="130" width="120" height="110" fill="none" stroke-width="2"/>
      ${[0, 1, 2, 3].map((r) => `<path d="M296 ${152 + r * 24} h108" stroke-width="2"/>${[0, 1, 2, 3, 4].map((c) => `<circle cx="${(r % 2 ? 314 : 304) + c * 15 + (c > 2 ? 22 : 0)}" cy="${152 + r * 24}" r="7" fill="${['#d8443a', '#f2c14e', '#3a7ab0', '#4e8a4a'][r]}" stroke-width="2"/>`).join('')}`).join('')}
    </g>
    <rect x="462" y="90" width="110" height="20" rx="8" fill="url(#wood)"/>
    <rect x="474" y="108" width="12" height="172" fill="url(#wood)"/><rect x="550" y="108" width="12" height="172" fill="url(#wood)"/>
    <path d="M470 100 Q440 150 446 250 L520 262 L590 250 Q596 150 566 100 Z" fill="#8a5a3a"/>
    <path d="M500 100 L518 150 L536 100" fill="none" stroke-width="4"/>
    <path d="M486 196 h66 v40 h-66 Z" fill="#7a4a2e"/>
    <rect x="498" y="164" width="40" height="40" rx="4" fill="#2e3236"/>
    <rect x="504" y="170" width="28" height="10" fill="#401010" stroke-width="2"/>
    <g fill="#ff4a3a" stroke="none"><circle cx="510" cy="175" r="2.5"/><circle cx="518" cy="175" r="2.5"/><circle cx="526" cy="175" r="2.5"/></g>
    <g fill="#ff6a5a" stroke="none" opacity="0.35"><circle cx="518" cy="175" r="18"/></g>
    <path d="M504 188 h6 M514 188 h6 M524 188 h6" stroke="#c8ccd0" stroke-width="4"/>
    <path d="M486 196 h66" stroke-width="4"/>`, room],

  // Kävelijä puistossa, kuulokkeet päässä ja pieni soitin vyöllä, nuotteja ilmassa
  hist_9_100: [`
    ${p.ground()}${p.sun(540, 76, 32)}${p.cloud(400, 70, 0.9)}
    ${p.tree(110, 280, 1.3)}${p.tree(560, 272, 0.9)}
    <path d="M40 320 Q320 290 600 318" fill="none" stroke="#d9c49a" stroke-width="26" stroke-linecap="butt"/>
    <g>
      <path d="M286 226 L306 226 L290 304 L266 304 Z" fill="#3a5a9a"/>
      <path d="M328 226 L350 226 L384 300 L360 304 Z" fill="#3a5a9a"/>
      <ellipse cx="270" cy="306" rx="18" ry="7" fill="#f2f2ee"/><ellipse cx="380" cy="304" rx="18" ry="7" fill="#f2f2ee"/>
      <path d="M296 150 L266 206" stroke-width="10"/><path d="M344 150 L374 196" stroke-width="10"/>
      <path d="M290 142 L350 142 L356 232 L282 232 Z" fill="#d8443a"/>
      <path d="M290 186 h66" stroke="#f2c14e" stroke-width="6"/>
      <rect x="282" y="222" width="76" height="10" fill="#6b4220"/>
      <rect x="330" y="200" width="30" height="40" rx="5" fill="#4a6fa8"/>
      <rect x="336" y="208" width="18" height="12" fill="#cfe6f2" stroke-width="2"/>
      <circle cx="341" cy="214" r="2" fill="#2b1a0c" stroke="none"/><circle cx="349" cy="214" r="2" fill="#2b1a0c" stroke="none"/>
      <path d="M336 228 h6 M346 228 h6" stroke="#c8ccd0" stroke-width="3"/>
      <path d="M348 122 Q372 160 350 200" fill="none" stroke-width="2.5"/>
      <rect x="312" y="124" width="16" height="20" fill="${skin}"/>
      <circle cx="320" cy="108" r="26" fill="${skin}"/>
      <path d="M294 104 q4 -34 30 -32 q24 2 22 30 q-10 -16 -28 -14 q-16 2 -24 16 Z" fill="#6b3a1a"/>
      <path d="M292 108 Q320 62 348 108" fill="none" stroke="#8a8f96" stroke-width="6"/>
      <circle cx="294" cy="112" r="11" fill="#f28a2a"/><circle cx="346" cy="112" r="11" fill="#f28a2a"/>
    </g>
    ${note(220, 110, 1)}${note(410, 140, 1.1)}${note(440, 90, 0.8)}${note(196, 168, 0.8)}`, blue],

  // Sydän, johon pieni metallilaite antaa sähköpulsseja, alla tasainen sydänkäyrä
  hist_9_101: [`
    <path d="M238 96 V58 q0 -22 30 -22 q34 0 34 30 V90" fill="none" stroke="#2b1a0c" stroke-width="24"/>
    <path d="M238 96 V58 q0 -22 30 -22 q34 0 34 30 V90" fill="none" stroke="#d8644a" stroke-width="16"/>
    <path d="M200 92 v-30" stroke="#2b1a0c" stroke-width="20"/><path d="M200 92 v-30" stroke="#4a6fa8" stroke-width="12"/>
    <path d="M260 228 C130 160 150 78 212 78 C238 78 254 94 260 108 C266 94 282 78 308 78 C370 78 390 160 260 228 Z" fill="#c8443a"/>
    <path d="M206 100 q-24 20 -18 54 M260 120 q8 40 -4 80" fill="none" stroke="#e8846a" stroke-width="5"/>
    <rect x="430" y="66" width="96" height="78" rx="22" fill="url(#metal)"/>
    <rect x="440" y="60" width="40" height="14" rx="4" fill="#cfd6da"/>
    <path d="M452 144 Q420 210 340 196 Q300 190 286 186" fill="none" stroke="#2b1a0c" stroke-width="9"/>
    <path d="M452 144 Q420 210 340 196 Q300 190 286 186" fill="none" stroke="#5f6870" stroke-width="4"/>
    <path d="M278 168 l-10 -12 l6 -2 l-8 -12 M276 202 l-14 6 l4 4 l-12 6 M300 168 l6 -14 l4 4 l6 -12" fill="none" stroke="#f2c14e" stroke-width="4"/>
    <rect x="60" y="248" width="520" height="76" rx="10" fill="#1e2a24"/>
    <path d="M76 296 h50 l10 -10 l10 10 h6 l10 -36 l12 56 l10 -20 h50 l10 -10 l10 10 h6 l10 -36 l12 56 l10 -20 h50 l10 -10 l10 10 h6 l10 -36 l12 56 l10 -20 h40" fill="none" stroke="#7ad87a" stroke-width="4"/>`, lab],

  // Lääkäri tutkii aivojen leikekuvia näytöltä, vieressä voimakas magneetti kenttäviivoineen
  hist_9_102: [`
    ${p.floor('#8a8f86', 300)}
    <rect x="60" y="50" width="350" height="200" rx="8" fill="#d8d2c2"/>
    <rect x="74" y="62" width="160" height="176" fill="#141a1a"/><rect x="238" y="62" width="160" height="176" fill="#141a1a"/>
    <g transform="translate(154 150)">
      <ellipse rx="60" ry="72" fill="#e8e6de"/><ellipse rx="50" ry="62" fill="#8a8e8c"/>
      <path d="M0 -60 V60" stroke="#141a1a" stroke-width="3"/>
      <path d="M-40 -30 q10 -10 20 0 q10 10 14 -4 M-42 10 q12 -8 20 4 q8 10 16 -4 M-34 40 q10 -8 20 0 M8 -34 q10 -10 20 0 q10 10 14 -4 M8 6 q12 -8 20 4 q8 10 16 -4 M12 40 q10 -8 20 0" fill="none" stroke="#c8ccc8" stroke-width="3"/>
      <ellipse cx="-12" cy="0" rx="6" ry="14" fill="#2a2e2e" stroke-width="2"/><ellipse cx="12" cy="0" rx="6" ry="14" fill="#2a2e2e" stroke-width="2"/>
    </g>
    <g transform="translate(318 150)">
      <path d="M-56 30 Q-66 -50 0 -64 Q60 -66 64 -10 Q66 18 50 34 L46 64 H-20 L-26 50 Q-50 52 -56 30 Z" fill="#e8e6de"/>
      <path d="M-46 26 Q-56 -40 0 -54 Q50 -56 54 -10 Q54 14 40 26 Z" fill="#8a8e8c"/>
      <path d="M-30 -20 q10 -12 22 -2 q10 -14 24 -2 q12 -8 20 6 M-36 6 q12 -10 22 0 q10 -10 22 0 q10 -8 20 4" fill="none" stroke="#c8ccc8" stroke-width="3"/>
      <path d="M10 26 q6 20 -2 40" fill="none" stroke="#c8ccc8" stroke-width="6"/>
    </g>
    <path d="M505 70 v40 a30 30 0 0 0 60 0 v-40 h-18 v40 a12 12 0 0 1 -24 0 v-40 Z" fill="#c8443a"/>
    <rect x="505" y="56" width="18" height="16" fill="url(#metal)"/><rect x="547" y="56" width="18" height="16" fill="url(#metal)"/>
    <path d="M514 54 Q535 10 556 54 M500 56 Q535 -10 570 56" fill="none" stroke="#3a6fb0" stroke-width="3" stroke-dasharray="6 6"/>
    <path d="M492 60 Q470 100 500 150 M578 60 Q600 100 570 150" fill="none" stroke="#3a6fb0" stroke-width="3" stroke-dasharray="6 6"/>
    <g transform="translate(468 300) scale(1.25)">
      <path d="M-14 -58 L-44 -86" stroke-width="7"/>
      <path d="M-20 0 L-16 -60 Q0 -70 16 -60 L20 0 Z" fill="#f4f4ee"/>
      <path d="M0 -64 V0" stroke-width="2"/>
      <path d="M-8 -62 q8 16 16 0" fill="none" stroke="#3a6fb0" stroke-width="3"/>
      <circle cx="0" cy="-82" r="14" fill="${skin}"/>
      <path d="M-15 -84 q0 -18 15 -18 q15 0 15 18 q-6 -10 -15 -10 q-9 0 -15 10 Z" fill="#2b1a0c"/>
    </g>`, lab],

  // Joulukuusi ja kaksi 90-luvun kännykkää, kirjekuori lentää puhelimesta toiseen
  hist_9_103: [`
    ${p.floor('#7a4a2a', 290)}
    <rect x="460" y="44" width="130" height="120" fill="#2a3a5a"/>
    <path d="M525 44 v120 M460 104 h130" stroke="#efe6d2" stroke-width="8"/>
    <rect x="460" y="44" width="130" height="120" fill="none" stroke="#efe6d2" stroke-width="6"/>
    <g fill="#fff" stroke="none">${[[478, 64], [506, 86], [548, 62], [570, 90], [490, 130], [540, 140], [574, 122], [512, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5"/>`).join('')}</g>
    <rect x="310" y="262" width="20" height="30" fill="url(#wood)"/>
    <path d="M320 120 L364 182 L346 182 L384 230 L360 230 L400 270 L240 270 L280 230 L256 230 L294 182 L276 182 Z" fill="#3e6a2a"/>
    <path d="M286 196 Q320 212 356 196 M270 242 Q320 260 372 242" fill="none" stroke="#f2c14e" stroke-width="3"/>
    <g stroke-width="3"><circle cx="300" cy="210" r="7" fill="#d8443a"/><circle cx="346" cy="222" r="7" fill="#3a7ab0"/><circle cx="292" cy="254" r="7" fill="#f2c14e"/><circle cx="350" cy="258" r="7" fill="#d8443a"/><circle cx="322" cy="170" r="6" fill="#f2c14e"/></g>
    ${star5(320, 118, 16, '#f2c14e')}
    <rect x="250" y="266" width="40" height="30" fill="#b03a2e"/><path d="M270 266 v30 M250 280 h40" stroke="#f2c14e" stroke-width="5"/>
    <rect x="356" y="272" width="34" height="24" fill="#3a7ab0"/><path d="M373 272 v24" stroke="#f2e6cc" stroke-width="5"/>
    <path d="M176 120 Q240 30 320 52 Q400 30 470 120" fill="none" stroke="#7a5a3a" stroke-width="3" stroke-dasharray="8 8"/>
    <g transform="translate(320 66) rotate(-6)">
      <rect x="-30" y="-20" width="60" height="40" rx="3" fill="#fbf6ea"/>
      <path d="M-30 -20 L0 4 L30 -20" fill="none" stroke-width="3"/>
    </g>
    <path d="M246 60 l-20 -4 M248 76 l-22 2" stroke="#7a5a3a" stroke-width="3"/>
    ${oldPhone(140, 210, -10, `<path d="M-16 -50 h30 M-16 -42 h22 M-16 -34 h28" stroke="#3a4a2a" stroke-width="3"/>`)}
    ${oldPhone(520, 236, 10, `<rect x="-12" y="-52" width="24" height="18" fill="#fbf6ea" stroke-width="2"/><path d="M-12 -52 L0 -42 L12 -52" fill="none" stroke-width="2"/>`)}`, room],

  // Haku tietokoneella: hakukenttä ja suurennuslasi näytöllä, yllä toisiinsa linkittyviä sivuja
  hist_9_104: [`
    ${desk(280)}
    <g stroke="#7a5a3a" stroke-width="3">
      <path d="M430 64 L505 104 M580 62 L505 104 M450 164 L505 104 M574 160 L505 104 M505 30 L505 104 M430 64 L450 164 M580 62 L574 160 M408 116 L505 104"/>
    </g>
    ${[[430, 64], [580, 62], [450, 164], [574, 160], [505, 44], [408, 116]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-12 -15 h16 l8 8 v22 h-24 Z" fill="#fbf6ea" stroke-width="3"/><path d="M-7 -4 h14 M-7 3 h14 M-7 9 h9" stroke="#7a9ab8" stroke-width="2"/></g>`).join('')}
    <g transform="translate(505 104)"><path d="M-22 -28 h32 l12 12 v44 h-44 Z" fill="#f2d68a" stroke-width="4"/><path d="M-14 -10 h28 M-14 0 h28 M-14 10 h20" stroke="#7a5a3a" stroke-width="3"/></g>
    ${monitor(220, 282, 1.3, `
      <rect x="-62" y="-38" width="124" height="76" fill="#f4f4ee" stroke="none"/>
      <rect x="-48" y="-22" width="80" height="14" rx="7" fill="#ffffff" stroke-width="2"/>
      <circle cx="44" cy="-16" r="5" fill="none" stroke-width="2.5"/><path d="M48 -12 l5 5" stroke-width="3"/>
      <path d="M-42 -15 v0" stroke-width="2"/>
      <path d="M-48 6 h60 M-48 14 h40 M-48 24 h56 M-48 32 h34" stroke="#3a6fb0" stroke-width="3"/>`)}
    <rect x="150" y="268" width="140" height="12" rx="3" fill="#c8c2b2"/>
    <g transform="translate(400 330)">
      <path d="M-40 0 Q-44 -70 0 -76 Q44 -70 40 0 Z" fill="#4e8a4a"/>
      <circle cx="0" cy="-96" r="22" fill="#6b3a1a"/>
      <path d="M-34 -50 L-110 -56" stroke-width="10"/><circle cx="-114" cy="-56" r="8" fill="#c48a5a"/>
    </g>`, night],

  // Suurkaupungin katu 1970-luvulla: mies puhuu isoon käsipuhelimeen, ohikulkija ihmettelee
  hist_9_105: [`
    <rect x="30" y="100" width="90" height="180" fill="#b9a68a"/><rect x="128" y="40" width="80" height="240" fill="#8a8f96"/>
    <rect x="214" y="120" width="70" height="160" fill="#a8806a"/><rect x="292" y="60" width="96" height="220" fill="#c4b8a0"/>
    <rect x="396" y="90" width="76" height="190" fill="#8a7f72"/><rect x="480" y="50" width="130" height="230" fill="#a6aab0"/>
    <g fill="#f2d68a" stroke="none">
      ${[[30, 100, 90], [128, 40, 80], [214, 120, 70], [292, 60, 96], [396, 90, 76], [480, 50, 130]].map(([bx, by, bw]) => {
        const out = [];
        for (let yy = by + 14; yy < 260; yy += 26) for (let xx = bx + 10; xx < bx + bw - 12; xx += 20) out.push(`<rect x="${xx}" y="${yy}" width="10" height="14" opacity="${(xx + yy) % 3 ? 0.9 : 0.45}"/>`);
        return out.join('');
      }).join('')}
    </g>
    <rect x="0" y="270" width="640" height="30" fill="#c8c0b0"/>
    <rect x="0" y="300" width="640" height="60" fill="#5a5a5a"/>
    <path d="M40 330 h50 M140 330 h50 M240 330 h50 M340 330 h50" stroke="#f2e6cc" stroke-width="5"/>
    <g transform="translate(500 318)">
      <path d="M-90 -10 V-34 Q-88 -44 -70 -46 L-50 -72 H40 L64 -46 Q90 -44 92 -30 V-10 Z" fill="#f2c14e"/>
      <path d="M-44 -66 H-6 V-46 H-60 Z M2 -66 H36 L54 -46 H2 Z" fill="#cfe6f2"/>
      <rect x="-14" y="-82" width="28" height="10" fill="#f8f4ea"/>
      <circle cx="-54" cy="-8" r="16" fill="#2b2b2b"/><circle cx="56" cy="-8" r="16" fill="#2b2b2b"/>
      <circle cx="-54" cy="-8" r="6" fill="#c8ccd0"/><circle cx="56" cy="-8" r="6" fill="#c8ccd0"/>
    </g>
    <g transform="translate(130 300)">
      <path d="M-20 0 L-16 -60 Q0 -70 16 -60 L20 0 Z" fill="#8a5a3a"/>
      <circle cx="0" cy="-80" r="14" fill="#c48a5a"/>
      <circle cx="5" cy="-82" r="2" fill="#2b1a0c" stroke="none"/><ellipse cx="6" cy="-73" rx="3" ry="4" fill="#2b1a0c" stroke="none"/>
      <path d="M22 -102 l6 -8 M30 -96 l9 -4" stroke-width="3"/>
    </g>
    <g transform="translate(270 300) scale(1.3)">
      <path d="M-20 0 L-16 -60 Q0 -70 16 -60 L20 0 Z" fill="#3a4a6a"/>
      <path d="M-6 -62 L0 -40 L6 -62" fill="#f4f4ee" stroke-width="2"/><path d="M0 -58 v14" stroke="#b03a2e" stroke-width="3"/>
      <path d="M12 -56 L28 -70 L18 -84" fill="none" stroke="#3a4a6a" stroke-width="9"/>
      <circle cx="0" cy="-80" r="14" fill="${skin}"/>
      <path d="M-14 -84 q2 -16 16 -16 q12 0 14 12 q-10 -6 -30 4 Z" fill="#6b4a2a"/>
      <g transform="translate(15 -90) rotate(12)">
        <rect x="-5" y="-14" width="14" height="40" rx="3" fill="#e6dcc2" stroke-width="3"/>
        <rect x="0" y="-26" width="4" height="14" fill="#2b1a0c" stroke-width="2"/>
        <path d="M-1 6 h10 M-1 12 h10 M-1 18 h10" stroke-width="1.5"/>
      </g>
      <path d="M34 -110 q8 8 0 16 M42 -116 q14 14 0 28" fill="none" stroke-width="2.5"/>
    </g>`, blue],

  // Kädet pitelevät puhelinta, jonka ruudulla on muurin ympäröimä pelikylä
  hist_9_106: [`
    ${p.floor('#7a4a2a', 300)}
    <rect x="40" y="200" width="560" height="100" rx="30" fill="#8a3a3a"/>
    <rect x="100" y="76" width="440" height="214" rx="30" fill="#2e3236"/>
    <rect x="134" y="96" width="372" height="174" rx="6" fill="#7ab04a"/>
    <path d="M134 230 Q220 214 300 240 Q400 266 506 236 V270 H134 Z" fill="#5a9a3a" stroke="none"/>
    <path d="M440 110 Q480 120 506 112 V150 Q470 144 440 136 Z" fill="#5a9ac8" stroke="none"/>
    <rect x="204" y="128" width="200" height="120" rx="4" fill="#9ac65a" stroke="#7d776b" stroke-width="10"/>
    <rect x="204" y="128" width="200" height="120" rx="4" fill="none" stroke-width="2"/>
    <g transform="translate(304 186)">
      <rect x="-26" y="-20" width="52" height="40" fill="#c69a5f"/>
      <path d="M-34 -20 L0 -48 L34 -20 Z" fill="#b03a2e"/>
      <rect x="-8" y="2" width="16" height="18" fill="#3a2514"/>
      <path d="M0 -48 v-14" stroke-width="3"/><path d="M0 -62 l14 4 l-14 4 Z" fill="#f2c14e" stroke-width="2"/>
    </g>
    ${p.house(222, 172, 34, 30, '#d8b070', '#7a3a2a')}${p.house(350, 238, 34, 30, '#d8b070', '#3a6fb0')}${p.house(226, 238, 30, 26, '#c69a5f', '#7a3a2a')}
    <g transform="translate(384 168)"><rect x="-8" y="-30" width="16" height="40" fill="url(#stone)" stroke-width="3"/><path d="M-12 -30 h24 l-4 -8 h-16 Z" fill="#7a3a2a" stroke-width="3"/></g>
    <g transform="translate(160 176)"><circle cx="0" cy="-12" r="7" fill="${skin}" stroke-width="3"/><path d="M-7 -4 h14 l2 18 h-18 Z" fill="#3a6fb0" stroke-width="3"/><path d="M9 -2 l12 -16" stroke="url(#metal)" stroke-width="4"/></g>
    <g transform="translate(470 196)"><circle cx="0" cy="-12" r="7" fill="${skin}" stroke-width="3"/><path d="M-7 -4 h14 l2 18 h-18 Z" fill="#b03a2e" stroke-width="3"/><path d="M-9 -2 l-12 -16" stroke="url(#metal)" stroke-width="4"/></g>
    <g stroke-width="2.5">${[[150, 112], [168, 120], [486, 168], [470, 254]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#f2c14e"/>`).join('')}</g>
    <path d="M100 130 Q60 140 58 200 Q60 260 110 268 Q148 260 150 236 Q130 210 104 210 Z" fill="${skin}"/>
    <path d="M540 130 Q580 140 582 200 Q580 260 530 268 Q492 260 490 236 Q510 210 536 210 Z" fill="${skin}"/>
    <path d="M150 236 q-26 -14 -46 -26 M490 236 q26 -14 46 -26" fill="none" stroke="#b9875a" stroke-width="3"/>`, room],

  // Auto latautuu johdolla latauspylväästä, taustalla tuulivoimala
  hist_9_107: [`
    ${p.sun(450, 74, 30)}${p.cloud(130, 80, 0.9)}
    ${p.ground()}
    <path d="M555 262 L560 118 L566 262 Z" fill="#f4f4ee"/>
    <g transform="translate(560 116)"><path d="M0 0 L-6 -50 L4 -50 Z M0 0 L44 26 L38 34 Z M0 0 L-40 30 L-44 22 Z" fill="#f4f4ee" stroke-width="3"/><circle r="7" fill="#d8d2c2" stroke-width="3"/></g>
    <rect x="0" y="282" width="640" height="78" fill="#6a6a6a"/>
    <path d="M30 312 h60 M150 312 h60 M270 312 h60 M390 312 h60 M510 312 h60" stroke="#f2e6cc" stroke-width="5"/>
    <rect x="90" y="150" width="56" height="134" rx="8" fill="#e8edf0"/>
    <rect x="100" y="164" width="36" height="40" rx="4" fill="#1e2a24"/>
    <path d="M122 170 L110 188 H120 L114 200 L128 182 H118 Z" fill="#7ad87a" stroke="none"/>
    <rect x="82" y="280" width="72" height="10" fill="#9aa6ad"/>
    <path d="M140 226 Q180 290 230 260 Q250 248 256 228" fill="none" stroke="#2b2b2b" stroke-width="8"/>
    <path d="M140 226 Q180 290 230 260 Q250 248 256 228" fill="none" stroke="#4e8a4a" stroke-width="3"/>
    <g transform="translate(400 284)">
      <path d="M-160 -16 V-50 Q-158 -72 -120 -76 L-80 -112 Q-66 -122 -30 -122 H40 Q74 -122 98 -96 L120 -72 Q156 -66 160 -40 V-16 Z" fill="#3a8ab0"/>
      <path d="M-72 -78 L-44 -106 H-6 V-78 Z M4 -106 H40 Q60 -106 80 -78 H4 Z" fill="#cfe6f2"/>
      <path d="M-8 -78 V-24" stroke-width="3"/><path d="M-30 -60 h12 M44 -60 h12" stroke-width="4"/>
      <rect x="-150" y="-62" width="14" height="12" rx="3" fill="#f2c14e" stroke-width="3"/>
      <rect x="144" y="-58" width="12" height="12" rx="3" fill="#f2f2ee" stroke-width="3"/>
      <circle cx="-100" cy="-16" r="24" fill="#2b2b2b"/><circle cx="104" cy="-16" r="24" fill="#2b2b2b"/>
      <circle cx="-100" cy="-16" r="10" fill="#c8ccd0"/><circle cx="104" cy="-16" r="10" fill="#c8ccd0"/>
    </g>`, blue],

  // Tietokoneella tehty malli ja suutin, joka rakentaa saman esineen kerros kerrallaan
  hist_9_108: [`
    ${desk(280)}
    ${monitor(160, 282, 1.2, `
      <g fill="none" stroke="#7ad8f2" stroke-width="2">
        <path d="M-22 -32 L22 -32 L30 32 L-30 32 Z"/>
        <ellipse cx="0" cy="-32" rx="22" ry="6"/><ellipse cx="0" cy="-12" rx="26" ry="7"/><ellipse cx="0" cy="10" rx="28" ry="7"/><ellipse cx="0" cy="32" rx="30" ry="8"/>
        <path d="M0 -38 L0 40 M-14 -37 L-18 39 M14 -37 L18 39"/>
      </g>`)}
    <rect x="300" y="60" width="16" height="220" fill="url(#metal)"/><rect x="560" y="60" width="16" height="220" fill="url(#metal)"/>
    <rect x="300" y="52" width="276" height="16" fill="url(#metal)"/>
    <rect x="316" y="120" width="244" height="12" fill="#9aa6ad"/>
    <rect x="410" y="106" width="56" height="40" rx="4" fill="#d8443a"/>
    <path d="M430 146 L446 146 L440 162 L436 162 Z" fill="url(#bronze)"/>
    <path d="M438 162 v8" stroke="#f28a2a" stroke-width="5"/>
    <rect x="330" y="258" width="216" height="14" fill="#2e3236"/>
    <g stroke-width="3">
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${400 + i * 2}" y="${246 - i * 12}" width="${76 - i * 4}" height="12" rx="3" fill="#f28a2a"/>`).join('')}
    </g>
    <path d="M402 180 q10 -8 30 -6" fill="none" stroke="#f2c14e" stroke-width="3"/>
    <g transform="translate(282 262) scale(0.6)" stroke-width="4"><circle r="20" fill="#4e8a4a"/><circle r="7" fill="#efe6d2"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect x="-5" y="-30" width="10" height="12" fill="#4e8a4a" transform="rotate(${i * 45})"/>`).join('')}</g>`, room],

  // Arkkitehdin piirustuspöytä ja iso kuusivärinen kääntöpalapeli
  hist_9_109: [`
    ${p.floor('#6b4a2a', 290)}
    <path d="M50 250 L90 70 L280 90 L250 270 Z" fill="#f4f0e2"/>
    <path d="M90 70 L50 250 M250 270 L280 90" stroke-width="5"/>
    <path d="M60 212 L262 232" stroke="url(#wood)" stroke-width="10"/><rect x="40" y="200" width="22" height="26" fill="url(#wood)"/>
    <g fill="none" stroke="#3a6fb0" stroke-width="3">
      <path d="M140 116 l30 -12 l30 12 l-30 12 Z M140 116 v36 l30 12 v-36 M200 116 v36 l-30 12"/>
      <path d="M150 122 l30 -12 M160 128 l30 -12 M158 112 l30 12 M148 108 l30 12"/>
      <path d="M100 190 h60 M100 176 h40"/>
    </g>
    <path d="M90 250 l-10 40 M240 270 l10 20" stroke-width="6"/>
    <g transform="translate(300 270) rotate(20)"><rect x="0" y="0" width="70" height="8" fill="#f2c14e" stroke-width="3"/><path d="M70 2 l10 2 l-10 2" fill="#2b1a0c" stroke-width="2"/></g>
    <g>${cube(430, 180, 150,
      ['#f4f4ee', '#d8443a', '#f4f4ee', '#3a7ab0', '#f4f4ee', '#f2c14e', '#4e8a4a', '#f4f4ee', '#f28a2a'],
      ['#d8443a', '#d8443a', '#4e8a4a', '#f2c14e', '#d8443a', '#d8443a', '#d8443a', '#3a7ab0', '#d8443a'],
      ['#3a7ab0', '#f28a2a', '#3a7ab0', '#3a7ab0', '#3a7ab0', '#f4f4ee', '#f2c14e', '#3a7ab0', '#3a7ab0'])}</g>
    <path d="M322 92 Q340 52 400 44" fill="none" stroke-width="5"/><path d="M392 32 L410 44 L390 54" fill="none" stroke-width="5"/>
    <g stroke-width="3"><rect x="520" y="262" width="28" height="28" fill="#c69a5f"/><rect x="552" y="262" width="28" height="28" fill="#b07a3e"/><rect x="536" y="234" width="28" height="28" fill="#d8b070"/></g>`, room],

  // DNA-kierre, jonka kohdalla sakset leikkaavat ja uusi pala odottaa paikalleen pääsyä
  hist_9_110: [`
    <g>${helix(40, 290, 200, 56, 0.035, [['#f2c14e', '#4e8a4a'], ['#3a7ab0', '#d8443a'], ['#4e8a4a', '#f2c14e'], ['#d8443a', '#3a7ab0']])}</g>
    <g>${helix(370, 600, 200, 56, 0.035, [['#4e8a4a', '#f2c14e'], ['#d8443a', '#3a7ab0'], ['#f2c14e', '#4e8a4a'], ['#3a7ab0', '#d8443a']])}</g>
    <g transform="translate(330 96)">
      <g transform="rotate(14)"><path d="M0 0 L-10 120 L4 120 Z" fill="url(#metal)"/><ellipse cx="-18" cy="-30" rx="16" ry="24" fill="none" stroke="#2b1a0c" stroke-width="12"/><ellipse cx="-18" cy="-30" rx="16" ry="24" fill="none" stroke="#d8443a" stroke-width="6"/></g>
      <g transform="rotate(-14)"><path d="M0 0 L10 120 L-4 120 Z" fill="url(#metal)"/><ellipse cx="18" cy="-30" rx="16" ry="24" fill="none" stroke="#2b1a0c" stroke-width="12"/><ellipse cx="18" cy="-30" rx="16" ry="24" fill="none" stroke="#d8443a" stroke-width="6"/></g>
      <circle r="6" fill="#5b666d"/>
    </g>
    <g transform="translate(330 300)">
      <rect x="-40" y="-14" width="80" height="28" rx="14" fill="#fbf6ea" opacity="0.6"/>
      <path d="M-30 -6 h60 M-30 6 h60" stroke="#7ad87a" stroke-width="5"/>
      <path d="M-20 -6 v12 M0 -6 v12 M20 -6 v12" stroke="#4e8a4a" stroke-width="4"/>
    </g>
    <path d="M316 268 q-4 -14 2 -26 M344 268 q4 -14 -2 -26" fill="none" stroke="#4e8a4a" stroke-width="3" stroke-dasharray="4 5"/>
    <g fill="#f2c14e" stroke="none"><circle cx="300" cy="200" r="4"/><circle cx="360" cy="192" r="3"/><circle cx="356" cy="214" r="4"/></g>`, lab],

  // Ruisku ja lääkepullo, solu lukee ohjenauhan ja oppii tunnistamaan piikikkään viruksen
  hist_9_111: [`
    <g transform="translate(200 200) rotate(-30) scale(0.85)">
      <rect x="-90" y="-20" width="140" height="40" rx="6" fill="#e8f2f8"/>
      <rect x="-60" y="-14" width="80" height="28" fill="#a8d8f2" stroke="none"/>
      <path d="M-70 -20 v8 M-50 -20 v8 M-30 -20 v8 M-10 -20 v8 M10 -20 v8 M30 -20 v8" stroke-width="2"/>
      <rect x="-110" y="-28" width="20" height="56" rx="4" fill="#d8d2c2"/>
      <rect x="-150" y="-6" width="40" height="12" fill="#d8d2c2"/><rect x="-162" y="-20" width="12" height="40" rx="4" fill="#d8d2c2"/>
      <path d="M50 -6 h14 v12 h-14 Z" fill="#d8d2c2"/><path d="M64 0 h60" stroke="url(#metal)" stroke-width="4"/>
    </g>
    <g transform="translate(232 300)">
      <rect x="-24" y="-50" width="48" height="60" rx="8" fill="#e8f2f8"/>
      <rect x="-24" y="-30" width="48" height="26" fill="#f2d68a"/>
      <rect x="-16" y="-66" width="32" height="18" rx="3" fill="#3a7ab0"/>
    </g>
    <circle cx="420" cy="200" r="112" fill="#f6d0b8"/>
    <circle cx="420" cy="200" r="112" fill="none" stroke="#e8a888" stroke-width="10" opacity="0.5"/>
    <circle cx="440" cy="216" r="32" fill="#c88a9a"/>
    <path d="M340 150 q14 -14 28 0 t28 0 t28 0 t28 0" fill="none" stroke="#2b1a0c" stroke-width="10"/>
    <path d="M340 150 q14 -14 28 0 t28 0 t28 0 t28 0" fill="none" stroke="#7ad87a" stroke-width="5"/>
    ${[[360, 260], [384, 278], [350, 222]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0 0 v-10" stroke-width="3"/><circle cy="-13" r="5" fill="#f2c14e" stroke-width="3"/></g>`).join('')}
    <g transform="translate(420 200)">${[-60, -30, 0, 30, 60, 90, 120].map((a) => {
      const r = Math.PI * a / 180;
      const x = Math.cos(r) * 112; const y = Math.sin(r) * 112;
      return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a + 90})"><path d="M0 0 v-14" stroke-width="3"/><circle cy="-17" r="5" fill="#f2c14e" stroke-width="3"/></g>`;
    }).join('')}</g>
    ${virus(560, 64, 22)}
`, lab],

  // Nuori kirjoittaa kannettavalla, ja ohjelma vastaa keskustelukuplissa
  hist_9_112: [`
    ${desk(272)}
    <g transform="translate(250 272)">
      <path d="M-120 0 L-104 -10 H104 L120 0 Z" fill="#c8ccd0"/>
      <rect x="-96" y="-150" width="192" height="140" rx="8" fill="#5b666d"/>
      <rect x="-84" y="-138" width="168" height="116" rx="4" fill="#f4f4ee"/>
      <rect x="-70" y="-128" width="90" height="22" rx="8" fill="#cfe6f2" stroke-width="2"/>
      <rect x="-20" y="-98" width="94" height="30" rx="8" fill="#e8e2d2" stroke-width="2"/>
      <rect x="-70" y="-60" width="80" height="22" rx="8" fill="#cfe6f2" stroke-width="2"/>
      <path d="M-60 -117 h66 M-10 -88 h70 M-10 -78 h46 M-60 -49 h56" stroke="#5b666d" stroke-width="2.5"/>
      <rect x="-80" y="-34" width="160" height="10" rx="4" fill="#fbf6ea" stroke-width="2"/>
    </g>
    <path d="M190 40 h150 a16 16 0 0 1 16 16 v20 a16 16 0 0 1 -16 16 h-120 l-20 16 v-16 h-10 a16 16 0 0 1 -16 -16 v-20 a16 16 0 0 1 16 -16 Z" fill="#cfe6f2"/>
    <path d="M200 60 h120 M200 76 h80" stroke="#3a6fb0" stroke-width="4"/>
    <path d="M390 90 h170 a16 16 0 0 1 16 16 v54 a16 16 0 0 1 -16 16 h-130 l-24 18 v-18 h-16 a16 16 0 0 1 -16 -16 v-54 a16 16 0 0 1 16 -16 Z" fill="#fbf6ea"/>
    <path d="M400 112 h150 M400 128 h130 M400 144 h150 M400 160 h90" stroke="#7a5a3a" stroke-width="4"/>
    <circle cx="590" cy="74" r="18" fill="#f2d68a"/>
    ${star5(590, 74, 12, '#f28a2a')}
    <g transform="translate(470 330)">
      <path d="M-44 0 Q-48 -70 0 -76 Q48 -70 44 0 Z" fill="#7a4a8a"/>
      <circle cx="0" cy="-98" r="24" fill="${skin}"/>
      <path d="M-26 -100 q0 -30 26 -30 q26 0 26 30 q-4 18 -8 20 q0 -24 -18 -28 q-14 8 -26 8 Z" fill="#2b1a0c"/>
      <path d="M-40 -48 L-112 -66" stroke-width="10"/><circle cx="-116" cy="-67" r="8" fill="${skin}"/>
    </g>`, room],

  // Kullattu kuusikulmiopeili lepää monikerroksisen aurinkosuojan päällä, taustalla galakseja
  hist_9_113: [`
    ${stars(50, 320)}
    <g transform="translate(90 80) rotate(-25)" stroke="none"><ellipse rx="44" ry="13" fill="#c8a8e8" opacity="0.5"/><ellipse rx="20" ry="6" fill="#f2e6f8" opacity="0.9"/><circle r="4" fill="#fff"/></g>
    <g transform="translate(560 250) rotate(30)" stroke="none"><ellipse rx="34" ry="10" fill="#f2b88a" opacity="0.5"/><ellipse rx="14" ry="4" fill="#fff0e0" opacity="0.9"/></g>
    <path d="M90 268 L320 228 L550 268 L320 316 Z" fill="#b8a0c8"/>
    <path d="M110 262 L320 242 L530 262 L320 302 Z" fill="#d8c8e0" stroke-width="3"/>
    <path d="M130 258 L320 254 L510 258 L320 290 Z" fill="#c4b0d4" stroke-width="3"/>
    <rect x="304" y="210" width="32" height="44" fill="url(#metal)"/>
    ${(() => {
      const r = 22; const cx = 320; const cy = 128; const out = [];
      for (let q = -2; q <= 2; q++) for (let rr = -2; rr <= 2; rr++) {
        const s = -q - rr;
        const d = Math.max(Math.abs(q), Math.abs(rr), Math.abs(s));
        if (d === 0 || d > 2) continue;
        const x = cx + r * Math.sqrt(3) * (q + rr / 2);
        const y = cy + r * 1.5 * rr;
        out.push(hex(x, y, r - 1, 'url(#bronze)'));
      }
      return out.join('');
    })()}
    <path d="M270 200 L320 70 M370 200 L320 70" stroke="#5b666d" stroke-width="4"/>
    <path d="M320 128 L320 70" stroke="#5b666d" stroke-width="4"/>
    <circle cx="320" cy="66" r="9" fill="url(#bronze)"/>
    <circle cx="320" cy="128" r="12" fill="#2b2f4a"/>`, space],

  // Moderni kerrostalo läpileikkauksena: hissikuilu, kuilun yläpäässä pieni moottori, katolla puutarha
  hist_9_114: [`
    ${p.ground()}
    <g fill="#a6b8c8" stroke-width="3"><rect x="40" y="150" width="60" height="120"/><rect x="104" y="110" width="44" height="160"/><rect x="510" y="130" width="50" height="140"/><rect x="564" y="170" width="40" height="100"/></g>
    <rect x="170" y="56" width="310" height="244" fill="#e4dccc"/>
    ${[106, 156, 206, 256].map((y) => `<path d="M170 ${y} H480" stroke-width="5"/>`).join('')}
    <rect x="360" y="56" width="84" height="244" fill="#9aa6ad"/>
    <path d="M360 56 V300 M444 56 V300" stroke-width="5"/>
    <circle cx="390" cy="72" r="11" fill="#5b666d"/><circle cx="390" cy="72" r="4" fill="#c8ccd0"/>
    <rect x="378" y="60" width="24" height="6" fill="#3a3f44" stroke-width="2"/>
    <path d="M382 72 V162 M398 72 L430 92 V110" fill="none" stroke-width="2.5"/>
    <rect x="422" y="110" width="16" height="40" fill="#5b666d" stroke-width="3"/>
    <rect x="368" y="162" width="52" height="44" fill="#cfe6f2"/>
    <g transform="translate(384 206) scale(0.42)">${p.person(0, 0, 1, '#d8443a')}</g>
    <g transform="translate(404 206) scale(0.4)">${p.person(0, 0, 1, '#3a6fb0')}</g>
    <path d="M368 206 h52" stroke-width="4"/>
    ${[[56, 106], [106, 156], [156, 206], [206, 256], [256, 300]].map(([a, b]) => `<rect x="190" y="${a + 12}" width="40" height="${b - a - 26}" fill="#cfe6f2" stroke-width="3"/><rect x="290" y="${a + 12}" width="40" height="${b - a - 26}" fill="#cfe6f2" stroke-width="3"/>`).join('')}
    <g transform="translate(260 156) scale(0.5)">${p.person(0, 0, 1, '#4e8a4a')}</g>
    <g transform="translate(250 300) scale(0.5)">${p.person(0, 0, 1, '#f28a2a')}</g>
    <rect x="160" y="48" width="330" height="10" fill="#c8c0b0"/>
    <g stroke-width="3"><circle cx="196" cy="38" r="12" fill="#5a9a3a"/><circle cx="216" cy="34" r="14" fill="#4e8a4a"/><circle cx="300" cy="36" r="12" fill="#5a9a3a"/><circle cx="440" cy="36" r="12" fill="#4e8a4a"/><circle cx="460" cy="40" r="10" fill="#5a9a3a"/></g>
    <path d="M330 48 v-12 h44 v12 M330 40 h44" fill="none" stroke-width="3"/>`, blue],
};
