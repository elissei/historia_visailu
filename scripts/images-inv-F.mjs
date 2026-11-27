// Keksinnöt 9. luokka, osa F: digiaika 1980-luvulta nykypäivään (hist_9_78 – hist_9_94)
import * as p from './svg-parts.mjs';
import { stars } from './images-9.mjs';

const night = { sky: ['#3a4a6a', '#141a28'] };
const space = { sky: ['#2a2f4a', '#07080f'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const lab = { sky: ['#eef1ea', '#b9c4b4'] };
const room = { sky: ['#f3e3bf', '#c9a46a'] };
const dusk = { sky: ['#f2c48a', '#a8603a'] };

// Pöytätietokone: näyttö, jalka ja näppäimistö (näytön sisältö annetaan parametrina)
const monitor = (x, y, s = 1, screen = '') =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-80" y="-150" width="160" height="110" rx="8" fill="#d8d2c2"/>
    <rect x="-68" y="-138" width="136" height="86" rx="4" fill="#1e2a24"/>
    <path d="M-16 -40 L-24 -16 H24 L16 -40 Z" fill="#c8c2b2"/>
    <rect x="-90" y="-10" width="180" height="16" rx="4" fill="#d8d2c2"/>
    <g transform="translate(0 -95)">${screen}</g>
  </g>`;
// Kännykkä: runko ja näyttö (näytön sisältö annetaan parametrina, origo näytön keskellä)
const phone = (x, y, w, h, screen = '', body = '#2e3236') =>
  `<g transform="translate(${x} ${y})">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${w * 0.14}" fill="${body}"/>
    <rect x="${-w / 2 + 10}" y="${-h / 2 + 22}" width="${w - 20}" height="${h - 44}" rx="4" fill="#cfe6f2"/>
    ${screen}
  </g>`;
// Pöytä
const desk = (y = 280) =>
  `${p.floor('#6b4a2a', y + 20)}<rect x="40" y="${y}" width="560" height="22" fill="url(#wood)"/>`;

export default {
  // Hopeinen digitaalilevy, jonka pintaan osuu punainen laservalo
  hist_9_78: [`
    ${desk(285)}
    <circle cx="320" cy="160" r="115" fill="url(#metal)"/>
    <path d="M230 90 Q320 40 410 110" fill="none" stroke="#f2a6c8" stroke-width="10" opacity="0.7"/>
    <path d="M222 120 Q320 60 420 140" fill="none" stroke="#a6d8f2" stroke-width="10" opacity="0.7"/>
    <path d="M230 230 Q320 280 410 210" fill="none" stroke="#f2e6a6" stroke-width="10" opacity="0.7"/>
    <circle cx="320" cy="160" r="34" fill="#e8edf0"/><circle cx="320" cy="160" r="14" fill="#cfc3a6"/>
    <rect x="500" y="250" width="70" height="35" rx="4" fill="#3a3a3a"/>
    <path d="M520 250 L395 210" stroke="#ff3a2a" stroke-width="5"/><circle cx="395" cy="210" r="7" fill="#ff8a6a" stroke="none"/>`, room],

  // Värikkäät palikat putoavat ruudukkoon pelikoneen näytöllä
  hist_9_79: [`
    ${desk(295)}
    <rect x="200" y="30" width="240" height="265" rx="14" fill="#8a8f86"/>
    <rect x="230" y="50" width="180" height="200" fill="#1e2a24"/>
    ${[[0, 7, '#d8443a'], [1, 7, '#d8443a'], [2, 7, '#3a8ad8'], [3, 7, '#3a8ad8'], [4, 7, '#3a8ad8'], [5, 7, '#f2c14e'], [0, 6, '#5ab04a'], [1, 6, '#5ab04a'], [4, 6, '#f2c14e'], [5, 6, '#f2c14e'], [3, 6, '#3a8ad8'], [0, 5, '#5ab04a']]
      .map(([c, r, f]) => `<rect x="${236 + c * 28}" y="${52 + r * 24}" width="26" height="22" fill="${f}" stroke-width="2"/>`).join('')}
    ${[[2, 1], [3, 1], [4, 1], [3, 2]].map(([c, r]) => `<rect x="${236 + c * 28}" y="${52 + r * 24}" width="26" height="22" fill="#a65ad8" stroke-width="2"/>`).join('')}
    <path d="M320 128 v16 M312 138 l8 8 l8 -8" stroke="#f7f7f2" stroke-width="3" fill="none"/>
    <path d="M250 270 h30 M265 258 v24" stroke-width="7"/><circle cx="370" cy="270" r="10" fill="#b03a2e"/><circle cx="400" cy="262" r="10" fill="#b03a2e"/>`, room],

  // Kaksi tietokonetta keskustelee: puhekuplat kulkevat verkkojohtoa pitkin
  hist_9_80: [`
    ${desk(280)}
    ${monitor(160, 280, 0.9, `<path d="M-50 -24 h70 M-50 -8 h50 M-50 8 h80 M-50 24 h40" stroke="#7ad87a" stroke-width="4"/>`)}
    ${monitor(480, 280, 0.9, `<path d="M-50 -24 h60 M-50 -8 h80 M-50 8 h40 M-50 24 h66" stroke="#7ad87a" stroke-width="4"/>`)}
    <path d="M230 270 Q320 240 410 270" fill="none" stroke-width="4" stroke-dasharray="10 8"/>
    <path d="M250 60 h110 a14 14 0 0 1 14 14 v34 a14 14 0 0 1 -14 14 h-80 l-20 18 v-18 h-10 a14 14 0 0 1 -14 -14 v-34 a14 14 0 0 1 14 -14 Z" fill="#fbf6ea"/>
    <path d="M300 150 h100 a14 14 0 0 1 14 14 v28 a14 14 0 0 1 -14 14 h-10 v16 l-18 -16 h-72 a14 14 0 0 1 -14 -14 v-28 a14 14 0 0 1 14 -14 Z" fill="#f2d68a"/>
    <path d="M262 82 h80 M262 100 h56 M314 172 h80 M314 188 h50" stroke="#7a5a3a" stroke-width="4"/>`, night],

  // Pitkä putkiteleskooppi aurinkopaneeleineen kiertää maapalloa, taustalla galaksi
  hist_9_81: [`
    ${stars(50, 320)}
    <path d="M-40 380 Q120 250 300 380 Z" fill="#3f7fb6"/><path d="M40 350 Q90 320 150 335 Q120 360 60 362 Z" fill="#4e7a3a"/>
    <g transform="translate(520 90) rotate(-20)" stroke="none"><ellipse rx="60" ry="18" fill="#c8a8e8" opacity="0.5"/><ellipse rx="30" ry="9" fill="#f2e6f8" opacity="0.8"/><circle r="6" fill="#fff"/></g>
    <g transform="translate(340 170) rotate(-15)">
      <rect x="-50" y="-60" width="34" height="120" fill="#2f4a8a"/><path d="M-50 -30 h34 M-50 0 h34 M-50 30 h34" stroke-width="2"/>
      <rect x="16" y="-60" width="34" height="120" fill="#2f4a8a"/><path d="M16 -30 h34 M16 0 h34 M16 30 h34" stroke-width="2"/>
      <rect x="-130" y="-26" width="230" height="52" rx="6" fill="url(#metal)"/>
      <rect x="100" y="-30" width="30" height="60" fill="#c8c8c0"/>
      <ellipse cx="-130" cy="0" rx="10" ry="26" fill="#1e2a24"/>
    </g>`, space],

  // Varhainen matkapuhelin antenneineen, signaaliaallot lähtevät kohti mastoa
  hist_9_82: [`
    ${p.snow()}
    ${p.tree(70, 290, 0.8)}${p.tree(130, 280, 0.6)}
    <g transform="translate(250 175) rotate(-10)">
      <rect x="-40" y="-110" width="80" height="210" rx="14" fill="#3a3e42"/>
      <rect x="18" y="-160" width="12" height="54" rx="5" fill="#2b2b2b"/>
      <rect x="-28" y="-90" width="56" height="44" rx="3" fill="#a8c890"/>
      <path d="M-18 -76 h30 M-18 -62 h20" stroke="#3a5a2a" stroke-width="3"/>
      ${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${-26 + c * 19}" y="${-30 + r * 24}" width="14" height="16" rx="3" fill="#c8c8c0" stroke-width="2"/>`).join('')).join('')}
    </g>
    <path d="M310 70 q14 16 0 32 M330 58 q24 28 0 56 M350 46 q34 40 0 80" fill="none" stroke="#f2c14e" stroke-width="5"/>
    <path d="M470 290 L500 90 L530 290 M480 220 H520 M488 160 H512" fill="none" stroke="#5a5a5a" stroke-width="6"/>
    <rect x="490" y="80" width="20" height="26" fill="#9aa6ad"/>`, blue],

  // Palvelinkaappien rivi ja näyttö täynnä komentorivin koodia
  hist_9_83: [`
    ${p.floor('#4a4a52', 290)}
    ${[60, 150].map((x) => `<rect x="${x}" y="70" width="80" height="220" fill="#3a3e46"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${x + 10}" y="${84 + i * 34}" width="60" height="24" fill="#5a606a" stroke-width="2"/><circle cx="${x + 60}" cy="${96 + i * 34}" r="4" fill="${i % 2 ? '#5ad85a' : '#f2c14e'}" stroke="none"/>`).join('')}`).join('')}
    <rect x="270" y="270" width="330" height="20" fill="url(#wood)"/>
    ${monitor(430, 270, 1.15, `<path d="M-54 -26 l8 6 l-8 6 M-40 -14 h34" stroke="#7ad87a" stroke-width="3" fill="none"/><path d="M-54 -2 h70 M-54 12 h40 M-54 26 h60" stroke="#7ad87a" stroke-width="3"/>`)}`, { sky: ['#5a6a7a', '#22282e'] }],

  // Ladattava akku salamamerkkeineen; johto kulkee puhelimeen ja sähköautoon
  hist_9_84: [`
    ${p.ground('#7d776b')}
    <rect x="70" y="90" width="120" height="200" rx="14" fill="#5a9a5a"/>
    <rect x="105" y="72" width="50" height="20" rx="4" fill="url(#metal)"/>
    <path d="M140 120 L100 200 H132 L118 260 L162 170 H130 Z" fill="#f2d14e"/>
    <path d="M190 200 Q240 200 250 160 M190 250 Q300 260 360 250" fill="none" stroke-width="5"/>
    ${phone(280, 140, 60, 110, `<rect x="-14" y="-20" width="28" height="40" rx="3" fill="#5ad85a" stroke-width="2"/>`)}
    <g transform="translate(470 290)"><path d="M-110 -10 V-40 Q-100 -60 -60 -64 L-30 -96 H40 L80 -64 Q110 -60 112 -40 V-10 Z" fill="#3a8ad8"/>
      <path d="M-20 -88 H34 L62 -64 H-44 Z" fill="#cfe6f2"/><circle cx="-60" cy="-10" r="20" fill="#2b2b2b"/><circle cx="60" cy="-10" r="20" fill="#2b2b2b"/>
      <circle cx="-60" cy="-10" r="8" fill="url(#metal)"/><circle cx="60" cy="-10" r="8" fill="url(#metal)"/></g>`, blue],

  // Kaksi tietokonetta, joiden välistä yhteyttä suojaa suuri riippulukko
  hist_9_85: [`
    ${desk(280)}
    ${monitor(130, 280, 0.75, `<path d="M-40 -16 h50 M-40 0 h30 M-40 16 h60" stroke="#7ad87a" stroke-width="4"/>`)}
    ${monitor(510, 280, 0.75, `<path d="M-40 -16 h60 M-40 0 h40 M-40 16 h30" stroke="#7ad87a" stroke-width="4"/>`)}
    <path d="M190 190 H450" stroke="#f2c14e" stroke-width="10" stroke-dasharray="4 14"/>
    <path d="M280 150 V115 a40 40 0 0 1 80 0 V150" fill="none" stroke="url(#metal)" stroke-width="16"/>
    <path d="M280 150 V115 a40 40 0 0 1 80 0 V150" fill="none" stroke-width="3"/>
    <rect x="260" y="150" width="120" height="96" rx="10" fill="url(#bronze)"/>
    <circle cx="320" cy="188" r="12" fill="#2b1a0c"/><path d="M320 196 v26" stroke-width="10"/>`, night],

  // Laboratorio: mikroskooppi, petrimalja ja pipetti, joka siirtää solua
  hist_9_86: [`
    ${desk(280)}
    <g transform="translate(180 280)"><rect x="-60" y="-16" width="120" height="16" rx="4" fill="#d8d2c2"/>
      <path d="M30 -16 V-150 Q30 -170 10 -170" fill="none" stroke="#d8d2c2" stroke-width="18"/>
      <rect x="-30" y="-200" width="34" height="110" rx="6" fill="#e8e8e2" transform="rotate(-20 -13 -145)"/>
      <rect x="-50" y="-70" width="90" height="10" fill="#9aa6ad"/></g>
    <ellipse cx="430" cy="262" rx="90" ry="22" fill="#cfe6f2" opacity="0.9"/>
    <circle cx="430" cy="258" r="16" fill="#f2c6a6"/><circle cx="430" cy="258" r="6" fill="#b03a6a"/>
    <path d="M480 60 L440 220" stroke="url(#metal)" stroke-width="10"/><path d="M480 60 L440 220" stroke-width="2"/>
    <rect x="474" y="30" width="24" height="40" rx="8" fill="#5a9ad8" transform="rotate(14 486 50)"/>
    <g fill="#f2c6a6" opacity="0.9"><circle cx="540" cy="110" r="26"/><circle cx="540" cy="110" r="10" fill="#b03a6a"/></g>`, lab],

  // Shakkilauta pöydällä ja vastapuolella suuri tietokonekaappi vilkkuvine valoineen
  hist_9_87: [`
    ${desk(270)}
    <g transform="translate(220 270)"><path d="M-130 0 L-100 -60 H100 L130 0 Z" fill="#e8dcc0"/>
      ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5, 6, 7].filter((c) => (r + c) % 2).map((c) => {
        const t = r / 4, t2 = (r + 1) / 4;
        const xl = (k, tt) => -130 + 30 * tt + (260 - 60 * tt) * k / 8;
        return `<path d="M${xl(c, 1 - t).toFixed(1)} ${-60 * (1 - t) + 0} L${xl(c + 1, 1 - t).toFixed(1)} ${-60 * (1 - t)} L${xl(c + 1, 1 - t2).toFixed(1)} ${-60 * (1 - t2)} L${xl(c, 1 - t2).toFixed(1)} ${-60 * (1 - t2)} Z" fill="#6b4220" stroke="none"/>`;
      }).join('')).join('')}
      <path d="M-40 -50 q-12 -6 -8 -26 q10 -10 18 0 q4 20 -10 26 Z M-52 -48 h28" fill="#f7f2e6" stroke-width="3"/>
      <path d="M40 -40 v-30 q-12 -4 -8 -16 h24 q4 12 -8 16 v30 Z" fill="#2b2b2b" stroke-width="3"/></g>
    <rect x="410" y="40" width="160" height="230" rx="6" fill="#3a3e46"/>
    ${[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2, 3, 4].map((c) => `<circle cx="${432 + c * 29}" cy="${66 + r * 22}" r="5" fill="${(r * 3 + c) % 4 ? '#5ad8f2' : '#f2c14e'}" stroke="none"/>`).join('')).join('')}
    <rect x="430" y="200" width="120" height="50" fill="#1e2a3a"/><path d="M440 216 h80 M440 232 h60" stroke="#5ad8f2" stroke-width="3"/>`, room],

  // Moduuleista koottu asema aurinkopaneeleineen Maan yllä
  hist_9_88: [`
    ${stars(50, 200)}
    <path d="M-40 380 Q320 230 680 380 Z" fill="#3f7fb6"/><path d="M90 340 Q170 310 240 330 Q200 350 120 352 Z M400 315 Q470 300 540 320 Q500 338 420 335 Z" fill="#4e7a3a"/>
    <path d="M90 130 H550" stroke="url(#metal)" stroke-width="10"/><path d="M90 130 H550" stroke-width="2"/>
    ${[100, 170, 410, 480].map((x) => `<rect x="${x}" y="56" width="56" height="64" fill="#b0802a"/><rect x="${x}" y="140" width="56" height="64" fill="#b0802a"/><path d="M${x + 28} 56 v148 M${x} 88 h56 M${x} 172 h56" stroke-width="2"/>`).join('')}
    <rect x="250" y="112" width="140" height="36" rx="10" fill="url(#metal)"/>
    <rect x="300" y="148" width="40" height="60" rx="8" fill="url(#metal)"/>
    <circle cx="320" cy="130" r="8" fill="#1e2a3a"/>`, space],

  // Kannettava tietokone, jonka näytöllä tietosanakirjan sivu; useat kynät muokkaavat sitä
  hist_9_89: [`
    ${desk(285)}
    <path d="M170 285 L200 255 H440 L470 285 Z" fill="#9aa6ad"/>
    <rect x="200" y="70" width="240" height="185" rx="8" fill="#5b666d"/>
    <rect x="212" y="82" width="216" height="160" fill="#fbf6ea"/>
    <rect x="226" y="96" width="110" height="12" fill="#3a3a3a" stroke="none"/>
    <path d="M226 124 h120 M226 140 h130 M226 156 h110 M226 172 h124 M226 188 h96 M226 204 h120 M226 220 h80" stroke="#7a7a7a" stroke-width="3"/>
    <rect x="360" y="122" width="56" height="56" fill="#cfe6f2" stroke-width="2"/><path d="M366 170 l14 -20 l10 12 l8 -8 l14 16 Z" fill="#6a8a4a" stroke="none"/>
    ${[[110, 150, -30, '#d8443a'], [540, 140, 30, '#3a8ad8'], [120, 250, -60, '#f2c14e'], [530, 240, 60, '#5ab04a']].map(([x, y, a, f]) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-8" y="-50" width="16" height="80" fill="${f}"/><path d="M-8 30 L0 48 L8 30 Z" fill="#f2d6a6"/></g>`).join('')}`, room],

  // Kiertyvä kaksoiskierre: kaksi nauhaa ja väripalkit niiden välissä
  hist_9_90: [`
    ${p.floor('#5a6a5a', 300)}
    ${Array.from({ length: 13 }, (_, i) => {
      const x = 80 + i * 40; const yA = 165 + Math.sin(i * 0.7) * 90; const yB = 165 - Math.sin(i * 0.7) * 90;
      const cols = ['#d8443a', '#3a8ad8', '#f2c14e', '#5ab04a'];
      return `<path d="M${x} ${yA.toFixed(1)} V${((yA + yB) / 2).toFixed(1)}" stroke="${cols[i % 4]}" stroke-width="10"/><path d="M${x} ${((yA + yB) / 2).toFixed(1)} V${yB.toFixed(1)}" stroke="${cols[(i + 2) % 4]}" stroke-width="10"/>`;
    }).join('')}
    <path d="${Array.from({ length: 49 }, (_, i) => `${i ? 'L' : 'M'}${(80 + i * 10).toFixed(1)} ${(165 + Math.sin(i * 0.175) * 90).toFixed(1)}`).join(' ')}" fill="none" stroke="#7a3a8a" stroke-width="10"/>
    <path d="${Array.from({ length: 49 }, (_, i) => `${i ? 'L' : 'M'}${(80 + i * 10).toFixed(1)} ${(165 - Math.sin(i * 0.175) * 90).toFixed(1)}`).join(' ')}" fill="none" stroke="#2a6a8a" stroke-width="10"/>`, lab],

  // Kuusipyöräinen tutkimusmönkijä kameramastoineen kivikkoisella aavikolla
  hist_9_91: [`
    <path d="M0 250 Q160 230 320 246 T640 240 V360 H0 Z" fill="#b8703a"/>
    <path d="M40 250 Q90 200 150 240 Z M470 244 Q530 196 600 240 Z" fill="#9a5a2e"/>
    ${[[90, 300, 14], [560, 310, 18], [500, 280, 9]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r}" fill="#8a4a26"/>`).join('')}
    <g transform="translate(320 270)">
      <rect x="-110" y="-90" width="200" height="44" rx="6" fill="#e8e2d2"/>
      <rect x="-90" y="-104" width="140" height="14" fill="#2f4a8a"/>
      <path d="M60 -90 V-160 M40 -160 H86" stroke-width="7"/><rect x="40" y="-178" width="46" height="24" rx="4" fill="#e8e2d2"/><circle cx="76" cy="-166" r="6" fill="#1e2a3a"/>
      <path d="M-100 -46 L-70 -10 M-30 -46 L-10 -10 M60 -46 L80 -10" stroke-width="6"/>
      ${[-80, 0, 80].map((cx) => `<circle cx="${cx}" cy="-4" r="22" fill="#5a5a5a"/><circle cx="${cx}" cy="-4" r="8" fill="url(#metal)"/>`).join('')}
    </g>
    <path d="M70 310 q30 -6 60 0 q30 6 60 0" fill="none" stroke="#8a4a26" stroke-width="3"/>`, dusk],

  // Kosketusnäytöllinen puhelin sovelluskuvakkeineen ja sitä napauttava sormi
  hist_9_92: [`
    ${desk(295)}
    ${phone(300, 165, 150, 270, `${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${-46 + c * 34}" y="${-90 + r * 40}" width="24" height="24" rx="6" fill="${['#d8443a', '#3a8ad8', '#f2c14e', '#5ab04a', '#a65ad8', '#f28a3a'][(r * 3 + c) % 6]}" stroke-width="2"/>`).join('')).join('')}<circle cx="0" cy="122" r="7" fill="#5a5e62"/>`, '#1e2226')}
    <path d="M500 330 L430 160 Q420 140 404 148 Q392 156 398 176 L430 260 Q400 250 396 280 L440 330 Z" fill="#e8b98a"/>
    <path d="M370 132 q-14 -14 -30 -14 M384 120 q-14 -24 -40 -28" fill="none" stroke="#f2c14e" stroke-width="4"/>`, room],

  // Puhelimen näytöllä ritsa ja puupalikoista koottu torni
  hist_9_93: [`
    ${desk(295)}
    <g transform="translate(320 165) rotate(-90)"><rect x="-110" y="-230" width="220" height="460" rx="30" fill="#1e2226"/></g>
    <rect x="110" y="75" width="420" height="180" rx="4" fill="#bfe2f2"/>
    <rect x="110" y="225" width="420" height="30" fill="#6a9a3a"/>
    <path d="M170 225 V190 M170 190 L156 160 M170 190 L184 160" fill="none" stroke="#7a4a1c" stroke-width="8"/>
    <path d="M156 162 Q166 180 184 162" fill="none" stroke="#3a2514" stroke-width="3"/>
    <circle cx="170" cy="170" r="10" fill="#d8443a"/>
    <path d="M190 160 Q260 100 330 120" fill="none" stroke="#fbf6ea" stroke-width="3" stroke-dasharray="4 10"/>
    <rect x="400" y="195" width="20" height="30" fill="url(#wood)"/><rect x="460" y="195" width="20" height="30" fill="url(#wood)"/>
    <rect x="392" y="183" width="96" height="12" fill="url(#wood)"/>
    <rect x="410" y="148" width="60" height="35" fill="#cfe6f2" stroke-width="3"/>
    <path d="M404 148 L440 120 L476 148 Z" fill="url(#stone)"/>`, room],

  // Satelliitit maapallon yllä lähettävät signaaleja puhelimeen, jonka kartalla on sijaintineula
  hist_9_94: [`
    ${p.ground()}
    ${p.cloud(250, 120, 0.7)}
    ${[[110, 70], [320, 50], [530, 80]].map(([x, y]) => `<g transform="translate(${x} ${y})"><rect x="-56" y="-10" width="36" height="20" fill="#2f4a8a"/><rect x="20" y="-10" width="36" height="20" fill="#2f4a8a"/><rect x="-18" y="-16" width="36" height="32" rx="4" fill="url(#bronze)"/></g>
      <path d="M${x} ${y + 20} L320 190" stroke="#f2c14e" stroke-width="3" stroke-dasharray="6 8"/>`).join('')}
    ${phone(320, 255, 90, 150, `<path d="M-35 -20 L35 10 M-10 -53 L10 53 M-35 30 L35 -40" stroke="#f7f7f2" stroke-width="6"/><path d="M0 0 q-16 -18 -16 -28 a16 16 0 0 1 32 0 q0 10 -16 28 Z" fill="#d8443a" stroke-width="3"/><circle cx="0" cy="-28" r="5" fill="#fbf6ea" stroke="none"/>`)}`, blue],
};
