// Keksinnöt 1800-luvulla (hist_7_71 – hist_7_87)
import * as p from './svg-parts.mjs';

const night = { sky: ['#3a4a6a', '#141a28'] };
const indoor = { sky: ['#f0dcb0', '#b88a52'] };
const dark = { sky: ['#4a3a2a', '#1a120a'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const grey = { sky: ['#cfcabe', '#8a857a'] };
const dusk = { sky: ['#f6d6a0', '#c07a4a'] };

const wheel = (cx, cy, r, fill = '#3a2514') =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="5" fill="${fill}"/>
   ${[0, 45, 90, 135].map((d) => `<path d="M${cx} ${cy - r} V${cy + r}" stroke-width="2" transform="rotate(${d} ${cx} ${cy})"/>`).join('')}`;
const table = (x, y, w, h = 14) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#wood)"/><path d="M${x + 14} ${y + h} V${y + h + 60} M${x + w - 14} ${y + h} V${y + h + 60}" stroke-width="8"/>`;
const waves = (x, y, n = 3, color = '#f2c14e') =>
  Array.from({ length: n }, (_, i) => `<path d="M${x - 20 - i * 18} ${y - 20 - i * 18} a${28 + i * 25} ${28 + i * 25} 0 0 1 ${2 * (20 + i * 18)} 0" fill="none" stroke="${color}" stroke-width="5"/>`).join('');

export default {
  // Sähkömagneettinen induktio: hevosenkenkämagneetti, kuparikela ja värähtelevä mittarin neula
  hist_7_71: [`
    ${p.floor('#6b4a2a', 280)}
    ${table(90, 266, 460)}
    <path d="M150 266 V180 Q150 120 210 120 Q270 120 270 180 V266 H240 V180 Q240 150 210 150 Q180 150 180 180 V266 Z" fill="#b03a2e"/>
    <rect x="150" y="236" width="30" height="30" fill="url(#metal)"/><rect x="240" y="236" width="30" height="30" fill="url(#metal)"/>
    <rect x="300" y="200" width="90" height="66" rx="10" fill="#c98a3c"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${308 + i * 14} 200 V266" stroke="#7a4a1c" stroke-width="3"/>`).join('')}
    <path d="M390 230 Q420 230 440 250 M300 230 Q285 230 285 250" fill="none" stroke="#c98a3c" stroke-width="4"/>
    <circle cx="480" cy="210" r="50" fill="#f2e6cc"/><path d="M445 210 A35 35 0 0 1 515 210" fill="none" stroke="#7a5a3a" stroke-width="3"/>
    <path d="M480 220 L500 180" stroke="#b03a2e" stroke-width="4"/><circle cx="480" cy="220" r="5" fill="#2b1a0c"/>
    <path d="M285 140 l10 -20 l6 14 l10 -22 M405 150 l-10 -18 l-4 14 l-12 -18" fill="none" stroke="#f2c14e" stroke-width="4"/>`, indoor],

  // Lennätin: messinkinen lennätinavain pöydällä, langat kulkevat ikkunasta pylväiden kautta kauas
  hist_7_72: [`
    ${p.floor('#5a3a1a', 280)}
    <rect x="360" y="50" width="220" height="160" fill="#a9cde0"/>
    <path d="M360 170 Q470 150 580 165 V210 H360 Z" fill="#6a8a4a"/>
    ${[400, 470, 540].map((x, i) => `<path d="M${x} ${180 - i * 6} V${110 + i * 6} M${x - 12} ${116 + i * 6} H${x + 12}" stroke-width="4"/>`).join('')}
    <path d="M360 118 L400 116 L470 122 L540 128 L580 130" fill="none" stroke-width="2"/>
    <rect x="360" y="50" width="220" height="160" fill="none" stroke-width="8"/><path d="M470 50 V210" stroke-width="6"/>
    ${table(60, 266, 520)}
    <rect x="130" y="236" width="200" height="30" rx="6" fill="url(#wood)"/>
    <path d="M160 222 L300 210 L300 222 L160 232 Z" fill="url(#bronze)"/>
    <circle cx="300" cy="208" r="16" fill="#2b2b2b"/><rect x="226" y="222" width="14" height="14" fill="url(#bronze)"/>
    <path d="M150 250 Q100 240 120 160 Q140 120 360 118" fill="none" stroke="#7a4a1c" stroke-width="3"/>`, indoor],

  // Kumin vulkanointi: kumilevy kuumenee padassa liedellä, vieressä keltaista rikkiä kulhossa
  hist_7_73: [`
    ${p.floor('#6b4a2a', 280)}
    <rect x="130" y="190" width="220" height="90" fill="url(#stone)"/>
    <path d="M170 280 V240 Q240 210 310 240 V280 Z" fill="#2b1a0c"/>
    <path d="M195 280 Q205 245 225 262 Q235 230 250 262 Q265 240 280 280 Z" fill="#f08a2e"/>
    <path d="M160 190 V140 Q240 155 320 140 V190 Z" fill="#3a3a3a"/>
    <ellipse cx="240" cy="140" rx="80" ry="16" fill="#5a5a5a"/>
    <path d="M180 140 Q210 120 240 136 Q270 120 300 140" fill="#4a3a2a"/>
    <path d="M210 110 q-10 -20 6 -36 M250 104 q-12 -20 4 -38" fill="none" stroke="#efe6d2" stroke-width="5"/>
    ${table(390, 220, 200)}
    <path d="M420 220 Q450 250 490 220 Z" fill="#8a6a4a"/>
    <path d="M425 220 Q445 190 465 206 Q480 192 488 220 Z" fill="#f2d64e"/>
    <path d="M510 220 L520 180 H580 L570 220 Z" fill="#4a3a2a"/>`, indoor],

  // Postimerkki: kirjekuoria, joiden kulmassa pieni merkki, ja punainen postilaatikko
  hist_7_74: [`
    ${p.floor('#8a6a4a', 285)}
    <path d="M440 285 V160 Q440 120 490 120 Q540 120 540 160 V285 Z" fill="#b03a2e"/>
    <rect x="455" y="160" width="70" height="12" rx="6" fill="#2b1a0c"/>
    <rect x="470" y="200" width="40" height="30" fill="#f2c14e"/>
    <g transform="rotate(-8 240 200)"><rect x="110" y="130" width="250" height="150" fill="#f7eed8"/>
      <path d="M110 130 L235 215 L360 130" fill="none" stroke-width="3"/>
      <rect x="300" y="142" width="44" height="52" fill="#2b2b2b"/><rect x="306" y="148" width="32" height="40" fill="#5a5a5a" stroke="none"/>
      <path d="M150 240 h120 M150 258 h90" stroke="#7a5a3a" stroke-width="3"/></g>
    <g transform="rotate(10 180 120)"><rect x="90" y="70" width="170" height="100" fill="#efe2c4"/>
      <rect x="216" y="80" width="32" height="38" fill="#b03a2e"/><path d="M90 70 L175 125 L260 70" fill="none" stroke-width="3"/></g>`, indoor],

  // Nukutus: potilas nukkuu leikkauspöydällä, vieressä lasipullo ja hengitysmaski
  hist_7_75: [`
    ${p.floor('#7a6a5a', 285)}
    <path d="M60 60 H580" stroke-width="3"/><path d="M320 60 V90" stroke-width="3"/><path d="M290 90 H350 L335 110 H305 Z" fill="#c98a3c"/>
    <rect x="120" y="200" width="320" height="22" fill="url(#wood)"/><path d="M140 222 V285 M420 222 V285" stroke-width="10"/>
    <path d="M150 200 Q150 175 190 175 H400 Q430 175 430 200 Z" fill="#f2e6cc"/>
    <circle cx="170" cy="172" r="22" fill="#e8b98a"/><path d="M158 170 q6 4 10 0 M174 170 q6 4 10 0" fill="none" stroke-width="3"/>
    <path d="M192 168 q10 -6 18 2 L200 186 Z" fill="#fbf6ea"/>
    <path d="M210 176 Q260 140 300 150 Q330 160 470 180" fill="none" stroke="#7a5a3a" stroke-width="4"/>
    ${table(460, 226, 120, 12)}
    <path d="M490 226 V196 Q490 176 505 172 V156 H525 V172 Q540 176 540 196 V226 Z" fill="#9ec3d8" opacity="0.9"/>
    <rect x="502" y="146" width="26" height="12" fill="#7a4a1c"/>`, indoor],

  // Turvahissi: rakennuksen kehikossa hissikori, jonka turvasalvat tarttuvat hammastettuihin kiskoihin köyden katkettua
  hist_7_76: [`
    ${p.floor('#7a6a5a', 300)}
    <path d="M200 300 V40 M440 300 V40 M200 40 H440" stroke-width="10" stroke="#5a3a2a"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M206 ${60 + i * 20} l12 10 l-12 10 M434 ${60 + i * 20} l-12 10 l12 10" fill="none" stroke-width="3"/>`).join('')}
    <rect x="290" y="40" width="60" height="22" fill="url(#wood)"/>
    <path d="M320 62 V100 M318 110 l4 10 l-4 10" stroke-width="4"/>
    <rect x="240" y="160" width="160" height="110" fill="url(#wood)"/>
    <path d="M240 160 H400 M260 160 V270 M380 160 V270" stroke-width="5"/>
    <path d="M240 168 L212 150 M400 168 L428 150" stroke="#2b2b2b" stroke-width="8"/>
    <rect x="290" y="190" width="60" height="80" fill="#c98a3c"/>
    <path d="M320 160 V140 M308 150 q12 -10 24 0" fill="none" stroke-width="4"/>
    ${p.person(110, 300, 0.9, '#3a4a6a')}${p.person(540, 300, 0.9, '#7a3a2a', '#e8b98a', true)}`, grey],

  // Paperitehdas: koskenrannalla tehdas, josta tulee suuri paperirulla ja pino sanomalehtiä
  hist_7_77: [`
    ${p.ground()}
    <path d="M0 290 Q100 270 200 290 T400 285 T640 290 V360 H0 Z" fill="#4f86a6"/>
    <path d="M60 300 q20 -8 40 0 M240 315 q20 -8 40 0 M440 305 q20 -8 40 0" fill="none" stroke="#cfe6f2" stroke-width="3"/>
    <rect x="80" y="130" width="230" height="140" fill="#9a4a32"/><path d="M70 130 L195 80 L320 130 Z" fill="#6a2a1a"/>
    <rect x="260" y="50" width="28" height="80" fill="#7a3a2a"/>
    ${[110, 170, 230].map((x) => `<rect x="${x}" y="170" width="30" height="40" fill="#f2c14e"/>`).join('')}
    <g transform="translate(450 230)"><rect x="-80" y="-50" width="140" height="100" fill="#f7f2e4"/>
      <ellipse cx="-80" cy="0" rx="22" ry="50" fill="#e8dfca"/><ellipse cx="-80" cy="0" rx="8" ry="18" fill="#8a5a2b"/>
      <ellipse cx="60" cy="0" rx="22" ry="50" fill="#f7f2e4"/></g>
    ${[0, 1, 2].map((i) => `<rect x="${530 - i * 4}" y="${180 - i * 14}" width="70" height="14" fill="#efe6d2"/>`).join('')}`, blue],

  // Pastörointi: maitopullot kuumenevat vesiastiassa, vieressä joutsenkaulapullo ja mikroskooppi
  hist_7_78: [`
    ${p.floor('#6b4a2a', 280)}
    ${table(60, 250, 520)}
    <rect x="90" y="170" width="200" height="80" fill="url(#metal)"/>
    <path d="M90 190 H290" stroke="#4f86a6" stroke-width="4"/>
    ${[120, 170, 220, 260].map((x) => `<path d="M${x - 14} 200 V150 Q${x - 14} 136 ${x - 6} 130 V110 H${x + 6} V130 Q${x + 14} 136 ${x + 14} 150 V200 Z" fill="#fbf6ea"/>`).join('')}
    <path d="M140 100 q-8 -16 4 -30 M220 100 q-8 -16 4 -30" fill="none" stroke="#efe6d2" stroke-width="4"/>
    <circle cx="370" cy="214" r="34" fill="#e6c47a" opacity="0.9"/><path d="M370 180 V150 Q370 120 400 120 Q430 120 430 150 Q430 170 450 170" fill="none" stroke="#9ec3d8" stroke-width="10"/>
    <path d="M370 180 V150 Q370 120 400 120 Q430 120 430 150 Q430 170 450 170" fill="none" stroke="#2b1a0c" stroke-width="2"/>
    <path d="M500 250 h70 M535 250 V220 M520 220 L560 120 M510 140 L560 110 L566 128 L516 156 Z" fill="url(#bronze)" stroke-width="5"/>
    <rect x="508" y="200" width="54" height="8" fill="#2b2b2b"/>`, indoor],

  // Räjäytystyö: rautatietunnelin suuaukko kalliossa, kiskot ja kivikärry
  hist_7_79: [`
    <path d="M0 360 V140 Q120 60 260 90 Q380 40 500 100 Q600 110 640 150 V360 Z" fill="url(#stone)"/>
    <path d="M220 300 V210 Q320 120 420 210 V300 Z" fill="#1a120a"/>
    <path d="M200 300 V205 Q320 100 440 205 V300" fill="none" stroke-width="8" stroke="#5a3a2a"/>
    <path d="M0 300 H640 V360 H0 Z" fill="#8a6a4a"/>
    <path d="M260 300 L150 360 M380 300 L490 360" stroke-width="6"/>
    ${[310, 325, 342].map((y, i) => `<path d="M${245 - i * 30} ${y} H${395 + i * 30}" stroke="#5a3a2a" stroke-width="6"/>`).join('')}
    <path d="M460 270 H580 L565 300 H475 Z" fill="url(#wood)"/>${[490, 550].map((x) => `<circle cx="${x}" cy="302" r="10" fill="#3a3a3a"/>`).join('')}
    <circle cx="490" cy="262" r="14" fill="#9a958a"/><circle cx="520" cy="258" r="16" fill="#7d776b"/><circle cx="552" cy="264" r="12" fill="#b9b3a6"/>
    <path d="M90 240 l-30 60 M80 232 h24" stroke-width="6"/>`, grey],

  // Jaksollinen järjestelmä: värikkäiden ruutujen taulukko aukkoineen ja kemian kolvit
  hist_7_80: [`
    ${p.floor('#5a3a1a', 290)}
    <rect x="70" y="40" width="500" height="210" fill="#efe6d2"/>
    ${Array.from({ length: 7 }, (_, r) => Array.from({ length: 12 }, (_, c) => {
      if (r === 0 && c > 0 && c < 11) return '';
      if ((r === 1 || r === 2) && c > 1 && c < 7) return '';
      if ((r === 3 && c === 5) || (r === 4 && c === 8) || (r === 2 && c === 10)) return `<rect x="${92 + c * 38}" y="${56 + r * 26}" width="34" height="22" fill="none" stroke-dasharray="4 4" stroke-width="2"/>`;
      const col = ['#d98a6a', '#e6c47a', '#9ec3a0', '#9ec3d8', '#c8a0c8'][(c + (r > 3 ? 2 : 0)) % 5];
      return `<rect x="${92 + c * 38}" y="${56 + r * 26}" width="34" height="22" fill="${col}" stroke-width="2"/>`;
    }).join('')).join('')}
    <path d="M110 290 L130 250 V230 H146 V250 L166 290 Z" fill="#9ec3a0"/>
    <path d="M490 290 V250 Q490 236 504 236 V222 H518 V236 Q532 236 532 250 V290 Z" fill="#c8a0c8"/>`, indoor],

  // Fonografi: kammella pyöritettävä lieriö ja suuri äänitorvi, ilmassa nuotteja
  hist_7_81: [`
    ${p.floor('#6b4a2a', 280)}
    ${table(110, 250, 420)}
    <rect x="180" y="206" width="250" height="44" fill="url(#wood)"/>
    <rect x="220" y="160" width="150" height="46" rx="20" fill="url(#bronze)"/>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${238 + i * 18} 164 V202" stroke="#7a4a1c" stroke-width="2"/>`).join('')}
    <path d="M370 183 H400 V230 M400 230 h24" fill="none" stroke-width="6"/><circle cx="424" cy="230" r="8" fill="#2b1a0c"/>
    <path d="M250 160 L270 120 L320 70 Q360 20 430 40 Q400 90 340 110 L290 136 Z" fill="url(#metal)"/>
    <ellipse cx="400" cy="68" rx="26" ry="46" transform="rotate(40 400 68)" fill="#5b666d"/>
    <path d="M500 90 v-36 l20 -6 v36" fill="none" stroke-width="4"/><circle cx="494" cy="92" r="7" fill="#2b1a0c"/><circle cx="514" cy="86" r="7" fill="#2b1a0c"/>
    <path d="M140 110 v-34" stroke-width="4"/><circle cx="134" cy="112" r="7" fill="#2b1a0c"/><path d="M140 76 q10 6 14 18" fill="none" stroke-width="4"/>`, indoor],

  // Ensimmäinen sähkövalo tehtaassa: punatiilinen tehdas kosken rannalla, ikkunoissa kirkas valo talvi-illassa
  hist_7_82: [`
    ${p.snow()}
    <path d="M380 360 Q420 300 400 262 Q460 250 520 262 Q500 310 540 360 Z" fill="#4f86a6"/>
    <path d="M420 290 q15 -8 30 0 M450 320 q15 -8 30 0 M470 280 q15 -8 30 0" fill="none" stroke="#eef2f5" stroke-width="4"/>
    <rect x="70" y="120" width="320" height="150" fill="#a8402e"/>
    <path d="M70 120 V105 H390 V120" fill="#8a3020"/>
    <rect x="320" y="40" width="34" height="80" fill="#8a3020"/>
    ${Array.from({ length: 2 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${90 + c * 50}" y="${140 + r * 60}" width="30" height="40" rx="12" fill="#ffe680"/>`).join('')).join('')}
    <g fill="#ffe680" stroke="none" opacity="0.35">${[140, 240].map((y) => `<rect x="80" y="${y - 6}" width="300" height="52" rx="20"/>`).join('')}</g>
    <path d="M560 70 V150 M542 150 h36" stroke-width="4"/><path d="M548 170 Q548 150 560 150 Q572 150 572 170 Q572 184 566 190 H554 Q548 184 548 170 Z" fill="#ffe680"/>
    ${p.tree(600, 280, 0.6, '#3e5a2a')}`, night],

  // Ensimmäinen bensiiniauto: kolmipyöräinen moottorivaunu, isot pinnapyörät ja ohjausvipu
  hist_7_83: [`
    ${p.ground()}
    <path d="M0 300 Q320 280 640 300 V330 Q320 312 0 330 Z" fill="#c9a86a" stroke="none"/>
    ${wheel(200, 250, 50)}${wheel(440, 250, 50)}${wheel(420, 270, 30)}
    <path d="M190 220 H460 L470 200 H230 Z" fill="#2b2b2b"/>
    <path d="M230 200 Q240 150 300 150 H360 Q370 170 360 200 Z" fill="#7a2a1a"/>
    <path d="M300 150 V120 Q330 112 360 120 V150" fill="none" stroke-width="5"/>
    <path d="M440 200 L470 130 M455 130 h30" stroke-width="6"/>
    <rect x="160" y="190" width="60" height="30" fill="url(#bronze)"/><circle cx="180" cy="205" r="18" fill="url(#metal)"/>
    <path d="M140 200 q-14 -14 -6 -30 q-16 -6 -10 -24" fill="none" stroke="#9a958a" stroke-width="5"/>
    ${p.tree(80, 270, 0.8)}${p.cloud(470, 70, 1.1)}`, blue],

  // Rautatorni: ristikkorakenteinen korkea torni kaupungin kattojen yllä
  hist_7_84: [`
    ${p.ground('#9a8a6a')}
    ${p.house(40, 285, 70, 60, '#e4d8bd', '#5a6a7a')}${p.house(130, 290, 60, 50, '#d9ccae', '#5a6a7a')}
    ${p.house(450, 290, 60, 50, '#d9ccae', '#5a6a7a')}${p.house(530, 285, 70, 60, '#e4d8bd', '#5a6a7a')}
    <path d="M230 290 Q260 210 296 150 L310 40 H330 L344 150 Q380 210 410 290 H370 Q350 240 320 236 Q290 240 270 290 Z" fill="#7a5a3a"/>
    <path d="M264 220 H376 M290 170 H350 M300 120 H340 M306 80 H334" stroke-width="5"/>
    <path d="M250 250 L300 175 L340 250 M390 250 L340 175 L300 250 M298 160 L330 100 M342 160 L310 100" fill="none" stroke="#c9a15a" stroke-width="2"/>
    <path d="M320 40 V20" stroke-width="4"/>
    ${p.cloud(80, 90, 0.9)}${p.cloud(470, 70, 1)}`, blue],

  // Elokuvanäytös: projektori heijastaa valokeilan kankaalle, jossa juna saapuu asemalle; katsojien siluetit edessä
  hist_7_85: [`
    ${p.floor('#3a2514', 290)}
    <rect x="300" y="40" width="300" height="180" fill="#efe6d2"/>
    <path d="M120 150 L300 40 L300 220 Z" fill="#fff3c4" stroke="none" opacity="0.35"/>
    <path d="M330 200 H590" stroke="#7a776b" stroke-width="4"/>
    <path d="M400 200 L370 110 H420 V90 H440 V110 H470 L500 120 V200 Z" fill="#4a4a4a"/>
    <circle cx="440" cy="150" r="22" fill="#7d776b"/>${[400, 450, 490].map((x) => `<circle cx="${x}" cy="198" r="10" fill="#2b2b2b"/>`).join('')}
    <path d="M430 88 q-10 -20 10 -30 q-4 -14 14 -18" fill="none" stroke="#bdb8ab" stroke-width="6"/>
    <rect x="60" y="130" width="70" height="50" rx="6" fill="url(#bronze)"/><circle cx="80" cy="120" r="16" fill="#5a3a2a"/><circle cx="114" cy="120" r="16" fill="#5a3a2a"/>
    <rect x="130" y="145" width="16" height="20" fill="url(#metal)"/><path d="M75 180 L60 250 M115 180 L130 250 M95 180 V250" stroke-width="5"/>
    ${Array.from({ length: 8 }, (_, i) => `<circle cx="${190 + i * 56}" cy="${262 + (i % 2) * 8}" r="16" fill="#1a120a" stroke="none"/><path d="M${166 + i * 56} 300 Q${190 + i * 56} ${262 + (i % 2) * 8} ${214 + i * 56} 300 Z" fill="#1a120a" stroke="none"/>`).join('')}`, dark],

  // Uudet säteet: hohtava tyhjiöputki ja varjokuva käden luista, sormessa sormus
  hist_7_86: [`
    ${p.floor('#3a2a1a', 290)}
    ${table(60, 250, 230)}
    <ellipse cx="170" cy="170" rx="80" ry="40" fill="#bfe0c8" opacity="0.8"/>
    <path d="M90 170 H60 M250 170 H280" stroke-width="6"/>
    <circle cx="170" cy="170" r="20" fill="#7affa0" stroke="none" opacity="0.6"/>
    <path d="M170 210 V250" stroke-width="6"/>
    <rect x="340" y="40" width="240" height="240" rx="8" fill="#1e2a2a"/>
    <g stroke="#e8f4ea" stroke-width="10" fill="none">
      <path d="M460 260 V200"/><path d="M440 200 L400 120 M452 196 L436 80 M466 196 L476 70 M478 200 L512 92 M486 210 L545 170"/>
      <path d="M440 210 Q460 190 486 210 Q486 240 470 250 H450 Q436 240 440 210 Z"/></g>
    <ellipse cx="444" cy="118" rx="10" ry="6" fill="#f2c14e" transform="rotate(-20 444 118)"/>`, dark],

  // Langaton lennätin: korkea antennimasto rannikolla, laiva merellä ja radioaallot ilmassa
  hist_7_87: [`
    ${p.sea(240, '#2f5d8a')}
    <path d="M0 230 Q60 200 140 215 Q200 230 230 360 H0 Z" fill="#6a8a4a"/>
    <path d="M110 220 L130 40 L150 220 Z" fill="none" stroke-width="5"/>
    ${[80, 120, 160, 200].map((y) => `<path d="M${130 - (y - 40) / 9} ${y} H${130 + (y - 40) / 9}" stroke-width="3"/>`).join('')}
    <rect x="70" y="190" width="50" height="34" fill="#c69a5f"/><path d="M66 190 L95 172 L124 190 Z" fill="#7a3a2a"/>
    ${waves(130, 60, 3)}
    <g transform="translate(470 270) scale(0.8)"><path d="M-120 -20 H120 L100 20 H-100 Z" fill="#3a3a3a"/>
      <rect x="-60" y="-50" width="100" height="30" fill="#f2e6cc"/><rect x="-30" y="-90" width="22" height="40" fill="#b03a2e"/>
      <path d="M-90 -20 V-140 M80 -20 V-130 M-90 -140 L80 -130" stroke-width="4"/></g>
    ${waves(470, 150, 2)}`, dusk],
};
