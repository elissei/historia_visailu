// Keksinnöt 2, 6. luokka: esihistoriasta keskiajan loppuun (hist_6_63 – hist_6_82)
import * as p from './svg-parts.mjs';
import { stars } from './images-9.mjs';

const night = { sky: ['#3a4a6a', '#141a28'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const desert = { sky: ['#f6e3b0', '#d9a860'] };
const indoor = { sky: ['#e8d6b0', '#a8865a'] };
const dusk = { sky: ['#f6d6a8', '#c98a6a'] };
const summer = { sky: ['#f8e2b8', '#e0a878'] };

// Käsivarsi: paksu viiva olkapäästä käteen, kämmen pallona
const arm = (x1, y1, x2, y2, skin = '#e8b98a') =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke-width="8"/><circle cx="${x2}" cy="${y2}" r="5" fill="${skin}" stroke-width="3"/>`;
// Munkki kaavussa, tonsuuri päälaella
const monk = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-22 0 L-16 -58 Q0 -68 16 -58 L22 0 Z" fill="#6b4a2a"/>
    <path d="M-18 -60 Q0 -48 18 -60 Q10 -70 0 -70 Q-10 -70 -18 -60 Z" fill="#5a3a1a"/>
    <circle cx="0" cy="-78" r="14" fill="#e8b98a"/>
    <path d="M-14 -80 Q-14 -94 0 -94 Q14 -94 14 -80 Q8 -88 0 -88 Q-8 -88 -14 -80 Z" fill="#7a5a3a" stroke-width="3"/>
    <path d="M-16 -36 H16" stroke="#c9a15a" stroke-width="4"/>
  </g>`;
// Pieni maljakko (keskikohta, pohjan y, korkeus, väri)
const vase = (x, y, h, fill = '#fbf8f0') =>
  `<path d="M${x - h * 0.18} ${y} Q${x - h * 0.42} ${y - h * 0.55} ${x - h * 0.14} ${y - h * 0.8} V${y - h} H${x + h * 0.14} V${y - h * 0.8} Q${x + h * 0.42} ${y - h * 0.55} ${x + h * 0.18} ${y} Z" fill="${fill}"/>`;
// Koivu
const birch = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-120" width="12" height="120" fill="#f4efe4"/>
   <path d="M-6 -100 h6 M0 -70 h6 M-6 -40 h5 M1 -20 h5" stroke-width="3"/>
   <ellipse cx="0" cy="-130" rx="36" ry="44" fill="#7a9a3a"/><ellipse cx="-14" cy="-112" rx="20" ry="22" fill="#8fae4a" stroke="none"/></g>`;

export default {
  // Kivikautinen järvenranta: rannalla puunrunkoa koverretaan tulella ja kivikirveellä, järvellä soutaja
  hist_6_63: [`
    ${p.sea(232, '#4f86a6')}
    ${[60, 110, 170, 470, 530, 590].map((x, i) => p.tree(x, 236, 0.45 + (i % 2) * 0.1, '#3e5a2a')).join('')}
    <path d="M0 258 Q180 248 300 290 Q360 316 340 360 H0 Z" fill="url(#grass)"/>
    <rect x="50" y="282" width="210" height="36" rx="18" fill="url(#wood)"/>
    <ellipse cx="150" cy="290" rx="82" ry="9" fill="#3a2514"/>
    <path d="M110 290 q6 -26 14 -8 q6 -24 14 0 q8 -20 12 2 Z" fill="#f2a03a"/>
    <path d="M126 290 q4 -12 8 0 Z" fill="#ffd66b"/>
    <path d="M300 300 L250 230" stroke="#6b4220" stroke-width="6"/>
    ${p.person(300, 312, 0.8, '#7a5a3a')}
    ${arm(292, 268, 262, 250)}
    <path d="M250 230 l-18 -6 l6 18 Z" fill="url(#stone)"/>
    <path d="M400 270 Q480 292 570 268 L566 256 H404 Z" fill="url(#wood)"/>
    ${p.person(480, 262, 0.5, '#8a6a4a')}
    <path d="M500 218 L530 290" stroke="#6b4220" stroke-width="5"/>
    <path d="M524 278 l12 16" stroke="#6b4220" stroke-width="9"/>
    ${p.sun(540, 80, 28)}${p.cloud(250, 80, 0.8)}`, blue],

  // Mesopotamialainen savenvalaja: pyörivällä alustalla muotoutuu ruukku, taustalla porrastemppeli ja kuivuvia astioita
  hist_6_64: [`
    ${p.sand()}
    <path d="M40 262 V222 H230 V262 Z M65 222 V186 H205 V222 Z M95 186 V152 H175 V186 Z" fill="#d6a868"/>
    <path d="M125 152 V130 H145 V152" fill="#c0703a"/>
    <path d="M320 306 V262" stroke-width="7"/>
    <ellipse cx="320" cy="306" rx="56" ry="11" fill="url(#wood)"/>
    <ellipse cx="320" cy="262" rx="64" ry="12" fill="url(#wood)"/>
    <path d="M290 256 Q278 226 300 212 Q306 206 304 198 H336 Q334 206 340 212 Q362 226 350 256 Z" fill="#b8693a"/>
    <path d="M298 234 q22 6 44 0" fill="none" stroke="#8a4a24" stroke-width="3"/>
    <path d="M250 276 q-14 -8 -6 -18 M390 248 q14 -8 6 -18" fill="none" stroke-width="3"/>
    <rect x="400" y="290" width="44" height="26" fill="url(#wood)"/>
    ${p.person(422, 300, 1.05, '#8a3a2a')}
    ${arm(410, 246, 356, 236)}${arm(428, 248, 352, 222)}
    ${vase(510, 314, 50, '#c0703a')}${vase(560, 314, 40, '#b8693a')}${vase(596, 312, 30, '#c98a4a')}
    <path d="M60 322 Q70 300 92 302 Q112 304 110 322 Z" fill="#9a5a30"/>
    ${p.sun(560, 80, 30, '#f6c77a')}`, desert],

  // Kivikautinen kutoja: pystyt kangaspuut, joiden loimilangoissa roikkuvat kivipainot, yläosassa raidallinen kangas
  hist_6_65: [`
    ${p.ground()}
    ${p.house(500, 262, 90, 60, '#9a7a5a', '#6b5a2a')}
    <path d="M200 312 L222 62 M432 312 L410 62" stroke="#6b4220" stroke-width="12"/>
    <rect x="196" y="56" width="240" height="20" rx="8" fill="url(#wood)"/>
    <rect x="232" y="76" width="168" height="80" fill="#d9b26a"/>
    ${[90, 110, 130, 148].map((y, i) => `<path d="M234 ${y} H398" stroke="${i % 2 ? '#8a3a2a' : '#4e6b26'}" stroke-width="7"/>`).join('')}
    <rect x="232" y="76" width="168" height="80" fill="none"/>
    ${Array.from({ length: 11 }, (_, i) => {
      const x = 240 + i * 15.2;
      const gx = 252 + Math.floor(i / 3) * 42;
      return `<path d="M${x.toFixed(1)} 156 L${gx} 260" stroke="#e8dcc2" stroke-width="2"/>`;
    }).join('')}
    <path d="M226 200 H406" stroke="#6b4220" stroke-width="7"/>
    ${[252, 294, 336, 378].map((x) => `<ellipse cx="${x}" cy="272" rx="13" ry="14" fill="url(#stone)"/><circle cx="${x}" cy="270" r="3" fill="#2b1a0c" stroke="none"/>`).join('')}
    ${p.person(130, 310, 1, '#4e6b26')}
    ${arm(140, 252, 214, 214)}
    <path d="M170 292 q30 -20 50 2 q-20 12 -50 -2 Z" fill="#e8dcc2"/>
    ${p.sun(560, 70, 26)}`],

  // Lasipaja: hehkuva uuni, hiekkakasa ja pöydällä värikkäitä lasihelmiä ja pikkupulloja
  hist_6_66: [`
    ${p.floor('#6b4a2a', 280)}
    <path d="M60 290 V180 Q60 110 160 110 Q260 110 260 180 V290 Z" fill="url(#stone)"/>
    <path d="M115 290 V230 Q115 196 160 196 Q205 196 205 230 V290 Z" fill="#3a2514"/>
    <path d="M128 290 q10 -50 26 -20 q8 -40 22 0 q10 -30 18 20 Z" fill="#f2a03a"/>
    <path d="M146 290 q8 -26 16 0 Z" fill="#ffd66b"/>
    <g fill="#8a8680" stroke="none" opacity="0.75"><circle cx="160" cy="96" r="12"/><circle cx="172" cy="74" r="16"/><circle cx="190" cy="50" r="18"/></g>
    <path d="M360 322 Q380 262 432 260 Q484 262 504 322 Z" fill="#e6c57a"/>
    ${[[400, 304], [430, 290], [460, 306], [476, 294], [420, 314]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#b08a3a" stroke="none"/>`).join('')}
    <rect x="420" y="190" width="180" height="16" fill="url(#wood)"/><path d="M436 206 V280 M584 206 V280" stroke-width="8"/>
    ${vase(450, 190, 44, '#4f9ab0')}${vase(500, 190, 34, '#3f8a5a')}${vase(540, 190, 40, '#c9a13a')}
    <path d="M440 160 Q470 120 520 130 Q560 140 580 170" fill="none" stroke-width="2"/>
    ${[['#3a6ac0', 448, 152], ['#f2c14e', 466, 136], ['#b03a2e', 486, 128], ['#3f8a5a', 508, 128], ['#4f9ab0', 530, 131], ['#f2c14e', 552, 140], ['#3a6ac0', 570, 156]].map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}" stroke-width="3"/>`).join('')}
    ${p.person(300, 314, 1, '#7a4a2a')}
    ${arm(290, 258, 262, 254)}
    <path d="M262 254 L218 246 M262 254 L220 264" stroke="#5a3a1a" stroke-width="5"/>
    <circle cx="214" cy="256" r="9" fill="#ffb84a"/>`, indoor],

  // Aurinkoinen aukio: obeliskin pitkä varjo osuu maahan merkittyjen kivien kohdalle, ihmiset seuraavat sitä
  hist_6_67: [`
    ${p.sun(80, 70, 30)}
    <path d="M0 250 H640 V360 H0 Z" fill="#d9b26a"/>
    <path d="M0 250 H640" stroke-width="3"/>
    <path d="M190 270 L470 300 L476 312 L190 290 Z" fill="#6b4a2a" stroke="none" opacity="0.55"/>
    <path d="M176 280 L186 80 L200 62 L214 80 L224 280 Z" fill="#e4d8bd"/>
    <path d="M186 80 H214" stroke-width="3"/>
    <rect x="160" y="276" width="80" height="18" fill="#d9ccae"/>
    ${[[300, 316], [360, 322], [420, 324], [480, 320], [530, 312], [580, 300]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="6" fill="url(#stone)" stroke-width="3"/>`).join('')}
    ${p.person(470, 270, 0.75, '#efe6d2')}${p.person(520, 262, 0.6, '#c0703a')}
    ${arm(462, 228, 436, 262)}
    ${p.palm(590, 256, 0.6)}
    ${p.cloud(330, 70, 0.8)}`, desert],

  // Kreikkalainen oppinut osoittaa sauvalla hiekkatauluun piirrettyä suorakulmaista kolmiota ja sen sivuille piirrettyjä neliöitä
  hist_6_68: [`
    ${p.floor('#cdbf9f', 286)}
    ${p.column(60, 286, 230)}${p.column(590, 286, 230)}
    <rect x="240" y="66" width="250" height="220" rx="6" fill="#e6c98a"/>
    <path d="M250 300 L262 286 M478 286 L490 300" stroke-width="7"/>
    <g fill="none" stroke="#6b4220" stroke-width="4">
      <path d="M330 170 V220 H396 Z"/>
      <rect x="280" y="170" width="50" height="50"/>
      <rect x="330" y="220" width="66" height="50" transform="translate(0 0)"/>
      <path d="M330 170 L396 220 L444 157 L378 107 Z"/>
      <path d="M330 208 h12 v12" stroke-width="3"/>
    </g>
    <path d="M286 176 l38 38 M286 196 l18 18 M300 176 l24 24" stroke="#b08a5a" stroke-width="2"/>
    ${p.person(150, 312, 1.15, '#efe6d2')}
    <path d="M132 246 L170 300" stroke="#c9a15a" stroke-width="6"/>
    ${arm(160, 240, 210, 206)}
    <path d="M210 206 L300 196" stroke="#6b4220" stroke-width="5"/>
    ${p.person(560, 300, 0.7, '#4f6a8a')}${arm(552, 260, 520, 232)}`, blue],

  // Yö satamassa: kiviseltä saarelta kohoaa kolmikerroksinen torni, jonka huipulla palaa tuli, laivoja merellä
  hist_6_69: [`
    ${stars(26, 170)}
    ${p.sea(270, '#2f5a7a')}
    <path d="M330 66 L610 34 V140 Z M310 66 L30 34 V140 Z" fill="#ffe08a" stroke="none" opacity="0.35"/>
    <path d="M170 300 Q200 262 320 260 Q440 262 470 300 Q320 318 170 300 Z" fill="url(#stone)"/>
    <rect x="240" y="166" width="160" height="104" fill="#e4d8bd"/>
    ${[262, 304, 346].map((x) => `<rect x="${x}" y="196" width="14" height="22" rx="7" fill="#3a2514"/>`).join('')}
    <rect x="232" y="158" width="176" height="12" fill="#d9ccae"/>
    <path d="M270 158 L276 112 H364 L370 158 Z" fill="#e4d8bd"/>
    <rect x="264" y="104" width="112" height="10" fill="#d9ccae"/>
    <rect x="294" y="74" width="52" height="32" fill="#e4d8bd"/>
    <path d="M300 76 q4 -34 14 -18 q4 -30 12 -4 q8 -24 14 10 Z" fill="#f2a03a"/>
    <path d="M312 76 q6 -20 12 0 Z" fill="#ffd66b"/>
    ${p.sailship(530, 300, 0.42)}${p.sailship(100, 306, 0.34)}`, night],

  // Roomalaisen kylpylän leikkauskuva: uunin kuuma ilma virtaa tiilipylväiden varassa olevan lattian alla, ylhäällä kylpijä altaassa
  hist_6_70: [`
    <rect x="30" y="292" width="580" height="40" fill="#6b4a2a"/>
    <rect x="30" y="196" width="580" height="16" fill="#d9ccae"/>
    ${[170, 230, 290, 350, 410, 470, 530].map((x) => `<rect x="${x}" y="212" width="22" height="80" fill="#c0703a"/><path d="M${x} 232 h22 M${x} 252 h22 M${x} 272 h22" stroke-width="2"/>`).join('')}
    <rect x="574" y="70" width="36" height="142" fill="#c0703a"/>
    <path d="M30 212 V292 H140 V212 Z" fill="url(#stone)"/>
    <path d="M60 292 V256 Q60 236 85 236 Q110 236 110 256 V292 Z" fill="#3a2514"/>
    <path d="M66 292 q8 -40 20 -14 q6 -30 16 0 q6 -10 4 14 Z" fill="#f2a03a"/>
    <g fill="none" stroke="#e0603a" stroke-width="4">
      <path d="M150 250 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0"/>
      <path d="M150 274 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0"/>
      <path d="M592 200 q-8 -12 0 -24 t0 -24 t0 -24 t0 -24 t0 -24"/>
    </g>
    ${p.column(80, 196, 150, 22)}
    <path d="M260 196 V150 H520 V196" fill="#e4d8bd"/>
    <rect x="270" y="160" width="240" height="30" fill="#4f86a6" stroke="none"/>
    ${p.person(390, 196, 0.8, '#e8b98a')}
    <rect x="270" y="168" width="240" height="22" fill="#4f86a6" stroke="none" opacity="0.85"/>
    <path d="M260 196 V150 H520 V196" fill="none"/>
    <path d="M320 142 q-8 -10 0 -20 t0 -20 M460 142 q-8 -10 0 -20 t0 -20 M350 140 q-6 -8 0 -16" fill="none" stroke="#fbf6ea" stroke-width="4"/>`, indoor],

  // Kiinalainen silkkitarha: mulperipuu, toukat lehdillä, kori valkoisia koteloita, kangaspakkoja ja kaukana kamelikaravaani
  hist_6_71: [`
    <path d="M0 230 Q120 170 240 220 Q360 160 480 210 Q560 180 640 210 V270 H0 Z" fill="#b9a46a"/>
    ${[[420, 214], [455, 210], [490, 214]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(0.28)"><path d="M-60 -40 Q-50 -90 -20 -60 Q0 -100 25 -60 Q45 -60 50 -40 L70 -80 L85 -78 L80 -60 L60 -30 L50 -30 V0 H40 V-30 H-30 V0 H-40 V-30 Q-60 -30 -60 -40 Z" fill="#c69a5f" stroke-width="8"/></g>`).join('')}
    ${p.ground()}
    <path d="M120 300 Q110 220 130 160" fill="none" stroke="#6b4220" stroke-width="16"/>
    <path d="M128 200 L80 160 M132 180 L190 140" stroke="#6b4220" stroke-width="8"/>
    ${[[70, 120], [110, 100], [150, 90], [190, 110], [210, 150], [60, 160], [100, 150], [160, 140]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="20" fill="#5a8a3a"/>`).join('')}
    ${[[96, 152], [150, 138], [198, 112]].map(([x, y]) => `<path d="M${x - 10} ${y} q5 -6 10 0 t10 0" fill="none" stroke="#f4efe4" stroke-width="5"/>`).join('')}
    <path d="M220 316 L232 270 H322 L334 316 Z" fill="#c9a15a"/>
    <path d="M236 290 H318" stroke="#8a6a2a" stroke-width="3"/>
    ${[[248, 266], [270, 262], [292, 264], [314, 268], [260, 254], [284, 252], [304, 256]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="7" fill="#fbf8f0" stroke-width="3"/>`).join('')}
    ${p.person(400, 318, 1, '#b03a2e')}
    <path d="M388 230 Q400 220 412 230 L410 222 Q400 212 390 222 Z" fill="#2b1a0c"/>
    ${arm(392, 262, 330, 262)}
    <path d="M330 262 Q300 240 284 252" fill="none" stroke="#fbf8f0" stroke-width="2"/>
    ${[['#d83a5a', 470], ['#f2c14e', 520], ['#3a8ac0', 570]].map(([c, x]) => `<rect x="${x - 22}" y="276" width="44" height="40" rx="6" fill="${c}"/><ellipse cx="${x}" cy="276" rx="22" ry="7" fill="${c}"/>`).join('')}
    <path d="M520 268 Q540 250 590 254" fill="none" stroke="#f2c14e" stroke-width="10"/>
    ${p.sun(560, 70, 26)}`, summer],

  // Kiinalainen paja: mäenrinteen pitkä polttouuni savuaa, pöydällä valkoisia sinikuvioisia maljakoita ja teekuppeja
  hist_6_72: [`
    <path d="M0 240 Q160 150 360 200 Q500 230 640 180 V280 H0 Z" fill="#8fae4a"/>
    <path d="M330 246 L560 176 Q574 172 574 186 L574 200 L336 270 Z" fill="#a8743e"/>
    <rect x="556" y="146" width="20" height="40" fill="#8a5a2b"/>
    ${[370, 420, 470, 520].map((x) => { const y = 252 - (x - 330) * 0.304; return `<path d="M${x} ${y.toFixed(0)} q10 -14 20 -6 V${(y + 4).toFixed(0)} Z" fill="#f2a03a" stroke-width="3"/>`; }).join('')}
    <circle cx="560" cy="128" r="14" fill="#8a8680" stroke="none" opacity="0.8"/><circle cx="542" cy="102" r="20" fill="#8a8680" stroke="none" opacity="0.7"/><circle cx="512" cy="74" r="26" fill="#8a8680" stroke="none" opacity="0.6"/>
    ${p.tree(80, 230, 0.6, '#4e6b26')}${p.tree(130, 214, 0.5, '#3e5a2a')}
    ${p.floor('#7a5a3a', 280)}
    <rect x="120" y="262" width="400" height="20" fill="url(#wood)"/><path d="M140 282 V330 M500 282 V330" stroke-width="10"/>
    ${vase(190, 262, 110)}
    <path d="M168 196 Q190 180 212 196 M170 216 Q190 230 210 216 M180 236 h20" fill="none" stroke="#2f5d8a" stroke-width="4"/>
    <circle cx="190" cy="206" r="7" fill="none" stroke="#2f5d8a" stroke-width="3"/>
    ${vase(290, 262, 76)}
    <path d="M276 216 q14 10 28 0 M274 236 q16 -8 32 0" fill="none" stroke="#2f5d8a" stroke-width="4"/>
    ${[380, 440].map((x) => `<path d="M${x - 24} 236 H${x + 24} Q${x + 20} 262 ${x} 262 Q${x - 20} 262 ${x - 24} 236 Z" fill="#fbf8f0"/><path d="M${x - 14} 246 q14 8 28 0" fill="none" stroke="#2f5d8a" stroke-width="3"/>`).join('')}
    <path d="M466 262 Q470 236 492 236 Q514 236 518 262 Z" fill="#fbf8f0"/><path d="M492 236 v-8" stroke-width="4"/>`, blue],

  // Arojen ratsastaja laukkaa jousi kädessä seisten satulassa, jalat roikkuvissa astinlenkeissä; taustalla jurtta
  hist_6_73: [`
    ${p.ground('#b9a45a')}
    <path d="M60 250 V210 Q60 186 100 182 Q140 186 140 210 V250 Z" fill="#efe6d2"/>
    <path d="M56 212 Q100 160 144 212 Z" fill="#d9c49a"/><path d="M90 250 V226 h20 v24" fill="#8a3a2a"/>
    <g transform="translate(20 0)">
      <path d="M250 236 L222 270 L206 300 M270 240 L262 276 L250 300" fill="none" stroke="#7a4a2a" stroke-width="14"/>
      <path d="M380 236 L410 262 L440 270 M362 240 L370 276 L360 300" fill="none" stroke="#7a4a2a" stroke-width="14"/>
      <path d="M220 196 Q180 200 168 246 Q190 214 214 214" fill="#3a2514"/>
      <ellipse cx="305" cy="214" rx="96" ry="40" fill="#8a5a3a"/>
      <path d="M368 196 L404 120 Q418 104 436 112 L478 140 Q488 152 476 160 L440 152 L420 176 L392 230 Z" fill="#8a5a3a"/>
      <path d="M402 122 Q384 140 372 186" fill="none" stroke="#3a2514" stroke-width="10"/>
      <circle cx="446" cy="128" r="3" fill="#2b1a0c" stroke="none"/>
      <path d="M430 112 l-4 -14 l12 10" fill="#8a5a3a"/>
      <path d="M476 150 L330 160" stroke-width="2"/>
      <path d="M276 180 Q300 168 336 178 L332 192 Q300 186 280 194 Z" fill="#b03a2e"/>
      <path d="M306 182 L314 254" stroke="#5a3a1a" stroke-width="3"/>
      <path d="M302 254 q12 12 24 0 Z" fill="url(#metal)" stroke-width="3"/>
      <path d="M296 184 L334 220 L316 250" fill="none" stroke="#3a4a6a" stroke-width="12"/>
      <path d="M306 250 h20" stroke-width="8"/>
      <path d="M284 186 L290 116 Q306 106 322 116 L314 186 Z" fill="#2f5d8a"/>
      <circle cx="306" cy="96" r="14" fill="#e8b98a"/>
      <path d="M290 92 Q306 70 322 92 Z" fill="#8a3a2a"/>
      ${arm(312, 128, 370, 118)}${arm(300, 128, 340, 132)}
      <path d="M372 76 Q396 118 372 162" fill="none" stroke="#6b4220" stroke-width="5"/>
      <path d="M372 76 L340 132 L372 162" fill="none" stroke-width="2"/>
    </g>
    ${p.cloud(470, 70, 0.9)}`, summer],

  // Myöhäisantiikin kirjasto: hyllyssä kääröjä lokeroissa, pöydällä auki oleva sivuista sidottu kirja ja kiinni oleva kirja
  hist_6_74: [`
    ${p.floor('#6b4a2a', 280)}
    <rect x="40" y="60" width="200" height="220" fill="url(#wood)"/>
    ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${52 + c * 62}" y="${72 + r * 68}" width="52" height="58" fill="#3a2514"/>${[0, 1, 2].map((k) => `<circle cx="${66 + c * 62 + k * 12}" cy="${118 + r * 68 - (k % 2) * 14}" r="7" fill="#f2e6cc" stroke-width="2"/>`).join('')}`).join('')).join('')}
    <path d="M360 60 H560 V180 H360 Z" fill="#9ec3d8"/><path d="M360 60 Q460 20 560 60 Z" fill="#9ec3d8"/><path d="M460 40 V180" stroke-width="4"/>
    <rect x="290" y="236" width="300" height="20" fill="url(#wood)"/><path d="M310 256 V320 M570 256 V320" stroke-width="10"/>
    ${p.book(420, 234, 0.8)}
    <path d="M420 234 V170" stroke-width="3"/>
    <g transform="translate(530 236)"><rect x="-34" y="-22" width="64" height="22" rx="3" fill="#8a3a2a"/><path d="M-34 -16 h64 M-34 -6 h64" stroke="#f2c14e" stroke-width="2"/><rect x="-30" y="-26" width="64" height="6" fill="#f2e6cc" stroke-width="2"/></g>
    ${p.person(262, 326, 1.3, '#efe6d2')}
    ${arm(274, 256, 350, 222)}`, indoor],

  // Keskiaikainen luentosali: opettaja korokkeella kirjan ääressä, oppilaat penkeillä kirjat sylissä, goottilaiset ikkunat
  hist_6_75: [`
    ${p.floor('#7a5a3a', 284)}
    ${[100, 260, 420, 560].map((x) => `<path d="M${x - 28} 190 V90 Q${x} 50 ${x + 28} 90 V190 Z" fill="#9ec3d8"/><path d="M${x} 66 V190 M${x - 28} 130 H${x + 28}" stroke-width="3"/>`).join('')}
    <rect x="380" y="216" width="150" height="70" fill="url(#wood)"/>
    <path d="M400 216 V120 Q440 100 470 120 V216" fill="#8a3a2a"/>
    ${p.person(440, 218, 1, '#2b2b3a')}
    <path d="M426 140 q14 -8 28 0" fill="none" stroke="#f4efe4" stroke-width="4"/>
    <path d="M480 210 L520 160 L560 170 L530 214 Z" fill="url(#wood)"/>
    <path d="M508 170 l20 -16 l26 8 l-20 16 Z" fill="#f7eed8" stroke-width="3"/>
    ${arm(452, 160, 512, 168)}
    <rect x="60" y="288" width="290" height="16" fill="url(#wood)"/><path d="M80 304 V330 M330 304 V330" stroke-width="8"/>
    ${[100, 170, 240, 310].map((x, i) => `${p.person(x, 300, 0.82, ['#4f6a8a', '#6b4a2a', '#3f6a4a', '#8a3a2a'][i])}<rect x="${x - 16}" y="250" width="32" height="10" fill="#f2e6cc" stroke-width="3"/>`).join('')}`, indoor],

  // Bagdadin oppineiden talo: holvikaarien alla oppinut kirjoittaa, ympärillä kirjahyllyjä, tähtilaite ja mosaiikkikuvioita
  hist_6_76: [`
    ${p.floor('#b07a4e', 290)}
    ${[50, 230, 410].map((x) => `<path d="M${x} 290 V140 Q${x + 90} 50 ${x + 180} 140 V290" fill="none" stroke="#efe6d2" stroke-width="16"/><path d="M${x} 290 V140 Q${x + 90} 50 ${x + 180} 140 V290" fill="none" stroke-width="4"/>`).join('')}
    <path d="M30 60 H610" stroke-width="3"/>
    ${Array.from({ length: 14 }, (_, i) => `<path d="M${50 + i * 40} 48 l12 -12 l12 12 l-12 12 Z" fill="${i % 2 ? '#2f7a8a' : '#d9a43a'}" stroke-width="2"/>`).join('')}
    <rect x="70" y="150" width="130" height="140" fill="url(#wood)"/>
    ${[0, 1, 2].map((r) => `<path d="M76 ${196 + r * 46} H194" stroke-width="4"/>${['#8a3a2a', '#2f5d8a', '#4e6b26', '#c98a3c', '#7a2a5a', '#2f5d8a', '#8a3a2a'].map((c, k) => `<rect x="${80 + k * 16}" y="${164 + r * 46}" width="12" height="32" fill="${c}" stroke-width="2"/>`).join('')}`).join('')}
    <rect x="270" y="250" width="160" height="40" fill="#8a3a2a"/>
    <path d="M270 262 H430" stroke="#f2c14e" stroke-width="3"/>
    ${p.person(320, 254, 0.9, '#efe6d2')}
    <path d="M304 178 Q320 158 336 178 Q336 168 320 162 Q304 168 304 178 Z" fill="#fbf6ea"/>
    ${p.book(380, 246, 0.42)}
    ${arm(330, 210, 372, 228)}
    <circle cx="520" cy="170" r="40" fill="url(#bronze)"/><circle cx="520" cy="170" r="28" fill="none" stroke-width="3"/>
    <path d="M490 170 H550 M520 140 V200 M500 150 L540 190" stroke-width="3"/><path d="M520 130 V108" stroke-width="4"/>
    <path d="M500 290 V250 H560 V290 Z" fill="#c0703a"/>`, desert],

  // Mesopotamialainen joenranta: tulella kiehuu pata, jota hämmennetään, vieressä tuhkakasa; rannalla pestään villaa vaahtoavassa vedessä
  hist_6_77: [`
    <path d="M0 250 H640 V360 H0 Z" fill="#d9b26a"/>
    <path d="M360 262 Q500 240 640 252 V360 H420 Q380 320 360 262 Z" fill="#4f86a6"/>
    ${p.palm(420, 250, 0.8)}${p.palm(560, 246, 0.7)}
    <path d="M90 304 L110 274 L130 304 M150 304 L130 274" stroke="#6b4220" stroke-width="7"/>
    <path d="M86 300 q14 -30 26 -8 q10 -28 22 0 q12 -20 18 8 Z" fill="#f2a03a"/>
    <path d="M70 280 Q60 220 120 214 Q180 220 170 280 Z" fill="#b8693a"/>
    <ellipse cx="120" cy="218" rx="48" ry="10" fill="#e8dcc0"/>
    ${[[100, 214], [130, 210], [118, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fbf8f0" stroke-width="2"/>`).join('')}
    <path d="M140 212 L196 150" stroke="#6b4220" stroke-width="6"/>
    ${p.person(228, 300, 1, '#8a3a2a')}
    ${arm(220, 240, 196, 156)}
    <path d="M250 320 Q280 276 310 278 Q340 280 350 320 Z" fill="#9a9690"/>
    <path d="M270 304 h20 M300 294 h22" stroke="#6d6a66" stroke-width="3"/>
    ${p.person(470, 318, 0.85, '#3f6a4a')}
    ${arm(462, 276, 440, 300)}${arm(480, 276, 492, 302)}
    <path d="M430 300 q30 -16 66 0 q-30 16 -66 0 Z" fill="#f4efe4"/>
    ${[[420, 296], [436, 286], [500, 292], [512, 306], [448, 312], [486, 316], [470, 290]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + (i % 3) * 2}" fill="#fbf8f0" stroke-width="2"/>`).join('')}
    ${p.sun(330, 80, 28, '#f6c77a')}`, desert],

  // Luostarin kirjoitushuone: munkki kirjoittaa vinon pulpetin ääressä, mustesarvi, kynttilä ja kaari-ikkuna
  hist_6_78: [`
    ${p.floor('#6b4a2a', 280)}
    <path d="M60 60 H600 V280 H60 Z" fill="#cdbf9f" stroke="none" opacity="0.5"/>
    <path d="M430 80 H540 V210 H430 Z" fill="#9ec3d8"/><path d="M430 80 Q485 34 540 80 Z" fill="#9ec3d8"/>
    <path d="M485 54 V210 M430 140 H540" stroke-width="4"/>
    <path d="M150 300 V220 M290 300 V220" stroke-width="10"/>
    <path d="M130 228 L310 192 L314 210 L134 246 Z" fill="url(#wood)"/>
    <path d="M160 222 L290 196 L292 206 L162 232 Z" fill="#f7eed8" stroke-width="3"/>
    <path d="M176 222 l90 -18 M180 228 l60 -12" stroke="#7a5a3a" stroke-width="2"/>
    ${monk(96, 322, 1.45)}
    ${arm(112, 252, 196, 222)}
    ${p.quill(202, 218, 0.36)}
    <path d="M290 198 l6 -20 l12 6 Z" fill="#e8dcc0"/>
    <rect x="330" y="120" width="70" height="90" fill="url(#wood)"/>
    ${[0, 1].map((r) => `<path d="M334 ${162 + r * 44} H396" stroke-width="3"/>${[0, 1, 2, 3].map((k) => `<rect x="${338 + k * 14}" y="${132 + r * 44}" width="10" height="30" fill="${['#8a3a2a', '#2f5d8a', '#6b4220', '#4e6b26'][k]}" stroke-width="2"/>`).join('')}`).join('')}
    <rect x="560" y="210" width="16" height="40" fill="#f4efe4"/><path d="M568 210 q-8 -14 0 -26 q8 12 0 26 Z" fill="#ffd66b"/>
    <rect x="548" y="250" width="40" height="10" fill="url(#bronze)"/>`, indoor],

  // Keskiaikaisen laivan kansi merellä: merimies kääntää tynnyrin päällä olevaa ajannäyttäjää, taustalla masto ja purje
  hist_6_79: [`
    ${p.sea(200, '#3f7aa0')}
    <rect x="30" y="250" width="580" height="90" fill="url(#wood)"/>
    ${[290, 310].map((y) => `<path d="M30 ${y} H610" stroke="#5a3a1a" stroke-width="2"/>`).join('')}
    <path d="M30 236 H610" stroke="#5a3a1a" stroke-width="10"/>
    <path d="M30 236 V250 M150 236 V250 M270 236 V250 M390 236 V250 M510 236 V250 M610 236 V250" stroke-width="6"/>
    <path d="M130 250 V40" stroke="#6b4220" stroke-width="12"/>
    <path d="M70 60 H190 Q200 140 190 200 H70 Q60 140 70 60 Z" fill="#f2e6cc"/>
    <path d="M130 60 L230 236 M130 60 L40 236" stroke-width="2"/>
    <path d="M362 304 Q354 278 362 252 H438 Q446 278 438 304 Z" fill="url(#wood)"/>
    <path d="M358 264 H442 M358 292 H442" stroke="#5a3a1a" stroke-width="5"/>
    <g transform="translate(0 30) rotate(-14 400 186)">
      <rect x="378" y="150" width="44" height="8" fill="url(#wood)"/><rect x="378" y="214" width="44" height="8" fill="url(#wood)"/>
      <path d="M384 158 Q384 180 398 186 Q384 192 384 214 H416 Q416 192 402 186 Q416 180 416 158 Z" fill="#e8f2f6"/>
      <path d="M390 162 H410 Q406 176 400 184 Q394 176 390 162 Z" fill="#e6c57a" stroke="none"/>
      <path d="M388 214 Q400 196 412 214 Z" fill="#e6c57a" stroke="none"/>
      <path d="M400 186 V206" stroke="#e6c57a" stroke-width="2"/>
    </g>
    ${p.person(316, 326, 1.1, '#2f5d8a')}
    ${arm(330, 262, 376, 246)}${arm(326, 258, 378, 200)}
    ${p.cloud(300, 80, 0.9)}${p.sun(560, 70, 26)}`, blue],

  // Keskiaikainen kauppalaiva sivulta: korkeat kokka- ja perälinnat, perässä veneen keskilinjaan saranoitu ohjauslevy ja ruorimies
  hist_6_80: [`
    ${p.cloud(120, 70, 0.8)}${p.cloud(430, 56, 0.7)}
    <path d="M90 230 Q100 300 320 304 Q520 300 548 220 Z" fill="url(#wood)"/>
    <path d="M110 250 H534 M120 272 H520" stroke="#5a3a1a" stroke-width="3"/>
    <path d="M86 230 V196 H180 V230 Z M470 230 V186 H560 V220 Z" fill="#b07a3e"/>
    <path d="M86 196 h94 M470 186 h90" stroke-width="6"/>
    <path d="M548 220 L566 222 L560 320 L530 316 Z" fill="#8a5a2b"/>
    <path d="M552 236 h12 M550 270 h12 M548 300 h12" stroke-width="3"/>
    <path d="M556 210 L520 192" stroke="#6b4220" stroke-width="6"/>
    ${p.person(500, 186, 0.6, '#8a3a2a')}
    ${arm(508, 152, 524, 190)}
    <path d="M300 230 V50" stroke="#6b4220" stroke-width="10"/>
    <path d="M220 64 H380 Q394 130 380 200 H220 Q206 130 220 64 Z" fill="#f2e6cc"/>
    <path d="M300 64 V200 M220 130 H380" stroke="#b03a2e" stroke-width="10"/>
    <path d="M300 50 l26 8 l-26 8 Z" fill="#b03a2e"/>
    ${p.sea(282, '#3f7aa0')}`, blue],

  // Suomalainen järvenranta kesäiltana: matala hirsimökki ilman piippua, savu tupruaa räystäältä ja ovesta, koivuja ja laituri
  hist_6_81: [`
    ${p.sea(250, '#5a8aa8')}
    <path d="M0 232 Q200 222 320 236 Q330 290 300 360 H0 Z" fill="url(#grass)"/>
    ${[60, 120, 520, 580].map((x, i) => p.tree(x, 250 - (i % 2) * 6, 0.4, '#3e5a2a')).join('')}
    <rect x="110" y="190" width="170" height="90" fill="#8a5a2b"/>
    ${[204, 218, 232, 246, 260].map((y) => `<path d="M110 ${y} H280" stroke="#5a3a1a" stroke-width="3"/>`).join('')}
    <path d="M96 196 L195 140 L294 196 Z" fill="#6b5a3a"/>
    <path d="M104 190 L195 146 L286 190" fill="none" stroke="#4e6b26" stroke-width="5"/>
    <path d="M176 280 V222 H214 V280 Z" fill="#2b1a0c"/>
    <path d="M214 280 V222 L232 230 V280 Z" fill="#6b4220"/>
    <g fill="#9a9690" stroke="none" opacity="0.75">
      <circle cx="190" cy="214" r="10"/><circle cx="184" cy="196" r="13"/><circle cx="192" cy="174" r="15"/>
      <circle cx="250" cy="170" r="9"/><circle cx="262" cy="150" r="13"/><circle cx="246" cy="128" r="16"/><circle cx="262" cy="100" r="20"/>
      <circle cx="140" cy="174" r="9"/><circle cx="130" cy="154" r="12"/>
    </g>
    ${birch(60, 296, 0.9)}${birch(330, 262, 0.7)}
    <path d="M360 268 H520 V282 H360 Z" fill="url(#wood)"/><path d="M380 282 V300 M440 282 V300 M500 282 V300" stroke-width="5"/>
    ${p.sun(520, 110, 30, '#ffb86b')}`, summer],

  // Kiinalainen kauppapuoti: kauppias siirtelee sormin helmiä puukehyksen tangoilla, tiskillä reikäkolikoita ja riisisäkkejä
  hist_6_82: [`
    ${p.floor('#7a5a3a', 290)}
    <path d="M60 110 V290 M580 110 V290" stroke-width="10"/>
    <path d="M30 116 Q320 80 610 116 Q616 100 600 98 Q320 60 40 98 Q24 100 30 116 Z" fill="#b03a2e"/>
    ${[160, 480].map((x) => `<path d="M${x} 100 V130" stroke-width="3"/><ellipse cx="${x}" cy="148" rx="16" ry="20" fill="#e0603a"/>`).join('')}
    ${p.person(320, 230, 1.1, '#2f5d8a')}
    <path d="M304 140 Q320 124 336 140 Z" fill="#2b1a0c"/>
    <rect x="100" y="228" width="440" height="62" fill="url(#wood)"/>
    <rect x="210" y="196" width="220" height="68" rx="4" fill="none" stroke="#6b4220" stroke-width="10"/>
    <path d="M210 216 H430" stroke="#6b4220" stroke-width="5"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const x = 232 + i * 25;
      const up = i % 3 === 0;
      return `<path d="M${x} 200 V260" stroke-width="2"/>
        <ellipse cx="${x}" cy="${up ? 212 : 204}" rx="9" ry="5" fill="#8a3a2a" stroke-width="2"/>
        ${[0, 1, 2, 3, 4].map((k) => `<ellipse cx="${x}" cy="${(i % 2 ? 228 : 224) + k * 8 + (k >= i % 4 ? 6 : 0)}" rx="9" ry="4" fill="#8a3a2a" stroke-width="2"/>`).join('')}`;
    }).join('')}
    ${arm(300, 180, 282, 228)}${arm(340, 180, 358, 230)}
    ${[[470, 220], [494, 222], [518, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="url(#bronze)" stroke-width="3"/><rect x="${x - 3}" y="${y - 3}" width="6" height="6" fill="#5a3a1a" stroke="none"/>`).join('')}
    <path d="M110 330 Q100 270 140 262 Q180 270 170 330 Z M160 330 Q154 280 190 274 Q224 280 216 330 Z" fill="#e8dcc0"/>`, indoor],
};
