// Keksinnöt ja innovaatiot, osa 2 / 8. luokka: 1900–1950 (hist_8_100 – hist_8_119)
import * as p from './svg-parts.mjs';
import { stars } from './images-9.mjs';

const night = { sky: ['#3a4a6a', '#141a28'] };
const indoor = { sky: ['#e8d6b0', '#b08a5a'] };
const lab = { sky: ['#dfe6e2', '#9aaba4'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const dusk = { sky: ['#f2c89a', '#7a5a7a'] };

const table = (y = 250, x = 40, w = 560) =>
  `<rect x="${x}" y="${y}" width="${w}" height="22" fill="url(#wood)"/>`;
const oldCar = (x, y, s = 1, fill = '#2f3a4a') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-62 -14 V-36 Q-60 -42 -50 -42 H-22 L-14 -68 H30 L38 -42 H54 Q62 -40 62 -30 V-14 Z" fill="${fill}"/>
   <path d="M-8 -62 H26 L32 -44 H-12 Z" fill="#9ec3d8"/><circle cx="-36" cy="-12" r="14" fill="#2b2b2b"/><circle cx="38" cy="-12" r="14" fill="#2b2b2b"/>
   <circle cx="-36" cy="-12" r="5" fill="#c8c8c8"/><circle cx="38" cy="-12" r="5" fill="#c8c8c8"/></g>`;
const lady = (x, y, s = 1, dress = '#7a4a8a', hair = '#5a3a1a') =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-26 0 L-14 -60 Q0 -68 14 -60 L26 0 Z" fill="${dress}"/>
    <circle cx="0" cy="-80" r="15" fill="#e8b98a"/>
    <path d="M-15 -82 Q-16 -100 0 -98 Q16 -100 15 -82 Q8 -92 0 -92 Q-8 -92 -15 -82 Z" fill="${hair}"/></g>`;
const brick = (x, y, n, fill, w = 26) =>
  `<g><rect x="${x}" y="${y}" width="${n * w}" height="26" rx="3" fill="${fill}"/>
   ${Array.from({ length: n }, (_, i) => `<rect x="${x + 5 + i * w}" y="${y - 8}" width="${w - 10}" height="9" rx="2" fill="${fill}"/>`).join('')}</g>`;
const virus = (x, y, r = 22, fill = '#b85a8a') =>
  `<g transform="translate(${x} ${y})">${Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5; const c = Math.cos(a), s = Math.sin(a);
    return `<path d="M${(c * r).toFixed(1)} ${(s * r).toFixed(1)} L${(c * (r + 10)).toFixed(1)} ${(s * (r + 10)).toFixed(1)}" stroke-width="3"/><circle cx="${(c * (r + 12)).toFixed(1)}" cy="${(s * (r + 12)).toFixed(1)}" r="4" fill="${fill}" stroke-width="2"/>`;
  }).join('')}<circle r="${r}" fill="${fill}"/><circle cx="${-r / 3}" cy="${-r / 3}" r="${r / 4}" fill="#e8a8c8" stroke="none"/></g>`;

export default {
  // Kauppiaan teelaatikko: pieniä narulla sidottuja kangaspussukoita, teepannu ja höyryävä kuppi
  hist_8_100: [`
    ${table(250)}
    <path d="M70 250 V160 H290 V250 Z" fill="url(#wood)"/><path d="M70 160 L100 130 H320 L290 160 Z" fill="#c69a5f"/><path d="M290 160 L320 130 V220 L290 250 Z" fill="#8a5a2b"/>
    ${[[110, 160], [160, 152], [210, 160], [255, 154], [135, 125], [190, 122], [240, 126]].map(([x, y]) =>
      `<path d="M${x - 18} ${y} Q${x - 22} ${y - 34} ${x - 8} ${y - 40} L${x + 8} ${y - 40} Q${x + 22} ${y - 34} ${x + 18} ${y} Z" fill="#f2e6cc"/><path d="M${x - 10} ${y - 38} h20" stroke="#b03a2e" stroke-width="4"/><path d="M${x - 6} ${y - 44} q6 -8 12 0" fill="none" stroke="#b03a2e" stroke-width="3"/>`).join('')}
    <path d="M360 250 Q350 180 420 172 Q490 180 480 250 Z" fill="#c8d8e8"/><path d="M400 172 q20 -20 40 0" fill="#c8d8e8"/><circle cx="420" cy="156" r="6" fill="#c8d8e8"/>
    <path d="M478 200 Q520 196 528 168" fill="none" stroke-width="7"/><path d="M362 190 Q330 200 350 230" fill="none" stroke-width="7"/>
    <path d="M505 250 L500 210 H570 L565 250 Z" fill="#f7f7f2"/><path d="M570 218 q22 4 0 24" fill="none" stroke-width="5"/>
    <ellipse cx="535" cy="210" rx="35" ry="6" fill="#b06a2a"/><ellipse cx="535" cy="252" rx="48" ry="6" fill="#f7f7f2"/>
    <path d="M522 196 q-10 -16 0 -32 M545 196 q-10 -16 0 -32" fill="none" stroke="#fbf6ea" stroke-width="3"/>
    <path d="M90 290 q20 -14 40 -4 q-20 14 -40 4 Z M150 300 q18 -16 40 -6 q-20 14 -40 6 Z" fill="#6a8a3a"/>`, indoor],

  // Pariisin katu illalla: kauppojen ikkunoiden yllä hehkuvat kaarevat värilliset valoputket
  hist_8_101: [`
    ${stars(25, 120)}
    <rect x="40" y="110" width="260" height="190" fill="#6a5a6a"/><rect x="340" y="90" width="260" height="210" fill="#5a4a5a"/>
    <path d="M30 110 L170 70 L310 110 Z M330 90 L470 50 L610 90 Z" fill="#3a2a3a"/>
    <rect x="70" y="200" width="200" height="100" fill="#f2d890"/><rect x="370" y="200" width="200" height="100" fill="#f2d890"/>
    <path d="M170 200 V300 M470 200 V300" stroke-width="5"/>
    <g fill="none" stroke-width="9" stroke-linecap="round">
      <path d="M80 170 q25 -40 50 0 t50 0 t50 0" stroke="#ff6a3a" opacity="0.35" stroke-width="20"/>
      <path d="M80 170 q25 -40 50 0 t50 0 t50 0" stroke="#ff7a4a"/>
      <path d="M380 150 Q470 110 560 150 M390 175 H550" stroke="#ff4aa0" opacity="0.35" stroke-width="20"/>
      <path d="M380 150 Q470 110 560 150 M390 175 H550" stroke="#ff6ab8"/>
    </g>
    <circle cx="470" cy="150" r="8" fill="#ffe680" stroke="none"/>
    <rect x="0" y="300" width="640" height="60" fill="#4a4048"/>
    <path d="M315 300 V200" stroke-width="6"/><circle cx="315" cy="192" r="12" fill="#ffe3a0"/>`, night],

  // Terveellinen ruoka: sitruunat, appelsiini, porkkanat ja omena pöydällä, tutkijan koeputket
  hist_8_102: [`
    ${p.floor('#7a5a3a', 270)}
    ${table(250)}
    <path d="M90 250 Q60 200 110 190 H230 Q280 200 250 250 Z" fill="#e8dcc2"/>
    <circle cx="125" cy="205" r="26" fill="#ff9a2a"/><ellipse cx="180" cy="200" rx="30" ry="22" fill="#f2d43a"/><circle cx="225" cy="210" r="24" fill="#c83a2a"/>
    <path d="M225 186 q4 -12 12 -14" fill="none" stroke-width="4"/>
    <path d="M300 245 L330 160 L348 166 Z M340 248 L380 168 L396 176 Z" fill="#ff8a2a"/>
    <path d="M330 160 l-10 -24 M330 160 l6 -26 M380 168 l-4 -26 M380 168 l14 -22" stroke="#4e8a26" stroke-width="5"/>
    <path d="M420 250 Q410 215 440 206 Q470 215 460 250 Z" fill="#6aaa3a"/>
    <rect x="490" y="150" width="90" height="14" fill="#8a5a2b"/><path d="M500 164 v86 M570 164 v86" stroke-width="5"/>
    ${[510, 535, 560].map((x, i) => `<rect x="${x - 8}" y="110" width="16" height="70" rx="8" fill="#f7f7f2"/><rect x="${x - 6}" y="${140 + i * 6}" width="12" height="${34 - i * 6}" rx="6" fill="${['#f2c14e', '#ff9a2a', '#8fca5a'][i]}" stroke="none"/>`).join('')}
    `, indoor],

  // Kiiltävät haarukat, veitset ja lusikat sekä hohtava tiskiallas vesihanoineen
  hist_8_103: [`
    ${p.floor('#8a7a6a', 280)}
    <rect x="40" y="90" width="300" height="190" fill="#e8e0d0"/>
    <path d="M70 160 H310 L295 230 H85 Z" fill="url(#metal)"/><path d="M95 172 H285 L275 218 H105 Z" fill="#c8d0d6"/>
    <path d="M190 160 V110 Q190 96 210 96 H226 V110" fill="none" stroke="url(#metal)" stroke-width="12"/>
    <path d="M190 160 V110 Q190 96 210 96 H226 V110" fill="none" stroke-width="3"/>
    <path d="M226 116 v18 M226 142 v10" stroke="#8fc8e8" stroke-width="5"/>
    <g transform="translate(400 70)">
      <path d="M20 0 v60 M10 0 v40 Q10 60 20 62 Q30 60 30 40 V0 M20 62 V200" fill="none" stroke="url(#metal)" stroke-width="10"/>
      <path d="M20 0 v60 M10 0 v40 Q10 60 20 62 Q30 60 30 40 V0 M20 62 V200" fill="none" stroke-width="2"/>
      <path d="M70 0 Q90 40 82 90 H62 Z" fill="url(#metal)"/><rect x="64" y="90" width="16" height="110" rx="6" fill="url(#metal)"/>
      <ellipse cx="140" cy="30" rx="22" ry="32" fill="url(#metal)"/><rect x="133" y="60" width="14" height="140" rx="6" fill="url(#metal)"/>
    </g>
    <g fill="#fff" stroke="none"><path d="M430 90 l4 -10 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 Z M560 120 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 Z M140 186 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 Z"/></g>`, lab],

  // Raskas pyykkipäivä: pesulauta saavissa, vaahtoa, pyykkikori ja pyykkinaru
  hist_8_104: [`
    ${p.ground()}
    <path d="M60 70 V250 M580 70 V250" stroke="url(#wood)" stroke-width="10"/><path d="M60 80 Q320 110 580 80" fill="none" stroke-width="3"/>
    ${[[110, '#f7f7f2'], [200, '#b03a2e'], [300, '#5a7aa8'], [400, '#f2c14e'], [490, '#f7f7f2']].map(([x, c], i) =>
      `<path d="M${x} ${88 + (i === 2 ? 4 : 0)} h${i % 2 ? 60 : 50} l-6 ${i % 2 ? 50 : 70} h${i % 2 ? -48 : -38} Z" fill="${c}"/>`).join('')}
    <path d="M170 300 L180 220 H340 L350 300 Z" fill="url(#metal)"/><ellipse cx="260" cy="220" rx="80" ry="12" fill="#c8e0ea"/>
    <rect x="230" y="150" width="70" height="110" rx="6" fill="url(#wood)" transform="rotate(-12 265 205)"/>
    <path d="M238 172 h52 M236 186 h52 M234 200 h52 M232 214 h52" stroke="#5a3a1a" stroke-width="3" transform="rotate(-12 265 205)"/>
    <g fill="#fbf6ea"><circle cx="200" cy="214" r="10"/><circle cx="218" cy="208" r="8"/><circle cx="320" cy="212" r="10"/><circle cx="305" cy="204" r="6"/></g>
    <path d="M410 300 L400 240 H530 L520 300 Z" fill="#c69a5f"/><path d="M400 240 h130 M405 260 h120 M410 280 h110" stroke="#8a5a2b" stroke-width="3"/>
    <path d="M420 240 q20 -30 50 -10 q30 -20 50 10 Z" fill="#f2e6cc"/>`, blue],

  // Laboratoriossa kaasupullon venttiilistä varisee valkoista jauhetta; liedellä pannu, josta muna liukuu
  hist_8_105: [`
    ${p.floor('#6b4a2a', 270)}
    ${table(250)}
    <rect x="80" y="80" width="80" height="170" rx="30" fill="url(#metal)"/><rect x="105" y="58" width="30" height="26" fill="#5b666d"/>
    <path d="M135 70 h30 v14" fill="none" stroke-width="6"/><circle cx="120" cy="56" r="10" fill="#b03a2e"/>
    <path d="M200 250 Q200 214 240 210 Q280 214 280 250 Z" fill="#fbf6ea"/>
    <g fill="#fbf6ea" stroke="none"><circle cx="170" cy="110" r="4"/><circle cx="178" cy="132" r="3"/><circle cx="190" cy="160" r="4"/><circle cx="205" cy="186" r="3"/></g>
    <rect x="350" y="200" width="230" height="50" fill="#3a3a3a"/><path d="M370 214 h50 M440 214 h50" stroke="#ff8a3a" stroke-width="4"/>
    <ellipse cx="455" cy="184" rx="80" ry="18" fill="#2f2f2f"/><ellipse cx="455" cy="180" rx="68" ry="12" fill="#4a4a4a"/>
    <path d="M535 182 L600 170" stroke-width="12"/>
    <ellipse cx="480" cy="178" rx="24" ry="8" fill="#fbf6ea"/><circle cx="484" cy="177" r="7" fill="#f2b42a"/>
    <path d="M440 176 h-30 M444 184 h-24" stroke="#fbf6ea" stroke-width="3"/>`, lab],

  // Toimistossa kaksi täsmälleen samanlaista asiakirjaa vierekkäin, kirkas valonvälähdys ja pino kopioita
  hist_8_106: [`
    ${p.floor('#6b4a2a', 280)}
    ${table(260)}
    <path d="M90 260 h50 l-16 -10 h-18 Z" fill="#3a5a3a"/><path d="M115 250 V160 L150 140" fill="none" stroke-width="5"/><path d="M130 130 L170 122 L176 160 Z" fill="#3a5a3a"/>
    ${[[180, 90], [360, 90]].map(([x, y]) => `<rect x="${x}" y="${y}" width="120" height="155" fill="#fbf6ea"/>
      <rect x="${x + 14}" y="${y + 14}" width="40" height="34" fill="#c8a878"/>
      <path d="M${x + 64} ${y + 22} h40 M${x + 64} ${y + 38} h30 M${x + 14} ${y + 66} h92 M${x + 14} ${y + 84} h80 M${x + 14} ${y + 102} h92 M${x + 14} ${y + 120} h60" stroke="#5a4a3a" stroke-width="4"/>
      <path d="M${x + 70} ${y + 136} q10 -10 20 0 t20 0" fill="none" stroke="#2f4a8a" stroke-width="3"/>`).join('')}
    <path d="M320 120 l10 22 l24 -4 l-16 18 l16 18 l-24 -4 l-10 22 l-10 -22 l-24 4 l16 -18 l-16 -18 l24 4 Z" fill="#ffe680" transform="translate(0 0) scale(0.8) translate(80 40)"/>
    <g transform="translate(500 250)">${[0, 1, 2, 3, 4].map((i) => `<rect x="${-40 + i * 2}" y="${-20 - i * 8}" width="80" height="12" fill="#fbf6ea"/>`).join('')}</g>
    `, indoor],

  // Lapsi rakentaa lattialla värikkäistä nupillisista muovipalikoista taloa
  hist_8_107: [`
    ${p.floor('#c69a5f', 260)}
    <path d="M0 260 H640" stroke-width="4"/>
    ${brick(330, 230, 4, '#c83a2a')}${brick(434, 230, 4, '#f2c14e')}
    ${brick(356, 196, 3, '#2f6ab0')}${brick(434, 196, 3, '#c83a2a')}
    ${brick(356, 162, 2, '#f7f7f2')}${brick(460, 162, 2, '#f7f7f2')}
    <rect x="408" y="162" width="52" height="26" fill="#9ec3d8"/>
    <path d="M344 154 L460 100 L576 154 Z" fill="#c83a2a"/>
    ${brick(140, 290, 2, '#4e8a26')}${brick(210, 300, 3, '#f2c14e')}${brick(560, 290, 2, '#2f6ab0')}
    <g transform="translate(200 260)">
      <path d="M-40 0 Q-50 -60 0 -70 Q50 -60 40 0 Z" fill="#3a7a8a"/>
      <circle cx="0" cy="-92" r="22" fill="#e8b98a"/><path d="M-22 -96 Q-20 -120 0 -118 Q22 -120 22 -96 Q10 -108 -22 -96 Z" fill="#c88a3a"/>
      <path d="M30 -50 Q70 -60 110 -40" fill="none" stroke="#3a7a8a" stroke-width="14"/><circle cx="114" cy="-40" r="9" fill="#e8b98a"/>
      ${brick(104, -64, 1, '#c83a2a')}
    </g>`, indoor],

  // Kahvilan pöydällä suklaalevy ruskeassa kääreessä ja kultafoliossa, pala murrettuna, kuppi kaakaota
  hist_8_108: [`
    ${p.floor('#7a5a3a', 270)}
    ${table(250)}
    <g transform="rotate(-8 300 190)">
      <rect x="170" y="140" width="260" height="110" rx="6" fill="#e8c050"/>
      <rect x="230" y="140" width="200" height="110" fill="#8a3a2a"/>
      <path d="M240 150 h180 M240 240 h180" stroke="#e8c050" stroke-width="4"/>
      <rect x="120" y="150" width="70" height="90" fill="#5a2e18"/>
      <path d="M120 180 h70 M120 210 h70 M155 150 v90" stroke="#3a1a0c" stroke-width="4"/>
    </g>
    <path d="M70 245 l20 -24 l26 6 l-6 26 Z" fill="#5a2e18"/><path d="M80 238 l18 -4" stroke="#3a1a0c" stroke-width="3"/>
    <path d="M470 250 L462 196 H550 L542 250 Z" fill="#f7f7f2"/><path d="M550 206 q24 4 0 30" fill="none" stroke-width="6"/>
    <ellipse cx="506" cy="196" rx="44" ry="7" fill="#7a4a2a"/><ellipse cx="506" cy="252" rx="58" ry="7" fill="#f7f7f2"/>
    <path d="M492 182 q-10 -16 0 -32 M518 182 q-10 -16 0 -32" fill="none" stroke="#fbf6ea" stroke-width="3"/>`, indoor],

  // Lääkäri, verta koeputkissa telineessä, verensiirtopullo letkuineen ja kaksi henkilöä
  hist_8_109: [`
    ${p.floor('#8a7a6a', 280)}
    <rect x="360" y="230" width="230" height="20" fill="#f7f7f2"/><path d="M380 250 v30 M570 250 v30" stroke-width="6"/>
    <rect x="380" y="214" width="150" height="18" rx="9" fill="#d8dcd8"/><circle cx="545" cy="214" r="16" fill="#e8b98a"/><rect x="520" y="220" width="56" height="12" rx="6" fill="#fbf6ea"/>
    <path d="M110 40 V100" stroke-width="5"/><path d="M80 40 H140" stroke-width="6"/>
    <path d="M92 60 H128 V130 Q128 150 110 150 Q92 150 92 130 Z" fill="#fbf6ea"/><path d="M94 90 H126 V130 Q126 148 110 148 Q94 148 94 130 Z" fill="#b02020" stroke="none"/>
    <path d="M110 150 Q90 300 250 296 Q420 290 420 222" fill="none" stroke="#b03a2e" stroke-width="4"/>
    <rect x="160" y="240" width="160" height="16" fill="url(#wood)"/>
    ${[185, 220, 255, 290].map((x, i) => `<rect x="${x - 10}" y="178" width="20" height="70" rx="10" fill="#f7f7f2"/><rect x="${x - 8}" y="${206 + i * 4}" width="16" height="${34 - i * 4}" rx="8" fill="${['#b02020', '#c02a2a', '#a01818', '#d03030'][i]}" stroke="none"/>`).join('')}
    <rect x="165" y="214" width="150" height="10" fill="#8a5a2b"/>
    ${p.person(585, 300, 0.95, '#f7f7f2')}
    <g transform="translate(540 110)" fill="#b02020"><path d="M0 -20 Q14 0 14 10 a14 14 0 0 1 -28 0 Q-14 0 0 -20 Z"/></g>`, lab],

  // Potilas istuu kädet ja jalka suolavesisaaveissa, johdot laitteeseen, paperinauhalle piirtyy sykekäyrä
  hist_8_110: [`
    ${p.floor('#6b4a2a', 280)}
    <rect x="70" y="170" width="90" height="10" fill="url(#wood)"/><path d="M80 180 v100 M150 180 v100" stroke-width="6"/>
    <g transform="translate(115 170)">
      <path d="M-24 0 L-16 -60 Q0 -70 16 -60 L24 0 Z" fill="#f2e6cc"/><circle cx="0" cy="-82" r="16" fill="#e8b98a"/>
      <path d="M-14 -52 L-50 -10 M14 -52 L52 -10" stroke="#e8b98a" stroke-width="9"/>
      <path d="M10 0 L40 70" stroke="#e8b98a" stroke-width="10"/>
    </g>
    <path d="M42 160 L48 200 H90 L96 160 Z M140 160 L146 200 H188 L194 160 Z M140 236 L146 280 H192 L198 236 Z" fill="url(#metal)"/>
    <path d="M44 166 h50 M142 166 h50 M142 242 h54" stroke="#8fc8e8" stroke-width="4"/>
    <path d="M94 180 Q180 120 300 150 M190 180 Q240 170 300 170 M196 260 Q250 250 300 200" fill="none" stroke="#b03a2e" stroke-width="3"/>
    <rect x="300" y="110" width="140" height="140" fill="url(#wood)"/><rect x="316" y="126" width="108" height="60" fill="#2b2b2b"/>
    <circle cx="340" cy="220" r="12" fill="url(#bronze)"/><circle cx="400" cy="220" r="12" fill="url(#bronze)"/>
    <rect x="440" y="150" width="160" height="70" fill="#fbf6ea"/><path d="M440 168 H600 M440 186 H600 M440 204 H600" stroke="#e8b0a8" stroke-width="2"/>
    <path d="M440 190 h20 l6 -6 l6 6 h10 l5 -38 l7 54 l5 -16 h18 l8 -8 l6 8 h12 l5 -38 l7 54 l5 -16 h18 l8 -8 l6 8 h12" fill="none" stroke="#b02020" stroke-width="3"/>`, lab],

  // Tutkija pöydän ääressä maailmankartan edessä; pöydällä kaksi irrallista palapelin palaa
  hist_8_111: [`
    ${p.floor('#6b4a2a', 280)}
    <rect x="60" y="40" width="380" height="200" fill="#8fbcd6"/><rect x="60" y="40" width="380" height="200" fill="none" stroke="#8a5a2b" stroke-width="10"/>
    <path d="M110 80 Q150 70 170 100 Q190 130 175 160 Q165 200 150 225 Q135 200 130 165 Q100 130 110 80 Z" fill="#8fae4a"/>
    <path d="M250 70 Q290 60 320 80 Q345 100 340 130 Q320 165 300 200 Q285 215 278 195 Q270 160 255 140 Q230 125 235 100 Q236 80 250 70 Z" fill="#c69a5f"/>
    <path d="M360 70 Q400 60 420 90 L410 120 Q380 110 365 100 Z" fill="#8fae4a"/>
    ${table(260)}
    <path d="M110 260 v-30 h20 a10 10 0 0 1 20 0 h20 v30 Z" fill="#c83a2a"/>
    <path d="M200 260 v-30 h50 v10 a10 10 0 0 0 0 20 Z" fill="#2f6ab0"/>
    ${p.person(530, 300, 1.05, '#4a5a3a')}
    <path d="M518 236 L430 170" stroke-width="6"/>`, indoor],

  // Tähtitorni yöllä: kaukoputki osoittaa pimeään, kaukana pieni himmeä täplä
  hist_8_112: [`
    ${stars(60, 260)}
    <circle cx="540" cy="80" r="7" fill="#c8b8a8" stroke-width="2"/>
    <circle cx="540" cy="80" r="20" fill="none" stroke="#ffe680" stroke-width="2" stroke-dasharray="4 6"/>
    <circle cx="120" cy="70" r="20" fill="#f2c14e"/>
    <path d="M0 300 Q320 270 640 300 V360 H0 Z" fill="#2f3a2a"/>
    <rect x="150" y="210" width="200" height="90" fill="#d8d0c0"/>
    <path d="M150 210 Q150 110 250 110 Q350 110 350 210 Z" fill="#c8c0b0"/>
    <path d="M232 112 Q250 120 270 112 L284 190 H220 Z" fill="#2b2b3a"/>
    <path d="M250 170 L400 100" stroke="url(#metal)" stroke-width="20"/><path d="M250 170 L400 100" fill="none" stroke-width="3"/>
    <rect x="236" y="250" width="28" height="50" fill="#3a2514"/>`, night],

  // Iso punainen riippusilta salmen yllä, sumua ja vuoria, laiva alla
  hist_8_113: [`
    <path d="M30 220 Q80 150 150 190 L150 260 H30 Z M490 190 Q560 140 610 200 V260 H490 Z" fill="#7a8a5a"/>
    ${p.sea(250, '#4f86a6')}
    <rect x="180" y="70" width="22" height="190" fill="#c8482a"/><rect x="440" y="70" width="22" height="190" fill="#c8482a"/>
    <path d="M176 100 h30 M176 140 h30 M176 180 h30 M436 100 h30 M436 140 h30 M436 180 h30" stroke-width="5"/>
    <path d="M40 200 H600" stroke="#c8482a" stroke-width="12"/><path d="M40 194 H600 M40 206 H600" stroke-width="3"/>
    <path d="M40 150 Q110 190 191 72 Q320 200 451 72 Q530 190 600 150" fill="none" stroke="#c8482a" stroke-width="5"/>
    ${Array.from({ length: 13 }, (_, i) => { const x = 215 + i * 17; const t = (x - 191) / 260; const y = 72 + 4 * 112 * t * (1 - t); return `<path d="M${x} ${y.toFixed(0)} V194" stroke="#c8482a" stroke-width="2"/>`; }).join('')}
    <g fill="#fbf6ea" stroke="none" opacity="0.8"><ellipse cx="120" cy="230" rx="90" ry="14"/><ellipse cx="540" cy="226" rx="80" ry="12"/></g>
    <path d="M280 290 H380 L366 310 H294 Z" fill="#3a3a3a"/><rect x="310" y="270" width="30" height="20" fill="#f2e6cc"/><rect x="320" y="256" width="10" height="14" fill="#b03a2e"/>`, blue],

  // 1930-luvun kaupungin siluetti: porrastettu art deco -pilvenpiirtäjä huipputorneineen nousee muiden yli
  hist_8_114: [`
    <rect x="40" y="220" width="80" height="100" fill="#8a7a6a"/><rect x="130" y="190" width="70" height="130" fill="#9a8a7a"/>
    <rect x="440" y="200" width="70" height="120" fill="#9a8a7a"/><rect x="520" y="230" width="80" height="90" fill="#8a7a6a"/>
    <path d="M230 320 V170 H260 V120 H280 V80 H300 V58 H310 V36 H318 V58 H328 V80 H348 V120 H368 V170 H398 V320 Z" fill="#d8ccb0"/>
    <path d="M314 36 V20" stroke-width="3"/>
    ${[250, 270, 290, 314, 338, 358, 378].map((x) => `<path d="M${x} ${x > 260 && x < 368 ? (x > 280 && x < 348 ? 90 : 130) : 180} V310" stroke="#8a7a5a" stroke-width="3"/>`).join('')}
    ${[60, 90, 150, 175, 460, 485, 540, 570].map((x, i) => [0, 1, 2].map((j) => `<rect x="${x - 6}" y="${(i < 2 || i > 5 ? 240 : 210) + j * 26}" width="12" height="14" fill="#f2d890" stroke-width="2"/>`).join('')).join('')}
    <rect x="0" y="320" width="640" height="40" fill="#5a5048"/>
    ${p.cloud(80, 90, 0.9)}${p.cloud(470, 110, 1)}
`, blue],

  // 1930-luvun ruokakauppa: täydet hyllyt, asiakas kantaa kahta raskasta täyttä koria
  hist_8_115: [`
    ${p.floor('#a08060', 280)}
    <rect x="40" y="60" width="300" height="220" fill="url(#wood)"/>
    ${[110, 170, 230].map((y) => `<rect x="40" y="${y}" width="300" height="8" fill="#5a3a1a"/>`).join('')}
    ${[0, 1, 2].map((r) => Array.from({ length: 7 }, (_, i) => `<rect x="${55 + i * 40}" y="${80 + r * 60}" width="26" height="${30}" fill="${['#c83a2a', '#f2c14e', '#4e8a26', '#f2e6cc', '#5a7aa8'][(i + r * 2) % 5]}" stroke-width="3"/>`).join('')).join('')}
    <rect x="390" y="200" width="200" height="80" fill="#8a5a2b"/><rect x="380" y="190" width="220" height="14" fill="#6b4220"/>
    ${[410, 450, 490, 530, 565].map((x, i) => `<circle cx="${x}" cy="178" r="14" fill="${['#ff9a2a', '#c83a2a', '#f2d43a', '#6aaa3a', '#c83a2a'][i]}"/>`).join('')}
    <g transform="translate(360 300)">
      ${lady(0, 0, 1.05, '#4a6a8a')}
      <path d="M-20 -55 L-48 -20 M20 -55 L48 -20" stroke="#e8b98a" stroke-width="8"/>
      <path d="M-78 -24 H-18 L-26 14 H-70 Z M18 -24 H78 L70 14 H26 Z" fill="#c69a5f"/>
      <path d="M-76 -24 q8 -18 20 -8 q10 -16 22 0 q8 -10 14 4 M20 -24 q8 -18 20 -8 q10 -16 22 0 q8 -10 14 4" fill="#f2e6cc"/>
      <path d="M-70 -46 Q-48 -70 -26 -46 M26 -46 Q48 -70 70 -46" fill="none" stroke-width="4"/>
    </g>`, indoor],

  // Suomalainen tehdas kosken rannalla: savupiippu, vesiputous, uittotukkeja joella
  hist_8_116: [`
    ${p.tree(70, 250, 1)}${p.tree(565, 250, 0.9)}${p.tree(110, 240, 0.7)}
    ${p.factory(380, 230, 0.9)}
    ${p.ground()}
    <path d="M0 290 Q160 275 320 290 T640 285 V330 H0 Z" fill="#4f86a6"/>
    <path d="M180 250 L220 292 M200 250 L240 292 M220 252 L260 294" stroke="#cfe6f2" stroke-width="5"/>
    <g fill="#fbf6ea" stroke="none"><circle cx="230" cy="296" r="8"/><circle cx="250" cy="300" r="6"/><circle cx="214" cy="300" r="6"/></g>
    ${[[340, 300], [420, 296], [470, 310]].map(([x, y]) => `<rect x="${x}" y="${y}" width="44" height="12" rx="6" fill="url(#wood)"/>`).join('')}
    ${p.cloud(120, 80, 0.8)}`, { sky: ['#e6eef2', '#9fb3c2'] }],

  // Ruuhkainen 1930-luvun katu: vanhoja autoja tiiviisti jalkakäytävän reunassa, kuljettaja etsii paikkaa
  hist_8_117: [`
    <rect x="40" y="70" width="170" height="180" fill="#b08a6a"/><rect x="220" y="100" width="200" height="150" fill="#9a7a6a"/><rect x="430" y="60" width="170" height="190" fill="#b09a7a"/>
    ${[70, 130, 250, 320, 380, 460, 530].map((x) => [0, 1].map((j) => `<rect x="${x}" y="${120 + j * 50}" width="30" height="30" fill="#f2d890" stroke-width="3"/>`).join('')).join('')}
    <rect x="0" y="250" width="640" height="16" fill="#c8c0b0"/><rect x="0" y="266" width="640" height="94" fill="#5a5450"/>
    ${oldCar(90, 266, 0.85, '#2f3a4a')}${oldCar(205, 266, 0.85, '#7a2a2a')}${oldCar(320, 266, 0.85, '#2a4a2a')}${oldCar(435, 266, 0.85, '#4a3a2a')}${oldCar(550, 266, 0.85, '#2f3a6a')}
    <path d="M40 316 h50 M160 316 h50 M280 316 h50 M400 316 h50 M520 316 h50" stroke="#f2e6cc" stroke-width="5"/>
    ${oldCar(330, 335, 0.8, '#8a6a2a')}`, blue],

  // Tutkija katsoo laitetta; suuressa pyöreässä näkymässä hyvin suurennettuja viruksia
  hist_8_118: [`
    ${p.floor('#6b4a2a', 280)}
    ${table(260)}
    <circle cx="420" cy="140" r="105" fill="#2a3a3a"/><circle cx="420" cy="140" r="105" fill="none" stroke="url(#metal)" stroke-width="14"/>
    <circle cx="420" cy="140" r="105" fill="none" stroke-width="3"/>
    ${virus(380, 105, 22)}${virus(462, 128, 18, '#8a6ab8')}${virus(400, 190, 16)}
    <path d="M468 190 q20 -8 30 6" fill="none" stroke="#8fca5a" stroke-width="5"/>
    <rect x="130" y="180" width="60" height="80" fill="url(#metal)"/><rect x="146" y="80" width="28" height="100" fill="url(#metal)"/>
    <rect x="120" y="250" width="80" height="12" fill="#5b666d"/>
    <path d="M190 220 Q260 230 320 160" fill="none" stroke-width="3" stroke-dasharray="6 6"/>
    ${p.person(80, 280, 0.95, '#f7f7f2')}`, lab],

  // Kotikutsut: naiset pöydän ääressä, pöydällä värikkäitä muovirasioita tiiviine kansineen, jääkaappi taustalla
  hist_8_119: [`
    ${p.floor('#8a6a4a', 280)}
    <rect x="500" y="70" width="100" height="210" rx="16" fill="#f2eee4"/><path d="M500 140 H600" stroke-width="3"/><rect x="510" y="96" width="8" height="30" rx="4" fill="url(#metal)"/><rect x="510" y="156" width="8" height="40" rx="4" fill="url(#metal)"/>
    ${lady(110, 250, 1, '#b03a2e', '#5a3a1a')}${lady(420, 250, 1, '#4a6a8a', '#c88a3a')}
    <path d="M128 200 L170 220 M402 200 L360 220" stroke="#e8b98a" stroke-width="8"/>
    ${table(240, 140, 300)}<path d="M160 262 v18 M420 262 v18" stroke-width="6"/>
    ${[[200, '#f2c14e', 40], [260, '#8fca9a', 48], [325, '#f2a0a0', 40], [385, '#a8c8e8', 32]].map(([x, c, w]) =>
      `<path d="M${x - w / 2} 240 L${x - w / 2 - 4} 206 H${x + w / 2 + 4} L${x + w / 2} 240 Z" fill="${c}" opacity="0.9"/><rect x="${x - w / 2 - 8}" y="196" width="${w + 16}" height="12" rx="4" fill="${c}"/><rect x="${x - 6}" y="190" width="12" height="6" rx="2" fill="${c}"/>`).join('')}
`, indoor],
};
