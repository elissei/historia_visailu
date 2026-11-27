// 6. luokka: antiikki, keskiaika ja Suomen 1800-luku (hist_6_06 – hist_6_40)
import * as p from './svg-parts.mjs';

const night = { sky: ['#4a5a7a', '#1f2738'] };
const dusk = { sky: ['#f2b072', '#8a3a2a'] };
const winter = { sky: ['#e6eef2', '#9fb3c2'] };

export default {
  // Kaupunkivaltio: kukkulan temppeli, muurit ja talot
  hist_6_06: [`
    ${p.ground()}
    <path d="M140 270 Q230 140 330 150 Q430 140 520 270 Z" fill="#b79b6a"/>
    ${p.temple(255, 160, 150, 70)}
    <path d="M60 300 V245 H580 V300" fill="none" stroke-width="10" stroke="#8a7a5a"/>
    ${[90, 170, 410, 490].map((x) => p.house(x, 300, 50, 40, '#efe6d2', '#b05a3a')).join('')}`],

  // Demokratia: kansalaiset äänestävät kädet ylhäällä, äänestysruukku
  hist_6_07: [`
    ${p.floor('#c9b58a', 270)}
    ${p.column(80, 270, 200)}${p.column(560, 270, 200)}
    ${p.person(200, 300, 1, '#f2e6cc', '#e8b98a', true)}
    ${p.person(290, 300, 1.1, '#e4d8bd', '#d9a57a', true)}
    ${p.person(380, 300, 1, '#f2e6cc', '#c98a5a', false)}
    <path d="M440 300 Q430 240 460 220 H500 Q530 240 520 300 Z" fill="#b8643a"/>
    <path d="M445 250 h70" stroke="#2b1a0c" stroke-width="3"/>
    <g fill="#f2e6cc"><circle cx="468" cy="212" r="7"/><circle cx="486" cy="206" r="7"/></g>`],

  // Rooman neuvosto: pylväät ja toogapukuiset istumassa
  hist_6_08: [`
    ${p.floor('#a8875a', 260)}
    ${p.column(70, 260, 210)}${p.column(160, 260, 210)}${p.column(480, 260, 210)}${p.column(570, 260, 210)}
    <path d="M60 300 Q320 210 580 300" fill="none" stroke="#7a5a3a" stroke-width="18"/>
    ${[170, 245, 320, 395, 470].map((x, i) => p.person(x, 290 - (i === 2 ? 30 : i % 4 === 0 ? 0 : 18), 0.85, '#f7f1e2')).join('')}
    <path d="M300 205 h40" stroke="#b03a2e" stroke-width="6"/>`],

  // Kolosseum
  hist_6_09: [`
    ${p.sand()}
    <path d="M100 270 V120 Q320 70 540 120 V270 Z" fill="#d9c49a"/>
    ${[0, 1, 2].map((r) => Array.from({ length: 9 }, (_, i) => `<path d="M${128 + i * 46} ${255 - r * 48} v-22 q12 -16 24 0 v22 Z" fill="#5a3a1a"/>`).join('')).join('')}
    <path d="M100 160 Q320 115 540 160 M100 208 Q320 163 540 208" fill="none"/>
    <path d="M430 270 L540 150 V270 Z" fill="#c9b58a"/>`, dusk],

  // Länsi-Rooman tuho: kaatunut pylväs ja pudonnut kotkalippu, palava taivas
  hist_6_10: [`
    ${p.ground('#6b5a3a')}
    ${p.column(140, 270, 170)}
    <g transform="rotate(78 360 270)">${p.column(360, 270, 170)}</g>
    <g transform="rotate(-30 470 250)">
      <path d="M470 290 V140" stroke="url(#wood)" stroke-width="10"/>
      <path d="M440 150 q30 -40 60 0 q-30 -12 -60 0 Z" fill="#d9a43a"/>
      <rect x="445" y="160" width="50" height="40" fill="#8a1f1f"/>
    </g>
    <g fill="#ff8a2a" stroke="none" opacity="0.8"><path d="M520 260 q10 -40 30 -20 q0 -40 20 -50 q10 30 20 70 Z"/></g>`, dusk],

  // Feodalismi: valtapyramidi (kruunu, kypärä, risti, viljalyhde)
  hist_6_11: [`
    <path d="M320 40 L560 320 H80 Z" fill="#e8d6a8"/>
    <path d="M250 122 H390 M180 204 H460 M120 275 H520" stroke-width="4"/>
    ${p.crown(320, 108, 0.55)}
    <g transform="translate(270 182)"><path d="M0 -10 Q0 -50 30 -50 Q60 -50 60 -10 V10 H0 Z" fill="url(#metal)"/><path d="M8 -12 h44" stroke-width="5"/></g>
    <path d="M370 140 v60 M350 160 h40" stroke="#b03a2e" stroke-width="10"/>
    <g transform="translate(320 300)">${[-40, -20, 0, 20, 40].map((dx) => `<path d="M${dx / 2} 0 L${dx} -50" stroke="#c99a2e" stroke-width="5"/><ellipse cx="${dx}" cy="-56" rx="6" ry="12" fill="#e2b93b"/>`).join('')}</g>`],

  // Ritari: kypärä, kilpi ja peitset
  hist_6_12: [`
    ${p.ground()}
    <path d="M120 320 L520 60" stroke="url(#wood)" stroke-width="14"/>
    <path d="M520 60 l-10 30 l30 -20 Z" fill="url(#metal)"/>
    <path d="M200 270 L240 80" stroke-width="6"/><path d="M240 80 l60 18 l-58 20 Z" fill="#2f5d8a"/>
    <g transform="translate(330 200)">
      <path d="M-60 40 V-40 Q-60 -110 0 -110 Q60 -110 60 -40 V40 Z" fill="url(#metal)"/>
      <path d="M-50 -30 H50" stroke-width="10"/><path d="M0 -110 V30" stroke-width="3"/>
      <path d="M0 -110 q30 -40 70 -30 q-30 10 -40 40" fill="#b03a2e"/>
    </g>
    ${p.shield(470, 240, 0.9, '#b03a2e', '<path d="M0 -45 V45 M-35 -5 H35" stroke="#f2c14e" stroke-width="10"/>')}`],

  // Kirkko ja luostari: kirkko, kirjat ja sairaalan yrttipenkki
  hist_6_13: [`
    ${p.ground()}${p.church(300, 280, 1)}
    ${p.book(500, 300, 0.7)}
    <g transform="translate(110 290)">${[0, 26, 52].map((dx) => `<path d="M${dx} 0 q-8 -30 0 -50 q8 20 0 50" fill="#6f9a3a"/>`).join('')}</g>`],

  // Killat: käsityöläisten riippukyltit (kenkä, leipä, vasara)
  hist_6_14: [`
    ${p.floor('#8a6a4a', 300)}
    <rect x="30" y="60" width="580" height="240" fill="#d9c49a"/>
    <path d="M30 60 H610" stroke-width="10"/>
    ${[130, 320, 510].map((x) => `<path d="M${x - 50} 60 V40 M${x} 60 v30 M${x - 40} 90 h80" stroke-width="5"/>
      <rect x="${x - 55}" y="90" width="110" height="90" rx="10" fill="#7a3a2a"/>`).join('')}
    <path d="M100 160 V120 h30 l20 25 h20 v15 Z" fill="#3a2514"/>
    <path d="M285 155 Q285 115 320 115 Q355 115 355 155 Z" fill="#e2a95a"/><path d="M300 125 l8 20 M320 120 v25 M340 125 l-8 20" stroke-width="3"/>
    <rect x="500" y="110" width="16" height="60" fill="url(#wood)"/><rect x="480" y="102" width="56" height="22" fill="url(#metal)"/>`],

  // Musta surma: ruttolääkärin nokkanaamio, rotat ja yötaivas
  hist_6_15: [`
    ${p.ground('#3a3a2e')}
    <circle cx="520" cy="80" r="30" fill="#e8e2c8"/>
    <g transform="translate(300 180)">
      <path d="M-80 -90 Q0 -150 80 -90 L90 -70 H-90 Z" fill="#2b2b2b"/>
      <path d="M-120 -70 H120 L100 -60 H-100 Z" fill="#2b2b2b"/>
      <path d="M-50 -60 Q-60 20 -10 40 L180 80 L10 -20 Q30 -60 0 -60 Z" fill="#e8dcc2"/>
      <circle cx="-25" cy="-28" r="16" fill="#9fd0c8"/><circle cx="-25" cy="-28" r="6" fill="#2b1a0c"/>
    </g>
    <g transform="translate(140 300)"><ellipse cx="0" cy="0" rx="30" ry="16" fill="#6b6460"/><circle cx="28" cy="-6" r="10" fill="#6b6460"/><path d="M-30 0 q-30 10 -40 -10" fill="none" stroke-width="3"/></g>`, night],

  // Ruotsin valtapiiri: ristiretkilaiva saapuu Suomen rannikolle
  hist_6_16: [`
    ${p.sea(240)}
    <path d="M0 210 Q90 180 180 200 L220 240 H0 Z" fill="url(#grass)"/>
    ${p.tree(60, 215, 0.6)}${p.tree(130, 210, 0.7)}
    ${p.sailship(400, 260, 0.95, true)}`],

  // Keskiajan Turku: linna joen suulla ja tuomiokirkko
  hist_6_17: [`
    ${p.ground()}
    <path d="M0 300 Q200 280 320 310 T640 300 V360 H0 Z" fill="#4f86a6"/>
    ${p.castle(220, 280, 0.75, '#2f5d8a')}
    ${p.church(500, 270, 0.75)}`],

  // Hansaliitto: koggilaiva, tynnyrit ja laituri
  hist_6_18: [`
    ${p.sea(260)}
    <rect x="0" y="230" width="200" height="40" fill="url(#wood)"/>
    ${[40, 90, 140].map((x) => `<g><rect x="${x - 18}" y="180" width="36" height="50" rx="10" fill="#a8743e"/><path d="M${x - 18} 195 h36 M${x - 18} 215 h36" stroke-width="3"/></g>`).join('')}
    ${p.sailship(410, 270, 0.95)}`],

  // Kirjapaino: puinen prässi ja painettu arkki
  hist_6_19: [`
    ${p.floor()}
    <rect x="170" y="60" width="26" height="230" fill="url(#wood)"/><rect x="380" y="60" width="26" height="230" fill="url(#wood)"/>
    <rect x="150" y="50" width="276" height="30" fill="url(#wood)"/>
    <rect x="150" y="170" width="276" height="22" fill="url(#wood)"/>
    <path d="M288 80 V140" stroke-width="12"/><rect x="230" y="138" width="116" height="20" fill="url(#metal)"/>
    <path d="M288 110 H200" stroke-width="8"/><circle cx="198" cy="110" r="9" fill="#2b1a0c"/>
    <rect x="440" y="160" width="140" height="110" fill="#f7eed8"/>
    ${[180, 200, 220, 240].map((y) => `<path d="M455 ${y} h110" stroke="#2b1a0c" stroke-width="5" stroke-dasharray="10 5"/>`).join('')}`],

  // Renessanssi: kupolikirkko nousevan auringon edessä
  hist_6_20: [`
    ${p.sun(320, 200, 120, '#ffd98a')}
    ${p.ground('#9a7a4a')}
    <rect x="190" y="180" width="260" height="90" fill="#efe6d2"/>
    <path d="M230 180 Q320 40 410 180 Z" fill="#c8683a"/>
    <path d="M260 180 Q320 70 380 180 M320 70 V180" fill="none" stroke="#f2e6cc" stroke-width="5"/>
    <path d="M308 70 h24 v-24 h-24 Z" fill="#efe6d2"/>
    ${[215, 265, 375, 425].map((x) => `<path d="M${x - 10} 270 v-40 q10 -14 20 0 v40 Z" fill="#3a2514"/>`).join('')}`],

  // Suomen sota: lumikenttä, tykki ja liput
  hist_6_31: [`
    ${p.snow()}
    ${p.tree(70, 260, 0.9, '#3e5a2a')}${p.tree(570, 255, 1, '#3e5a2a')}
    <g transform="translate(300 260)">
      <path d="M-40 -40 L120 -80 L126 -62 L-30 -16 Z" fill="#3a3a3a"/>
      <circle cx="-10" cy="0" r="34" fill="url(#wood)"/><circle cx="-10" cy="0" r="8" fill="#2b1a0c"/>
      <path d="M-10 -34 V34 M-44 0 H24" stroke-width="3"/>
    </g>
    <g fill="#ccc" stroke="none" opacity="0.8"><circle cx="460" cy="160" r="22"/><circle cx="490" cy="140" r="28"/><circle cx="440" cy="135" r="16"/></g>
    <path d="M160 270 V130" stroke-width="5"/><path d="M160 130 h60 v40 h-60 Z" fill="#2f5d8a"/><path d="M160 150 h60 M182 130 v40" stroke="#f2c14e" stroke-width="8"/>`, winter],

  // Porvoon maapäivät: valtaistuin, kruunu ja säätyjen liput
  hist_6_32: [`
    ${p.floor('#7a2a2a', 280)}
    <rect x="40" y="40" width="560" height="240" fill="#d9c49a"/>
    <path d="M260 280 V110 Q320 60 380 110 V280 Z" fill="#8a1f1f"/>
    <rect x="280" y="190" width="80" height="40" fill="#c9a15a"/>
    ${p.crown(320, 150, 0.6)}
    ${[110, 180, 460, 530].map((x, i) => `<path d="M${x} 280 V100" stroke-width="5"/><path d="M${x} 100 h40 v60 l-20 -12 l-20 12 Z" fill="${['#2f5d8a', '#b03a2e', '#4e6b26', '#d9a43a'][i]}"/>`).join('')}`],

  // Snellman: sanomalehti, sulkakynä ja kirjapino
  hist_6_33: [`
    ${p.floor('#5a3a1a', 260)}
    <rect x="120" y="80" width="250" height="200" fill="#f7eed8" transform="rotate(-6 245 180)"/>
    <g transform="rotate(-6 245 180)">
      <path d="M140 110 h210" stroke-width="10"/>
      ${[140, 160, 180, 200, 220, 240].map((y) => `<path d="M140 ${y} h95 M255 ${y} h95" stroke="#7a5a3a" stroke-width="3"/>`).join('')}
    </g>
    ${p.quill(460, 260, 1)}
    <rect x="410" y="230" width="150" height="24" fill="#2f5d8a"/><rect x="420" y="206" width="130" height="24" fill="#8a1f1f"/>`],

  // Lönnrot: runonkerääjä vaeltaa metsässä
  hist_6_34: [`
    ${p.ground()}
    ${p.tree(70, 260, 1.2, '#3e5a2a')}${p.tree(140, 255, 0.9, '#4e6b26')}${p.tree(560, 255, 1.3, '#3e5a2a')}
    <path d="M200 330 Q320 280 640 300" fill="none" stroke="#a8875a" stroke-width="22"/>
    ${p.person(330, 280, 1.3, '#4a5a3a')}
    <rect x="345" y="170" width="30" height="45" rx="8" fill="#8a5a2b"/>
    <path d="M300 285 L280 165" stroke="url(#wood)" stroke-width="7"/>
    ${p.scroll(420, 120, 90, 70, 3)}`],

  // Kalevala: kantele
  hist_6_35: [`
    ${p.ground()}${p.sun(120, 80, 30)}
    <g transform="rotate(-12 330 200)">
      <path d="M170 240 L480 210 Q520 180 500 150 L190 150 Q160 190 170 240 Z" fill="url(#wood)"/>
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M200 ${168 + i * 14} L${480 - i * 4} ${160 + i * 10}" stroke="#f2e6cc" stroke-width="2"/>`).join('')}
      <circle cx="300" cy="205" r="10" fill="#3a2514"/>
    </g>`],

  // Runeberg: isänmaallinen runo ja järvimaisema
  hist_6_36: [`
    <path d="M0 230 Q160 210 320 225 T640 220 V280 H0 Z" fill="#4f86a6"/>
    ${p.ground()}
    ${p.tree(470, 230, 0.7, '#3e5a2a')}${p.tree(520, 228, 0.9, '#3e5a2a')}${p.tree(580, 232, 0.7, '#3e5a2a')}
    ${p.scroll(110, 90, 200, 140, 5)}
    <g fill="#2b1a0c" stroke="none"><circle cx="350" cy="130" r="9"/><circle cx="380" cy="110" r="9"/></g>
    <path d="M358 130 V80 M388 110 V60 L358 80" stroke-width="4" fill="none"/>`],

  // Aleksis Kivi: seitsemän veljeksen joukko metsän laidalla
  hist_6_37: [`
    ${p.ground()}
    ${p.tree(40, 250, 1.3, '#3e5a2a')}${p.tree(600, 250, 1.3, '#3e5a2a')}
    ${[110, 170, 230, 290, 350, 410, 470].map((x, i) => p.person(x + 30, 300 - (i % 2) * 6, 0.9 + (i % 3) * 0.1, ['#5a6a3a', '#7a4a2a', '#4a5a7a', '#8a6a3a', '#5a4a3a', '#6a7a4a', '#7a3a2a'][i])).join('')}`],

  // Minna Canth: teatterin näyttämö ja naishahmo
  hist_6_38: [`
    ${p.floor('#5a3a1a', 290)}
    <rect x="40" y="40" width="560" height="250" fill="#2b2420"/>
    <path d="M40 40 Q120 160 100 290 H40 Z M600 40 Q520 160 540 290 H600 Z" fill="#8a1f1f"/>
    <path d="M40 40 H600 V80 Q320 110 40 80 Z" fill="#a82828"/>
    <ellipse cx="320" cy="290" rx="150" ry="20" fill="#e8c76a" opacity="0.5" stroke="none"/>
    <g transform="translate(320 290)"><path d="M-40 0 L-18 -90 Q0 -100 18 -90 L40 0 Z" fill="#3a4a6a"/><circle cx="0" cy="-110" r="16" fill="#e8b98a"/><path d="M-16 -116 q16 -26 32 0" fill="#5a3a1a"/></g>`],

  // Imperialismi: maapallo, jonne on pystytetty siirtomaiden liput
  hist_6_39: [`
    <circle cx="320" cy="200" r="130" fill="#6f9fb8"/>
    <path d="M260 90 q40 20 30 70 q-10 40 30 80 q-20 30 -50 30 q-20 -50 -30 -100 q-10 -40 20 -80 Z" fill="#8fae4a"/>
    <path d="M360 120 q50 0 70 50 q-10 30 -40 20 q-30 -20 -30 -70 Z" fill="#8fae4a"/>
    ${[[285, 120, '#b03a2e'], [310, 220, '#2f5d8a'], [400, 150, '#d9a43a'], [250, 260, '#f2f2f2']].map(([x, y, c]) => `<path d="M${x} ${y} V${y - 60}" stroke-width="4"/><path d="M${x} ${y - 60} h36 v24 h-36 Z" fill="${c}"/>`).join('')}`],

  // Haminan rauha: rauhansopimus, sinetti ja kaksi lippua
  hist_6_40: [`
    ${p.floor('#5a3a1a', 270)}
    ${p.scroll(210, 80, 220, 160, 6)}
    <circle cx="390" cy="220" r="22" fill="#b03a2e"/><path d="M380 240 l-8 30 M400 240 l8 30" stroke="#b03a2e" stroke-width="6"/>
    ${p.quill(500, 270, 0.9)}
    <path d="M100 270 V90" stroke-width="5"/><path d="M100 90 h70 v46 h-70 Z" fill="#f2f2f2"/><path d="M100 105 h70" stroke="#2f5d8a" stroke-width="10"/><path d="M100 121 h70" stroke="#b03a2e" stroke-width="10"/>
    <path d="M540 270 V90" stroke-width="5"/><path d="M540 90 h70 v46 h-70 Z" fill="#2f5d8a"/><path d="M540 113 h70 M566 90 v46" stroke="#f2c14e" stroke-width="10"/>`],
};
