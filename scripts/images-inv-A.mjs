// Keksinnöt A: esihistoriasta 1800-luvun alkuun (hist_6_51 – hist_6_62, hist_7_58 – hist_7_69)
import * as p from './svg-parts.mjs';
import { stars } from './images-9.mjs';

const night = { sky: ['#3a4a6a', '#141a28'] };
const winter = { sky: ['#e6eef2', '#9fb3c2'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const desert = { sky: ['#f6e3b0', '#d9a860'] };
const storm = { sky: ['#8a909a', '#3a3f48'] };
const indoor = { sky: ['#e8d6b0', '#a8865a'] };

// Hammasratas (keskipiste, säde, piikkien määrä)
const gear = (cx, cy, r, n = 10, fill = 'url(#bronze)') => {
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i * Math.PI) / n;
    const rr = i % 2 ? r * 0.8 : r;
    return `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
  });
  return `<polygon points="${pts.join(' ')}" fill="${fill}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.22}" fill="#5a3a1a"/>`;
};
// Lehmä sivulta
const cow = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-70" y="-90" width="130" height="60" rx="22" fill="#f4efe4"/>
    <path d="M-50 -30 V0 M-30 -30 V0 M30 -30 V0 M48 -30 V0" stroke-width="9"/>
    <path d="M-40 -84 q16 6 10 26 q-18 4 -24 -12 Z M10 -60 q18 -10 28 6 q-10 18 -28 10 Z" fill="#3a2a1a" stroke="none"/>
    <rect x="50" y="-110" width="44" height="40" rx="14" fill="#f4efe4"/>
    <path d="M56 -110 l-8 -14 M86 -110 l8 -14" stroke-width="5"/>
    <rect x="70" y="-86" width="28" height="18" rx="8" fill="#e8b0a0"/>
    <circle cx="68" cy="-96" r="3" fill="#2b1a0c" stroke="none"/>
    <path d="M-70 -80 q-16 20 -8 44" fill="none" stroke-width="4"/>
  </g>`;

export default {
  // Kivikautinen luola talviyönä: luolan suulta hehkuu lämmin valo, ulkona lunta ja tähtiä
  hist_6_51: [`
    ${stars(30, 180)}
    ${p.snow()}
    <path d="M60 300 Q80 120 230 90 Q400 70 470 160 Q530 230 560 300 Z" fill="url(#stone)"/>
    <path d="M200 300 Q210 190 300 170 Q380 170 400 300 Z" fill="#3a2514"/>
    <ellipse cx="300" cy="280" rx="80" ry="30" fill="#f2a03a" stroke="none" opacity="0.75"/>
    <ellipse cx="300" cy="268" rx="40" ry="18" fill="#ffd66b" stroke="none" opacity="0.8"/>
    ${p.person(250, 300, 0.7, '#7a5a3a')}${p.person(350, 300, 0.65, '#8a6a4a')}
    <path d="M520 300 q20 -40 50 -30 M540 300 q16 -30 40 -20" fill="none" stroke="#f4efe4" stroke-width="8"/>`, night],

  // Talvinen metsä: kaksi rinnakkaista latua kiemurtelee lumella mäen yli, kaukana hirvi
  hist_6_52: [`
    ${p.snow()}
    ${p.tree(90, 270, 1, '#3e5a2a')}${p.tree(150, 262, 0.8, '#4e6b26')}${p.tree(560, 262, 1.1, '#3e5a2a')}
    <path d="M200 355 Q280 320 300 290 Q330 255 420 250" fill="none" stroke="#9fb3c2" stroke-width="5"/>
    <path d="M230 358 Q305 322 322 294 Q350 262 424 260" fill="none" stroke="#9fb3c2" stroke-width="5"/>
    <g transform="translate(470 250)"><rect x="-30" y="-36" width="56" height="24" rx="10" fill="#6b4220"/>
      <path d="M-24 -14 V0 M-12 -14 V0 M10 -14 V0 M20 -14 V0" stroke-width="4"/>
      <path d="M22 -30 l14 -14 l10 4 l-6 10 Z" fill="#6b4220"/><path d="M34 -44 l-6 -12 M38 -44 l8 -12" stroke-width="3"/></g>
    <path d="M380 300 L420 190" stroke-width="5"/><path d="M420 190 l-4 -16 l10 12 Z" fill="url(#stone)"/>
    ${p.cloud(120, 70, 0.9)}`, winter],

  // Kivikautinen pelto: härkäpari ikeessä, takana suorat vaot ja kylvösiemenkori
  hist_6_53: [`
    ${p.ground('#a8743e')}
    ${[0, 1, 2, 3, 4].map((i) => `<path d="M${40 + i * 30} ${290 + i * 14} Q300 ${282 + i * 14} 600 ${276 + i * 14}" fill="none" stroke="#6b4220" stroke-width="4"/>`).join('')}
    <g transform="translate(330 260)">
      <rect x="-110" y="-70" width="100" height="44" rx="16" fill="#8a5a3a"/><rect x="0" y="-74" width="100" height="44" rx="16" fill="#7a4a2a"/>
      <path d="M-100 -26 V6 M-30 -26 V6 M10 -30 V6 M80 -30 V6" stroke-width="7"/>
      <rect x="-16" y="-88" width="26" height="26" rx="8" fill="#8a5a3a"/><rect x="96" y="-92" width="26" height="26" rx="8" fill="#7a4a2a"/>
      <path d="M-40 -84 H130" stroke="#5a3a1a" stroke-width="8"/></g>
    <path d="M100 320 h50 l-8 24 h-34 Z" fill="url(#wood)"/>
    ${p.sun(520, 70, 30)}`],

  // Niilin tulva: tulvavesi peittää pellot pyramidien edessä, aamutaivaalla kirkas tähti nousee
  hist_6_54: [`
    ${p.sand()}
    <path d="M300 60 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6 Z" fill="#fffbe8" stroke="none"/>
    <path d="M60 250 L150 140 L240 250 Z M220 250 L290 165 L360 250 Z" fill="#e0bf7a"/>
    <path d="M0 270 Q150 250 320 275 T640 265 V330 Q480 320 320 335 T0 325 Z" fill="#4f86a6"/>
    <path d="M60 295 q20 -8 40 0 M300 305 q20 -8 40 0 M500 292 q20 -8 40 0" fill="none" stroke="#cfe6f2" stroke-width="3"/>
    ${p.palm(470, 262, 0.9)}${p.palm(560, 258, 0.75)}
    ${p.sun(560, 96, 26, '#f6c77a')}`, desert],

  // Välimeren satama: kauppalaiva, ruukkuja ja purppurakangasta sekä savitaulu, jossa abstrakteja merkkejä
  hist_6_55: [`
    ${p.sea(240, '#3f7aa0')}
    <rect x="0" y="260" width="300" height="100" fill="url(#stone)"/>
    ${p.sailship(460, 240, 0.7)}
    ${[60, 100, 140].map((x) => `<path d="M${x - 14} 260 Q${x - 18} 230 ${x - 6} 218 H${x + 6} Q${x + 18} 230 ${x + 14} 260 Z" fill="#c0703a"/>`).join('')}
    <path d="M170 262 V228 h60 v34" fill="#7a2a5a"/>
    <rect x="80" y="280" width="140" height="56" rx="6" fill="#c69a5f"/>
    <path d="M98 298 l8 -8 l8 8 M128 290 v16 h10 M156 292 q8 12 16 0 M186 290 l10 16 M100 322 h14 M128 316 l8 10 l8 -10 M160 314 v14 M178 318 h20" fill="none" stroke="#5a3a1a" stroke-width="3"/>`, blue],

  // Muinainen tori: vaaka, jolla punnitaan metallimöhkäleitä, vieressä viljasäkki ja lammas vaihdettavaksi
  hist_6_56: [`
    ${p.sand()}
    <path d="M60 240 V120 H580 V240" fill="none" stroke-width="6"/><path d="M40 120 L320 70 L600 120 Z" fill="#b03a2e"/>
    <rect x="200" y="230" width="240" height="20" fill="url(#wood)"/><path d="M220 250 V300 M420 250 V300" stroke-width="8"/>
    <path d="M320 230 V150 M260 160 H380" stroke-width="5"/><path d="M262 160 l-20 40 h40 Z M378 160 l-20 40 h40 Z" fill="none" stroke-width="3"/>
    <path d="M238 200 q24 14 48 0 Z M354 200 q24 14 48 0 Z" fill="url(#bronze)"/>
    <path d="M250 196 l8 -8 l10 6 l-6 8 Z M366 196 l10 -6 l8 8 l-10 4 Z" fill="#f2c14e"/>
    <path d="M100 300 Q90 250 120 240 Q150 250 140 300 Z" fill="#d9c49a"/>
    <g transform="translate(520 300)"><ellipse cx="0" cy="-30" rx="40" ry="24" fill="#f4efe4"/><path d="M-24 -10 V6 M20 -10 V6" stroke-width="6"/><ellipse cx="42" cy="-40" rx="14" ry="11" fill="#3a2a1a"/></g>`, desert],

  // Kreikkalainen kylpyhuone: vesi tulvii ammeen reunan yli, vieressä vesimalja, jossa kultainen kruunu
  hist_6_57: [`
    ${p.floor('#cdbf9f', 280)}
    ${p.column(90, 280, 220)}${p.column(550, 280, 220)}
    <path d="M180 200 H460 Q460 280 400 280 H240 Q180 280 180 200 Z" fill="#e4d8bd"/>
    <path d="M186 206 H454" stroke="#4f86a6" stroke-width="10"/>
    <path d="M190 204 q-20 30 -14 76 M450 204 q20 30 14 76" fill="none" stroke="#6fa6c6" stroke-width="8"/>
    <ellipse cx="320" cy="290" rx="200" ry="10" fill="#6fa6c6" stroke="none" opacity="0.7"/>
    <path d="M300 180 q10 -14 20 0 M250 186 q10 -12 20 0" fill="none" stroke="#cfe6f2" stroke-width="3"/>
    <path d="M480 280 V240 H530 V280 Z" fill="url(#bronze)"/><path d="M484 246 H526" stroke="#4f86a6" stroke-width="6"/>
    ${p.crown(505, 238, 0.35)}`, indoor],

  // Oppineen pöytä: laskulauta, jossa kivet riveissä, öljylamppu ja muistiinpanokäärö
  hist_6_58: [`
    ${p.floor('#6b4a2a', 270)}
    <rect x="80" y="210" width="480" height="30" fill="url(#wood)"/><path d="M110 240 V320 M530 240 V320" stroke-width="10"/>
    <rect x="160" y="120" width="250" height="90" fill="#c69a5f"/>
    ${[0, 1, 2, 3].map((c) => `<path d="M${200 + c * 56} 128 V202" stroke="#7a5a3a" stroke-width="3"/>`).join('')}
    ${[[200, 3], [256, 1], [368, 2]].map(([x, n]) => Array.from({ length: n }, (_, i) => `<circle cx="${x}" cy="${190 - i * 20}" r="8" fill="#e8e0d0"/>`).join('')).join('')}
    <path d="M460 200 q20 -24 46 -10 q-10 14 -46 10 Z" fill="url(#bronze)"/><path d="M506 192 q10 -16 4 -30 q-14 14 -4 30 Z" fill="#ffd66b"/>
    ${p.scroll(450, 120, 70, 50, 3)}`, indoor],

  // Paperin valmistus: kuituliemiallas, siivilä kehyksessä ja kuivumaan ripustetut arkit
  hist_6_59: [`
    ${p.ground()}
    <path d="M60 110 H580" stroke-width="4" fill="none"/><path d="M70 110 V280 M570 110 V280" stroke-width="7"/>
    ${[110, 210, 310, 410, 500].map((x) => `<rect x="${x}" y="112" width="60" height="70" fill="#f7eed8"/>`).join('')}
    <path d="M180 300 H400 L380 240 H200 Z" fill="url(#wood)"/>
    <ellipse cx="290" cy="242" rx="88" ry="10" fill="#e8dcc0"/>
    <rect x="300" y="200" width="110" height="60" fill="none" stroke="#6b4220" stroke-width="7" transform="rotate(-18 355 230)"/>
    ${p.tree(540, 300, 0.8)}
    <path d="M90 300 q10 -30 30 -40 q-4 24 -30 40 Z" fill="#6a8a4a"/>`, blue],

  // Yötaivas: värikkäät ilotulitteet räiskyvät kylän yllä
  hist_6_60: [`
    ${stars(24, 200)}
    ${p.ground('#3e4a2a')}
    ${[[180, 110, '#f2c14e'], [340, 80, '#e0603a'], [480, 130, '#8fd0f0']].map(([x, y, c]) => Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      return `<path d="M${(x + Math.cos(a) * 14).toFixed(1)} ${(y + Math.sin(a) * 14).toFixed(1)} L${(x + Math.cos(a) * 50).toFixed(1)} ${(y + Math.sin(a) * 50).toFixed(1)}" fill="none" stroke="${c}" stroke-width="4"/>`;
    }).join('')).join('')}
    <path d="M340 250 Q336 180 340 132" fill="none" stroke="#f2c14e" stroke-width="2" stroke-dasharray="4 8"/>
    ${p.house(120, 285, 70, 50, '#8a6a4a', '#5a2a1a')}${p.house(440, 280, 80, 56, '#9a7a5a', '#5a2a1a')}`, night],

  // Keskiaikainen viljapelto tuulisena päivänä: jauhosäkit, käsikivi ja tuulen tuivertamat pilvet
  hist_6_61: [`
    ${p.ground('#c9a84a')}
    ${Array.from({ length: 16 }, (_, i) => `<path d="M${40 + i * 36} 300 q6 -30 14 -50" fill="none" stroke="#8a6a2a" stroke-width="3"/>`).join('')}
    ${p.cloud(80, 70, 0.9)}${p.cloud(360, 50, 1.1)}
    <path d="M200 100 q40 -10 80 0 M220 130 q50 -10 100 0 M420 110 q40 -10 80 0" fill="none" stroke="#fbf6ea" stroke-width="4"/>
    <path d="M380 320 Q370 260 410 250 Q450 260 440 320 Z M460 322 Q450 270 485 262 Q520 270 512 322 Z" fill="#efe6d2"/>
    <ellipse cx="220" cy="300" rx="60" ry="18" fill="url(#stone)"/><ellipse cx="220" cy="284" rx="56" ry="16" fill="url(#stone)"/>
    <path d="M220 270 V250" stroke-width="7"/>`],

  // Luostarin kirjoitushuone: avoin kirja, jonka rivit näyttävät sumeilta, kynttilä ja kaari-ikkuna
  hist_6_62: [`
    ${p.floor('#6b4a2a', 270)}
    <path d="M420 60 H540 V200 H420 Z" fill="#9ec3d8"/><path d="M420 60 Q480 20 540 60 Z" fill="#9ec3d8"/>
    <path d="M480 40 V200 M420 130 H540" stroke-width="4"/>
    <rect x="80" y="230" width="440" height="24" fill="url(#wood)"/><path d="M110 254 V330 M490 254 V330" stroke-width="10"/>
    ${p.book(260, 228, 1.1)}
    <path d="M160 160 q40 -14 80 0 M290 160 q40 -14 80 0" fill="none" stroke="#c9b48a" stroke-width="8" opacity="0.7"/>
    <rect x="420" y="190" width="18" height="40" fill="#f4efe4"/><path d="M429 190 q-8 -14 0 -26 q8 12 0 26 Z" fill="#ffd66b"/>
    ${p.quill(150, 222, 0.5)}`, indoor],

  // Parveke yöllä: kaukoputki suunnattuna kirkkaaseen planeettaan, jonka vierellä neljä pientä pistettä
  hist_7_58: [`
    ${stars(30, 200)}
    ${p.floor('#5a4a3a', 280)}
    <path d="M40 280 V240 H600 V280" fill="#9a8a6a"/>
    <circle cx="470" cy="100" r="22" fill="#e8c890"/><path d="M450 94 h40 M452 106 h36" stroke="#b08a5a" stroke-width="3"/>
    ${[400, 425, 520, 545].map((x, i) => `<circle cx="${x}" cy="${100 + (i % 2 ? 4 : -3)}" r="4" fill="#fff" stroke="none"/>`).join('')}
    <g transform="rotate(-28 260 210)"><rect x="180" y="196" width="190" height="28" rx="6" fill="url(#bronze)"/><rect x="360" y="192" width="22" height="36" rx="4" fill="#5a3a1a"/></g>
    <path d="M260 220 L220 300 M260 220 L300 300 M260 220 V300" stroke-width="6"/>`, night],

  // Laskukone: messinkilaatikko, jonka kannessa numerokiekot ja sisällä hammasrattaat, vieressä paperikasa
  hist_7_59: [`
    ${p.floor('#6b4a2a', 280)}
    <rect x="120" y="150" width="360" height="130" rx="10" fill="url(#bronze)"/>
    ${[170, 245, 320, 395].map((x) => `<circle cx="${x}" cy="200" r="28" fill="#f2e6cc"/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${(x + Math.cos(i * Math.PI / 4) * 18).toFixed(1)}" cy="${(200 + Math.sin(i * Math.PI / 4) * 18).toFixed(1)}" r="3" fill="#5a3a1a" stroke="none"/>`).join('')}`).join('')}
    <rect x="140" y="244" width="320" height="22" fill="#5a3a1a"/>
    ${gear(400, 110, 40, 12)}${gear(470, 80, 26, 9, 'url(#metal)')}${gear(190, 100, 30, 10, 'url(#metal)')}
    ${p.scroll(510, 210, 70, 60, 3)}`, indoor],

  // Ilmanpainemittari: elohopeaa sisältävä lasiputki maljassa ikkunan edessä, ulkona aurinko ja pilvi
  hist_7_60: [`
    ${p.floor('#6b4a2a', 290)}
    <rect x="360" y="50" width="200" height="170" fill="#9ec3d8"/><path d="M460 50 V220 M360 135 H560" stroke-width="5"/>
    ${p.sun(410, 92, 20)}${p.cloud(480, 190, 0.6)}
    <rect x="160" y="280" width="140" height="14" fill="url(#wood)"/>
    <rect x="200" y="50" width="26" height="230" rx="8" fill="#e8f2f6"/>
    <rect x="205" y="140" width="16" height="130" fill="url(#metal)" stroke="none"/>
    <path d="M170 250 H260 V282 H170 Z" fill="#b9c4ca"/><rect x="176" y="258" width="78" height="18" fill="url(#metal)" stroke="none"/>
    ${[80, 110, 140, 170, 200].map((y) => `<path d="M236 ${y} h14" stroke-width="3"/>`).join('')}`, indoor],

  // Tutkijan pöytä: pieni messinkinen yhden linssin mikroskooppi, lasilevy jossa vesipisara ja lammikkovesipurkki
  hist_7_61: [`
    ${p.floor('#6b4a2a', 270)}
    <rect x="60" y="240" width="520" height="30" fill="url(#wood)"/>
    <g transform="rotate(-8 230 160)"><rect x="190" y="70" width="80" height="150" rx="14" fill="url(#bronze)"/>
      <circle cx="230" cy="120" r="10" fill="#e8f2f6"/><path d="M230 220 V250 M215 150 H245" stroke-width="6"/></g>
    <rect x="320" y="226" width="120" height="14" fill="#cfe6f2" opacity="0.9"/>
    <path d="M380 226 q-10 -12 0 -22 q10 10 0 22 Z" fill="#6fa6c6"/>
    <path d="M470 160 H540 V240 H470 Z" fill="#cfe6f2" opacity="0.8"/><rect x="472" y="190" width="66" height="48" fill="#6a8a4a" stroke="none" opacity="0.8"/>
    <path d="M490 200 q6 6 12 0 M512 216 q6 -6 12 0" fill="none" stroke="#4e6b26" stroke-width="3"/>`, indoor],

  // Omenapuu kuutamolla: omena putoaa oksalta, taivaalla kuu ja planeetan rata
  hist_7_62: [`
    ${p.ground()}
    <ellipse cx="460" cy="100" rx="130" ry="44" fill="none" stroke="#fbf6ea" stroke-width="3" stroke-dasharray="6 10"/>
    <circle cx="460" cy="100" r="18" fill="#ffd66b"/><circle cx="590" cy="100" r="10" fill="#6fa6c6"/>
    <rect x="160" y="160" width="30" height="120" fill="url(#wood)"/>
    <circle cx="175" cy="130" r="90" fill="#4e6b26"/><circle cx="120" cy="150" r="50" fill="#5a7a2e"/><circle cx="230" cy="150" r="50" fill="#5a7a2e"/>
    ${[[130, 110], [200, 90], [230, 160], [150, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#c0302a"/>`).join('')}
    <circle cx="290" cy="230" r="11" fill="#c0302a"/><path d="M290 219 v-6" stroke-width="3"/>
    <path d="M290 196 v14 M290 172 v10" fill="none" stroke="#fbf6ea" stroke-width="3"/>`, { sky: ['#7a8aa8', '#2a3450'] }],

  // Ukonilma: leija lentää synkän pilven alla, narussa roikkuu avain ja salama välähtää
  hist_7_64: [`
    ${p.ground('#4e6b26')}
    <path d="M60 90 q0 -40 60 -40 q30 -30 90 -10 q60 -20 90 20 q60 0 50 40 Z" fill="#5a5f68"/>
    <path d="M330 40 q40 -20 90 0 q60 -10 80 30 q30 10 10 40 H310 Z" fill="#4a4f58"/>
    <path d="M440 110 L410 170 L440 170 L400 250" fill="none" stroke="#ffe680" stroke-width="7"/>
    <path d="M250 110 L290 150 L250 200 L210 150 Z" fill="#c0302a"/><path d="M250 110 V200 M210 150 H290" stroke-width="3"/>
    <path d="M250 200 q10 20 -6 34 q-16 14 0 30" fill="none" stroke-width="2"/>
    <path d="M250 200 Q200 260 150 300" fill="none" stroke-width="3"/>
    <circle cx="196" cy="252" r="7" fill="none" stroke="url(#metal)" stroke-width="4"/><path d="M196 259 v14 h6" fill="none" stroke="#9aa6ad" stroke-width="4"/>
    ${p.house(500, 285, 80, 60, '#9a7a5a', '#5a2a1a')}`, storm],

  // Maalaismaisema: lehmä laitumella, aidan päällä lääkärin laukku
  hist_7_65: [`
    ${p.ground()}
    ${p.cloud(90, 70)}${p.sun(540, 70)}
    <path d="M40 260 H600 M40 230 H600" stroke="#8a5a2b" stroke-width="6"/>
    ${[60, 200, 340, 480, 590].map((x) => `<path d="M${x} 215 V275" stroke="#6b4220" stroke-width="8"/>`).join('')}
    ${cow(280, 320, 1)}
    <path d="M470 228 h90 v-36 q-6 -14 -20 -14 h-50 q-14 0 -20 14 Z" fill="#5a3a2a"/><path d="M500 178 q15 -18 30 0" fill="none" stroke-width="5"/>
    <path d="M470 198 h90" stroke-width="3"/>
    ${p.tree(110, 280, 0.9)}`, blue],

  // Laboratoriopöytä: hajallaan kupari- ja sinkkikiekkoja, suolavesikulho ja kaksi johtoa, joiden välissä kipinä
  hist_7_66: [`
    ${p.floor('#6b4a2a', 270)}
    <rect x="60" y="230" width="520" height="40" fill="url(#wood)"/>
    ${[[120, 222, '#c98a3c'], [170, 214, '#b9c4ca'], [150, 200, '#c98a3c'], [210, 224, '#b9c4ca'], [250, 216, '#c98a3c']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="8" fill="${c}"/>`).join('')}
    <path d="M300 230 Q300 190 340 190 H400 Q440 190 440 230 Z" fill="#e4d8bd"/><ellipse cx="370" cy="192" rx="66" ry="8" fill="#cfe6f2"/>
    <path d="M470 228 Q470 140 420 120 M560 228 Q560 140 520 120" fill="none" stroke="#c0302a" stroke-width="5"/>
    <path d="M440 116 L460 106 L470 120 L490 102 L500 118" fill="none" stroke="#ffe680" stroke-width="4"/>
    <path d="M100 160 h70 v-14 h-70 Z" fill="#f2e6cc"/>`, indoor],

  // Leveä joki: purjevene seisoo tyynessä velttojen purjeiden kanssa, virta vie alavirtaan
  hist_7_67: [`
    ${p.ground()}
    ${p.sea(220, '#4f86a6')}
    ${[[140, 290], [340, 320], [480, 280]].map(([x, y]) => `<path d="M${x} ${y} h60 l-12 -8 M${x + 60} ${y} l-12 8" fill="none" stroke="#cfe6f2" stroke-width="4"/>`).join('')}
    <g transform="translate(300 250)"><path d="M-90 0 H90 L70 30 H-70 Z" fill="url(#wood)"/><path d="M0 0 V-130" stroke-width="6"/>
      <path d="M0 -125 Q-30 -90 -6 -60 Q-26 -30 0 -8 Z" fill="#f2e6cc"/><path d="M0 -130 l-4 26" stroke="#b03a2e" stroke-width="5"/></g>
    ${p.tree(60, 230, 0.7)}${p.tree(590, 226, 0.8)}
    ${p.sun(520, 70, 30)}`, blue],

  // Keittiön tulisija: kattilassa kiehuu vesi ja sen sisällä korkilla suljettuja lasipulloja, vieressä vihanneksia
  hist_7_68: [`
    ${p.floor('#6b4a2a', 280)}
    <rect x="140" y="60" width="360" height="220" fill="url(#stone)"/><path d="M200 280 V160 Q320 100 440 160 V280 Z" fill="#3a2514"/>
    <path d="M250 280 q20 -40 40 0 q20 -50 40 0 q20 -40 40 0 Z" fill="#f2a03a"/>
    <path d="M240 250 H400 L390 180 H250 Z" fill="url(#metal)"/>
    ${[280, 320, 360].map((x) => `<rect x="${x - 12}" y="150" width="24" height="50" rx="6" fill="#cfe6f2"/><rect x="${x - 7}" y="140" width="14" height="12" fill="#b07a3e"/>`).join('')}
    <path d="M260 182 H380" stroke="#9ec3d8" stroke-width="5"/>
    <path d="M280 130 q-8 -16 4 -30 M340 128 q-8 -16 4 -30" fill="none" stroke="#fbf6ea" stroke-width="4"/>
    <path d="M520 300 l20 -40 l20 40 Z" fill="#e0703a"/><circle cx="90" cy="300" r="20" fill="#c0302a"/><circle cx="560" cy="310" r="16" fill="#6a8a4a"/>`, indoor],

  // Kirjoituspöytä: puinen kehyslevy, jossa pieniä reikäruudukoita, sen vieressä pistin ja paksu paperiarkki
  hist_7_69: [`
    ${p.floor('#6b4a2a', 270)}
    <rect x="60" y="230" width="520" height="30" fill="url(#wood)"/><path d="M90 260 V330 M550 260 V330" stroke-width="10"/>
    <rect x="130" y="150" width="240" height="80" fill="#8a5a2b"/><rect x="146" y="164" width="208" height="52" fill="#f7eed8"/>
    ${Array.from({ length: 6 }, (_, c) => [0, 1, 2].map((r) => `<circle cx="${166 + c * 34 + (r % 2) * 0}" cy="${176 + r * 14}" r="2.5" fill="#7a5a3a" stroke="none"/><circle cx="${176 + c * 34}" cy="${176 + r * 14}" r="2.5" fill="#7a5a3a" stroke="none"/>`).join('')).join('')}
    <g transform="rotate(30 440 190)"><rect x="430" y="140" width="20" height="56" rx="8" fill="url(#wood)"/><path d="M440 196 v22" stroke="#9aa6ad" stroke-width="4"/></g>
    <rect x="480" y="200" width="80" height="30" fill="#f2e6cc" transform="rotate(-6 520 215)"/>`, indoor],
};
