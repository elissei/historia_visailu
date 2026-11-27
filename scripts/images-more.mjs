// Lisäkysymysten kuvitukset (6. ja 7. luokka, add-more-6-7.mjs)
import * as p from './svg-parts.mjs';

const night = { sky: ['#4a5a7a', '#1f2738'] };
const winter = { sky: ['#e6eef2', '#9fb3c2'] };
const desert = { sky: ['#f6dca0', '#e0a85a'] };
const fire = { sky: ['#f2a65a', '#7a2e1a'] };

const flame = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 q-30 -30 -8 -70 q4 24 16 20 q-6 -30 16 -50 q-4 40 14 60 q14 22 -6 40 Z" fill="#ff7a2a"/><path d="M4 -4 q-14 -16 0 -38 q10 18 12 30 Z" fill="#ffd36b" stroke="none"/></g>`;
const smoke = (x, y) =>
  `<g fill="#6d6a66" stroke="none" opacity="0.75"><circle cx="${x}" cy="${y}" r="22"/><circle cx="${x + 20}" cy="${y - 30}" r="28"/><circle cx="${x + 50}" cy="${y - 62}" r="32"/></g>`;
const caravel = (x, y, s = 1) => p.sailship(x, y, s, true);
const reeds = (x, y) =>
  Array.from({ length: 5 }, (_, i) => `<path d="M${x + i * 12} ${y} q${-6 + i * 3} -40 ${-4 + i * 4} -80" fill="none" stroke="#4e6b26" stroke-width="4"/><path d="M${x + i * 12 - 6 + i * 4} ${y - 80} l-10 -18 l20 0 Z" fill="#8fae4a" stroke-width="2"/>`).join('');
const dome = (x, y, r, fill) =>
  `<path d="M${x - r} ${y} Q${x - r} ${y - r * 1.3} ${x} ${y - r * 1.7} Q${x + r} ${y - r * 1.3} ${x + r} ${y} Z" fill="${fill}"/><path d="M${x} ${y - r * 1.7} v-18" stroke-width="3"/>`;

export default {
  // ---------- 6. luokka ----------

  // Kolumbus: kolme karavellia avomerellä
  hist_6_21: [`
    ${p.sea(250)}${p.cloud(80, 70)}${p.cloud(470, 60, 0.8)}
    ${caravel(170, 260, 0.75)}${caravel(380, 255, 0.95)}${caravel(545, 268, 0.6)}`],

  // Vasco da Gama: laiva kiertää niemen, rannalla maustesäkit
  hist_6_22: [`
    ${p.sea(230)}
    <path d="M0 150 Q120 160 180 220 Q200 250 160 270 L0 280 Z" fill="#b08a4a"/>
    <path d="M30 180 q40 -30 90 10" fill="none" stroke="#4e6b26" stroke-width="10"/>
    <path d="M220 300 Q320 330 420 270 Q470 230 520 200" fill="none" stroke="#2b1a0c" stroke-width="3" stroke-dasharray="10 10"/>
    ${caravel(520, 230, 0.6)}
    <g transform="translate(70 270)"><path d="M-30 0 q-6 -40 30 -46 q36 6 30 46 Z" fill="#c69a5f"/><circle cx="0" cy="-46" r="10" fill="#7a3a2a"/></g>
    <g fill="#5a2a1a" stroke="none"><circle cx="110" cy="268" r="6"/><circle cx="122" cy="272" r="6"/><circle cx="116" cy="262" r="6"/></g>`],

  // Magellan: maapallo ja katkoviivareitti sen ympäri
  hist_6_23: [`
    <circle cx="320" cy="180" r="130" fill="#4f86a6"/>
    <path d="M230 90 q40 -20 70 10 q-10 40 20 60 q-10 50 -50 70 q-30 -40 -40 -90 Z" fill="#8fae4a"/>
    <path d="M360 80 q50 0 70 40 q-20 20 -10 50 q-30 10 -40 -20 q-30 -20 -20 -70 Z" fill="#8fae4a"/>
    <path d="M380 220 q30 -10 50 20 q-10 40 -40 40 Z" fill="#8fae4a"/>
    <ellipse cx="320" cy="190" rx="180" ry="50" fill="none" stroke="#b03a2e" stroke-width="5" stroke-dasharray="14 10"/>
    <path d="M490 160 l12 24 l-26 -2 Z" fill="#b03a2e"/>
    ${caravel(140, 222, 0.28)}`, night],

  // Luther: kirkon ovi, johon on naulattu paperi, ja vasara
  hist_6_24: [`
    ${p.floor('#8a7a62', 300)}
    <rect x="150" y="40" width="340" height="260" fill="url(#stone)"/>
    <path d="M220 300 V140 Q320 40 420 140 V300 Z" fill="url(#wood)"/>
    <path d="M320 92 V300" stroke-width="4"/>
    <rect x="335" y="160" width="62" height="84" fill="#f7eed8"/>
    <path d="M345 176 h42 M345 190 h36 M345 204 h42 M345 218 h30 M345 232 h38" stroke="#7a5a3a" stroke-width="2"/>
    <circle cx="366" cy="164" r="3" fill="#2b1a0c"/>
    <g transform="rotate(-30 520 250)"><rect x="512" y="210" width="14" height="100" rx="4" fill="url(#wood)"/><rect x="490" y="196" width="58" height="26" rx="4" fill="url(#metal)"/></g>`],

  // Agricola: avoin aapinen ABC-kirjaimin ja sulkakynä
  hist_6_26: [`
    ${p.floor('#5a3a1a', 280)}
    <path d="M320 290 Q220 260 120 290 V150 Q220 120 320 150 Z" fill="#f2e6cc"/>
    <path d="M320 290 Q420 260 520 290 V150 Q420 120 320 150 Z" fill="#f7eed8"/>
    <g fill="#8a1f1f" stroke="none" font-family="Georgia,serif" font-weight="bold" font-size="44" text-anchor="middle">
      <text x="175" y="215">A</text><text x="225" y="215">B</text><text x="275" y="215">C</text></g>
    <path d="M150 245 q70 -14 140 0 M360 190 q60 -12 130 0 M360 215 q60 -12 130 0 M360 240 q60 -12 120 0" fill="none" stroke="#7a5a3a" stroke-width="3"/>
    ${p.quill(560, 270, 0.8)}`],

  // Kustaa Vaasa: kruunu pienen satamakaupungin yllä
  hist_6_27: [`
    ${p.sea(270)}
    ${p.house(120, 270, 70, 60)}${p.house(210, 270, 60, 50, '#b88a52')}${p.house(290, 270, 80, 70, '#d8b55a')}${p.house(390, 270, 60, 55)}
    <path d="M460 270 V250 H600 V270" fill="url(#wood)"/>
    ${p.sailship(540, 262, 0.35)}
    ${p.crown(320, 120, 1.2)}`],

  // Hakkapeliitat: kypärä, kaksi miekkaa ja sininen lippu
  hist_6_28: [`
    ${p.ground()}
    <path d="M120 300 V50" stroke-width="6"/>
    <path d="M120 54 H260 L240 100 L260 146 H120 Z" fill="#2f5d8a"/>
    <path d="M150 100 h70 M185 70 v60" stroke="#f2c14e" stroke-width="8"/>
    <g transform="rotate(35 400 190)"><path d="M394 60 h12 v190 h-12 Z" fill="url(#metal)"/><rect x="370" y="250" width="60" height="10" fill="url(#bronze)"/><rect x="393" y="260" width="14" height="40" fill="#5a3a1a"/></g>
    <g transform="rotate(-35 400 190)"><path d="M394 60 h12 v190 h-12 Z" fill="url(#metal)"/><rect x="370" y="250" width="60" height="10" fill="url(#bronze)"/><rect x="393" y="260" width="14" height="40" fill="#5a3a1a"/></g>
    <g transform="translate(400 150)"><path d="M-60 20 Q-60 -60 0 -60 Q60 -60 60 20 Z" fill="url(#metal)"/><path d="M-80 20 H80 L70 34 H-70 Z" fill="url(#metal)"/><path d="M0 -60 V20" stroke-width="3"/></g>`],

  // Isoviha: palava kylä talvella
  hist_6_29: [`
    ${p.snow()}
    ${p.house(100, 280, 90, 70, '#8a6a42', '#5a3a1a')}${p.house(260, 270, 80, 60, '#8a6a42', '#5a3a1a')}${p.house(420, 285, 100, 80, '#8a6a42', '#5a3a1a')}
    ${flame(140, 210, 0.9)}${flame(300, 200, 0.7)}${flame(470, 205, 1.1)}
    ${smoke(150, 120)}${smoke(470, 110)}
    ${p.tree(570, 290, 0.8, '#2f4a1e')}${p.tree(40, 290, 0.7, '#2f4a1e')}`, winter],

  // Turun akatemia: pylväskulmainen akatemiatalo ja kirjapino
  hist_6_30: [`
    ${p.ground()}
    <rect x="140" y="110" width="360" height="160" fill="#e8d8b0"/>
    <path d="M130 110 L320 60 L510 110 Z" fill="#7a3a2a"/>
    ${[180, 240, 400, 460].map((x) => `<rect x="${x - 14}" y="140" width="28" height="40" fill="#3a5a7a"/><rect x="${x - 14}" y="200" width="28" height="40" fill="#3a5a7a"/>`).join('')}
    <path d="M296 270 v-60 q24 -30 48 0 v60 Z" fill="#3a2514"/>
    <path d="M290 60 v-20 h60 v20" fill="#e8d8b0"/><circle cx="320" cy="50" r="8" fill="#f2c14e"/>
    <rect x="520" y="262" width="80" height="14" fill="#8a1f1f"/><rect x="526" y="248" width="70" height="14" fill="#2f5d8a"/><rect x="520" y="234" width="76" height="14" fill="#4e6b26"/>`],

  // Viapori: merilinnoituksen muurit ja tykki saaristossa
  hist_6_41: [`
    ${p.sea(250)}
    <path d="M60 260 Q150 200 280 210 Q420 200 580 260 Z" fill="#8a8a7a"/>
    <path d="M120 240 L160 170 H440 L480 240 Z" fill="url(#stone)"/>
    <path d="M160 170 v-12 h20 v12 h20 v-12 h20 v12 h20 v-12 h20 v12 h20 v-12 h20 v12 h20 v-12 h20 v12 h20 v-12 h20 v12 h20 v-12 h20 v12 h20 v-12 h20 v12" fill="url(#stone)"/>
    <g transform="translate(300 200)"><rect x="-6" y="-14" width="90" height="20" rx="8" fill="#2b2b2b" transform="rotate(-8)"/><circle cx="0" cy="8" r="16" fill="url(#wood)"/></g>
    <path d="M330 120 V170 M330 120 l40 12 l-40 12" fill="#f2c14e"/>
    ${p.cloud(470, 70, 0.9)}`],

  // Kampakeraaminen kulttuuri: saviruukku kuviointeineen nuotiolla
  hist_6_42: [`
    ${p.ground('#8a6a42')}
    <path d="M230 90 Q210 150 230 230 Q260 290 320 300 Q380 290 410 230 Q430 150 410 90 Z" fill="#b8805a"/>
    <ellipse cx="320" cy="90" rx="90" ry="16" fill="#8a5a3a"/>
    ${[120, 150, 180, 210, 240].map((y) => `<path d="M${236 - (y > 200 ? (y - 200) / 3 : 0)} ${y} H${404 + (y > 200 ? -(y - 200) / 3 : 0)}" stroke="#5a3a1a" stroke-width="3" stroke-dasharray="3 6"/>`).join('')}
    ${[135, 195].map((y) => `<path d="M240 ${y} ${Array.from({ length: 10 }, (_, i) => `l8 ${i % 2 ? -10 : 10} l8 ${i % 2 ? 10 : -10}`).join(' ')}" fill="none" stroke="#5a3a1a" stroke-width="2"/>`).join('')}
    <path d="M120 310 l40 -20 M180 310 l-40 -20" stroke="#5a3a1a" stroke-width="8"/>${flame(150, 300, 0.6)}`],

  // Egypti: Niili, papyruskaislat ja aurinko
  hist_6_43: [`
    ${p.sand()}
    <path d="M0 300 Q200 270 330 300 T640 290 V360 H0 Z" fill="#4f86a6"/>
    ${reeds(60, 300)}${reeds(500, 296)}
    ${p.sun(320, 90, 44, '#ffcf4a')}
    <path d="M200 260 L260 200 L320 260 Z" fill="#e0c07a"/><path d="M330 262 L410 180 L490 262 Z" fill="#d9b26a"/>`, desert],

  // Mesopotamia: kaksi jokea, palmuja ja tyhjä savitaulu
  hist_6_44: [`
    ${p.sand()}
    <path d="M60 360 Q120 280 90 200 Q70 140 120 90" fill="none" stroke="#4f86a6" stroke-width="22"/>
    <path d="M580 360 Q520 280 560 200 Q590 140 540 90" fill="none" stroke="#4f86a6" stroke-width="22"/>
    ${p.palm(170, 260, 0.8)}${p.palm(480, 260, 0.7)}
    <g transform="rotate(-6 320 200)"><rect x="250" y="130" width="140" height="170" rx="16" fill="#c08a5a"/>
      <rect x="262" y="142" width="116" height="146" rx="10" fill="none" stroke="#8a5a3a" stroke-width="3"/></g>
    <path d="M410 140 L470 90" stroke="url(#wood)" stroke-width="10"/><path d="M406 144 l-6 10 l12 -4 Z" fill="#5a3a1a"/>`, desert],

  // Olympos: lumihuippuinen vuori, pilvet ja temppeli
  hist_6_45: [`
    ${p.ground()}
    <path d="M60 280 L320 50 L580 280 Z" fill="#8a8a7a"/>
    <path d="M260 104 L320 50 L380 104 L350 96 L330 112 L310 96 L290 110 Z" fill="#f7f7f2"/>
    ${p.cloud(150, 150, 1.1)}${p.cloud(400, 120, 1.2)}
    ${p.temple(284, 96, 72, 46)}`],

  // Rooman ensimmäinen keisari: laakeriseppele ja kultakolikko
  hist_6_46: [`
    ${p.floor('#6b2a2a', 280)}
    <g transform="translate(250 170)">${Array.from({ length: 14 }, (_, i) => {
      const a = Math.PI * 0.15 + (i / 13) * Math.PI * 1.3;
      const x = Math.cos(a) * 90, y = Math.sin(a) * 90;
      return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="18" ry="8" fill="#4e6b26" transform="rotate(${((a * 180) / Math.PI + 60).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }).join('')}</g>
    <circle cx="470" cy="210" r="62" fill="#f2c14e"/><circle cx="470" cy="210" r="50" fill="none" stroke="#a8843a" stroke-width="3"/>
    <path d="M450 240 q-10 -30 10 -50 q20 -16 30 6 q-10 6 -6 16 q14 10 0 28 Z" fill="#d9a43a" stroke="#a8843a"/>`],

  // Varhaiskristityt: kalasymboli seinässä ja öljylamppu katakombissa
  hist_6_47: [`
    ${p.floor('#4a3a2a', 280)}
    <path d="M60 280 V100 Q320 -20 580 100 V280 Z" fill="url(#stone)"/>
    <path d="M230 160 Q300 100 380 160 Q300 220 230 160 Z M380 160 L410 135 M380 160 L410 185" fill="none" stroke="#f2e6cc" stroke-width="7"/>
    <path d="M270 270 Q320 240 370 270 Q320 290 270 270 Z" fill="url(#bronze)"/><path d="M370 268 q24 -4 26 -16" fill="none" stroke-width="4"/>
    <path d="M396 250 q-10 -20 0 -40 q10 20 0 40" fill="#ffc04a"/>`, night],

  // Ristiretket: aavikkolinna viirien kanssa
  hist_6_49: [`
    ${p.sand()}
    ${p.castle(320, 270, 0.9, '#f7f7f2')}
    ${p.palm(90, 285, 0.8)}${p.palm(560, 285, 0.7)}
    ${p.sun(540, 70, 30)}`, desert],

  // Olavinlinna: linna saarella järven keskellä
  hist_6_50: [`
    ${p.sea(240, '#3f6f8f')}
    <path d="M150 260 Q320 220 490 260 Z" fill="#6b6a5a"/>
    <g transform="translate(320 248) scale(0.75)">
      <rect x="-150" y="-110" width="300" height="110" fill="url(#stone)"/>
      ${[-150, -10, 130].map((x) => `<rect x="${x - 20}" y="-190" width="60" height="190" fill="url(#stone)"/><path d="M${x - 26} -190 L${x + 10} -250 L${x + 46} -190 Z" fill="#7a3a2a"/>`).join('')}
    </g>
    ${p.tree(60, 250, 0.8, '#2f4a1e')}${p.tree(590, 250, 0.9, '#2f4a1e')}`],

  // ---------- 7. luokka ----------

  // Aurinkokuningas: Versailles’n palatsi ja muotopuutarha
  hist_7_42: [`
    ${p.ground()}
    <rect x="80" y="120" width="480" height="110" fill="#e8d8b0"/>
    <rect x="250" y="90" width="140" height="140" fill="#efe2c0"/>
    <path d="M240 90 L320 55 L400 90 Z" fill="#5a6a7a"/>
    <path d="M70 120 H570 L560 104 H80 Z" fill="#5a6a7a"/>
    ${Array.from({ length: 12 }, (_, i) => { const x = 100 + i * 40; return `<rect x="${x}" y="140" width="18" height="34" fill="#3a5a7a"/><rect x="${x}" y="186" width="18" height="34" fill="#3a5a7a"/>`; }).join('')}
    <path d="M320 55 v-14" stroke-width="3"/><circle cx="320" cy="36" r="9" fill="#f2c14e"/>
    ${[120, 200, 440, 520].map((x) => `<path d="M${x} 300 l14 -40 l14 40 Z" fill="#2f5a2e"/>`).join('')}
    <ellipse cx="320" cy="290" rx="70" ry="18" fill="#4f86a6"/>`],

  // Yksinvalta: valtaistuin punaisella matolla, valtikka nojaa
  hist_7_43: [`
    ${p.floor('#5a2a2a', 280)}
    <path d="M250 330 L280 270 H360 L390 330 Z" fill="#8a1f1f"/>
    <path d="M250 270 V70 Q320 30 390 70 V270 Z" fill="url(#bronze)"/>
    <path d="M270 260 V90 Q320 64 370 90 V260 Z" fill="#8a1f1f"/>
    <rect x="236" y="200" width="168" height="40" fill="url(#bronze)"/>
    <rect x="236" y="240" width="20" height="40" fill="url(#bronze)"/><rect x="384" y="240" width="20" height="40" fill="url(#bronze)"/>
    ${p.crown(320, 60, 0.6)}
    <g transform="rotate(20 470 200)"><rect x="465" y="100" width="10" height="190" fill="#f2c14e"/><circle cx="470" cy="96" r="14" fill="#b03a2e"/></g>`],

  // Pietari: kaupunki joen rannalla, kultainen torninhuippu ja laivoja
  hist_7_44: [`
    ${p.sea(250, '#5a7f9a')}
    <rect x="80" y="170" width="200" height="80" fill="#e8d0a0"/>
    <rect x="360" y="180" width="200" height="70" fill="#d8b0a0"/>
    <rect x="290" y="120" width="40" height="130" fill="#e8d0a0"/>
    <path d="M290 120 L310 20 L330 120 Z" fill="#f2c14e"/>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${96 + i * 30}" y="190" width="14" height="24" fill="#3a5a7a"/>`).join('')}
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${376 + i * 30}" y="198" width="14" height="24" fill="#3a5a7a"/>`).join('')}
    ${p.sailship(200, 310, 0.35)}${p.sailship(470, 320, 0.4)}`],

  // Ihmisoikeusjulistus: kääröasiakirja ja kokardi
  hist_7_45: [`
    ${p.floor('#5a3a1a', 290)}
    ${p.scroll(140, 70, 230, 200, 7)}
    <g transform="translate(470 170)">
      ${Array.from({ length: 16 }, (_, i) => `<path d="M0 0 L${(Math.cos((i / 16) * Math.PI * 2) * 80).toFixed(1)} ${(Math.sin((i / 16) * Math.PI * 2) * 80).toFixed(1)}" stroke="#1d3f81" stroke-width="10"/>`).join('')}
      <circle r="80" fill="#1d3f81"/><circle r="56" fill="#f7f7f2"/><circle r="32" fill="#c0202a"/>
      <path d="M-20 70 L-40 150 L-10 130 Z M20 70 L40 150 L10 130 Z" fill="#c0202a"/></g>`],

  // Puhelin: vanha seinäpuhelin
  hist_7_46: [`
    ${p.floor('#6b4a2a', 290)}
    <rect x="0" y="0" width="640" height="290" fill="#c9b48a" opacity="0.5" stroke="none"/>
    <rect x="240" y="60" width="160" height="220" rx="12" fill="url(#wood)"/>
    <circle cx="290" cy="100" r="16" fill="url(#metal)"/><circle cx="350" cy="100" r="16" fill="url(#metal)"/>
    <path d="M320 150 l-26 40 h52 Z" fill="#2b2b2b"/><path d="M320 190 v24" stroke-width="6"/><circle cx="320" cy="222" r="14" fill="#2b2b2b"/>
    <rect x="410" y="120" width="22" height="70" rx="8" fill="#2b2b2b"/><path d="M400 120 l10 0 M400 190 l10 0" stroke-width="5"/>
    <path d="M421 190 q40 60 -20 90 q-60 20 -60 -10" fill="none" stroke-width="4"/>
    <path d="M200 140 l20 0 M190 170 l30 0" stroke="#5a3a1a" stroke-width="5"/>`],

  // Ford: musta varhainen auto liukuhihnalla
  hist_7_47: [`
    ${p.floor('#4a4a4a', 280)}
    <rect x="40" y="250" width="560" height="22" fill="#6b6a66"/>
    ${Array.from({ length: 12 }, (_, i) => `<circle cx="${60 + i * 48}" cy="261" r="8" fill="url(#metal)"/>`).join('')}
    <g transform="translate(320 200)">
      <path d="M-130 30 V-10 L-90 -10 L-70 -70 H40 L60 -10 H130 V30 Z" fill="#1d1d22"/>
      <rect x="-60" y="-60" width="40" height="40" fill="#9ec3d8"/><rect x="-10" y="-60" width="40" height="40" fill="#9ec3d8"/>
      <circle cx="-80" cy="34" r="26" fill="#2b2b2b"/><circle cx="-80" cy="34" r="10" fill="url(#metal)"/>
      <circle cx="80" cy="34" r="26" fill="#2b2b2b"/><circle cx="80" cy="34" r="10" fill="url(#metal)"/>
      <circle cx="125" cy="0" r="8" fill="#f2c14e"/></g>
    ${p.factory(560, 140, 0.5)}`],

  // Wrightin veljekset: kaksitaso lentää dyynien yllä
  hist_7_48: [`
    ${p.sand()}${p.cloud(80, 70)}${p.cloud(470, 50, 0.8)}
    <g transform="translate(330 160) rotate(-5)">
      <path d="M-160 -60 Q0 -76 160 -60 L160 -40 Q0 -56 -160 -40 Z" fill="#f2e6cc"/>
      <path d="M-160 20 Q0 4 160 20 L160 40 Q0 24 -160 40 Z" fill="#f2e6cc"/>
      ${[-140, -70, 70, 140].map((x) => `<path d="M${x} -48 V26" stroke-width="3"/>`).join('')}
      <path d="M-160 -50 L-240 -14 M-160 30 L-240 -4" stroke-width="2"/>
      <path d="M-262 -34 h30 v30 h-30 Z" fill="#f2e6cc"/>
      <path d="M160 -50 L220 -12 M160 30 L220 4" stroke-width="2"/>
      <path d="M216 -36 h14 v60 h-14 Z" fill="#f2e6cc"/>
      <rect x="-24" y="-14" width="48" height="24" fill="#6a6a6a"/>
      <circle cx="0" cy="-26" r="10" fill="#e8b98a"/><path d="M-10 -14 h20 v12 h-20 Z" fill="#5a3a1a"/>
      <path d="M30 -30 V20" stroke="#8a5a2b" stroke-width="6"/></g>
    <path d="M300 290 q30 -10 60 0" fill="none" stroke="#b08a4a" stroke-width="4"/>`],

  // Helsinki: valkoinen tuomiokirkko vihreine kupoleineen ja portaat
  hist_7_49: [`
    ${p.floor('#b8b0a0', 290)}
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${170 - i * 14}" y="${250 + i * 7}" width="${300 + i * 28}" height="7" fill="#d8d2c4" stroke-width="2"/>`).join('')}
    <rect x="200" y="130" width="240" height="120" fill="#f7f7f2"/>
    <path d="M250 130 L320 96 L390 130 Z" fill="#f7f7f2"/>
    ${[262, 296, 344, 378].map((x) => `<rect x="${x - 8}" y="134" width="16" height="112" fill="#ecebe4"/>`).join('')}
    ${dome(320, 96, 44, '#5aa08a')}${dome(200, 130, 20, '#5aa08a')}${dome(440, 130, 20, '#5aa08a')}`],

  // Saimaan kanava: sulku ja proomu
  hist_7_51: [`
    ${p.ground()}
    <rect x="0" y="230" width="640" height="60" fill="#4f86a6"/>
    <rect x="0" y="222" width="640" height="10" fill="url(#stone)"/><rect x="0" y="288" width="640" height="10" fill="url(#stone)"/>
    <rect x="230" y="190" width="18" height="110" fill="url(#wood)"/><rect x="390" y="190" width="18" height="110" fill="url(#wood)"/>
    <path d="M200 190 H278 M360 190 H438" stroke-width="8"/>
    <path d="M260 250 H380 L370 280 H270 Z" fill="url(#wood)"/>
    <rect x="280" y="226" width="80" height="24" fill="#b88a52"/>
    ${p.tree(80, 230, 0.8)}${p.tree(560, 230, 0.9)}`],

  // Maamme-laulu: nuottilehti, laakerinlehvä ja kevätaurinko
  hist_7_52: [`
    ${p.ground()}
    ${p.sun(540, 70, 30)}
    <rect x="140" y="60" width="300" height="200" fill="#f7eed8"/>
    ${[90, 140, 190].map((y) => Array.from({ length: 5 }, (_, i) => `<path d="M160 ${y + i * 7} H420" stroke="#5a3a1a" stroke-width="1.5"/>`).join('')).join('')}
    ${[[190, 104], [230, 97], [270, 111], [320, 90], [370, 104], [210, 154], [260, 147], [310, 161], [360, 140], [400, 154], [200, 204], [250, 197], [300, 211], [350, 190]]
      .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#2b1a0c" stroke="none"/><path d="M${x + 6} ${y} v-26" stroke-width="2"/>`).join('')}
    <path d="M160 86 q-14 18 0 30 q14 12 0 34" fill="none" stroke-width="3"/>`],

  // Venäjän viimeinen keisari: keisarillinen kruunu sipulikupolien edessä
  hist_7_53: [`
    ${p.floor('#d8d0c0', 280)}
    <rect x="160" y="170" width="320" height="110" fill="#e8d0a0"/>
    ${dome(220, 170, 34, '#2f6b8a')}${dome(420, 170, 34, '#2f6b8a')}${dome(320, 150, 46, '#c9a14a')}
    <rect x="296" y="150" width="48" height="20" fill="#e8d0a0"/>
    <path d="M220 330 Q320 290 420 330 Z" fill="#8a1f1f"/>
    ${p.crown(320, 300, 0.9)}`, winter],

  // 1904: keltainen empire-tyylinen virastotalo portaineen
  hist_7_54: [`
    ${p.floor('#b8b0a0', 290)}
    <rect x="100" y="110" width="440" height="180" fill="#e8c86a"/>
    <path d="M240 110 L320 70 L400 110 Z" fill="#e8c86a"/>
    ${[256, 288, 352, 384].map((x) => `<rect x="${x - 8}" y="114" width="16" height="140" fill="#f7f2e0"/>`).join('')}
    ${[130, 170, 210, 430, 470, 510].map((x) => `<rect x="${x - 10}" y="140" width="20" height="34" fill="#3a5a7a"/><rect x="${x - 10}" y="200" width="20" height="34" fill="#3a5a7a"/>`).join('')}
    <path d="M296 290 v-36 q24 -24 48 0 v36 Z" fill="#3a2514"/>
    <rect x="260" y="290" width="120" height="10" fill="#d8d2c4"/><rect x="248" y="300" width="144" height="10" fill="#d8d2c4"/>`, winter],

  // Ensimmäinen eduskunta: puolikaaren muotoinen istuntosali
  hist_7_55: [`
    ${p.floor('#7a5a3a', 300)}
    ${[230, 190, 150, 110].map((r, k) => Array.from({ length: 18 - k * 3 }, (_, i) => {
      const a = Math.PI + (i / (17 - k * 3)) * Math.PI;
      return `<rect x="${(320 + Math.cos(a) * r - 9).toFixed(1)}" y="${(290 + Math.sin(a) * r * 0.9 - 9).toFixed(1)}" width="18" height="16" rx="3" fill="${['#2f5d8a', '#8a1f1f', '#4e6b26', '#d9a43a'][(i + k) % 4]}" stroke-width="2"/>`;
    }).join('')).join('')}
    <rect x="270" y="250" width="100" height="40" fill="url(#wood)"/>
    <path d="M300 250 v-20 h40 v20" fill="url(#wood)"/>`],
};
