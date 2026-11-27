// Keksinnöt ja innovaatiot, osa C: 1900–1929 (hist_8_61 – hist_8_80)
import * as p from './svg-parts.mjs';
import { stars } from './images-9.mjs';

const night = { sky: ['#3a4a6a', '#141a28'] };
const space = { sky: ['#2a2f4a', '#07080f'] };
const indoor = { sky: ['#e8d6b0', '#b08a5a'] };
const lab = { sky: ['#dfe6e2', '#9aaba4'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const winter = { sky: ['#e6eef2', '#9fb3c2'] };
const dark = { sky: ['#4a3a30', '#1a120c'] };

const galaxy = (x, y, s = 1, fill = '#e8d8ff') =>
  `<g transform="translate(${x} ${y}) scale(${s})" stroke="none"><ellipse rx="34" ry="12" fill="${fill}" opacity="0.35"/>
   <path d="M0 0 q20 -14 34 -2 M0 0 q-20 14 -34 2" fill="none" stroke="${fill}" stroke-width="4"/><circle r="7" fill="#fff6d8"/></g>`;
const oldCar = (x, y, s = 1, fill = '#2f3a4a') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 -14 V-36 H-20 V-66 H30 V-36 H60 V-14 Z" fill="${fill}"/>
   <rect x="-14" y="-60" width="38" height="20" fill="#9ec3d8"/><circle cx="-36" cy="-10" r="14" fill="#2b2b2b"/><circle cx="38" cy="-10" r="14" fill="#2b2b2b"/></g>`;
const seats = (y, n = 9, x0 = 70, dx = 62) =>
  Array.from({ length: n }, (_, i) => `<circle cx="${x0 + i * dx}" cy="${y}" r="16" fill="#2b1a0c" stroke="none"/><path d="M${x0 + i * dx - 24} ${y + 50} Q${x0 + i * dx} ${y + 8} ${x0 + i * dx + 24} ${y + 50} Z" fill="#3a2514" stroke="none"/>`).join('');

export default {
  // Kuuma kirjapaino: painokone, paperipinot, paahtava aurinko ikkunassa ja lämpömittari
  hist_8_61: [`
    ${p.floor('#6b4a2a', 290)}
    <rect x="60" y="50" width="150" height="120" fill="#ffe3a0"/><path d="M135 50 V170 M60 110 H210" stroke-width="5"/>
    ${p.sun(135, 110, 30, '#ffb040')}
    <rect x="260" y="170" width="220" height="120" fill="#5a5a5a"/><circle cx="310" cy="170" r="40" fill="url(#metal)"/><circle cx="420" cy="170" r="40" fill="url(#metal)"/>
    <path d="M290 150 h160 l-10 -30 h-140 Z" fill="#f2e6cc"/>
    <rect x="500" y="230" width="90" height="60" fill="#f7eed8"/><rect x="505" y="215" width="80" height="15" fill="#f2e6cc"/>
    <rect x="540" y="60" width="20" height="120" rx="10" fill="#f7f7f2"/><rect x="545" y="80" width="10" height="90" fill="#d02a2a" stroke="none"/><circle cx="550" cy="185" r="16" fill="#d02a2a"/>`, indoor],

  // Fyysikon taulu: kaareutuva avaruusruudukko, planeetta, valonsäde ja kello
  hist_8_62: [`
    ${p.floor('#6b4a2a', 300)}
    <rect x="70" y="40" width="500" height="230" fill="#2f4a3a"/><rect x="70" y="40" width="500" height="230" fill="none" stroke="#8a5a2b" stroke-width="10"/>
    <path d="M110 120 Q320 260 530 120 M110 170 Q320 290 530 170 M180 90 Q260 200 240 250 M320 80 V250 M460 90 Q380 200 400 250" fill="none" stroke="#e8f0e0" stroke-width="3"/>
    <circle cx="320" cy="170" r="34" fill="#f2c14e"/>
    <path d="M110 70 Q250 80 300 130" fill="none" stroke="#ffe680" stroke-width="5" stroke-dasharray="10 8"/>
    <circle cx="500" cy="80" r="26" fill="#f7f7f2"/><path d="M500 80 V64 M500 80 h12" stroke-width="3"/>
    <rect x="120" y="270" width="80" height="12" fill="#f7f7f2"/>`, indoor],

  // Varhainen ruskea muovipuhelin ja radio pöydällä, muovinen katkaisija seinällä
  hist_8_63: [`
    ${p.floor('#7a5a3a', 270)}
    <rect x="40" y="250" width="560" height="24" fill="url(#wood)"/>
    <path d="M110 250 Q110 190 200 190 Q290 190 290 250 Z" fill="#5a2e18"/><circle cx="200" cy="222" r="20" fill="#e8d8b8"/>
    <path d="M110 170 Q120 140 200 150 Q280 140 290 170 Q280 184 260 176 Q200 166 140 176 Q120 184 110 170 Z" fill="#4a2414"/>
    <rect x="360" y="140" width="190" height="110" rx="30" fill="#6a3420"/><rect x="380" y="160" width="90" height="70" rx="10" fill="#c8a878"/>
    <path d="M390 170 v50 M405 170 v50 M420 170 v50 M435 170 v50 M450 170 v50" stroke-width="3"/>
    <circle cx="505" cy="180" r="14" fill="#3a1a0c"/><circle cx="505" cy="220" r="14" fill="#3a1a0c"/>
    <rect x="70" y="60" width="50" height="70" rx="6" fill="#5a2e18"/><rect x="86" y="80" width="18" height="30" rx="4" fill="#3a1a0c"/>`, indoor],

  // Kotikeittiö: kahvipannu liedellä, kuppi ja vihkopaperi pöydällä
  hist_8_64: [`
    ${p.floor('#8a6a4a', 280)}
    <rect x="60" y="150" width="190" height="130" fill="#3a3a3a"/><rect x="60" y="140" width="190" height="16" fill="#5a5a5a"/>
    <rect x="90" y="200" width="130" height="60" fill="#2b2b2b"/><path d="M110 230 q10 -20 20 0 q10 -20 20 0 q10 -20 20 0" fill="#ff9a40"/>
    <path d="M120 140 L130 80 H190 L200 140 Z" fill="url(#metal)"/><path d="M190 90 Q230 100 200 130" fill="none" stroke-width="6"/><path d="M130 80 L110 70" stroke-width="6"/>
    <path d="M150 60 q-10 -14 0 -28 M170 60 q-10 -14 0 -28" fill="none" stroke="#fbf6ea" stroke-width="3"/>
    <rect x="320" y="220" width="280" height="20" fill="url(#wood)"/><path d="M340 240 v40 M580 240 v40" stroke-width="8"/>
    <path d="M370 180 h60 l-8 40 h-44 Z" fill="#f7f7f2"/><path d="M430 190 q20 4 0 20" fill="none" stroke-width="4"/><ellipse cx="400" cy="182" rx="28" ry="5" fill="#5a2e18"/>
    <path d="M470 210 l90 -14 l10 22 l-90 6 Z" fill="#f7eed8"/><path d="M485 212 l70 -10" stroke="#8fa8c8" stroke-width="2"/>`, indoor],

  // Rehevä viljapelto, taustalla tehdas savupiippuineen
  hist_8_65: [`
    ${p.factory(470, 230, 0.7)}
    ${p.ground()}
    ${Array.from({ length: 13 }, (_, i) => `<path d="M${60 + i * 42} 320 V${220 - (i % 3) * 10}" stroke="#a8862a" stroke-width="4"/><ellipse cx="${60 + i * 42}" cy="${210 - (i % 3) * 10}" rx="8" ry="20" fill="#f2c14e"/>`).join('')}
    <path d="M120 120 l20 -10 l20 10 v30 l-20 10 l-20 -10 Z" fill="#f2e6cc"/>
    ${p.sun(110, 70, 28)}`, blue],

  // Laboratorio: hehkuvat koeputket, pullot ja vaaka
  hist_8_66: [`
    ${p.floor('#6b4a2a', 270)}
    <rect x="40" y="250" width="560" height="24" fill="url(#wood)"/>
    <rect x="110" y="200" width="160" height="14" fill="#8a5a2b"/>
    ${[140, 180, 220, 250].map((x, i) => `<rect x="${x - 10}" y="${140 + (i % 2) * 10}" width="20" height="${90 - (i % 2) * 10}" rx="10" fill="#e8f4f0"/><rect x="${x - 7}" y="${190}" width="14" height="36" rx="7" fill="#9effc8" stroke="none" opacity="0.9"/><circle cx="${x}" cy="200" r="22" fill="#b8ffd8" stroke="none" opacity="0.3"/>`).join('')}
    <path d="M330 250 L360 170 V120 H390 V170 L420 250 Z" fill="#e8f4f0"/><path d="M342 220 H408 L420 250 H330 Z" fill="#9effc8" stroke="none"/>
    <path d="M480 250 V140 M440 140 H520" stroke-width="6"/><path d="M440 140 l-20 50 h40 Z M520 140 l-20 50 h40 Z" fill="url(#bronze)"/>
    ${p.book(530, 90, 0.4)}`, lab],

  // Suuri valtamerilaiva ja jäävuori tyynellä yömerellä tähtitaivaan alla
  hist_8_67: [`
    ${stars(40, 180)}
    ${p.sea(250, '#1f3a5a')}
    <path d="M420 250 L460 140 L490 170 L520 110 L570 250 Z" fill="#eef6fa"/><path d="M460 140 L475 250 M520 110 L510 250" stroke="#b8d4e2" stroke-width="3"/>
    <path d="M60 210 H380 L360 260 H90 Z" fill="#1a1a1a"/><rect x="80" y="190" width="290" height="20" fill="#f2e6cc"/><rect x="100" y="175" width="250" height="15" fill="#f2e6cc"/>
    ${[140, 200, 260, 320].map((x) => `<rect x="${x - 14}" y="120" width="28" height="55" fill="#e8a040"/><rect x="${x - 14}" y="120" width="28" height="12" fill="#1a1a1a"/>`).join('')}
    ${Array.from({ length: 12 }, (_, i) => `<circle cx="${100 + i * 22}" cy="200" r="3" fill="#ffe680" stroke="none"/>`).join('')}
    <circle cx="560" cy="60" r="20" fill="#f7f2d8"/>`, night],

  // Räätälin pöytä: kangas, sakset, lankarulla ja takki henkarissa
  hist_8_68: [`
    ${p.floor('#7a5a3a', 280)}
    <rect x="40" y="250" width="380" height="24" fill="url(#wood)"/>
    <path d="M80 250 L110 200 L360 210 L390 250 Z" fill="#4f7aa0"/>
    <g transform="translate(200 225) rotate(-20)"><path d="M0 0 L60 -6 M0 0 L60 8" stroke-width="6"/><circle cx="-10" cy="-8" r="10" fill="#d02a2a"/><circle cx="-10" cy="10" r="10" fill="#d02a2a"/></g>
    <rect x="300" y="180" width="40" height="40" fill="#f2c14e"/><rect x="294" y="174" width="52" height="10" fill="url(#wood)"/><rect x="294" y="218" width="52" height="10" fill="url(#wood)"/>
    <path d="M500 40 V60 M470 80 L500 60 L530 80" fill="none" stroke-width="5"/>
    <path d="M460 80 H540 L570 140 L550 150 L545 270 H455 L450 150 L430 140 Z" fill="#8a3a2a"/><path d="M500 80 V270" stroke="#5a2414" stroke-width="3"/>`, indoor],

  // Vilkas katuristeys: vanhoja autoja, suojatie ja kaupungin talot
  hist_8_69: [`
    <rect x="0" y="230" width="640" height="130" fill="#6a6a6a"/>
    <rect x="270" y="230" width="100" height="130" fill="#7a7a7a" stroke="none"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${280 + i * 18}" y="290" width="10" height="50" fill="#f7f7f2" stroke="none"/>`).join('')}
    <rect x="30" y="80" width="140" height="150" fill="#c69a5f"/><rect x="470" y="60" width="150" height="170" fill="#b07a5a"/>
    ${[50, 100].map((x) => `<rect x="${x}" y="110" width="30" height="40" fill="#f2d68a"/>`).join('')}${[495, 555].map((x) => `<rect x="${x}" y="90" width="30" height="40" fill="#f2d68a"/>`).join('')}
    ${oldCar(170, 300, 0.9, '#2f3a4a')}${oldCar(470, 330, 0.9, '#7a2a2a')}${oldCar(320, 260, 0.6, '#3a5a3a')}`, blue],

  // Lääkepullo, ruisku ja mikroskooppi laboratorion pöydällä
  hist_8_70: [`
    ${p.floor('#6b4a2a', 270)}
    <rect x="40" y="250" width="560" height="24" fill="url(#wood)"/>
    <rect x="130" y="150" width="70" height="100" rx="10" fill="#e8f4f0"/><rect x="140" y="130" width="50" height="22" fill="#5a5a5a"/><rect x="138" y="190" width="54" height="50" fill="#f2e6cc" stroke="none"/>
    <g transform="translate(330 210) rotate(-15)"><rect x="-70" y="-14" width="120" height="28" rx="4" fill="#e8f4f0"/><path d="M50 0 H110" stroke-width="4"/><path d="M-70 0 H-100 M-100 -18 V18" stroke-width="6"/><rect x="-60" y="-8" width="60" height="16" fill="#f2d68a" stroke="none"/></g>
    <path d="M470 250 h90 M515 250 V210 M500 210 h30 L560 110 l-24 -8 L500 200" fill="url(#metal)"/><rect x="530" y="80" width="26" height="40" fill="url(#metal)" transform="rotate(18 543 100)"/>`, lab],

  // Vesitaso laiturin vieressä meren rannalla, toinen kone lentää taivaalla
  hist_8_71: [`
    ${p.sea(240, '#4f86a6')}
    <rect x="40" y="230" width="140" height="16" fill="url(#wood)"/><path d="M60 246 v40 M120 246 v40 M170 246 v40" stroke-width="6"/>
    <g transform="translate(380 230)"><path d="M-90 -20 Q-100 -40 -60 -40 H80 L110 -60 L120 -30 Q80 -14 -90 -20 Z" fill="#e8e0c8"/>
    <rect x="-80" y="-56" width="150" height="10" fill="#b03a2e"/><path d="M-60 -20 L-70 10 M40 -20 L50 10" stroke-width="4"/>
    <path d="M-110 14 H-10 Q0 14 -10 24 H-100 Z M10 14 H110 Q120 14 110 24 H20 Z" fill="#c8c0a8"/><path d="M-96 -40 V-20" stroke-width="6"/><path d="M-100 -54 V-26" stroke-width="3"/></g>
    <g transform="translate(160 90) scale(0.5)"><path d="M-90 -20 Q-100 -40 -60 -40 H80 L110 -60 L120 -30 Q80 -14 -90 -20 Z" fill="#e8e0c8"/><rect x="-80" y="-56" width="150" height="10" fill="#b03a2e"/></g>
    ${p.cloud(470, 80, 1)}`, blue],

  // Olohuone: puinen radiovastaanotin ja kidekoneen kuulokkeet pöydällä
  hist_8_72: [`
    ${p.floor('#7a5a3a', 280)}
    <rect x="60" y="250" width="520" height="24" fill="url(#wood)"/>
    <path d="M160 250 V130 Q160 70 250 70 Q340 70 340 130 V250 Z" fill="url(#wood)"/>
    <path d="M190 130 Q190 100 250 100 Q310 100 310 130 V190 H190 Z" fill="#d9c49a"/><path d="M210 110 V190 M230 104 V190 M250 100 V190 M270 104 V190 M290 110 V190" stroke="#8a6a3a" stroke-width="3"/>
    <circle cx="215" cy="220" r="12" fill="#3a2514"/><circle cx="285" cy="220" r="12" fill="#3a2514"/>
    <path d="M420 230 Q420 170 470 170 Q520 170 520 230" fill="none" stroke-width="6"/><rect x="406" y="220" width="28" height="30" rx="8" fill="#3a3a3a"/><rect x="506" y="220" width="28" height="30" rx="8" fill="#3a3a3a"/>
    <path d="M345 210 q20 -20 40 0 q20 20 40 0" fill="none" stroke="#f2c14e" stroke-width="3"/>
    <rect x="460" y="70" width="90" height="70" fill="#e8dcc0"/><rect x="460" y="70" width="90" height="70" fill="none" stroke="#8a5a2b" stroke-width="6"/>`, indoor],

  // Varhainen mekaaninen televisio: pyörivä reikälevy ja pieni oranssi kuvaruutu
  hist_8_73: [`
    ${p.floor('#6b4a2a', 280)}
    <rect x="40" y="260" width="560" height="22" fill="url(#wood)"/>
    <rect x="100" y="100" width="260" height="160" fill="url(#wood)"/>
    <circle cx="190" cy="180" r="66" fill="url(#metal)"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; const r = 40 + i * 1.8; return `<circle cx="${(190 + Math.cos(a) * r).toFixed(1)}" cy="${(180 + Math.sin(a) * r).toFixed(1)}" r="4" fill="#2b1a0c" stroke="none"/>`; }).join('')}
    <rect x="280" y="150" width="56" height="44" rx="6" fill="#ff9a40"/><circle cx="308" cy="166" r="8" fill="#ffd08a" stroke="none"/><path d="M296 188 Q308 174 320 188" fill="#ffd08a" stroke="none"/>
    <rect x="420" y="190" width="100" height="70" fill="#5a5a5a"/><path d="M360 220 H420" stroke-width="5"/><circle cx="450" cy="225" r="12" fill="url(#metal)"/><circle cx="490" cy="225" r="12" fill="url(#metal)"/>`, dark],

  // Pieni raketti nousee ohuesta telineestä lumisella pellolla
  hist_8_74: [`
    ${p.snow()}
    <path d="M240 290 L280 90 M400 290 L360 90 M260 190 H380 M250 240 H390" fill="none" stroke="#6b4220" stroke-width="6"/>
    <g transform="translate(320 120)"><rect x="-10" y="-40" width="20" height="60" fill="url(#metal)"/><path d="M-10 -40 L0 -64 L10 -40 Z" fill="#b03a2e"/>
    <path d="M-4 20 L-14 40 M4 20 L14 40" stroke-width="3"/><path d="M-10 26 q10 50 0 70 q20 -20 20 -70 Z" fill="#ffb040"/><path d="M-4 30 q4 30 4 46 q6 -20 4 -46 Z" fill="#ffe680" stroke="none"/></g>
    <path d="M280 270 q40 -20 80 0" fill="none" stroke="#c8d4dc" stroke-width="6"/>
    ${p.tree(90, 280, 0.8, '#3e5a2a')}${p.tree(560, 275, 0.7, '#3e5a2a')}
    <rect x="460" y="230" width="50" height="40" fill="url(#wood)"/>`, winter],

  // Elokuvateatteri: valkokangas, kaiutintorvi sen vieressä ja yleisö
  hist_8_75: [`
    ${p.floor('#3a1a14', 280)}
    <path d="M40 30 H600 V60 Q560 90 520 60 Q480 90 440 60 H200 Q160 90 120 60 Q80 90 40 60 Z" fill="#8a1a1a"/>
    <rect x="160" y="70" width="320" height="170" fill="#f2ecd8"/>
    <circle cx="320" cy="130" r="22" fill="#9a948a" stroke="none"/><path d="M280 220 Q320 150 360 220 Z" fill="#9a948a" stroke="none"/>
    <path d="M510 120 L570 90 V170 L510 140 Z" fill="url(#bronze)"/>
    <path d="M580 110 q14 20 0 40 M592 98 q22 32 0 64" fill="none" stroke="#f2c14e" stroke-width="3"/>
    ${seats(270, 9)}`, dark],

  // Yksimoottorinen lentokone lentää yöllä valtameren yli kohti kaukaista rantaa
  hist_8_76: [`
    ${stars(36, 160)}
    ${p.sea(240, '#1f3a5a')}
    <path d="M560 250 Q590 230 640 236 V260 H560 Z" fill="#3a4a2a"/>
    <g transform="translate(300 140)"><path d="M-120 0 Q-110 -18 -40 -16 H90 Q110 -10 90 6 H-100 Z" fill="#c8c8c0"/>
    <path d="M-30 -18 H90 L80 -28 H-20 Z" fill="#b8b8b0"/><path d="M-110 -10 L-130 -36 L-120 -4 Z" fill="#c8c8c0"/>
    <circle cx="96" cy="-4" r="8" fill="#5a5a5a"/><path d="M100 -24 V16" stroke-width="5"/><path d="M0 6 L-10 24 M30 6 L40 24" stroke-width="3"/><circle cx="-10" cy="26" r="6" fill="#2b2b2b"/><circle cx="40" cy="26" r="6" fill="#2b2b2b"/></g>
    <circle cx="100" cy="70" r="22" fill="#f7f2d8"/>`, night],

  // Laboratoriomalja, jossa kasvaa hometta ja bakteeripesäkkeitä, vieressä mikroskooppi
  hist_8_77: [`
    ${p.floor('#6b4a2a', 270)}
    <rect x="40" y="250" width="560" height="24" fill="url(#wood)"/>
    <ellipse cx="230" cy="215" rx="140" ry="40" fill="#e8f4f0"/><ellipse cx="230" cy="208" rx="126" ry="32" fill="#f2d68a"/>
    <circle cx="200" cy="205" r="22" fill="#6a9a5a" stroke="none"/><circle cx="200" cy="205" r="40" fill="none" stroke="#fff6d8" stroke-width="6" opacity="0.8"/>
    ${[[290, 200], [320, 214], [140, 216], [270, 222], [300, 192], [120, 202]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#e8c88a" stroke="#8a6a3a" stroke-width="2"/>`).join('')}
    <path d="M440 250 h110 M495 250 V200 M480 200 h30 L540 90 l-24 -8 L480 190" fill="url(#metal)"/><rect x="512" y="60" width="26" height="40" fill="url(#metal)" transform="rotate(18 525 80)"/>`, lab],

  // Vanha valkokangas, jolla piirretty höyrylaiva savuineen, sekä filmikela
  hist_8_78: [`
    ${p.floor('#3a1a14', 290)}
    <rect x="110" y="50" width="340" height="200" fill="#f2ecd8"/>
    <path d="M110 200 q40 -12 80 0 t80 0 t80 0 t100 0 V250 H110 Z" fill="#b8b0a0" stroke-width="3"/>
    <path d="M180 200 H380 L360 225 H200 Z" fill="#f7f7f2" stroke-width="3"/><rect x="220" y="170" width="120" height="30" fill="#f7f7f2" stroke-width="3"/>
    <rect x="250" y="120" width="18" height="50" fill="#2b2b2b" stroke-width="3"/><rect x="290" y="120" width="18" height="50" fill="#2b2b2b" stroke-width="3"/>
    <circle cx="262" cy="100" r="12" fill="#6a6a6a" stroke="none"/><circle cx="300" cy="90" r="14" fill="#6a6a6a" stroke="none"/><circle cx="280" cy="70" r="10" fill="#6a6a6a" stroke="none"/>
    <g transform="translate(530 200)"><circle r="56" fill="url(#metal)"/>${[0, 72, 144, 216, 288].map((d) => `<circle cx="${(Math.cos((d * Math.PI) / 180) * 32).toFixed(1)}" cy="${(Math.sin((d * Math.PI) / 180) * 32).toFixed(1)}" r="12" fill="#2b2b2b"/>`).join('')}<circle r="8" fill="#5a5a5a"/></g>
    <path d="M530 256 Q500 300 420 300" fill="none" stroke="#3a3a3a" stroke-width="10"/>`, dark],

  // Tähtitornin kupoli ja kaukoputki yötaivasta vasten, taivaalla spiraaligalakseja
  hist_8_79: [`
    ${stars(50, 200)}
    ${galaxy(120, 80, 1.1)}${galaxy(470, 60, 0.9, '#ffd8c8')}${galaxy(560, 170, 0.7)}${galaxy(250, 50, 0.6, '#d8f0ff')}
    ${p.ground('#3a4a3a')}
    <rect x="260" y="200" width="160" height="80" fill="#e4d8bd"/><path d="M250 200 Q340 90 430 200 Z" fill="url(#metal)"/>
    <path d="M330 190 L400 120" stroke-width="18"/><path d="M330 190 L400 120" stroke="#5a5a5a" stroke-width="10"/>
    <path d="M320 280 V250 Q340 234 360 250 V280 Z" fill="#3a2514"/>`, space],

  // Kuohuva koski, sen yllä voimalaitosrakennus ja sähkölinjan pylväät
  hist_8_80: [`
    ${p.ground()}
    <path d="M60 360 Q120 280 200 250 Q260 230 320 250 Q300 300 260 360 Z" fill="#4f86a6"/>
    <path d="M140 300 q20 -10 40 0 M200 270 q20 -8 40 0 M190 330 q20 -10 40 0" fill="none" stroke="#f7f7f2" stroke-width="4"/>
    <rect x="300" y="150" width="200" height="110" fill="#d8c8a8"/><path d="M290 150 H510 L490 120 H310 Z" fill="#7a3a2a"/>
    ${[330, 370, 410, 450].map((x) => `<rect x="${x}" y="170" width="24" height="50" rx="12" fill="#f2d68a"/>`).join('')}
    <path d="M540 260 L560 110 L580 260 M548 160 H572 M544 200 H576" fill="none" stroke-width="5"/>
    <path d="M500 170 Q530 150 560 120 Q590 130 640 110" fill="none" stroke-width="2"/>
    ${p.tree(90, 250, 0.8)}${p.tree(250, 240, 0.6)}`, blue],
};
